/**
 * Main App component
 * Manages task state and coordinates API calls with Axios
 */
import { useState, useEffect, useCallback } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import * as taskApi from './services/api';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState(null);

  // Load all tasks when the app first mounts
  const loadTasks = useCallback(async () => {
    setError(null);
    try {
      const { data } = await taskApi.fetchTasks();
      setTasks(data);
    } catch (err) {
      setError('Could not load tasks. Is the backend running and MySQL connected?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // Add a new task via POST /api/tasks
  const handleAddTask = async () => {
    const title = newTitle.trim();
    if (!title) return;

    setAdding(true);
    setError(null);
    try {
      const { data } = await taskApi.createTask(title);
      setTasks((prev) => [data, ...prev]);
      setNewTitle('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add task');
    } finally {
      setAdding(false);
    }
  };

  // Mark complete/incomplete via PATCH /api/tasks/:id
  const handleToggle = async (id, completed) => {
    setBusyId(`update-${id}`);
    setError(null);
    try {
      const { data } = await taskApi.updateTask(id, completed);
      setTasks((prev) => prev.map((t) => (t.id === id ? data : t)));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    } finally {
      setBusyId(null);
    }
  };

  // Remove task via DELETE /api/tasks/:id
  const handleDelete = async (id) => {
    setBusyId(`delete-${id}`);
    setError(null);
    try {
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>To-Do List</h1>
        <p className="subtitle">Stay organized with React, Express & MySQL</p>
      </header>

      <main className="app-main">
        <section className="card">
          {error && (
            <div className="alert alert-error" role="alert">
              {error}
            </div>
          )}

          <TaskForm
            value={newTitle}
            onChange={setNewTitle}
            onSubmit={handleAddTask}
            loading={adding}
          />

          <TaskList
            tasks={tasks}
            loading={loading}
            onToggle={handleToggle}
            onDelete={handleDelete}
            busyId={busyId}
          />
        </section>
      </main>

      <footer className="app-footer">
        <small>Full-stack demo · REST API · Axios</small>
      </footer>
    </div>
  );
}

export default App;
