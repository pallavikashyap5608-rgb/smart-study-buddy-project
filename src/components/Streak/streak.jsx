import { useState, useEffect } from "react";
import "./Streak.css";

function Streak({ tasks }) {
  const [streak, setStreak] = useState(() => {
    return Number(localStorage.getItem("streak")) || 0;
  });

  useEffect(() => {
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem("lastStudyDate");

    // Check if at least one task is completed
    const hasCompletedTask = tasks.some((task) => task.completed);

    if (hasCompletedTask && lastDate !== today) {
      const newStreak = streak + 1;

      setStreak(newStreak);
      localStorage.setItem("streak", newStreak);
      localStorage.setItem("lastStudyDate", today);
    }
  }, [tasks, streak]);
return (
  <div className="streak">
    <h2 style={{ color: "red", fontSize: "30px" }}>
      🔥 Study Streak
    </h2>

    <h1 style={{ color: "blue" }}>
      {streak} Days
    </h1>

    <p style={{ color: "green" }}>
      Complete at least one task every day!
    </p>
  </div>
);
}

export default Streak;