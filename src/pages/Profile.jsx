import React, { useRef, useState } from 'react';
import { 
  User, Settings, FileText, Bell, HelpCircle, LogOut, 
  Languages, Camera, Share2, Users, Stethoscope, 
  UserPlus, ShieldCheck, Heart, Trash2, Edit3, Check, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';

export default function Profile() {
  const { 
    user, isElderMode, toggleElderMode, language, 
    setLanguage, setProfilePic, updateUser,
    connections, addConnection, removeConnection 
  } = useAppStore();
  
  const [activeTab, setActiveTab] = useState('profile'); // 'profile', 'connections', 'settings'
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ ...user });
  const [isSharing, setIsSharing] = useState(false);
  const [newConnName, setNewConnName] = useState('');
  const [newConnType, setNewConnType] = useState('friend');
  
  const fileInputRef = useRef(null);

  const handleAvatarClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    updateUser(editForm);
    setIsEditing(false);
  };

  const handleAddConnection = (e) => {
    e.preventDefault();
    if (!newConnName) return;
    
    addConnection({
      id: Date.now(),
      name: newConnName,
      type: newConnType,
      dept: newConnType === 'doctor' ? 'General Physician' : 'Personal',
      pic: newConnType === 'doctor' ? '/doctor-avatar.png' : '/user-avatar.png'
    });
    setNewConnName('');
  };

  const shareProfile = () => {
    setIsSharing(true);
    setTimeout(() => setIsSharing(false), 2000);
    // Simulate copying to clipboard
    navigator.clipboard.writeText(`Health Profile: ${user.name}, Age: ${user.age}, Blood: ${user.bloodGroup}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto md:ml-64 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">My Account</h1>
          <p className="text-gray-500 mt-1">Manage your health identity and network</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={shareProfile}
            className="btn-outline flex items-center gap-2 py-2 px-4 bg-white text-sm"
          >
            {isSharing ? <Check size={18} className="text-green-500" /> : <Share2 size={18} />}
            {isSharing ? 'Copied!' : 'Share Profile'}
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-gray-200">
        {[
          { id: 'profile', label: 'Identity', icon: User },
          { id: 'connections', label: 'Network', icon: Users },
          { id: 'settings', label: 'Settings', icon: Settings },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-bold border-b-2 transition-colors ${
              activeTab === tab.id 
              ? 'border-medical text-medical' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'profile' && (
          <motion.div 
            key="profile"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-6"
          >
            {/* User Info Card */}
            <div className="card p-8 bg-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                <ShieldCheck size={120} className="text-medical" />
              </div>
              
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
                <div 
                  onClick={handleAvatarClick}
                  className="w-32 h-32 rounded-3xl bg-gray-100 overflow-hidden border-4 border-medical-light shrink-0 relative group cursor-pointer shadow-lg"
                >
                  <img src={user.profilePic} alt="Profile" className="w-full h-full object-cover group-hover:opacity-75 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30 backdrop-blur-[2px]">
                    <Camera size={32} className="text-white" />
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                    accept="image/*"
                  />
                </div>

                <div className="flex-1 text-center md:text-left space-y-4">
                  {isEditing ? (
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Full Name</label>
                        <input 
                          type="text" 
                          value={editForm.name} 
                          onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                          className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-medical/20 outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Age</label>
                        <input 
                          type="number" 
                          value={editForm.age} 
                          onChange={(e) => setEditForm({...editForm, age: e.target.value})}
                          className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-medical/20 outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Blood Group</label>
                        <select 
                          value={editForm.bloodGroup} 
                          onChange={(e) => setEditForm({...editForm, bloodGroup: e.target.value})}
                          className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-medical/20 outline-none"
                        >
                          {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                        </select>
                      </div>
                      <div className="flex items-end gap-2">
                        <button onClick={handleSaveProfile} className="btn-primary flex-1 py-2 text-sm flex items-center justify-center gap-1">
                          <Check size={16} /> Save
                        </button>
                        <button onClick={() => setIsEditing(false)} className="btn-outline flex-1 py-2 text-sm flex items-center justify-center gap-1 bg-white">
                          <X size={16} /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-center md:justify-start gap-3">
                        <h2 className="text-3xl font-black text-gray-800">{user.name}</h2>
                        <button onClick={() => setIsEditing(true)} className="p-1.5 text-gray-400 hover:text-medical hover:bg-medical-light rounded-lg transition-all">
                          <Edit3 size={18} />
                        </button>
                      </div>
                      <div className="flex flex-wrap justify-center md:justify-start gap-4">
                        <div className="px-4 py-2 bg-gray-50 rounded-2xl border border-gray-100">
                          <span className="block text-[10px] text-gray-400 font-bold uppercase">Age</span>
                          <span className="text-lg font-bold text-gray-700">{user.age} Years</span>
                        </div>
                        <div className="px-4 py-2 bg-danger-light/20 rounded-2xl border border-danger-light">
                          <span className="block text-[10px] text-danger/60 font-bold uppercase">Blood Group</span>
                          <span className="text-lg font-bold text-danger">{user.bloodGroup}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
                        {user.conditions.map(condition => (
                          <span key={condition} className="bg-medical-light text-medical text-[10px] font-black px-3 py-1.5 rounded-full border border-medical/10 uppercase tracking-wider">
                            {condition}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="card p-6 bg-white space-y-4">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  <ShieldCheck className="text-green-500" size={20} /> Verified Health Pass
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Your identity is verified. This profile can be shared with authorized doctors to provide instant access to your emergency records.
                </p>
                <div className="pt-2">
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="block text-[10px] text-gray-400 font-bold">UID</span>
                      <span className="text-sm font-mono font-bold">MC-4829-XJ</span>
                    </div>
                    <div className="w-12 h-12 bg-white rounded-lg p-1 border border-gray-100 shadow-sm">
                      {/* Fake QR code placeholder */}
                      <div className="w-full h-full bg-gray-800 rounded-[2px] opacity-10"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card p-6 bg-medical text-white space-y-4 shadow-xl shadow-medical/20">
                <h3 className="font-bold flex items-center gap-2">
                  <Heart className="text-white" size={20} /> Caregiver Access
                </h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  David Johnson (Caretaker) has active consent to view your live tracking and medication schedule.
                </p>
                <button className="w-full py-2.5 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-bold transition-colors">
                  Manage Permissions
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'connections' && (
          <motion.div 
            key="connections"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-6"
          >
            {/* Add Connection Search */}
            <form onSubmit={handleAddConnection} className="flex gap-2">
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  placeholder="Enter name or ID to connect..."
                  value={newConnName}
                  onChange={(e) => setNewConnName(e.target.value)}
                  className="w-full p-4 pl-12 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-medical/20 outline-none shadow-sm"
                />
                <UserPlus size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
              <select 
                value={newConnType}
                onChange={(e) => setNewConnType(e.target.value)}
                className="bg-white border border-gray-200 px-4 rounded-2xl text-sm font-bold text-gray-600 outline-none"
              >
                <option value="friend">Friend</option>
                <option value="doctor">Doctor</option>
                <option value="caretaker">Caretaker</option>
              </select>
              <button type="submit" className="btn-primary px-8 rounded-2xl">
                Add
              </button>
            </form>

            <div className="grid sm:grid-cols-2 gap-4">
              {connections.map((conn) => (
                <div key={conn.id} className="card p-4 flex items-center gap-4 bg-white hover:shadow-md transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-gray-100 overflow-hidden border border-gray-100 shrink-0">
                    <img src={conn.pic} alt={conn.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-800 truncate">{conn.name}</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                        conn.type === 'doctor' ? 'bg-blue-50 text-blue-600' : 
                        conn.type === 'caretaker' ? 'bg-purple-50 text-purple-600' : 
                        'bg-orange-50 text-orange-600'
                      }`}>
                        {conn.type}
                      </span>
                      <span className="text-[10px] text-gray-400">• {conn.dept}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeConnection(conn.id)}
                    className="p-2 text-gray-300 hover:text-danger opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 text-center space-y-2">
              <Stethoscope size={32} className="mx-auto text-blue-500 mb-2" />
              <h3 className="font-bold text-gray-800">Verified Healthcare Providers</h3>
              <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
                Connect with verified medical professionals to securely share your automated daily health vitals and reports.
              </p>
            </div>
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div 
            key="settings"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-6"
          >
            <div className="card divide-y divide-gray-100 bg-white shadow-sm">
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-medical/10 p-3 rounded-2xl text-medical"><Languages size={22} /></div>
                  <div>
                    <h4 className="font-bold text-gray-800">Display Language</h4>
                    <p className="text-xs text-gray-500">Currently set to {language === 'en' ? 'English' : 'Tamil'}</p>
                  </div>
                </div>
                <select 
                  className="bg-gray-50 border border-gray-200 text-gray-800 text-sm font-bold rounded-xl p-3 outline-none focus:ring-2 focus:ring-medical/20"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option value="en">English (US)</option>
                  <option value="ta">தமிழ் (Tamil)</option>
                </select>
              </div>

              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-50 p-3 rounded-2xl text-purple-600"><Settings size={22} /></div>
                  <div>
                    <h4 className="font-bold text-gray-800">Accessibility Mode</h4>
                    <p className="text-xs text-gray-500">High contrast and larger text for seniors</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={isElderMode} onChange={toggleElderMode} />
                  <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-medical"></div>
                </label>
              </div>

              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-50 p-3 rounded-2xl text-orange-500"><Bell size={22} /></div>
                  <div>
                    <h4 className="font-bold text-gray-800">Smart Notifications</h4>
                    <p className="text-xs text-gray-500">AI-driven pill and visit reminders</p>
                  </div>
                </div>
                <div className="w-12 h-6 bg-medical rounded-full relative">
                  <div className="absolute top-[2px] right-[2px] w-5 h-5 bg-white rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 card p-4 flex items-center justify-center gap-3 text-gray-600 font-bold hover:bg-gray-50 transition-all border-gray-100">
                <HelpCircle size={20} /> Help Center
              </button>
              <button className="flex-1 card p-4 flex items-center justify-center gap-3 text-danger font-bold hover:bg-danger-light/20 transition-all border-danger/10">
                <LogOut size={20} /> Sign Out
              </button>
            </div>

            <div className="text-center pt-4">
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-[0.2em]">MediCare Companion AI • v1.0.2 Stable</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
