import React from 'react'
import './Pages.css'

import Navbar from '../Components/Navbar/Navbar'
import { useLogs } from "../Components/LogContext";

import { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';

export default function BuzzerAlert() {
  const { logs } = useLogs();
  return (
    <div className='page-container'>
        <Navbar/>
        <div className="section">
          <h2>🚨 Buzzer Alert & Logging Model</h2>
          <p>
          The buzzer alert and logging model monitors unattended stove activity and triggers an alarm when safety thresholds are crossed.
          Each incident is recorded in the system logs, enabling data-driven insights into user behavior, system reliability, and overall
          kitchen safety improvements.
          </p>

          {logs.length === 0 && <p>No logs yet.</p>}

        <ul style={{
          maxHeight: "400px",
          overflowY: "auto",
          background: "#f5f5f5",
          padding: "15px",
          borderRadius: "8px",
          listStyle: "none"
        }}>
          {logs.map((log, index) => (
            <li key={index} style={{
              marginBottom: "10px",
              padding: "10px",
              background: "white",
              border: "1px solid #ddd",
              borderRadius: "6px"
            }}>
              <strong>{log.time}</strong> — {log.message}
            </li>
          ))}
        </ul>
        </div>
    </div>
  )
}
