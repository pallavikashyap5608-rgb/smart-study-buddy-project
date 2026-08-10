import "./Achievements.css";

function Achievements({ tasks }) {
  const completed = tasks.filter(task => task.completed).length;

  return (
    <div className="achievements">
      <h2>🏆 Achievements</h2>

      <div className="badges">

        <div className={completed >= 10 ? "badge unlocked" : "badge"}>
          🥉 Bronze
          <p>Complete 10 Tasks</p>
        </div>

        <div className={completed >= 25 ? "badge unlocked" : "badge"}>
          🥈 Silver
          <p>Complete 25 Tasks</p>
        </div>

        <div className={completed >= 50 ? "badge unlocked" : "badge"}>
          🥇 Gold
          <p>Complete 50 Tasks</p>
        </div>

        <div className={completed >= 100 ? "badge unlocked" : "badge"}>
          👑 Master
          <p>Complete 100 Tasks</p>
        </div>

      </div>
    </div>
  );
}

export default Achievements;