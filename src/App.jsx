import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Emergency from './pages/Emergency';
import MyHealth from './pages/MyHealth';
import ReportsAI from './pages/ReportsAI';
import Prescriptions from './pages/Prescriptions';
import Appointments from './pages/Appointments';
import Tracking from './pages/Tracking';
import Recovery from './pages/Recovery';
import Family from './pages/Family';
import Profile from './pages/Profile';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/my-health" element={<MyHealth />} />
          <Route path="/reports-ai" element={<ReportsAI />} />
          <Route path="/prescriptions" element={<Prescriptions />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/recovery" element={<Recovery />} />
          <Route path="/family" element={<Family />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </BrowserRouter>

  );
}

export default App;
