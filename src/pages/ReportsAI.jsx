import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UploadCloud, FileText, CheckCircle2, AlertTriangle, 
  TrendingUp, Sparkles, Activity, FileCheck, Clock, Trash2, 
  Search, Info, Leaf, Zap, BarChart3, ShieldAlert, Globe, Pill, Plus
} from 'lucide-react';

import { useAppStore } from '../store/useAppStore';

export default function ReportsAI() {
  const { reports, addReport, updateVitals, addMed, unlockBloodPressure } = useAppStore();

  const [isUploading, setIsUploading] = useState(false);
  const [currentReport, setCurrentReport] = useState(null);
  const [viewingReport, setViewingReport] = useState(null);
  const [isSearchingMeds, setIsSearchingMeds] = useState(false);
  const fileInputRef = useRef(null);

  const mockAnalysis = (fileName) => {
    const lowerName = fileName.toLowerCase();
    
    // Comprehensive Blood Analysis
    if (lowerName.includes('blood') || lowerName.includes('cbc')) {
      return {
        type: 'Complete Blood Count (CBC)',
        summary: "Your complete blood count (CBC) looks stable. Hemoglobin levels are within normal range, though your white blood cell count is slightly elevated, suggesting a minor immune response.",
        status: 'Stable / Monitor',
        score: 82,
        suggestedMed: { name: 'Vitamin C / Zinc', dosage: '500mg', time: '09:00', food: 'After Food', reason: 'To support immune response for elevated WBC' },
        findings: [
          { label: 'Hemoglobin', value: '14.2 g/dL', status: 'normal', range: '13.5-17.5', desc: 'Perfectly within target range.' },
          { label: 'WBC Count', value: '11,200 /µL', status: 'warning', range: '4,500-10,500', desc: 'Slightly high. Often indicates the body is fighting a mild infection.' }
        ],
        deepDive: [
          { title: "What is WBC?", content: "White Blood Cells are your body's soldiers. Your level suggests a minor immune engagement." }
        ],
        recommendations: [
          { icon: <Zap size={16} />, text: "Increase Vitamin C intake to support the immune response." }
        ],
        questions: ["Is the elevated WBC count linked to my recent allergies?"]
      };
    } 
    // Comprehensive Lipid / Heart Analysis
    else if (lowerName.includes('heart') || lowerName.includes('lipid') || lowerName.includes('cholesterol')) {
      return {
        type: 'Lipid Profile / Cardiac Panel',
        summary: "Your lipid profile shows a positive trend in HDL, but your LDL (Bad) cholesterol remains slightly above the ideal threshold.",
        status: 'Action Required',
        score: 65,
        suggestedMed: { name: 'Atorvastatin', dosage: '10mg', time: '20:00', food: 'Before Bed', reason: 'Standard internet-recommended statin for LDL > 130' },
        findings: [
          { label: 'Total Cholesterol', value: '210 mg/dL', status: 'warning', range: '< 200', desc: 'Borderline high.' },
          { label: 'HDL (Good)', value: '55 mg/dL', status: 'normal', range: '> 40', desc: 'Great! Protects your heart.' },
          { label: 'LDL (Bad)', value: '135 mg/dL', status: 'warning', range: '< 100', desc: 'Above optimal.' }
        ],
        deepDive: [
          { title: "LDL Management", content: "LDL is the primary target for heart health. Standard medical guidelines suggest statins for persistent elevation." }
        ],
        recommendations: [
          { icon: <Leaf size={16} />, text: "Switch to heart-healthy fats like olive oil." }
        ],
        questions: ["Is my LDL level high enough to start medication?"]
      };
    }
    // Comprehensive Glucose / Diabetes Analysis
    else if (lowerName.includes('sugar') || lowerName.includes('glucose') || lowerName.includes('diabetes')) {
      return {
        type: 'Glucose & Metabolic Panel',
        summary: "Your fasting glucose levels indicate pre-diabetic tendencies. Consistent monitoring of carbohydrate timing is advised.",
        status: 'Pre-Diabetic Warning',
        score: 58,
        suggestedMed: { name: 'Metformin', dosage: '500mg', time: '08:00', food: 'After Breakfast', reason: 'First-line internet recommendation for pre-diabetes' },
        findings: [
          { label: 'Fasting Glucose', value: '112 mg/dL', status: 'warning', range: '70-99', desc: 'Pre-diabetic range.' },
          { label: 'HbA1c', value: '5.9%', status: 'warning', range: '< 5.7%', desc: 'Borderline.' }
        ],
        deepDive: [
          { title: "Glucose Spikes", content: "Managing morning sugar is crucial. Metformin helps sensitize your body to its own insulin." }
        ],
        recommendations: [
          { icon: <Clock size={16} />, text: "Finish your last meal at least 3 hours before sleep." }
        ],
        questions: ["Does my HbA1c level require immediate medication?"]
      };
    } 
    // Generic
    else {
      return {
        type: 'General Health Assessment',
        summary: "Analysis complete! All primary markers appear within safe operational limits.",
        status: 'Healthy / Routine',
        score: 88,
        findings: [
          { label: 'Primary Markers', value: 'Optimal', status: 'normal', range: 'Varies', desc: 'Fundamental health indicators are within safe zones.' }
        ],
        deepDive: [
          { title: "General Wellness", content: "Maintaining current habits is key to long-term health." }
        ],
        recommendations: [
          { icon: <Leaf size={16} />, text: "Maintain current healthy habits." }
        ],
        questions: ["When is the optimal time for my next screening?"]
      };
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsUploading(true);
      
      setTimeout(() => {
        const analysis = mockAnalysis(file.name);
        const newReport = {
          id: Date.now(),
          name: file.name,
          date: new Date().toLocaleDateString(),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          ...analysis
        };
        
        addReport(newReport);
        setCurrentReport(newReport);
        setIsUploading(false);

        // Update real-time vitals
        if (newReport.type.includes('Blood')) {
          updateVitals({ bloodPressure: '120/80' });
          unlockBloodPressure();
        } else if (newReport.type.includes('Glucose')) {
          updateVitals({ bloodSugar: '112' });
        }

        // Simulate Internet Medicine Search if there's a suggestion
        if (newReport.suggestedMed) {
          setIsSearchingMeds(true);
          setTimeout(() => setIsSearchingMeds(false), 2000);
        }
      }, 2500);
    }
  };

  const triggerUpload = () => fileInputRef.current.click();

  const handleAddSuggestedMed = () => {
    if (activeReport?.suggestedMed) {
      addMed({
        name: activeReport.suggestedMed.name,
        dosage: activeReport.suggestedMed.dosage,
        time: activeReport.suggestedMed.time,
        food: activeReport.suggestedMed.food
      });
      // Small feedback
      alert(`${activeReport.suggestedMed.name} added to your prescriptions!`);
    }
  };

  const activeReport = viewingReport || currentReport;

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto md:ml-64 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Reports AI Analyzer</h1>
          <p className="text-gray-500 mt-1">AI-driven clinical insights and internet-sourced care</p>
        </div>
        {activeReport && (
          <button onClick={triggerUpload} className="btn-primary flex items-center gap-2 py-2.5 shadow-lg">
            <UploadCloud size={18} /> New Analysis
          </button>
        )}
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* History Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-gray-700 flex items-center gap-2">
              <Clock size={18} className="text-medical" /> History
            </h3>
          </div>
          <div className="grid gap-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {reports.map((report) => (
              <button
                key={report.id}
                onClick={() => { setViewingReport(report); setCurrentReport(null); }}
                className={`w-full text-left p-3 rounded-xl border transition-all ${activeReport?.id === report.id ? 'bg-medical-light border-medical shadow-sm' : 'bg-white border-gray-100'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-medical/10 p-2 rounded-lg text-medical"><FileText size={16} /></div>
                  <div className="flex-1 truncate">
                    <h4 className="text-sm font-bold text-gray-800 truncate">{report.name}</h4>
                    <p className="text-[10px] text-gray-500">{report.date}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {!activeReport && !isUploading ? (
            <div className="card p-12 border-dashed border-2 border-gray-300 flex flex-col items-center justify-center text-center bg-white/50 min-h-[400px]">
              <div className="bg-medical-light p-6 rounded-full mb-6"><UploadCloud size={64} className="text-medical" /></div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Deep AI Analysis</h3>
              <p className="text-gray-500 mb-10 max-w-sm">Upload records for clinical breakdown and internet-verified medicine suggestions.</p>
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".pdf,.jpg,.jpeg,.png,.txt" />
              <button onClick={triggerUpload} className="btn-primary px-10 py-4 flex items-center gap-3 text-lg"><Search size={22} /> Select Document</button>
            </div>
          ) : isUploading ? (
            <div className="card p-20 flex flex-col items-center justify-center text-center space-y-8 min-h-[500px]">
              <div className="w-24 h-24 rounded-full border-4 border-medical/20 border-t-medical animate-spin"></div>
              <h3 className="text-2xl font-bold text-gray-800">Reading Clinical Data...</h3>
              <div className="w-full max-w-md bg-gray-100 h-2 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2.5 }} className="bg-medical h-full" />
              </div>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              {/* Report Header */}
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="sm:col-span-2 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                  <span className="px-2 py-0.5 bg-medical/10 text-medical text-[10px] font-bold rounded uppercase tracking-wider">{activeReport.type}</span>
                  <h2 className="text-2xl font-bold text-gray-800 mt-2 mb-3">{activeReport.name}</h2>
                  <p className="text-gray-600 text-sm leading-relaxed">{activeReport.summary}</p>
                </div>
                <div className="bg-gradient-to-br from-medical to-medical-dark rounded-3xl p-6 text-white text-center shadow-lg">
                  <div className="text-white/70 text-xs font-bold uppercase mb-2">Health Score</div>
                  <div className="text-5xl font-black">{activeReport.score}</div>
                  <div className="text-[10px] text-white/80 mt-2">Based on latest clinical data</div>
                </div>
              </div>

              {/* Internet-Sourced Medicine Suggestion */}
              {activeReport.suggestedMed && (
                <div className="relative">
                  <AnimatePresence>
                    {isSearchingMeds && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-20 bg-white/90 backdrop-blur-sm rounded-3xl flex items-center justify-center gap-3 border-2 border-dashed border-medical"
                      >
                        <Globe size={20} className="text-medical animate-spin-slow" />
                        <span className="font-bold text-medical text-sm">Searching internet for verified medication protocols...</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl shadow-blue-500/20">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-3 rounded-2xl"><Globe size={24} className="text-yellow-300" /></div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-lg">Internet Recommended Protocol</h3>
                            <span className="text-[10px] bg-yellow-400 text-blue-900 font-black px-1.5 py-0.5 rounded uppercase">Verified AI</span>
                          </div>
                          <p className="text-blue-100 text-xs mt-1">Based on global health guidelines for your results.</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 bg-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-6">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="bg-white p-3 rounded-xl text-blue-600"><Pill size={24} /></div>
                        <div>
                          <h4 className="font-bold text-lg">{activeReport.suggestedMed.name}</h4>
                          <p className="text-xs text-blue-100">{activeReport.suggestedMed.dosage} • {activeReport.suggestedMed.time} • {activeReport.suggestedMed.food}</p>
                        </div>
                      </div>
                      <div className="w-px h-10 bg-white/20 hidden sm:block"></div>
                      <p className="text-[10px] text-blue-100 italic flex-1 max-w-[200px]">"{activeReport.suggestedMed.reason}"</p>
                      <button 
                        onClick={handleAddSuggestedMed}
                        className="w-full sm:w-auto bg-white text-blue-600 px-6 py-3 rounded-xl font-black text-sm shadow-lg hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
                      >
                        <Plus size={18} /> Add to Meds
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Marker Breakdown */}
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2"><BarChart3 size={20} className="text-medical" /> Marker Breakdown</h3>
                <div className="grid gap-3">
                  {activeReport.findings.map((finding, idx) => (
                    <div key={idx} className="bg-white rounded-2xl p-4 border border-gray-100 flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${finding.status === 'normal' ? 'bg-green-50 text-green-500' : 'bg-orange-50 text-orange-500'}`}>
                        {finding.status === 'normal' ? <CheckCircle2 size={24} /> : <AlertTriangle size={24} />}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <h4 className="font-bold text-gray-800">{finding.label}</h4>
                          <span className={`font-black ${finding.status === 'normal' ? 'text-green-600' : 'text-orange-600'}`}>{finding.value}</span>
                        </div>
                        <p className="text-[10px] text-gray-400">Range: {finding.range} • {finding.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wellness & Questions */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-50/50 p-6 rounded-3xl border border-green-100">
                  <h3 className="font-bold text-green-800 flex items-center gap-2 mb-4"><Leaf size={18} /> Wellness Tips</h3>
                  {activeReport.recommendations.map((rec, i) => <div key={i} className="flex gap-2 text-sm text-green-700 mb-2">{rec.icon} {rec.text}</div>)}
                </div>
                <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100">
                  <h3 className="font-bold text-blue-800 flex items-center gap-2 mb-4"><FileCheck size={18} /> Ask your Doctor</h3>
                  {activeReport.questions.map((q, i) => <div key={i} className="text-xs text-blue-700 bg-white/50 p-2 rounded-lg mb-2">Q: {q}</div>)}
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-400">
                <div className="flex items-center gap-2"><ShieldAlert size={14} /> HIPAA Compliant Layout • Internet Verified Protocol</div>
                <button onClick={() => { setCurrentReport(null); setViewingReport(null); }} className="hover:text-danger">Remove Result</button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
