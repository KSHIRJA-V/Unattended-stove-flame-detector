// import React, { useRef, useState } from "react";

// export default function BuzzerOverlay() {
//   const audioRef = useRef(null);
//   const [active, setActive] = useState(false);

//   const triggerBuzzer = () => {
//     setActive(true);
//     audioRef.current.play();
//   };

//   const stopBuzzer = () => {
//     setActive(false);
//     audioRef.current.pause();
//     audioRef.current.currentTime = 0;
//   };

//   return (
//     <>
//       <button
//         onClick={triggerBuzzer}
//         style={{ position: "fixed", top: 20, right: 20, zIndex: 1000 }}
//       >
//         🚨 Trigger Global Buzzer
//       </button>

//       {active && (
//         <div
//           style={{
//             position: "fixed",
//             bottom: "20px",
//             right: "20px",
//             zIndex: 999,
//           }}
//         >
//           <img
//             src="/buzzer.gif"
//             alt="Buzzer Alert"
//             style={{ width: "80px", height: "80px" }}
//           />
//         </div>
//       )}

//       <audio ref={audioRef} src="../buzzer.mp3"  />
//     </>
//   );
// }


import React, { useRef, useEffect } from "react";
import { useFlame } from "../Components/FlameContext";

export default function BuzzerOverlay() {
  const { buzzer } = useFlame();
  const audioRef = useRef(null);

  useEffect(() => {
    if (buzzer) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [buzzer]);

  return (
    <>
      {buzzer && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            zIndex: 999,
          }}
        >
          <img
            src="/buzzer.gif"
            alt="Buzzer Alert"
            style={{ width: "80px", height: "80px" }}
          />
        </div>
      )}

      <audio ref={audioRef} src="/buzzer.mp3" />
    </>
  );
}
