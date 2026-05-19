import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Mic, MicOff, Volume2, VolumeX, X, Sparkles, MessageSquare, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

// ─── Responses based on recognized intent ───────────────────────────────────
function buildResponse(transcript, { user, vitals, medicines, notifications }) {
  const t = transcript.toLowerCase();

  if (/\b(hi|hello|hey)\b/.test(t))
    return { text: `Hello ${user.name.split(' ')[0]}! I'm your MediCare assistant. Ask me about your health, medications, appointments, or just say "navigate to" any page.`, navigate: null };

  if (/blood pressure|bp/.test(t))
    return { text: `Your current blood pressure is ${vitals.bloodPressure} mmHg, last checked ${vitals.lastChecked}. It's within the normal range.`, navigate: null };

  if (/blood sugar|glucose|sugar/.test(t))
    return { text: `Your blood sugar level is ${vitals.bloodSugar} milligrams per deciliter, last checked ${vitals.lastChecked}.`, navigate: null };

  if (/medication|medicine|med|pill|drug/.test(t)) {
    const pending = medicines.filter(m => m.status === 'pending');
    if (pending.length === 0)
      return { text: `Great news, ${user.name.split(' ')[0]}! You have taken all your medications for today.`, navigate: '/prescriptions' };
    const names = pending.map(m => `${m.name} ${m.dosage}`).join(', ');
    return { text: `You have ${pending.length} pending medication${pending.length > 1 ? 's' : ''}: ${names}. Please do not miss them.`, navigate: '/prescriptions' };
  }

  if (/appointment|doctor visit|visit|clinic/.test(t))
    return { text: `You have an appointment with Dr. Anita Desai, Endocrinologist, on October 12th at 10:30 AM via video call. Should I navigate you there?`, navigate: '/appointments' };

  if (/emergency|sos|help|ambulance/.test(t))
    return { text: `Opening the Emergency SOS center now. Stay calm — your emergency contacts will be notified instantly.`, navigate: '/emergency' };

  if (/notification|alert|remind/.test(t)) {
    if (notifications.length === 0)
      return { text: `You have no new notifications right now.`, navigate: null };
    return { text: `You have ${notifications.length} notification${notifications.length > 1 ? 's' : ''}. ${notifications[0].text}.`, navigate: null };
  }

  if (/profile|account|my info/.test(t))
    return { text: `Taking you to your health profile, ${user.name.split(' ')[0]}.`, navigate: '/profile' };

  if (/track|location|steps|activity/.test(t))
    return { text: `Opening your activity and location tracking dashboard.`, navigate: '/tracking' };

  if (/report|scan|analyze|lab/.test(t))
    return { text: `Opening the AI Reports analyzer where you can upload your lab reports.`, navigate: '/reports-ai' };

  if (/family|caregiver|contact/.test(t))
    return { text: `Opening your family and caregivers page.`, navigate: '/family' };

  if (/recovery|exercise|yoga|rehab/.test(t))
    return { text: `Opening your recovery and exercise routines.`, navigate: '/recovery' };

  if (/home|dashboard/.test(t))
    return { text: `Taking you to the home dashboard.`, navigate: '/' };

  if (/my health|vitals|health status/.test(t))
    return { text: `Opening your health vitals page.`, navigate: '/my-health' };

  if (/name|who am i/.test(t))
    return { text: `Your name is ${user.name}, aged ${user.age} years, blood group ${user.bloodGroup}.`, navigate: null };

  if (/thank|thanks/.test(t))
    return { text: `You're welcome! Stay healthy, ${user.name.split(' ')[0]}.`, navigate: null };

  return {
    text: `I heard: "${transcript}". I can help you check blood pressure, blood sugar, medications, appointments, navigate pages, or handle emergencies. What would you like?`,
    navigate: null,
  };
}

