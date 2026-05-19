import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Shield, Phone, MessageSquare, Video, Clock, Share2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function Family() {
  const { connections, user } = useAppStore();
  const caregivers = connections.filter(c => c.type === 'caretaker' || c.type === 'friend');

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto md:ml-64 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Family & Caregivers</h1>
          <p className="text-gray-500 mt-1">Your dedicated support network</p>
        </div>
        <button className="btn-primary flex items-center gap-2 py-2.5 shadow-lg shadow-medical/20">
          <Share2 size={18} /> Invite Member
        </button>
      </div>

      {/* Emergency Contact Highlight */}
      <div className="bg-gradient-to-r from-danger to-red-600 rounded-3xl p-6 text-white shadow-xl shadow-danger/20 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center border-4 border-white/30 shrink-0">
            <Shield size={32} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-xl font-bold mb-1">Primary Emergency Contact</h2>
            <p className="text-red-100 text-sm">David Johnson is notified instantly during SOS events.</p>
          </div>
          <button className="bg-white text-danger px-6 py-3 rounded-2xl font-bold text-sm shadow-xl hover:bg-gray-50 transition-all flex items-center gap-2">
            <Phone size={18} /> Call David
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <Users size={20} className="text-medical" /> Active Caregivers
          </h3>
          <div className="space-y-3">
            {caregivers.map((member) => (
              <div key={member.id} className="card p-4 flex items-center gap-4 hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-2xl bg-gray-100 overflow-hidden border border-gray-100 shrink-0">
                  <img src={member.pic} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800">{member.name}</h4>
                  <p className="text-[10px] font-black text-medical uppercase">{member.type}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-gray-50 text-gray-400 hover:text-medical rounded-xl"><MessageSquare size={18} /></button>
                  <button className="p-2 bg-gray-50 text-gray-400 hover:text-medical rounded-xl"><Video size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <Heart size={20} className="text-danger" /> Permissions & Logs
          </h3>
          <div className="card divide-y divide-gray-50">
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Live Location Sharing</h4>
                  <p className="text-[10px] text-gray-500">Shared with 2 contacts during SOS</p>
                </div>
                <span className="px-2 py-0.5 bg-green-100 text-green-600 text-[10px] font-bold rounded">ACTIVE</span>
              </div>
              <div className="flex gap-1.5 overflow-x-auto pt-2">
                <div className="w-8 h-8 rounded-full border-2 border-white shadow-sm overflow-hidden shrink-0"><img src={user.profilePic} alt={user.name} className="w-full h-full object-cover" /></div>
                <div className="w-8 h-8 rounded-full border-2 border-white shadow-sm overflow-hidden shrink-0 bg-gray-200"></div>
              </div>
            </div>

            <div className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Health Data Consent</h4>
                  <p className="text-[10px] text-gray-500">Dr. Sharma can view Report History</p>
                </div>
                <button className="text-medical font-bold text-[10px] hover:underline">REVOKE</button>
              </div>
            </div>

            <div className="p-4 bg-gray-50/50">
              <h4 className="font-bold text-[10px] text-gray-400 uppercase mb-3 flex items-center gap-1">
                <Clock size={12} /> Recent Activity
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[10px] text-gray-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                  <span>David checked your Heart Rate at 10:15 AM</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-gray-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                  <span>Dr. Sharma viewed your Glucose Report</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
