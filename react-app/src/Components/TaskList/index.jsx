import TaskItem from '../TaskItem'
import "../styles/TaskList.css";

export default function TaskList({ tasks, toggleTask, deleteTask }) {
  return (
    <div className="task-list">
      <ul>
        {tasks.map((task) => (
          <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
          />
        ))}
      </ul>
    </div>
  );
}
