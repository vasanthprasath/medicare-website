import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      appName: 'MediCare Companion AI',
      tagline: 'Convenience, comfort and safety for every patient journey.',
      emergency: 'Emergency',
      liveTracking: 'Live Tracking',
      myHealth: 'My Health',
      reportsAI: 'Reports AI',
      prescriptions: 'Prescriptions',
      appointments: 'Appointments',
      recovery: 'Recovery',
      familyAccess: 'Family Access',
      profile: 'Profile',
    },
  },
  ta: {
    translation: {
      appName: 'மெடிகேர் கம்பானியன் AI',
      tagline: 'ஒவ்வொரு நோயாளி பயணத்திற்கும் பாதுகாப்பும் வசதியும்.',
      emergency: 'அவசரம்',
      liveTracking: 'நேரடி கண்காணிப்பு',
      myHealth: 'என் உடல்நிலை',
      reportsAI: 'AI அறிக்கைகள்',
      prescriptions: 'மருந்துகள்',
      appointments: 'நியமனங்கள்',
      recovery: 'மீட்பு',
      familyAccess: 'குடும்ப அணுகல்',
      profile: 'சுயவிவரம்',
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
