/**
 * Single task row: checkbox, title, delete button
 */
function TaskItem({ task, onToggle, onDelete, updating, deleting }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <label className="task-checkbox-label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id, !task.completed)}
          disabled={updating || deleting}
          aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <span className="checkmark" aria-hidden="true" />
      </label>
      <span className="task-title">{task.title}</span>
      <button
        type="button"
        className="btn btn-danger btn-icon"
        onClick={() => onDelete(task.id)}
        disabled={deleting || updating}
        aria-label={`Delete task: ${task.title}`}
      >
        {deleting ? '…' : '×'}
      </button>
    </li>
  );
}

export default TaskItem;
