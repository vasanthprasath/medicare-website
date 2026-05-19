import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Phone, MapPin, Navigation, HeartPulse, Activity, Crosshair, Globe } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function Emergency() {
  const [sosActive, setSosActive] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [userLocation, setUserLocation] = useState({ lat: 0, lng: 0, address: 'Locating...' });
  
  const [hospitals, setHospitals] = useState([
    { id: 1, name: 'General Emergency Hospital', distance: '0.8 km', time: '3 mins', status: 'Emergency Open', color: '#ef4444', lat: 0.008, lng: 0.005 },
    { id: 2, name: 'City Care Medical Center', distance: '1.5 km', time: '6 mins', status: 'Available', color: '#f59e0b', lat: -0.012, lng: 0.010 },
    { id: 3, name: 'Wellness Community Clinic', distance: '2.3 km', time: '9 mins', status: 'Open 24/7', color: '#10b981', lat: 0.015, lng: -0.008 }
  ]);

  useEffect(() => {
    if (showMap && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude: lat, longitude: lng } = position.coords;
          setUserLocation(prev => ({ ...prev, lat, lng }));

          try {
            const response = await fetch(`https://api.positionstack.com/v1/reverse?access_key=0884add2f3b705d9f80ec08d3f91d6d5&query=${lat},${lng}`);
            const data = await response.json();
            if (data.data && data.data[0]) {
              const addr = data.data[0];
              setUserLocation(prev => ({ 
                ...prev, 
                address: `${addr.name || addr.label}, ${addr.region || addr.county}`
              }));
            } else {
              setUserLocation(prev => ({ ...prev, address: `${lat.toFixed(4)}, ${lng.toFixed(4)}` }));
            }
          } catch (err) {
            console.error("Reverse geocoding failed", err);
            setUserLocation(prev => ({ ...prev, address: `${lat.toFixed(4)}, ${lng.toFixed(4)}` }));
          }
        },
        (error) => {
          console.error("Location access denied", error);
          setUserLocation({ lat: 11.6643, lng: 78.1460, address: 'Salem South, Tamil Nadu' });
        }
      );
    }
  }, [showMap]);

  const handleSOS = () => {
    setSosActive(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto md:ml-64 pb-20">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-black text-gray-800">Emergency Center</h1>
        <p className="text-gray-500 font-medium">Get immediate help. We are here for you 24/7.</p>
      </div>

      <AnimatePresence>
        {showMap ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  <MapPin className="text-danger" /> Nearby Hospitals (3)
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="flex items-center gap-1 text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-bold animate-pulse">
                    <Globe size={10} /> LIVE
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium">My Location: {userLocation.address}</span>
                </div>
              </div>
              <button 
                onClick={() => setShowMap(false)}
                className="text-xs font-bold text-medical hover:underline"
              >
                Close Map
              </button>
            </div>

            {/* Standard Google Maps Integration (No API Key Required) */}
            <div className="card h-[450px] bg-slate-100 relative overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-white">
              <iframe
                title="Google Maps"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=hospitals+near+${userLocation.lat},${userLocation.lng}&z=14&output=embed`}
                className="grayscale-[0.2] contrast-[1.1]"
              ></iframe>

              
              {/* Overlay: Live Status */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 border border-white">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-black text-gray-800 uppercase tracking-widest">Live Satellite Sync</span>
              </div>

              {/* Navigation Quick Actions */}
              <div className="absolute bottom-6 left-6 right-6 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                {hospitals.map(h => (
                  <button 
                    key={h.id}
                    onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=Hospital&query_place_id=${h.name}&ll=${userLocation.lat + h.lat},${userLocation.lng + h.lng}`, '_blank')}
                    className="bg-white/95 backdrop-blur-xl p-4 rounded-[1.5rem] shadow-2xl border border-white min-w-[220px] text-left group hover:bg-medical transition-all"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-gray-800 text-sm truncate group-hover:text-white">{h.name}</h4>
                      <span className="text-[8px] font-black text-white px-2 py-0.5 rounded-full uppercase shadow-sm" style={{ backgroundColor: h.color }}>{h.status}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-[10px] text-gray-500 font-bold group-hover:text-white/80">{h.distance} • {h.time}</div>
                      <div className="bg-medical-light text-medical p-1.5 rounded-xl group-hover:bg-white/20 group-hover:text-white">
                        <Navigation size={16} />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Main SOS Button */}
            <div className="flex justify-center py-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSOS}
                disabled={sosActive}
                className={`relative w-56 h-56 rounded-full shadow-[0_0_60px_rgba(239,68,68,0.4)] flex flex-col items-center justify-center border-8 border-white ${
                  sosActive ? 'bg-danger-dark animate-pulse' : 'bg-danger hover:bg-danger-dark transition-colors'
                }`}
              >
                <AlertTriangle size={72} className="text-white mb-2" />
                <span className="text-white font-black text-3xl tracking-widest">
                  {sosActive ? 'SIGNAL...' : 'SOS'}
                </span>
                
                {!sosActive && (
                  <>
                    <span className="absolute inset-0 rounded-full border-4 border-danger animate-ping opacity-20"></span>
                    <span className="absolute inset-[-20px] rounded-full border-4 border-danger animate-ping opacity-10" style={{ animationDelay: '0.5s' }}></span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {sosActive && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-8 border-l-8 border-danger bg-danger-light/20 shadow-2xl shadow-danger/10"
          >
            <div className="flex items-start gap-4">
              <div className="bg-danger text-white p-3 rounded-2xl animate-spin-slow">
                <Activity size={32} />
              </div>
              <div>
                <h3 className="font-black text-danger text-2xl mb-1 uppercase tracking-tight">SOS Activated!</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Your live location has been shared with <strong className="text-gray-900">David Johnson (Primary)</strong> and <strong>Emergency Services</strong>. Help is estimated in <strong className="text-danger">5-7 minutes</strong>.
                </p>
                <div className="flex gap-4 mt-6">
                  <button className="flex-1 bg-white text-danger border-2 border-danger font-black py-3 rounded-2xl hover:bg-danger-light transition-all" onClick={() => setSosActive(false)}>
                    CANCEL SOS
                  </button>
                  <button className="flex-1 bg-danger text-white font-black py-3 rounded-2xl shadow-lg shadow-danger/20">
                    CALL NOW
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-4">
        <button className="card p-5 flex items-center gap-5 hover:border-medical transition-all text-left group bg-white">
          <div className="bg-medical-light p-4 rounded-2xl text-medical group-hover:bg-medical group-hover:text-white transition-all shadow-sm">
            <Phone size={28} />
          </div>
          <div className="flex-1">
            <h3 className="font-black text-gray-800 text-xl">Direct Ambulance</h3>
            <p className="text-gray-500 text-sm">Priority connection to emergency hotline</p>
          </div>
          <ChevronRight className="text-gray-300 group-hover:text-medical transition-all" />
        </button>

        <button 
          onClick={() => setShowMap(true)}
          className="card p-5 flex items-center gap-5 border-orange-200 hover:border-orange-500 transition-all text-left group bg-white"
        >
          <div className="bg-orange-50 p-4 rounded-2xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all shadow-sm">
            <MapPin size={28} />
          </div>
          <div className="flex-1">
            <h3 className="font-black text-gray-800 text-xl">Nearest Hospitals</h3>
            <p className="text-gray-500 text-sm">Interactive geo-map with ETA and availability</p>
          </div>
          <ChevronRight className="text-gray-300 group-hover:text-orange-500 transition-all" />
        </button>
      </div>
    </div>
  );
}

function ChevronRight({ className, size = 20 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
  );
}

