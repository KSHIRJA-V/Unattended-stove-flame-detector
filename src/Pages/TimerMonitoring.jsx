import React, { useState } from "react";
import "./Pages.css";
import Navbar from "../Components/Navbar/Navbar";
import { useFlame } from "../Components/FlameContext";

export default function TimerMonitoring() {
  const { timeLeft, flameDetected, initialTime, updateInitialTime } = useFlame();
  const [timerInput, setTimerInput] = useState(initialTime / 60);

  const handleSetTime = () => {
    const timeInSeconds = Number(timerInput) * 60;
    updateInitialTime(timeInSeconds);
    setTimeLimit(timerInput); 

  };

  return (
    <div className="page-container">
      <Navbar />
      <div className="section">
        <h2>⏱️ Timer Monitoring Model</h2>

        <label>Set Timer Limit (minutes):</label>
        <input
          type="number"
          min="1"
          value={timerInput}
          onChange={(e) => setTimerInput(e.target.value)}
          style={{ marginRight: "10px" }}
        />

        <button onClick={handleSetTime}>Apply</button>

        <p>
          Current Time Limit: <strong>{initialTime / 60} minutes</strong>
        </p>

        <h1 style={{ fontSize: "48px" }}>
          {Math.floor(timeLeft / 60)}:
          {(timeLeft % 60).toString().padStart(2, "0")}
        </h1>

        <p>Status: {flameDetected ? " Flame Detected" : " No Flame"}</p>
      </div>
    </div>
  );
}
