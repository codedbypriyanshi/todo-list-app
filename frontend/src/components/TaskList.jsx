/**
 * Renders the list of tasks or empty/loading states
 */
import TaskItem from './TaskItem';

function TaskList({ tasks, loading, onToggle, onDelete, busyId }) {
  if (loading) {
    return <p className="status-message">Loading tasks…</p>;
  }

  if (tasks.length === 0) {
    return (
      <p className="status-message empty">
        No tasks yet. Add one above to get started!
      </p>
    );
  }

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <>
      <p className="task-stats">
        {completedCount} of {tasks.length} completed
      </p>
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            updating={busyId === `update-${task.id}`}
            deleting={busyId === `delete-${task.id}`}
          />
        ))}
      </ul>
    </>
  );
}

export default TaskList;