// ─── Speak using Web Speech API ──────────────────────────────────────────────
function speak(text, onEnd) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.95;
  utter.pitch = 1.05;
  utter.volume = 1;
  // prefer a natural-sounding voice
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => /google|natural|samantha|karen|moira|daniel/i.test(v.name));
  if (preferred) utter.voice = preferred;
  if (onEnd) utter.onend = onEnd;
  window.speechSynthesis.speak(utter);
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function VoiceAssistant({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { user, vitals, medicines, notifications } = useAppStore();

  const [phase, setPhase] = useState('idle'); // idle | listening | thinking | speaking
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [history, setHistory] = useState([]);
  const [inputText, setInputText] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);

  const recognitionRef = useRef(null);
  const historyEndRef = useRef(null);

  // ── Check browser support ─────────────────────────────────────────────────
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) setSpeechSupported(false);
  }, []);

  // ── Scroll history to bottom ──────────────────────────────────────────────
  useEffect(() => {
    historyEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // ── Cleanup on unmount ────────────────────────────────────────────────────
  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      window.speechSynthesis?.cancel();
    };
  }, []);

  // ── Stop listening when modal closes ─────────────────────────────────────
  useEffect(() => {
    if (!isOpen) {
      recognitionRef.current?.abort();
      window.speechSynthesis?.cancel();
      setPhase('idle');
    }
  }, [isOpen]);

  // ── Process a query (text or voice) ──────────────────────────────────────
  const processQuery = useCallback((text) => {
    if (!text.trim()) return;
    setPhase('thinking');
    setTranscript(text);

    setTimeout(() => {
      const { text: replyText, navigate: navPath } = buildResponse(text, { user, vitals, medicines, notifications });
      setResponse(replyText);
      setHistory(h => [...h, { role: 'user', text }, { role: 'ai', text: replyText }]);
      setPhase('speaking');

      if (!isMuted) {
        speak(replyText, () => {
          setPhase('idle');
          if (navPath) {
            onClose();
            navigate(navPath);
          }
        });
      } else {
        setPhase('idle');
        if (navPath) {
          setTimeout(() => { onClose(); navigate(navPath); }, 1500);
        }
      }
    }, 600);
  }, [user, vitals, medicines, notifications, isMuted, navigate, onClose]);

  // ── Start voice recognition ───────────────────────────────────────────────
  const startListening = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    window.speechSynthesis?.cancel();
    recognitionRef.current?.abort();

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setPhase('listening');
    recognition.onresult = (e) => {
      const said = e.results[0][0].transcript;
      processQuery(said);
    };
    recognition.onerror = () => setPhase('idle');
    recognition.onend = () => {
      if (phase === 'listening') setPhase('idle');
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [phase, processQuery]);

  const stopListening = () => {
    recognitionRef.current?.abort();
    setPhase('idle');
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    processQuery(inputText);
    setInputText('');
  };

  // ── Animated wave bars ────────────────────────────────────────────────────
  const WaveBars = () => (
    <div className="flex items-end gap-1 h-10">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="w-1.5 rounded-full bg-medical"
          animate={{ height: phase === 'listening' ? ['8px', '32px', '8px'] : phase === 'speaking' ? ['12px', '28px', '12px'] : '8px' }}
          transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );

  // ── Phase label ───────────────────────────────────────────────────────────
  const phaseLabel = {
    idle: 'Tap the mic to speak',
    listening: 'Listening...',
    thinking: 'Thinking...',
    speaking: 'Speaking...',
  }[phase];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-medical/20 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden flex flex-col"
            style={{ maxHeight: '85vh' }}
          >
            {/* Header */}
            <div className="p-6 pb-4 border-b border-gray-100 shrink-0">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="bg-medical p-3 rounded-2xl text-white shadow-lg shadow-medical/20">
                    <MessageSquare size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-gray-800">Health AI</h2>
                    <p className="text-[10px] text-medical font-bold uppercase tracking-widest">{phaseLabel}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setIsMuted(m => !m); window.speechSynthesis?.cancel(); }}
                    className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-700 transition-colors"
                    title={isMuted ? 'Unmute' : 'Mute voice'}
                  >
                    {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                  <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                    <X size={20} className="text-gray-400" />
                  </button>
                </div>
              </div>
            </div>

            {/* Conversation history */}
            <div className="flex-1 overflow-y-auto p-6 space-y-3 min-h-[160px]">
              {history.length === 0 && (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 bg-medical-light rounded-full flex items-center justify-center mx-auto">
                    <Sparkles size={28} className="text-medical" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-700">Hi {user.name.split(' ')[0]}!</p>
                    <p className="text-sm text-gray-400 mt-1">Ask me about your vitals, medications, appointments, or say "navigate to reports".</p>
                  </div>
                  {/* Quick suggestions */}
                  <div className="flex flex-wrap gap-2 justify-center pt-2">
                    {["My blood pressure", "Pending medications", "Next appointment", "Open emergency"].map(s => (
                      <button
                        key={s}
                        onClick={() => processQuery(s)}
                        className="text-xs bg-gray-50 hover:bg-medical-light hover:text-medical border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full transition-all font-medium flex items-center gap-1"
                      >
                        {s} <ChevronRight size={12} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {history.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'ai' && (
                    <div className="w-7 h-7 bg-medical rounded-full flex items-center justify-center mr-2 shrink-0 mt-1">
                      <Sparkles size={14} className="text-white" />
                    </div>
                  )}
                  <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-medical text-white rounded-br-md'
                      : 'bg-gray-50 text-gray-800 border border-gray-100 rounded-bl-md'
                  }`}>
                    {msg.text}
                  </div>
                  {msg.role === 'user' && (
                    <img src={user.profilePic} alt={user.name} className="w-7 h-7 rounded-full object-cover ml-2 shrink-0 mt-1 border border-medical/20" />
                  )}
                </div>
              ))}

              {phase === 'thinking' && (
                <div className="flex justify-start">
                  <div className="w-7 h-7 bg-medical rounded-full flex items-center justify-center mr-2 shrink-0">
                    <Sparkles size={14} className="text-white" />
                  </div>
                  <div className="bg-gray-50 border border-gray-100 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1 items-center">
                    {[0, 1, 2].map(i => (
                      <motion.div key={i} className="w-2 h-2 bg-medical rounded-full"
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={historyEndRef} />
            </div>

            {/* Wave visualizer */}
            {(phase === 'listening' || phase === 'speaking') && (
              <div className="flex justify-center py-2 border-t border-gray-50">
                <WaveBars />
              </div>
            )}

            {/* Bottom controls */}
            <div className="p-4 border-t border-gray-100 shrink-0">
              {/* Text input */}
              <form onSubmit={handleTextSubmit} className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  placeholder="Type a question..."
                  className="flex-1 p-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-medical/20 transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="bg-medical text-white px-4 rounded-2xl font-bold text-sm disabled:opacity-40 hover:bg-medical-dark transition-all"
                >
                  Send
                </button>
              </form>

              {/* Mic button */}
              <div className="flex flex-col items-center gap-2">
                {speechSupported ? (
                  <>
                    <motion.button
                      whileTap={{ scale: 0.93 }}
                      onClick={phase === 'listening' ? stopListening : startListening}
                      disabled={phase === 'thinking' || phase === 'speaking'}
                      className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all disabled:opacity-50 ${
                        phase === 'listening'
                          ? 'bg-danger text-white shadow-danger/30 animate-pulse'
                          : 'bg-medical text-white shadow-medical/30'
                      }`}
                    >
                      {phase === 'listening' ? <MicOff size={26} /> : <Mic size={26} />}
                    </motion.button>
                    <p className="text-[10px] text-gray-400 font-medium">
                      {phase === 'listening' ? 'Tap to stop' : 'Tap to speak'}
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-orange-500 font-medium text-center">
                    Voice input not supported in this browser. Use text above.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
