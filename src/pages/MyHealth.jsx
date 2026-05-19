import React from 'react';
import { Heart, Activity, Droplets, Moon, Utensils } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAppStore } from '../store/useAppStore';

const data = [
  { name: 'Mon', bp: 120, sugar: 110 },
  { name: 'Tue', bp: 118, sugar: 105 },
  { name: 'Wed', bp: 122, sugar: 115 },
  { name: 'Thu', bp: 119, sugar: 108 },
  { name: 'Fri', bp: 121, sugar: 112 },
  { name: 'Sat', bp: 115, sugar: 98 },
  { name: 'Sun', bp: 117, sugar: 102 },
];

export default function MyHealth() {
  const { vitals } = useAppStore();

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-3xl mx-auto md:ml-64">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">My Health</h1>
          <p className="text-gray-500 mt-1">Track your vitals and daily habits</p>
        </div>
      </div>

      {/* Vitals Overview */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card p-5 border-l-4 border-danger shadow-sm">
          <div className="flex items-center gap-2 text-danger mb-3">
            <Heart size={20} className="animate-pulse" />
            <span className="font-bold text-sm uppercase tracking-wider">Blood Pressure</span>
          </div>
          <div className="text-3xl font-black text-gray-800">{vitals.bloodPressure}</div>
          <p className="text-[10px] text-gray-400 mt-2 font-medium">
            <span className="text-green-500 font-bold">● Normal</span> • Last checked {vitals.lastChecked}
          </p>
        </div>
        
        <div className="card p-5 border-l-4 border-blue-500 shadow-sm">
          <div className="flex items-center gap-2 text-blue-500 mb-3">
            <Droplets size={20} />
            <span className="font-bold text-sm uppercase tracking-wider">Blood Sugar</span>
          </div>
          <div className="text-3xl font-black text-gray-800">{vitals.bloodSugar} <span className="text-sm font-normal text-gray-400">mg/dL</span></div>
          <p className="text-[10px] text-gray-400 mt-2 font-medium">
            <span className="text-blue-500 font-bold">● Fasting</span> • Synced from Report
          </p>
        </div>
      </div>


      {/* Chart Section */}
      <div className="card p-4 h-72">
        <h3 className="font-bold text-gray-800 mb-4">Weekly Trends</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
            <Line type="monotone" dataKey="bp" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Systolic BP" />
            <Line type="monotone" dataKey="sugar" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Blood Sugar" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Daily Habits */}
      <div>
        <h3 className="font-bold text-lg text-gray-800 mb-3">Daily Habits</h3>
        <div className="space-y-3">
          <div className="card p-4 flex items-center gap-4">
            <div className="bg-blue-50 p-3 rounded-xl">
              <Droplets size={24} className="text-blue-500" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800">Water Intake</h4>
              <p className="text-sm text-gray-500">4 / 8 glasses</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '50%' }}></div>
              </div>
            </div>
            <button className="p-2 border-2 border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50">
              +
            </button>
          </div>

          <div className="card p-4 flex items-center gap-4">
            <div className="bg-indigo-50 p-3 rounded-xl">
              <Moon size={24} className="text-indigo-500" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800">Sleep</h4>
              <p className="text-sm text-gray-500">7h 20m last night</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
