import { useState, useEffect } from "react";
import "./Goals.css";

function Goals() {
  const [goal, setGoal] = useState("");
  const [goals, setGoals] = useState(() => {
    const savedGoals = localStorage.getItem("goals");
    return savedGoals ? JSON.parse(savedGoals) : [];
  });

  const addGoal = () => {
    if (goal.trim() === "") return;

    setGoals([...goals, goal]);
    setGoal("");
  };

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  return (
    <div className="goals">
      <h2>🎯 Daily Goals</h2>

      <div className="goal-input">
        <input
          type="text"
          placeholder="Enter your daily goal..."
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        />

        <button onClick={addGoal}>Add Goal</button>
      </div>

      <ul>
        {goals.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Goals;