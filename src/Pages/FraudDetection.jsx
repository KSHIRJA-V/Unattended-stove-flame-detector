import React, { useState, useEffect, useRef } from "react";
import "./Pages.css";
import Navbar from "../Components/Navbar/Navbar";
import { useTimeLimit } from "../Components/TimeLimitContext";
import { useFlame } from "../Components/FlameContext";
import { useLogs } from "../Components/LogContext";

export default function FraudDetection() {
  const [error, setError] = useState("");
  const { addLog } = useLogs();
  const { initialTime } = useFlame();

  const { setFlameDetected, flameDetected, videoSrc, setVideoSrc } = useFlame();

  const videoRef = useRef(null);
  const canvasRef = useRef(null);




  const handleFileChange = (event) => {
    const file = event.target.files[0];
  
    if (!file || !file.type.startsWith("video/")) {
      alert("Please upload a valid video file.");
      return;
    }
  
    const url = URL.createObjectURL(file);
  
    // LOG — video upload attempt
    addLog(` Video uploaded: ${file.name}`);
  
    const tempVideo = document.createElement("video");
    tempVideo.src = url;
  
    tempVideo.onloadedmetadata = () => {
      const durationMinutes = tempVideo.duration / 60;
      const requiredMinutes = initialTime / 60;
  
      if (durationMinutes < requiredMinutes) {
        setError(`Invalid video: must be at least ${timeLimit} minutes.`);
        addLog(` Rejected video (too short): ${file.name}`);
        return;
      }
  
      setError("");
  
      // LOG — valid video
      addLog(` Valid video accepted: ${file.name}, duration: ${durationMinutes.toFixed(2)} mins`);
      setVideoSrc(url);
    };
  };
  

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
  
    const ctx = canvas.getContext("2d");
    let lastFlameState = flameDetected;
  
    const checkFrame = () => {
      if (video.paused || video.ended) return;
  
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  
      const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = frame.data;
      let firePixels = 0;

    for (let i = 0; i < pixels.length; i += 4) {
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];

      // Ignore white/gray/gold UI text & surfaces (low color contrast)
      const maxChannel = Math.max(r, g, b);
      const minChannel = Math.min(r, g, b);
      const colorDiff = maxChannel - minChannel;

      // Skip neutral or low-contrast pixels (text/gradients/background)
      if (colorDiff < 60) continue;

      // Orange/yellow flame range (strong red dominance)
      const isOrangeFlame =
        r > 180 &&
        g > 80 &&
        b < 100 &&
        r > g + 40 &&   // red strongly higher than green
        r > b + 80;    // red much higher than blue

      // Blue LPG flame range (strong blue dominance)
      const isBlueFlame =
        b > 160 &&
        g > 60 &&
        r < 120 &&
        b > g + 40 &&   // blue strongly higher than green
        b > r + 60;     // blue much higher than red

      if (isOrangeFlame || isBlueFlame) firePixels++;
    }

    const fireDetected = firePixels > 1200; // raised threshold again
    setFlameDetected(fireDetected);


  
      // LOG only when state changes
      if (fireDetected !== lastFlameState) {
        addLog(fireDetected ? " Flame Detected" : " Flame Lost");
        lastFlameState = fireDetected;
      }
  
      requestAnimationFrame(checkFrame);
    };
  
    const onPlay = () => requestAnimationFrame(checkFrame);
    video.addEventListener("play", onPlay);
  
    return () => video.removeEventListener("play", onPlay);
  }, [videoSrc]);
  

  return (
    <div className="page-container">
      <Navbar />

      <div className="section">
        <h2>Flame Detection System</h2>
        <p> Flame detection continuously monitors video input to identify active stove flames.
          If no flame is detected continuously for the configured time limit, an alarm will get triggered. </p>

        <input type="file" accept="video/*" onChange={handleFileChange} />

        {error && <p style={{ color: "red" }}>{error}</p>}

        {videoSrc && (
          <>
            <video ref={videoRef} src={videoSrc} controls autoPlay muted width="500" />
            <canvas ref={canvasRef} style={{ display: "none" }} />

            <p style={{ fontSize: "18px", marginTop: "10px" }}>
              Flame Status:{" "}
              <strong style={{ color: flameDetected ? "green" : "red" }}>
                {flameDetected ? " Flame Detected" : " No Flame"}
              </strong>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
