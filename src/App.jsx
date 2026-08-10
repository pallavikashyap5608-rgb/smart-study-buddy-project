import { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Dashboard from "./components/Dashboard/Dashboard";
import Todo from "./components/Todo/Todo";
import Notes from "./components/Notes/Notes";
import Timer from "./components/Timer/Timer";
import Progress from "./components/Progress/Progress";
import Goals from "./components/Goals/Goals";
import Streak from "./components/Streak/streak";
import StudyChart from "./components/StudyChart/StudyChart";
import Achievements from "./components/Achievements/Achievements";
import Notifications from "./components/Notifications/Notifications";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Tasks State
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });


  // Weekly Stats (Todo ke liye)
  const [weeklyStats, setWeeklyStats] = useState(() => {
    const savedStats = localStorage.getItem("weeklyStats");

    return savedStats
      ? JSON.parse(savedStats)
      : {
          Mon: 0,
          Tue: 0,
          Wed: 0,
          Thu: 0,
          Fri: 0,
          Sat: 0,
          Sun: 0,
        };
  });


  // Save Tasks
  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);


  // Save Weekly Stats
  useEffect(() => {
    localStorage.setItem(
      "weeklyStats",
      JSON.stringify(weeklyStats)
    );
  }, [weeklyStats]);


  return (
    <div className={darkMode ? "app dark" : "app"}>

      <Navbar
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
      />

      <Dashboard tasks={tasks} />


      <Todo
        tasks={tasks}
        setTasks={setTasks}
      />


      <Notes />

      <Timer />

      <Progress tasks={tasks} />

      <Goals />

      <Streak tasks={tasks} />


      {/* Chart now uses tasks directly */}
      <StudyChart tasks={tasks} />

       <Notifications tasks={tasks} />
      <Achievements tasks={tasks} />
      

    </div>
  );
}

export default App;