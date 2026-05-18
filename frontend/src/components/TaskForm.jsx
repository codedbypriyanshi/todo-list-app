/**
 * Form to add a new task
 * Uses controlled input with useState in parent (App) via props
 */
function TaskForm({ value, onChange, onSubmit, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="What do you need to do?"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={loading}
        aria-label="New task title"
      />
      <button type="submit" className="btn btn-primary" disabled={loading || !value.trim()}>
        {loading ? 'Adding…' : 'Add Task'}
      </button>
    </form>
  );
}

export default TaskForm;
