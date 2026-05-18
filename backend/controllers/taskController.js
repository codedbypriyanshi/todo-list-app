/**
 * Task controller - handles HTTP requests and talks to the database
 */
const pool = require('../config/db');

// GET all tasks
const getAllTasks = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, title, completed, created_at FROM tasks ORDER BY created_at DESC'
    );
    // MySQL returns 0/1 for boolean; convert to true/false for the frontend
    const tasks = rows.map((row) => ({
      ...row,
      completed: Boolean(row.completed),
    }));
    res.json(tasks);
  } catch (error) {
    console.error('getAllTasks error:', error);
    res.status(500).json({ message: 'Failed to fetch tasks' });
  }
};

// POST create task
const createTask = async (req, res) => {
  const { title } = req.body;
  if (!title || !String(title).trim()) {
    return res.status(400).json({ message: 'Task title is required' });
  }

  try {
    const [result] = await pool.query('INSERT INTO tasks (title) VALUES (?)', [
      String(title).trim(),
    ]);
    const [rows] = await pool.query(
      'SELECT id, title, completed, created_at FROM tasks WHERE id = ?',
      [result.insertId]
    );
    const task = { ...rows[0], completed: Boolean(rows[0].completed) };
    res.status(201).json(task);
  } catch (error) {
    console.error('createTask error:', error);
    res.status(500).json({ message: 'Failed to create task' });
  }
};

// PATCH update completed status
const updateTask = async (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;

  if (typeof completed !== 'boolean') {
    return res.status(400).json({ message: 'completed must be a boolean' });
  }

  try {
    const [result] = await pool.query(
      'UPDATE tasks SET completed = ? WHERE id = ?',
      [completed ? 1 : 0, id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }
    const [rows] = await pool.query(
      'SELECT id, title, completed, created_at FROM tasks WHERE id = ?',
      [id]
    );
    const task = { ...rows[0], completed: Boolean(rows[0].completed) };
    res.json(task);
  } catch (error) {
    console.error('updateTask error:', error);
    res.status(500).json({ message: 'Failed to update task' });
  }
};

// DELETE task
const deleteTask = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM tasks WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('deleteTask error:', error);
    res.status(500).json({ message: 'Failed to delete task' });
  }
};

module.exports = {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
};
