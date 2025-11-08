// import React, { createContext, useState, useContext, useEffect } from "react";

// const TimeLimitContext = createContext();

// export default function TimeLimitProvider({ children }) {

//   // Load initial value from localStorage or fallback to 10
//   const [timeLimit, setTimeLimit] = useState(() => {
//     const saved = localStorage.getItem("timeLimit");
//     return saved ? Number(saved) : 1;
//   });

//   // Whenever timeLimit changes, save it
//   useEffect(() => {
//     localStorage.setItem("timeLimit", timeLimit);
//   }, [timeLimit]);

//   return (
//     <TimeLimitContext.Provider value={{ timeLimit, setTimeLimit }}>
//       {children}
//     </TimeLimitContext.Provider>
//   );
// }

// export function useTimeLimit() {
//   return useContext(TimeLimitContext);
// }

import React, { createContext, useState, useContext, useEffect } from "react";

const TimeLimitContext = createContext();

export default function TimeLimitProvider({ children }) {
  // Load saved time from localStorage OR default to 10 minutes
  const [timeLimit, setTimeLimit] = useState(() => {
    const saved = localStorage.getItem("timeLimit");
    return saved ? Number(saved) : 10;
  });

  // Whenever timeLimit changes, save it to localStorage
  useEffect(() => {
    localStorage.setItem("timeLimit", timeLimit);
  }, [timeLimit]);

  return (
    <TimeLimitContext.Provider value={{ timeLimit, setTimeLimit }}>
      {children}
    </TimeLimitContext.Provider>
  );
}

export function useTimeLimit() {
  return useContext(TimeLimitContext);
}
