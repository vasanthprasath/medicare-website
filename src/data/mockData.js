export const vitalsTrend = [
  { day: 'Mon', sugar: 130, bp: 122, cholesterol: 188 },
  { day: 'Tue', sugar: 126, bp: 118, cholesterol: 184 },
  { day: 'Wed', sugar: 136, bp: 124, cholesterol: 186 },
  { day: 'Thu', sugar: 122, bp: 116, cholesterol: 180 },
  { day: 'Fri', sugar: 118, bp: 114, cholesterol: 178 },
]

export const reports = [
  { name: 'CBC Lab Report', status: 'Abnormal WBC', severity: 'Moderate' },
  { name: 'Lipid Profile', status: 'LDL Slightly High', severity: 'Low' },
  { name: 'Discharge Summary', status: 'Recovery Stable', severity: 'Low' },
]

export const medicines = [
  { name: 'Metformin 500mg', timing: 'After breakfast', next: '09:00 AM', conflict: false },
  { name: 'Atorvastatin 10mg', timing: 'After dinner', next: '09:00 PM', conflict: false },
  { name: 'Aspirin 75mg', timing: 'After lunch', next: '02:00 PM', conflict: true },
]

export const appointments = [
  { doctor: 'Dr. Priya Anand', dept: 'Cardiology', token: 17, eta: '25 mins' },
  { doctor: 'Dr. Manoj Kumar', dept: 'General Medicine', token: 4, eta: '10 mins' },
]
