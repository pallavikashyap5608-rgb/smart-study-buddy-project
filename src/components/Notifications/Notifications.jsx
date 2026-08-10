import "./Notifications.css";

function Notifications({ tasks =[] }) {
  const today = new Date().toISOString().split("T")[0];

  const overdueTasks = ( tasks|| []).filter(
    (task) =>
      task.dueDate &&
      task.dueDate < today &&
      !task.completed
  ).length;

  const todayTasks = (tasks || []).filter(
    (task) =>
      task.dueDate === today &&
      !task.completed
  ).length;

  return (
    <div className="notifications">
      <h2>🔔 Notifications</h2>

      {overdueTasks > 0 ? (
        <p>⚠️ {overdueTasks} Overdue Task(s)</p>
      ) : (
        <p>✅ No overdue tasks</p>
      )}

      {todayTasks > 0 ? (
        <p>📅 {todayTasks} Task(s) Due Today</p>
      ) : (
        <p>🎉 No tasks due today</p>
      )}
    </div>
  );
}

export default Notifications;