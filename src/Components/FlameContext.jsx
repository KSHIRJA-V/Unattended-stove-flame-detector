import { createContext, useContext, useState, useEffect } from "react";

const FlameContext = createContext();
export const useFlame = () => useContext(FlameContext);

export function FlameProvider({ children }) {
  const [initialTime, setInitialTime] = useState(60); // default value
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [flameDetected, setFlameDetected] = useState(false);
  const [buzzer, setBuzzer] = useState(false);
  const [videoSrc, setVideoSrc] = useState(null);


  useEffect(() => {
    if (!flameDetected) {
      setTimeLeft(initialTime); 
      setBuzzer(false);
      return;
    }

    if (timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
      return () => clearInterval(timer);
    }

    if (timeLeft === 0) setBuzzer(true);
  }, [flameDetected, timeLeft, initialTime]);

  // whenever user changes timer manually, reset countdown
  const updateInitialTime = (value) => {
    setInitialTime(value);
    setTimeLeft(value);
  };

  return (
    <FlameContext.Provider value={{
      flameDetected, setFlameDetected,
      timeLeft, buzzer, setBuzzer,
      initialTime, updateInitialTime,
      videoSrc, setVideoSrc
    }}>
      {children}
    </FlameContext.Provider>
  );
}
