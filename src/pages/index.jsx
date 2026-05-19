import { MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet'
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { AlertTriangle, Bell, FileText, MapPinned, Pill, Stethoscope } from 'lucide-react'
import { SectionCard } from '../components/ui'
import { appointments, medicines, reports, vitalsTrend } from '../data/mockData'
import useAppStore from '../store/useAppStore'

const path = [
  [13.0827, 80.2707],
  [13.0858, 80.2745],
  [13.0895, 80.2782],
]

function MapView() {
  return (
    <MapContainer center={[13.0858, 80.2745]} zoom={14} style={{ height: 220, borderRadius: 16 }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Polyline positions={path} color="#0284c7" />
      <Marker position={path[0]}><Popup>Ambulance Pickup</Popup></Marker>
      <Marker position={path[path.length - 1]}><Popup>City Care Hospital</Popup></Marker>
    </MapContainer>
  )
}

export function HomePage() {
  return (
    <div className="grid">
      <SectionCard title="One-tap emergency care" subtitle="SOS, location sharing, alerts and first-aid guidance.">
        <div className="cta-row"><button className="btn danger">Start Emergency SOS</button><button className="btn">Practice Emergency Mode</button></div>
      </SectionCard>
      <SectionCard title="Live treatment journey" subtitle="Track ambulance, waiting time and doctor ETA.">
        <MapView />
      </SectionCard>
      <SectionCard title="Recovery score meter" subtitle="AI combines medication, sleep and symptoms.">
        <p className="score">78 / 100 - steady improvement</p>
      </SectionCard>
    </div>
  )
}

export function EmergencyPage() {
  const triggerEmergency = useAppStore((s) => s.triggerEmergency)
  return (
    <div className="grid">
      <SectionCard title="Emergency Help Center" subtitle="Voice trigger: 'Help me now'" action={<AlertTriangle color="#ef4444" />}>
        <div className="cta-row"><button className="btn danger" onClick={triggerEmergency}>SOS Alert Family + Ambulance</button><button className="btn">Show First Aid Steps</button></div>
      </SectionCard>
      <SectionCard title="Nearest Hospitals + ETA"><MapView /></SectionCard>
    </div>
  )
}

export function MyHealthPage() {
  return (
    <SectionCard title="Health Trend Summary" subtitle="Sugar, blood pressure and cholesterol trend insights">
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={vitalsTrend}>
          <XAxis dataKey="day" /><YAxis /><Tooltip />
          <Line type="monotone" dataKey="sugar" stroke="#14b8a6" strokeWidth={3} />
          <Line type="monotone" dataKey="bp" stroke="#0ea5e9" strokeWidth={3} />
          <Line type="monotone" dataKey="cholesterol" stroke="#f97316" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </SectionCard>
  )
}

export function ReportsAIPage() {
  return (
    <div className="grid">
      <SectionCard title="AI Medical Report Analyzer" subtitle="Upload PDF, scans, discharge summaries and prescriptions">
        <div className="cta-row"><button className="btn"><FileText size={16} /> Upload Report</button><button className="btn">Compare with Previous Report</button></div>
        {reports.map((r) => <p key={r.name} className="list-row"><strong>{r.name}</strong> - {r.status} ({r.severity})</p>)}
      </SectionCard>
      <SectionCard title="Doctor Questions Suggested by AI">
        <ul className="simple-list">
          <li>Is the WBC change linked to infection or medication side effects?</li>
          <li>Should diet or hydration be adjusted based on lipid changes?</li>
          <li>When should the next follow-up test be scheduled?</li>
        </ul>
      </SectionCard>
    </div>
  )
}

export function PrescriptionsPage() {
  return (
    <SectionCard title="Smart Prescription Assistant" subtitle="OCR, dosage reminders, refill alerts, conflict warnings" action={<Pill />}>
      {medicines.map((m) => (
        <div key={m.name} className="list-row">
          <div><strong>{m.name}</strong><p className="muted">{m.timing}</p></div>
          <div className="right">{m.next} {m.conflict ? <span className="warn">Conflict</span> : 'Safe'}</div>
        </div>
      ))}
      <button className="btn">Scan Handwritten Prescription</button>
    </SectionCard>
  )
}

export function AppointmentsPage() {
  return (
    <SectionCard title="Appointment & Queue Convenience" subtitle="Book, reschedule, teleconsult, and token tracking">
      {appointments.map((a) => (
        <div className="list-row" key={a.doctor}>
          <div><strong>{a.doctor}</strong><p className="muted">{a.dept}</p></div>
          <div className="right">Token #{a.token} - {a.eta}</div>
        </div>
      ))}
      <div className="cta-row"><button className="btn">Join Teleconsultation</button><button className="btn">Reschedule Instantly</button></div>
    </SectionCard>
  )
}

export function LiveTrackingPage() {
  return (
    <div className="grid">
      <SectionCard title="Geo Map Convenience Tracking" action={<MapPinned />}>
        <MapView />
      </SectionCard>
      <SectionCard title="Patient Live Tracking Timeline" subtitle="Family mode enabled with consent">
        <p className="list-row">Ambulance reached pickup point</p>
        <p className="list-row">ER triage in progress</p>
        <p className="list-row">Doctor visit ETA: 14 mins</p>
      </SectionCard>
    </div>
  )
}

export function RecoveryPage() {
  return (
    <SectionCard title="Recovery & Wellness Mode" subtitle="Daily checklist and personalized recovery tips">
      <div className="cta-row"><button className="btn">Water Reminder</button><button className="btn">Walking Tracker</button><button className="btn">Sleep Tracker</button></div>
      <ul className="simple-list">
        <li>Symptom intensity today: Mild fatigue</li>
        <li>Mental wellness check-in completed</li>
        <li>AI tip: 20-minute walk after dinner supports glucose control</li>
      </ul>
    </SectionCard>
  )
}

export function FamilyAccessPage() {
  return (
    <SectionCard title="Family Caregiver Dashboard" subtitle="Shared with consent">
      <p className="list-row"><Bell size={16} /> Emergency notifications enabled for 3 contacts</p>
      <p className="list-row"><Stethoscope size={16} /> Next appointment alert in 2 hours</p>
      <p className="list-row"><FileText size={16} /> Latest discharge summary shared</p>
    </SectionCard>
  )
}

export function ProfilePage() {
  return (
    <SectionCard title="Profile & Accessibility">
      <ul className="simple-list">
        <li>Elder-friendly mode: configurable large typography and spacing</li>
        <li>Voice navigation shortcuts ready for emergency and appointments</li>
        <li>Emergency language translator active (Tamil/English)</li>
      </ul>
    </SectionCard>
  )
}
