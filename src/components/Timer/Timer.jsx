import { useState, useEffect } from "react";
import "./Timer.css";

function Timer() {
  const [time, setTime] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  // Notification permission
  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission();
    }
  }, []);

  // Timer
  useEffect(() => {
    let interval;

    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, time]);

  // Timer Complete
  useEffect(() => {
    if (time === 0) {
      setIsRunning(false);

      // Alert
      alert("⏰ Time's Up! Take a short break.");

      // Browser Notification
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("⏰ Pomodoro Complete!", {
          body: "Great Job! Take a 5-minute break and come back refreshed.",
          icon: "/vite.svg",
        });
      }
    }
  }, [time]);

  // Reset Timer
  const resetTimer = () => {
    setTime(25 * 60);
    setIsRunning(false);
  };

  return (
    <div className="timer">
      <h2>⏱️ Pomodoro Timer</h2>

      <h1>
        {Math.floor(time / 60)}:
        {String(time % 60).padStart(2, "0")}
      </h1>

      <div className="timer-buttons">
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? "Pause" : "Start"}
        </button>

        <button onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
}

export default Timer;