import "../styles/TaskItem.css";

export default function TaskList({ task, toggleTask, deleteTask }) {
  return (
    <div className="task-item">
      <li key={task.id}>
        <span
          className="task-text"
          onClick={() => toggleTask(task.id)}
          style={{ textDecoration: task.completed ? "line-through" : "none" }}
        >
          {task.text}
        </span>
        {task.completed ? "✔️" : ""}
      </li>
      <button className="delete-button" onClick={() => deleteTask(task.id)}>
        ❌
      </button>
    </div>
  );
}
