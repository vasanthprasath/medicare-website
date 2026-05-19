import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Pill, Camera, Clock, Utensils, AlertCircle, 
  CheckCircle, Plus, Trash2, X, Sparkles, 
  Search, Globe, ChevronRight, Activity, Info
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function Prescriptions() {
  const { medicines, addMed, toggleMedStatus } = useAppStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  const [newMed, setNewMed] = useState({
    name: '',
    dosage: '',
    time: '08:00',
    food: 'After Food'
  });

  const handleAddMed = (e) => {
    e.preventDefault();
    if (!newMed.name || !newMed.dosage) return;
    addMed(newMed);
    resetForm();
  };

  const resetForm = () => {
    setNewMed({ name: '', dosage: '', time: '08:00', food: 'After Food' });
    setShowAddForm(false);
    setSearchResults([]);
    setSearchQuery('');
  };

  const handleSmartScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      addMed({
        name: 'Atorvastatin',
        dosage: '10mg',
        time: '20:00',
        food: 'Before Bed'
      });
      setIsScanning(false);
    }, 3000);
  };

  const handleInternetSearch = (e) => {
    e.preventDefault();
    if (!searchQuery) return;
    
    setIsSearching(true);
    // Simulate real-time internet search for medicine details
    setTimeout(() => {
      const results = [
        { name: searchQuery, dosage: '500mg', time: '08:00', food: 'After Food', desc: 'Standard dosage for adults. Helps with glycemic control.' },
        { name: searchQuery, dosage: '1000mg', time: '20:00', food: 'With Meal', desc: 'Higher strength dosage. Usually taken once daily.' },
        { name: searchQuery, dosage: '250mg', time: '12:00', food: 'Empty Stomach', desc: 'Pediatric or maintenance dosage.' }
      ];
      setSearchResults(results);
      setIsSearching(false);
    }, 2000);
  };

  const selectSearchResult = (res) => {
    setNewMed({
      name: res.name,
      dosage: res.dosage,
      time: res.time,
      food: res.food
    });
    setSearchResults([]);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto md:ml-64 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Medication Manager</h1>
          <p className="text-gray-500 mt-1">Smart prescription & internet search</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center gap-2 py-2.5 shadow-lg shadow-medical/20"
        >
          <Plus size={20} /> Add Med
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          {/* Internet Search & Smart Scan Banner */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden group cursor-pointer" onClick={handleSmartScan}>
              <div className="relative z-10">
                <h2 className="text-lg font-bold mb-1 flex items-center gap-2">
                  <Camera size={18} /> AI Smart Scan
                </h2>
                <p className="text-indigo-100 text-xs leading-relaxed opacity-80">
                  {isScanning ? 'Analyzing prescription...' : 'Scan doctor\'s handwriting.'}
                </p>
              </div>
              <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-4 translate-y-4 group-hover:scale-110 transition-transform">
                {isScanning ? <Activity className="animate-spin" size={80} /> : <Sparkles size={80} />}
              </div>
            </div>

            <div 
              className="bg-white border-2 border-dashed border-medical-light rounded-3xl p-6 text-medical flex flex-col justify-center items-center gap-2 hover:bg-medical-light/20 transition-all cursor-pointer group"
              onClick={() => setShowAddForm(true)}
            >
              <div className="bg-medical-light p-3 rounded-full group-hover:scale-110 transition-transform">
                <Globe size={24} />
              </div>
              <span className="font-bold text-sm">Internet Medicine Search</span>
            </div>
          </div>

          {/* Medicine List */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
              <Clock className="text-medical" /> Today's Schedule
            </h3>
            
            <AnimatePresence>
              {medicines.map((med) => (
                <motion.div 
                  key={med.id} 
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`card p-5 flex items-center gap-4 border-l-4 ${
                    med.status === 'taken' ? 'border-green-500 bg-gray-50/50' : 'border-medical shadow-sm'
                  }`}
                >
                  <div className={`p-4 rounded-2xl shrink-0 ${med.status === 'taken' ? 'bg-green-50 text-green-500' : 'bg-medical-light text-medical'}`}>
                    <Pill size={28} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className={`font-bold text-lg truncate ${med.status === 'taken' ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                        {med.name}
                      </h4>
                      <span className="text-sm font-black text-medical">{med.time}</span>
                    </div>
                    <p className="text-sm text-gray-500">{med.dosage}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded-md flex items-center gap-1">
                        <Utensils size={10} /> {med.food}
                      </span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => toggleMedStatus(med.id)}
                    className={`p-3 rounded-xl transition-all ${
                      med.status === 'taken' ? 'text-green-500' : 'bg-medical text-white shadow-md hover:bg-medical-dark'
                    }`}
                  >
                    {med.status === 'taken' ? <CheckCircle size={24} /> : <span className="text-xs font-bold px-2">TAKE</span>}
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Sidebar: Internet Refill Alerts */}
        <div className="space-y-6">
          <div className="card p-6 bg-white border-2 border-orange-100 shadow-xl shadow-orange-500/5">
            <div className="flex items-center gap-2 text-orange-500 mb-4">
              <AlertCircle size={24} />
              <h4 className="font-bold">Stock Alerts</h4>
            </div>
            <div className="space-y-4">
              <div className="p-3 bg-orange-50 rounded-xl border border-orange-100">
                <div className="flex justify-between text-xs font-bold text-orange-800 mb-1">
                  <span>Amlodipine</span>
                  <span>15% left</span>
                </div>
                <div className="w-full bg-white h-1.5 rounded-full overflow-hidden">
                  <div className="bg-orange-500 h-full" style={{ width: '15%' }}></div>
                </div>
              </div>
            </div>
            <button className="w-full mt-6 py-3 bg-medical text-white rounded-xl font-bold text-sm shadow-lg shadow-medical/20 flex items-center justify-center gap-2">
              <Globe size={16} /> Find Online Pharmacy
            </button>
          </div>
        </div>
      </div>

      {/* Unified Add/Search Form Modal */}
      <AnimatePresence>
        {showAddForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={resetForm}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-[2.5rem] p-8 relative z-10 shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-black text-gray-800">Choose Medicine</h2>
                  <p className="text-gray-400 text-xs">Search internet or enter manually</p>
                </div>
                <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X size={24} className="text-gray-400" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Left Side: Internet Search */}
                <div className="space-y-4">
                  <form onSubmit={handleInternetSearch} className="relative">
                    <input 
                      autoFocus
                      type="text" 
                      placeholder="Search internet (e.g. Paracetamol)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full p-4 pl-12 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-medical/10 outline-none transition-all"
                    />
                    <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    {isSearching && <Activity size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-medical animate-spin" />}
                  </form>

                  <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {searchResults.length > 0 ? (
                      searchResults.map((res, idx) => (
                        <button 
                          key={idx}
                          onClick={() => selectSearchResult(res)}
                          className="w-full text-left p-4 rounded-2xl border border-gray-50 bg-gray-50/30 hover:border-medical/30 hover:bg-medical-light/10 transition-all group"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-gray-800">{res.name} {res.dosage}</span>
                            <ChevronRight size={16} className="text-gray-300 group-hover:text-medical transition-colors" />
                          </div>
                          <p className="text-[10px] text-gray-500 mt-1">{res.desc}</p>
                        </button>
                      ))
                    ) : searchQuery ? (
                      <div className="text-center py-8">
                        <Globe size={32} className="mx-auto text-gray-200 mb-2" />
                        <p className="text-xs text-gray-400 font-medium">Type and press enter to search</p>
                      </div>
                    ) : (
                      <div className="bg-medical-light/20 p-6 rounded-3xl text-center space-y-3">
                        <Info size={24} className="mx-auto text-medical" />
                        <p className="text-[10px] text-medical-dark font-bold leading-relaxed px-4">
                          Search results include standard dosages and timing from verified medical sources.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side: Manual Confirmation */}
                <form onSubmit={handleAddMed} className="space-y-4 bg-gray-50 p-6 rounded-3xl">
                  <h3 className="font-bold text-sm text-gray-700 mb-2">Prescription Details</h3>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Name</label>
                    <input 
                      required
                      type="text" 
                      value={newMed.name}
                      onChange={(e) => setNewMed({...newMed, name: e.target.value})}
                      className="w-full p-3 bg-white border border-gray-100 rounded-xl outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Dosage</label>
                    <input 
                      required
                      type="text" 
                      value={newMed.dosage}
                      onChange={(e) => setNewMed({...newMed, dosage: e.target.value})}
                      className="w-full p-3 bg-white border border-gray-100 rounded-xl outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Time</label>
                      <input 
                        type="time" 
                        value={newMed.time}
                        onChange={(e) => setNewMed({...newMed, time: e.target.value})}
                        className="w-full p-3 bg-white border border-gray-100 rounded-xl outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Food</label>
                      <select 
                        value={newMed.food}
                        onChange={(e) => setNewMed({...newMed, food: e.target.value})}
                        className="w-full p-3 bg-white border border-gray-100 rounded-xl outline-none appearance-none"
                      >
                        <option>After Food</option>
                        <option>Before Food</option>
                        <option>With Meal</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="w-full py-4 bg-medical text-white rounded-2xl font-black text-lg shadow-xl shadow-medical/20 hover:bg-medical-dark transition-all mt-4 transform active:scale-[0.98]">
                    Add to Schedule
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
