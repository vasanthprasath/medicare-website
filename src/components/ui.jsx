import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import { Globe, Mic, Moon, Sun } from 'lucide-react'
import useAppStore from '../store/useAppStore'

export function SectionCard({ title, subtitle, children, action }) {
  return (
    <section className="card">
      <div className="card-head">
        <div>
          <h2>{title}</h2>
          {subtitle && <p className="muted">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

export function TopControls() {
  const { i18n } = useTranslation()
  const { language, setLanguage, darkMode, toggleDarkMode, elderMode, toggleElderMode } = useAppStore()
  const onLanguageChange = () => {
    const next = language === 'en' ? 'ta' : 'en'
    setLanguage(next)
    i18n.changeLanguage(next)
  }

  return (
    <div className="top-controls">
      <button className="chip" onClick={onLanguageChange}><Globe size={16} /> {language.toUpperCase()}</button>
      <button className="chip" onClick={toggleDarkMode}>{darkMode ? <Sun size={16} /> : <Moon size={16} />} Theme</button>
      <button className="chip" onClick={toggleElderMode}>A{elderMode ? '++' : '+'} Mode</button>
      <button className="chip"><Mic size={16} /> Voice</button>
    </div>
  )
}

const navItems = [
  ['/', 'Home'],
  ['/emergency', 'Emergency'],
  ['/my-health', 'My Health'],
  ['/reports-ai', 'Reports AI'],
  ['/prescriptions', 'Meds'],
  ['/appointments', 'Appts'],
  ['/live-tracking', 'Live'],
  ['/recovery', 'Recovery'],
  ['/family-access', 'Family'],
  ['/profile', 'Profile'],
]

export function BottomNav() {
  const location = useLocation()
  return (
    <nav className="bottom-nav">
      {navItems.map(([to, label]) => (
        <Link key={to} className={location.pathname === to ? 'active' : ''} to={to}>{label}</Link>
      ))}
    </nav>
  )
}
