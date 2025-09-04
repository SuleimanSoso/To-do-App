import { useState } from "react";
import "../styles/TaskInput.css";

export default function TaskInput({addTask}) {
  const [input, setInput] = useState("");

  function handleAddTask() {
    addTask(input);
    setInput("");
  }
  return (
    <div className="app-container">
      <h1 className="app-title">My To-Do App</h1>

      <input
        type="text"
        placeholder="Enter a task..."
        value={input}
        onChange={(event) => setInput(event.target.value)}
        className="task-input"
      />
      <button className="add-button" onClick={handleAddTask}>
        Add
      </button>
    </div>
  );
}
