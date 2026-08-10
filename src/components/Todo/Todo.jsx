import { useState } from "react";
import "./Todo.css";

function Todo({
  tasks,
  setTasks,
  
}) {
  const [task, setTask] = useState("");
  const [category, setCategory] = useState("Study");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
const [filterCategory, setFilterCategory] = useState("All");
const [filterPriority, setFilterPriority] = useState("All");
const [filterStatus, setFilterStatus] = useState("All");

  const [editIndex, setEditIndex] = useState(null);
  const [editTask, setEditTask] = useState("");

  // Add Task
  const addTask = () => {
  if (task.trim() === "") return;

  const newTask = {
    text: task,
    completed: false,
    category: category,
    priority: priority,
    dueDate: dueDate,
    
  };



    setTasks([...tasks, newTask]);

    setTask("");
    setCategory("Study");
    setPriority("Medium");
    setDueDate("");
  };

  // Delete Task
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // Done / Undo
// Done / Undo
const toggleComplete = (index) => {
  const updatedTasks = [...tasks];

  updatedTasks[index].completed =
    !updatedTasks[index].completed;

  if (updatedTasks[index].completed) {
    updatedTasks[index].completedDate =
      new Date().toISOString();
  } else {
    updatedTasks[index].completedDate = null;
  }



    setTasks(updatedTasks);
  };

  // Save Edit
  const saveEdit = () => {
    if (editTask.trim() === "") return;

    const updatedTasks = [...tasks];

    updatedTasks[editIndex] = {
      ...updatedTasks[editIndex],
      text: editTask,
    };

    setTasks(updatedTasks);

    setEditIndex(null);
    setEditTask("");
  };
  const filteredTasks = tasks.filter((item) => {
  const matchSearch = item.text
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchCategory =
    filterCategory === "All" ||
    (item.category || "Study") === filterCategory;

  const matchPriority =
    filterPriority === "All" ||
    (item.priority || "Medium") === filterPriority;

  const matchStatus =
    filterStatus === "All" ||
    (filterStatus === "Completed" && item.completed) ||
    (filterStatus === "Pending" && !item.completed);

  return (
    matchSearch &&
    matchCategory &&
    matchPriority &&
    matchStatus
  );
});

  return (
    <div className="todo">
      <h2>📋 My Tasks</h2>

      
        <div className="todo-input">
  <input
    type="text"
    placeholder="🔍 Search Task..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    value={filterCategory}
    onChange={(e) => setFilterCategory(e.target.value)}
  >
    <option>All</option>
    <option>Study</option>
    <option>Work</option>
    <option>Personal</option>
    <option>Health</option>
  </select>

  <select
    value={filterPriority}
    onChange={(e) => setFilterPriority(e.target.value)}
  >
    <option>All</option>
    <option>High</option>
    <option>Medium</option>
    <option>Low</option>
  </select>

  <select
    value={filterStatus}
    onChange={(e) => setFilterStatus(e.target.value)}
  >
    <option>All</option>
    <option>Completed</option>
    <option>Pending</option>
  </select>

        <input
          type="text"
          placeholder="Enter your task..."
          value={editIndex !== null ? editTask : task}
          onChange={(e) =>
            editIndex !== null
              ? setEditTask(e.target.value)
              : setTask(e.target.value)
          }
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Study">📚 Study</option>
          <option value="Work">💼 Work</option>
          <option value="Personal">🏠 Personal</option>
          <option value="Health">💪 Health</option>
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="High">🔴 High</option>
          <option value="Medium">🟡 Medium</option>
          <option value="Low">🟢 Low</option>
        </select>
        
        <input
  type="date"
  value={dueDate}
  onChange={(e) => setDueDate(e.target.value)}
/>

        <button onClick={editIndex !== null ? saveEdit : addTask}>
          {editIndex !== null ? "Save" : "Add"}
        </button>
      </div>

      <ul>
        {filteredTasks.map((item) => {
  const index = tasks.indexOf(item);
      return (
          <li key={index}>
            <div className="task-top">
              <span
                className={item.completed ? "completed" : ""}
              >
                {item.text}
              </span>

              <div className="task-info">
                <span className="category">
                  📚 {item.category || "Study"}
                </span>

                <span
                  className={`priority-${(
                    item.priority || "Medium"
                  ).toLowerCase()}`}
                >
                  {item.priority || "Medium"}
                </span>
              </div>
            </div>
            {item.dueDate && (
  <span className="due-date">
    📅 Due: {item.dueDate}
  </span>
            )}
  {item.dueDate &&
 !item.completed &&
 new Date(item.dueDate) < new Date() && (
  <span className="overdue">
    ⚠️ Overdue
  </span>
)}


            <div className="task-buttons">
              <button onClick={() => toggleComplete(index)}>
                {item.completed ? "Undo" : "Done"}
              </button>

              <button
                onClick={() => {
                  setEditIndex(index);
                  setEditTask(item.text);
                }}
              >
                Edit
              </button>

              <button onClick={() => deleteTask(index)}>
                Delete
              </button>
            </div>
          </li>
  );
})}

      
      </ul>
    </div>
  );
}

export default Todo;