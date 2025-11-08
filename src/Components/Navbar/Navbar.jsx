import React from 'react'

import Logo from '../../assets/logo.png'
import './Navbar.css'
import { useFlame } from "../FlameContext";

import { Link } from 'react-router-dom';
import { NavLink } from 'react-router-dom';


export default function Navbar() {
  const { timeLeft } = useFlame();
  return (
    
    <div className='navbar'>

      <div className="logo">
        <img src={Logo} alt="OptiReturn Logo" />
      </div>
      <ul className="nav-links">
        <li><NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink></li>
        <li><NavLink to="/detection" className={({ isActive }) => isActive ? "active" : ""}>Flame Detection</NavLink></li>
        <li><NavLink to="/timer" className={({ isActive }) => isActive ? "active" : ""}>Timer Monitoring</NavLink></li>
        <li><NavLink to="/buzzer" className={({ isActive }) => isActive ? "active" : ""}>Buzzer alert and logging</NavLink></li>
      </ul>
      <span style={{
      background: "#ff4500",
      color: "white",
      padding: "6px 12px",
      borderRadius: "10px"
      }}>
      {timeLeft}
      </span>
    </div>
  )
}