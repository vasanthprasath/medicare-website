import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAppStore = create(
  persist(
    (set) => ({
      user: {
        name: 'Sarah Johnson',
        age: 65,
        bloodGroup: 'O+',
        conditions: ['Hypertension', 'Type 2 Diabetes'],
        profilePic: '/user-avatar.png',
      },
      reports: [],
      medicines: [
        { id: 1, name: 'Metformin', dosage: '500mg', time: '14:00', food: 'After Food', status: 'pending', type: 'tablet' },
        { id: 2, name: 'Amlodipine', dosage: '5mg', time: '08:00', food: 'Before Food', status: 'taken', type: 'tablet' },
        { id: 3, name: 'Insulin Glargine', dosage: '15 Units', time: '21:00', food: 'Independent', status: 'pending', type: 'injection' }
      ],
      vitals: {
        bloodPressure: null,
        bloodSugar: '102',
        lastChecked: '2h ago',
        status: 'Normal'
      },
      bloodPressureUnlocked: false,
      connections: [

        { id: 1, name: 'Dr. R. Sharma', type: 'doctor', dept: 'Cardiology', pic: '/doctor-avatar.png' },
        { id: 2, name: 'David Johnson', type: 'caretaker', dept: 'Family', pic: '/user-avatar.png' },
      ],
      language: 'en', // 'en' or 'ta'
      notifications: [
        { id: 1, type: 'pill', text: 'Time for Metformin 500mg', time: 'Just now' },
        { id: 2, type: 'report', text: 'New Analysis ready for Blood Test', time: '1h ago' },
      ],

      isElderMode: false,
      toggleElderMode: () => set((state) => ({ isElderMode: !state.isElderMode })),
      setLanguage: (lang) => set({ language: lang }),
      setProfilePic: (pic) => set((state) => ({ 
        user: { ...state.user, profilePic: pic } 
      })),
      updateUser: (updates) => set((state) => ({
        user: { ...state.user, ...updates }
      })),
      unlockBloodPressure: () => set({ bloodPressureUnlocked: true }),
      updateVitals: (vitals) => set((state) => ({
        vitals: { ...state.vitals, ...vitals, lastChecked: 'Just now' }
      })),
      addMed: (med) => set((state) => ({
        medicines: [...state.medicines, { ...med, id: Date.now(), status: 'pending' }]
      })),
      toggleMedStatus: (id) => set((state) => ({
        medicines: state.medicines.map(m => m.id === id ? { ...m, status: m.status === 'taken' ? 'pending' : 'taken' } : m)
      })),
      addReport: (report) => set((state) => ({ 
        reports: [report, ...state.reports] 
      })),
      addConnection: (conn) => set((state) => ({
        connections: [conn, ...state.connections]
      })),
      removeConnection: (id) => set((state) => ({
        connections: state.connections.filter(c => c.id !== id)
      })),


      
      // Emergency State
      isEmergencyActive: false,
      activateEmergency: () => set({ isEmergencyActive: true }),
      deactivateEmergency: () => set({ isEmergencyActive: false }),

    }),
    {
      name: 'medicare-storage',
    }
  )
);

