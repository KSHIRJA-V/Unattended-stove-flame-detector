import { createContext, useContext, useState, useEffect } from "react";

const LogContext = createContext();
export const useLogs = () => useContext(LogContext);

export default function LogProvider({ children }) {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const savedLogs = JSON.parse(localStorage.getItem("logs")) || [];
    setLogs(savedLogs);
  }, []);

  useEffect(() => {
    localStorage.setItem("logs", JSON.stringify(logs));
  }, [logs]);

  const addLog = (message) => {
    const entry = { message, time: new Date().toLocaleString() };
    setLogs((prev) => [...prev, entry]);
  };

  return (
    <LogContext.Provider value={{ logs, addLog }}>
      {children}
    </LogContext.Provider>
  );
}
