import React, { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");

  // Load tasks from Local Storage when page loads
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  // Save tasks to Local Storage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const addTask = () => {
    if (!taskName) return;
    const newTask = { id: Date.now(), name: taskName };
    setTasks([...tasks, newTask]);
    setTaskName("");
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Mini Task Manager</h1>
      <input
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        placeholder="New Task"
        style={{ padding: "5px", marginRight: "5px" }}
      />
      <button onClick={addTask} style={{ padding: "5px" }}>Add</button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginTop: "5px" }}>
            {task.name}{" "}
            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
