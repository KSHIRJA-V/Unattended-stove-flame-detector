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
        </div>
      )}

      <audio ref={audioRef} src="/buzzer.mp3" />
    </>
  );
}
