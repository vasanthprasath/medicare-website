import React from 'react';
import { motion } from 'framer-motion';
import { 
  Dumbbell, Play, Timer, Sparkles, 
  Calendar, CheckCircle2, ChevronRight, 
  Flame, Award, Coffee
} from 'lucide-react';

export default function Recovery() {
  const exercises = [
    { id: 1, name: 'Joint Mobility', duration: '10 min', intensity: 'Low', status: 'completed', img: '/yoga.png' },
    { id: 2, name: 'Breath Control', duration: '5 min', intensity: 'Very Low', status: 'todo', img: '/breath.png' },
    { id: 3, name: 'Light Walk', duration: '15 min', intensity: 'Medium', status: 'todo', img: '/walk.png' },
  ];

  const milestones = [
    { day: 'Mon', status: 'done' },
    { day: 'Tue', status: 'done' },
    { day: 'Wed', status: 'active' },
    { day: 'Thu', status: 'pending' },
    { day: 'Fri', status: 'pending' },
    { day: 'Sat', status: 'pending' },
    { day: 'Sun', status: 'pending' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto md:ml-64 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">Recovery & Wellness</h1>
          <p className="text-gray-500 mt-1">Your personalized post-treatment guide</p>
        </div>
        <div className="bg-orange-50 text-orange-600 px-4 py-2 rounded-2xl border border-orange-100 flex items-center gap-2">
          <Flame size={18} />
          <span className="text-xs font-black uppercase tracking-widest">3 Day Streak!</span>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="card p-8 bg-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Award size={120} className="text-medical" />
        </div>
        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-black text-gray-800 mb-2">65% <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Recovered</span></h2>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">You've completed 12 of 18 recovery milestones. You're expected to reach full recovery by <strong>Oct 15</strong>.</p>
            <div className="mt-6 flex items-center gap-2">
              {milestones.map((m, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
                  <div className={`w-full h-2 rounded-full ${
                    m.status === 'done' ? 'bg-medical' : 
                    m.status === 'active' ? 'bg-medical animate-pulse shadow-[0_0_10px_rgba(30,167,175,0.4)]' : 
                    'bg-gray-100'
                  }`} />
                  <span className={`text-[8px] font-black uppercase ${m.status === 'active' ? 'text-medical' : 'text-gray-300'}`}>{m.day}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 rounded-[2rem] p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-indigo-100 text-indigo-600 p-2.5 rounded-xl"><Coffee size={20} /></div>
              <h3 className="font-bold text-gray-800">Mindful Tip</h3>
            </div>
            <p className="text-xs text-gray-600 italic leading-relaxed">"Rest is not idleness, and to lie sometimes on the grass under trees... is by no means a waste of time."</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-gray-800 flex items-center gap-2">
            <Dumbbell size={20} className="text-medical" /> Daily Exercises
          </h3>
          <button className="text-[10px] font-black text-medical uppercase tracking-widest hover:underline">View All</button>
        </div>

        <div className="grid gap-3">
          {exercises.map((ex) => (
            <div key={ex.id} className={`card p-4 flex items-center gap-4 hover:shadow-md transition-all ${ex.status === 'completed' ? 'opacity-60 grayscale-[0.5]' : ''}`}>
              <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center shrink-0">
                <Play size={24} className="text-medical ml-1" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800">{ex.name}</h4>
                <div className="flex items-center gap-3 mt-1 text-[10px] font-bold text-gray-400 uppercase">
                  <span className="flex items-center gap-1"><Timer size={10} /> {ex.duration}</span>
                  <span className="flex items-center gap-1"><Flame size={10} /> {ex.intensity}</span>
                </div>
              </div>
              {ex.status === 'completed' ? (
                <div className="text-green-500 bg-green-50 p-2 rounded-full"><CheckCircle2 size={24} /></div>
              ) : (
                <button className="bg-medical text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-medical/20">Start</button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* AI Personalized Plan */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 -mr-8 -mt-8">
          <Sparkles size={160} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-black mb-2">Smart Recovery Plan</h3>
            <p className="text-indigo-100 text-sm opacity-80 leading-relaxed">Based on your recent Blood Pressure trends, we've adjusted your mobility intensity for today.</p>
          </div>
          <button className="bg-white text-indigo-700 px-8 py-4 rounded-2xl font-black text-sm shadow-xl hover:scale-105 transition-all flex items-center gap-2">
            View AI Update <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
