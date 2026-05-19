import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, HeartPulse, FileText, Pill, CalendarClock, MapPin, Activity, Bell } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function Home() {
  const { user } = useAppStore();

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-3xl mx-auto md:ml-64">
      {/* Welcome Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Hello, {user.name} 👋</h1>
          <p className="text-gray-500 mt-1">How are you feeling today?</p>
        </div>
        <button className="p-2 bg-white rounded-full shadow-sm border border-gray-100 relative">
          <Bell size={24} className="text-gray-600" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full border-2 border-white"></span>
        </button>
      </div>

      {/* Emergency Quick Action */}
      <motion.div 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full"
      >
        <Link to="/emergency" className="block w-full bg-gradient-to-r from-danger to-danger-dark rounded-2xl p-6 text-white shadow-lg shadow-danger/30 relative overflow-hidden">
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <AlertCircle /> Emergency Help
              </h2>
              <p className="mt-2 text-danger-light text-sm">Tap for SOS, Ambulance, or First Aid</p>
            </div>
            <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm animate-pulse">
              <AlertCircle size={32} />
            </div>
          </div>
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        </Link>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card p-4 flex flex-col items-center justify-center text-center">
          <HeartPulse size={32} className="text-medical mb-2" />
          <span className="text-2xl font-bold text-gray-800">120/80</span>
          <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Blood Pressure</span>
        </div>
        <div className="card p-4 flex flex-col items-center justify-center text-center">
          <Activity size={32} className="text-green-500 mb-2" />
          <span className="text-2xl font-bold text-gray-800">98</span>
          <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Oxygen %</span>
        </div>
      </div>

      {/* Mobile App Download Section */}
      <div className="bg-medical rounded-3xl p-6 text-white shadow-xl shadow-medical/20 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-white/20 px-2 py-0.5 rounded">Native Mobile App</span>
              <h3 className="text-xl font-black mt-2">Install on your Phone</h3>
              <p className="text-xs text-medical-light mt-1 max-w-[200px]">Get real-time alerts and offline access directly on your home screen.</p>
            </div>
            <div className="bg-white p-2 rounded-2xl shadow-xl">
              <div className="w-16 h-16 bg-gray-100 flex items-center justify-center rounded-lg border-2 border-dashed border-gray-300">
                <Activity size={32} className="text-medical opacity-30" />
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3 mt-6">
            <button 
              onClick={() => {
                alert("To install: \n1. Open in Chrome/Safari\n2. Tap 'Add to Home Screen'\n\nThis creates a permanent, high-performance app on your phone!");
              }}
              className="bg-white text-medical p-3 rounded-2xl font-bold text-xs shadow-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
            >
              <Activity size={14} /> One-Tap Install
            </button>
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 flex flex-col justify-center">
              <h4 className="font-bold text-[8px] uppercase opacity-60">Status</h4>
              <p className="text-[10px] font-bold">Ready for Mobile</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 -mr-4 -mb-4">
          <Activity size={120} />
        </div>
      </div>

      {/* Upcoming Reminders */}


      <div className="space-y-4">
        <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
          <CalendarClock className="text-medical" /> Upcoming
        </h3>
        
        <div className="card p-4 flex items-center gap-4">
          <div className="bg-blue-50 p-3 rounded-xl">
            <Pill size={24} className="text-blue-500" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-800">Metformin (500mg)</h4>
            <p className="text-sm text-gray-500">After Lunch • 2:00 PM</p>
          </div>
          <button className="btn-primary py-2 px-4 text-sm">Take</button>
        </div>

        <div className="card p-4 flex items-center gap-4">
          <div className="bg-purple-50 p-3 rounded-xl">
            <CalendarClock size={24} className="text-purple-500" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-800">Dr. Sharma (Cardio)</h4>
            <p className="text-sm text-gray-500">Tomorrow • 10:30 AM</p>
          </div>
          <Link to="/appointments" className="btn-outline py-2 px-4 text-sm bg-white">View</Link>
        </div>
      </div>

      {/* Explore Tools */}
      <div className="space-y-4 pt-2">
        <h3 className="font-bold text-lg text-gray-800">Tools for You</h3>
        <div className="grid grid-cols-2 gap-4">
          <Link to="/reports-ai" className="card p-4 flex flex-col gap-2 hover:bg-medical-light/30 transition-colors">
            <div className="bg-indigo-50 w-10 h-10 rounded-lg flex items-center justify-center">
              <FileText size={20} className="text-indigo-500" />
            </div>
            <span className="font-semibold text-gray-800">Analyze Report</span>
          </Link>
          <Link to="/tracking" className="card p-4 flex flex-col gap-2 hover:bg-medical-light/30 transition-colors">
            <div className="bg-orange-50 w-10 h-10 rounded-lg flex items-center justify-center">
              <MapPin size={20} className="text-orange-500" />
            </div>
            <span className="font-semibold text-gray-800">Live Tracker</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
