import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, Heart, TrendingUp, TrendingDown, 
  Clock, Zap, Footprints, Droplets, Target, Info
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function Tracking() {
  const { vitals } = useAppStore();

  const metrics = [
    { 
      id: 1, 
      label: 'Heart Rate', 
      value: '72', 
      unit: 'BPM', 
      status: 'stable', 
      icon: Heart, 
      color: 'text-danger', 
      bg: 'bg-red-50',
      trend: 'up'
    },
    { 
      id: 2, 
      label: 'Steps', 
      value: '4,281', 
      unit: '/ 6,000', 
      status: 'active', 
      icon: Footprints, 
      color: 'text-medical', 
      bg: 'bg-medical-light',
      trend: 'up'
    },
    { 
      id: 3, 
      label: 'Sleep', 
      value: '7.5', 
      unit: 'hrs', 
      status: 'good', 
      icon: Clock, 
      color: 'text-indigo-600', 
      bg: 'bg-indigo-50',
      trend: 'stable'
    },
    { 
      id: 4, 
      label: 'Calories', 
      value: '1,420', 
      unit: 'kcal', 
      status: 'on track', 
      icon: Zap, 
      color: 'text-orange-500', 
      bg: 'bg-orange-50',
      trend: 'down'
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto md:ml-64 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">Live Health Tracker</h1>
          <p className="text-gray-500 mt-1">Real-time biometric monitoring</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">Connected: Apple Watch</span>
        </div>
      </div>

      {/* Main Graph Card (Simulated) */}
      <div className="card p-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white border-none shadow-2xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-gray-400 text-xs font-black uppercase tracking-[0.2em]">Weekly Activity</h3>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-4xl font-black">28,490</span>
              <span className="text-gray-400 text-sm font-bold uppercase">Total Steps</span>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold">WEEK</span>
            <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold opacity-50">MONTH</span>
          </div>
        </div>

        {/* Mock Chart Visualization */}
        <div className="h-48 flex items-end justify-between gap-2 px-2">
          {[40, 65, 45, 90, 75, 55, 80].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 1, delay: i * 0.1 }}
                className={`w-full rounded-t-xl transition-all duration-300 relative ${
                  i === 3 ? 'bg-medical' : 'bg-white/20 group-hover:bg-white/40'
                }`}
              >
                {i === 3 && (
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-gray-900 text-[10px] font-black px-2 py-1 rounded shadow-xl">
                    Peak
                  </div>
                )}
              </motion.div>
              <span className="text-[10px] font-black opacity-40">MTWTFSS"[i]</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <motion.div 
              key={m.id}
              whileHover={{ y: -5 }}
              className="card p-5 bg-white hover:shadow-xl transition-all border-b-4 border-b-transparent hover:border-b-medical"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${m.bg} ${m.color} p-3 rounded-2xl`}>
                  <Icon size={24} />
                </div>
                <div className={`flex items-center gap-1 ${m.trend === 'up' ? 'text-green-500' : 'text-gray-400'} text-[10px] font-black`}>
                  {m.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {m.trend === 'up' ? '+12%' : m.trend === 'down' ? '-4%' : '0%'}
                </div>
              </div>
              <div>
                <h4 className="text-gray-500 text-[10px] font-black uppercase tracking-widest">{m.label}</h4>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl font-black text-gray-800">{m.value}</span>
                  <span className="text-xs font-bold text-gray-400">{m.unit}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6 bg-medical text-white shadow-xl shadow-medical/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 p-3 rounded-2xl"><Target size={24} /></div>
            <h3 className="font-black text-xl">Daily Target</h3>
          </div>
          <p className="text-medical-light text-sm mb-6 leading-relaxed">You are <strong>1,719 steps</strong> away from your goal. A 15-minute evening walk will complete it!</p>
          <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
            <div className="flex justify-between text-[10px] font-black uppercase mb-2">
              <span>Progress</span>
              <span>71%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div className="bg-white h-2 rounded-full" style={{ width: '71%' }}></div>
            </div>
          </div>
        </div>

        <div className="card p-6 flex flex-col justify-center gap-4 bg-gray-50 border-gray-100">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 text-blue-600 p-3 rounded-2xl"><Droplets size={24} /></div>
            <div>
              <h4 className="font-bold text-gray-800">Hydration Alert</h4>
              <p className="text-xs text-gray-500 mt-1">Last water intake: 3 hours ago. Consider having a glass now.</p>
              <button className="mt-3 text-xs font-black text-medical hover:underline flex items-center gap-1 uppercase tracking-widest">
                Log Water <ChevronRight size={12} />
              </button>
            </div>
          </div>
          <div className="h-px bg-gray-200"></div>
          <div className="flex items-start gap-4">
            <div className="bg-indigo-100 text-indigo-600 p-3 rounded-2xl"><Info size={24} /></div>
            <div>
              <h4 className="font-bold text-gray-800">Smart Insight</h4>
              <p className="text-xs text-gray-500 mt-1">Your resting heart rate is 5% lower this week. Your cardiovascular health is improving!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChevronRight({ className, size = 20 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
  );
}
