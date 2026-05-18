/**
 * Axios API client for talking to the Express backend
 * In development, Vite proxies /api to http://localhost:5000
 */
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://todo-backend-5izm.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Fetch all tasks from MySQL via REST API
export const fetchTasks = () => api.get('/tasks');

// Create a new task
export const createTask = (title) => api.post('/tasks', { title });

// Toggle completed status
export const updateTask = (id, completed) =>
  api.patch(`/tasks/${id}`, { completed });

// Delete a task
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export default api;
