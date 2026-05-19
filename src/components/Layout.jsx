import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, AlertCircle, HeartPulse, FileText, Pill, 
  CalendarClock, MapPin, Activity, Users, User, 
  Mic, WifiOff, Bell, ChevronRight, X, Heart, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import VoiceAssistant from './VoiceAssistant';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/emergency', label: 'SOS', icon: AlertCircle, emergency: true },
  { path: '/my-health', label: 'My Health', icon: HeartPulse },
  { path: '/reports-ai', label: 'Reports AI', icon: FileText },
  { path: '/prescriptions', label: 'Meds', icon: Pill },
  { path: '/appointments', label: 'Visits', icon: CalendarClock },
  { path: '/tracking', label: 'Track', icon: MapPin },
  { path: '/recovery', label: 'Recovery', icon: Activity },
  { path: '/family', label: 'Family', icon: Users },
  { path: '/profile', label: 'Profile', icon: User },
];

export default function Layout({ children }) {
  const location = useLocation();
  const { isElderMode, user, notifications, vitals } = useAppStore();
  const [isOnline, setIsOnline] = useState(window.navigator.onLine);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className={`min-h-screen bg-gray-50 flex flex-col ${isElderMode ? 'text-lg' : 'text-base'}`}>
      {/* Top Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-[100] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-medical text-white p-2 rounded-xl group-hover:scale-110 transition-transform">
              <HeartPulse size={24} />
            </div>
            <span className="font-black text-xl text-gray-800 hidden sm:block tracking-tight">
              MediCare <span className="text-medical">Companion</span>
            </span>
          </Link>
          
          <div className="flex items-center gap-3">
            {!isOnline && (
              <div className="flex items-center gap-1.5 px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-[10px] font-black uppercase border border-orange-200">
                <WifiOff size={12} />
                <span>Offline</span>
              </div>
            )}
            
            {/* Real-time Vitals Ticker */}
            <div className="hidden lg:flex items-center gap-4 bg-gray-50 px-4 py-1.5 rounded-2xl border border-gray-100 mr-4">
              <div className="flex items-center gap-1.5">
                <Heart size={14} className="text-danger animate-pulse" />
                <span className="text-xs font-bold text-gray-600">{vitals.bloodPressure}</span>
              </div>
              <div className="w-px h-4 bg-gray-200"></div>
              <div className="flex items-center gap-1.5">
                <Activity size={14} className="text-blue-500" />
                <span className="text-xs font-bold text-gray-600">{vitals.bloodSugar} mg/dL</span>
              </div>
            </div>

            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2.5 rounded-xl bg-gray-50 text-gray-500 hover:text-medical transition-all relative"
            >
              <Bell size={20} />
              {notifications.length > 0 && (
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-danger rounded-full border-2 border-white"></span>
              )}
            </button>

            <button 
              onClick={() => setShowAIChat(true)}
              className="p-2.5 rounded-xl bg-medical-light text-medical hover:bg-medical/20 transition-all"
            >
              <Mic size={20} />
            </button>

            <Link to="/profile" className="w-10 h-10 rounded-xl bg-gray-200 overflow-hidden border-2 border-medical/20 hover:border-medical transition-all shadow-sm">
              <img src={user.profilePic} alt="Profile" className="w-full h-full object-cover" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 pb-28 md:pb-8 md:pl-72">
        {children}
      </main>

      {/* Navigation: Desktop Sidebar */}
      <aside className="hidden md:flex flex-col fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-gray-100 p-4 overflow-y-auto custom-scrollbar z-50">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            if (item.emergency) {
              return (
                <Link key={item.path} to={item.path} className="flex items-center gap-3 p-3.5 rounded-2xl bg-danger-light text-danger font-black hover:bg-danger/20 transition-all mt-4 mb-4 shadow-sm shadow-danger/5">
                  <Icon size={24} />
                  <span>{item.label} Center</span>
                </Link>
              );
            }

            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex items-center gap-3 p-3 rounded-2xl transition-all group ${
                  isActive 
                  ? 'bg-medical text-white font-bold shadow-lg shadow-medical/20' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <div className={`${isActive ? 'text-white' : 'text-gray-400 group-hover:text-medical'} transition-colors`}>
                  <Icon size={20} />
                </div>
                <span>{item.label}</span>
                {isActive && <ChevronRight size={16} className="ml-auto opacity-50" />}
              </Link>
            );
          })}
        </div>
        
        {/* Proactive AI Insight Sidebar */}
        <div className="mt-auto pt-8">
          <div className="bg-medical-light/30 rounded-3xl p-4 border border-medical-light">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={16} className="text-medical" />
              <span className="text-[10px] font-black text-medical uppercase tracking-widest">AI Daily Insight</span>
            </div>
            <p className="text-[11px] text-medical-dark leading-relaxed font-medium">
              Sarah, your activity is up 12% this week. Walking 5 more mins today will hit your target!
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 pb-safe z-[100] md:hidden shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
        <div className="flex items-center justify-around px-2 py-3">
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            if (item.emergency) {
              return (
                <Link key={item.path} to={item.path} className="flex flex-col items-center justify-center -mt-10 relative">
                  <div className="bg-danger text-white p-4 rounded-full shadow-xl border-4 border-white animate-pulse">
                    <Icon size={28} />
                  </div>
                </Link>
              );
            }

            return (
              <Link key={item.path} to={item.path} className={`flex flex-col items-center justify-center min-w-[4.5rem] transition-all ${isActive ? 'text-medical scale-110' : 'text-gray-400'}`}>
                <Icon size={24} />
                <span className="text-[10px] font-bold mt-1 tracking-tighter">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Notification Drawer */}
      <AnimatePresence>
        {showNotifications && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowNotifications(false)}
              className="fixed inset-0 z-[150] bg-black/20 backdrop-blur-[2px]"
            />
            <motion.div 
              initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 300, opacity: 0 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white z-[200] shadow-2xl p-6 border-l border-gray-100"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-black text-xl text-gray-800">Notifications</h3>
                <button onClick={() => setShowNotifications(false)} className="p-2 hover:bg-gray-100 rounded-full"><X size={20} /></button>
              </div>
              <div className="space-y-4">
                {notifications.map(n => (
                  <div key={n.id} className="p-4 rounded-2xl bg-gray-50 border border-gray-100 relative group">
                    <div className="flex gap-3">
                      <div className={`p-2 rounded-lg shrink-0 ${n.type === 'pill' ? 'bg-medical-light text-medical' : 'bg-orange-50 text-orange-600'}`}>
                        {n.type === 'pill' ? <Pill size={16} /> : <FileText size={16} />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-gray-800 leading-snug">{n.text}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <img
                            src={user.profilePic}
                            alt={user.name}
                            className="w-4 h-4 rounded-full object-cover border border-gray-200"
                          />
                          <span className="text-[10px] text-gray-400">{user.name} • {n.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Voice Assistant */}
      <VoiceAssistant isOpen={showAIChat} onClose={() => setShowAIChat(false)} />
    </div>
  );
}
