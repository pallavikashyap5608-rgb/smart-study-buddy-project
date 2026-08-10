import "./Progress.css";

function Progress({ tasks }) {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const percentage =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="progress">
      <h2>📊 Study Progress</h2>

      <p>Total Tasks: {totalTasks}</p>
      <p>✅ Completed Tasks: {completedTasks}</p>
      <p>⏳ Pending Tasks: {pendingTasks}</p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <p>{percentage}% Completed</p>
    </div>
  );
}

export default Progress;