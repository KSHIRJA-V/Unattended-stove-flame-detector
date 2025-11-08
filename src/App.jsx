import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';

import './App.css'

import Signup from './Components/LoginSignup/Signup.jsx'
import Login from './Components/LoginSignup/Login.jsx'

import MainDashboard from './Pages/MainDashboard'
import FraudDetection from './Pages/FraudDetection.jsx';
import TimerMonitoring from './Pages/TimerMonitoring.jsx';
import BuzzerAlert from './Pages/BuzzerAlert.jsx';
import BuzzerOverlay from './components/BuzzerOverlay.jsx'; 
import TimeLimitProvider from "./Components/TimeLimitContext";
import { FlameProvider } from './Components/FlameContext';
import LogProvider from "./Components/LogContext";

function App() {

  return (
    <>
    <LogProvider>
    <FlameProvider>
     <TimeLimitProvider>
    <Routes>
      <Route path="/" element={<Signup/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/dashboard" element={<MainDashboard />} />
      <Route path="/detection" element={<FraudDetection/>} />
      <Route path="/timer" element={<TimerMonitoring />} />
      <Route path="/buzzer" element={<BuzzerAlert />} />

    </Routes>

    <BuzzerOverlay />
    </TimeLimitProvider>
    </FlameProvider>
    </LogProvider>
    </>

  )
}

export default App;