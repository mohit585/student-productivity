
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // ---------------- TODO ----------------
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: task, done: false }]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ---------------- TIMER ----------------
  const [time, setTime] = useState(1500); // 25 min
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running && time > 0) {
      interval = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [running, time]);

  const formatTime = () => {
    const mins = Math.floor(time / 60);
    const secs = time % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // ---------------- NOTES ----------------
  const [notes, setNotes] = useState(() => {
    return localStorage.getItem("notes") || "";
  });

  useEffect(() => {
    localStorage.setItem("notes", notes);
  }, [notes]);

  return (
    <div className="container">
      <h1>📚 Student Productivity App</h1>

      {/* TODO */}
      <div className="card">
        <h2>📝 Tasks</h2>
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>

        <ul>
          {tasks.map((t) => (
            <li key={t.id}>
              <span
                onClick={() => toggleTask(t.id)}
                className={t.done ? "done" : ""}
              >
                {t.text}
              </span>
              <button onClick={() => deleteTask(t.id)}>❌</button>
            </li>
          ))}
        </ul>
      </div>

      {/* TIMER */}
      <div className="card">
        <h2>⏱ Study Timer</h2>
        <h3>{formatTime()}</h3>
        <button onClick={() => setRunning(!running)}>
          {running ? "Pause" : "Start"}
        </button>
        <button onClick={() => setTime(1500)}>Reset</button>
      </div>

      {/* NOTES */}
      <div className="card">
        <h2>📖 Notes</h2>
        <textarea
          rows="5"
          placeholder="Write your notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>
    </div>
  );
}

export default App;