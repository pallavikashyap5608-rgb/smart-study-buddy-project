import "./Dashboard.css";

function Dashboard({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const highPriority = tasks.filter(
    (task) => task.priority === "High"
  ).length;

  return (
    <div className="dashboard">
      <h2>📚 Welcome Back</h2>
      <p>Let's make today productive!</p>

      <div className="cards">
        <div className="card">
          <h3>📝 Total Tasks</h3>
          <h1>{total}</h1>
        </div>

        <div className="card">
          <h3>✅ Completed</h3>
          <h1>{completed}</h1>
        </div>

        <div className="card">
          <h3>⏳ Pending</h3>
          <h1>{pending}</h1>
        </div>

        <div className="card">
          <h3>🔴 High Priority</h3>
          <h1>{highPriority}</h1>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;