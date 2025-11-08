import React from 'react'
import './Pages.css'

import { Link } from 'react-router-dom'

import Navbar from '../Components/Navbar/Navbar'

import Detection from '../assets/detection.png'
import TimerMonitoring from '../assets/TimerMonitoring.png'
import BuzzerAlert from '../assets/BuzzerAlert.png'

export default function MainDashboard() {
  return (
      <div className='page-container'>
        <Navbar/>

        {/* Hero Section */}
        <div id='overview' className='section'>
          <h2>🚀 Overview</h2>
          <p>
          The Unattended Stove Flame Detector is a safety-focused web-based system designed to prevent kitchen accidents caused by 
          unattended flames. Using video analysis, timer-based monitoring, and hardware simulation (TinkerCAD), the system detects 
          if a stove flame is left on without human presence. If unattended for a set duration, it triggers a buzzer alert and logs the 
          incident, ensuring enhanced household safety and reducing fire hazards.
          </p>
          <img src="https://cdn-icons-png.flaticon.com/512/1995/1995470.png" alt="Logistics" class="icon" />
        </div>

        {/* Service Links Section */}

        <div>
          <h2 className="section-services-title">Explore Our Core Solutions</h2>
        </div>

        <div className="section services-grid">
          <Link to="/detection" className="service-card">
            {/* <img src="https://cdn-icons-png.flaticon.com/512/1087/1087815.png" alt="Flame Detection" /> */}
            <img src={Detection} alt="Flame Detection" />
            <h3>Flame Detection</h3>
            <p>Continuously monitor stove flames through video input or camera feeds. The system automatically detects active flames and determines whether the stove is in use.</p>
          </Link>

          <Link to="/timer" className="service-card">
            {/* <img src="https://cdn-icons-png.flaticon.com/512/4072/4072287.png" alt="Timer Monitoring" /> */}
            <img src={TimerMonitoring} alt="timer" />
            <h3>Timer Monitoring</h3>
            <p>Track human presence in real-time. If no presence is detected while the flame is active, a customizable timer starts counting down. Once the timer expires, an alert is raised.</p>
          </Link>

          <Link to="/buzzer" className="service-card">
            {/* <img src="https://cdn-icons-png.flaticon.com/512/3234/3234386.png" alt="Buzzer Alert & Logging" /> */}
            <img src={BuzzerAlert} alt="buzzer" />
            <h3>Buzzer Alert & Logging</h3>
            <p>When the stove is left unattended beyond the safe threshold, the system triggers a loud buzzer and logs the event for future review. This ensures quick action, prevents accidents, and provides traceability.</p>
          </Link>
        </div>

    </div>
  )
}