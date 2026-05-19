import React from 'react';
import { Calendar as CalendarIcon, Clock, Video, MapPin, User, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function Appointments() {
  const { connections } = useAppStore();
  const doctorConn = connections.find(c => c.type === 'doctor') || {};
  const doctorPic = doctorConn.pic || '/doctor-avatar.png';
  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-3xl mx-auto md:ml-64">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Appointments</h1>
          <p className="text-gray-500 mt-1">Manage doctor visits and queue status</p>
        </div>
        <button className="bg-medical text-white p-3 rounded-full hover:bg-medical-dark transition-colors shadow-sm">
          <CalendarIcon size={24} />
        </button>
      </div>

      {/* Live Queue Status */}
      <div className="bg-white border-2 border-medical rounded-2xl p-5 shadow-lg shadow-medical/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-medical text-white px-3 py-1 rounded-bl-xl text-xs font-bold uppercase tracking-wider">
          Happening Now
        </div>
        <h3 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
          <Clock className="text-medical animate-pulse" /> Live Clinic Queue
        </h3>
        
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden border-2 border-gray-100 shrink-0">
            <img src={doctorPic} alt="Doctor" className="w-full h-full object-cover" />
          </div>

          <div>
            <h4 className="font-bold text-gray-800 text-lg">Dr. R. Sharma</h4>
            <p className="text-sm text-gray-500">Cardiologist • Apollo City Center</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center mb-6">
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
            <p className="text-xs text-gray-500 font-semibold uppercase mb-1">Current</p>
            <p className="text-2xl font-bold text-gray-800">14</p>
          </div>
          <div className="bg-medical-light border border-medical/30 p-3 rounded-xl">
            <p className="text-xs text-medical-dark font-semibold uppercase mb-1">Your Token</p>
            <p className="text-2xl font-bold text-medical">18</p>
          </div>
          <div className="bg-orange-50 p-3 rounded-xl border border-orange-100">
            <p className="text-xs text-orange-600 font-semibold uppercase mb-1">Est. Wait</p>
            <p className="text-xl font-bold text-orange-600 mt-1">45m</p>
          </div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div className="bg-medical h-2 rounded-full transition-all duration-1000" style={{ width: '75%' }}></div>
        </div>
        <p className="text-center text-sm text-gray-600">Please start moving to the clinic in 15 minutes.</p>
      </div>

      {/* Upcoming Appointments */}
      <h3 className="font-bold text-lg text-gray-800 mt-8 mb-4">Upcoming Visits</h3>
      
      <div className="space-y-4">
        <div className="card p-4 flex gap-4 border-l-4 border-purple-500">
          <div className="flex flex-col items-center justify-center bg-purple-50 rounded-xl px-4 py-2 min-w-[4rem]">
            <span className="text-xs text-purple-600 font-bold uppercase">Oct</span>
            <span className="text-2xl font-black text-purple-700">12</span>
          </div>
          
          <div className="flex-1 flex flex-col justify-center">
            <h4 className="font-bold text-gray-800 text-lg">Dr. Anita Desai</h4>
            <p className="text-sm text-gray-500">Endocrinologist</p>
            <div className="flex items-center gap-2 mt-2 text-xs text-gray-600 font-medium">
              <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md"><Clock size={12}/> 10:30 AM</span>
              <span className="flex items-center gap-1 bg-blue-50 text-blue-600 px-2 py-1 rounded-md"><Video size={12}/> Video Call</span>
            </div>
          </div>
          
          <div className="flex items-center">
            <ChevronRight className="text-gray-400" />
          </div>
        </div>

        <div className="card p-4 flex gap-4 border-l-4 border-gray-300 opacity-75">
          <div className="flex flex-col items-center justify-center bg-gray-100 rounded-xl px-4 py-2 min-w-[4rem]">
            <span className="text-xs text-gray-500 font-bold uppercase">Nov</span>
            <span className="text-2xl font-black text-gray-600">05</span>
          </div>
          
          <div className="flex-1 flex flex-col justify-center">
            <h4 className="font-bold text-gray-800 text-lg">Eye Checkup</h4>
            <p className="text-sm text-gray-500">Vision Care Clinic</p>
            <div className="flex items-center gap-2 mt-2 text-xs text-gray-600 font-medium">
              <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md"><Clock size={12}/> 04:00 PM</span>
              <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md"><MapPin size={12}/> Clinic</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
