/**
 * REST API routes for tasks
 * Mounted at /api/tasks in server.js
 */
const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// GET /api/tasks - fetch all tasks
router.get('/', taskController.getAllTasks);

// POST /api/tasks - create a new task
router.post('/', taskController.createTask);

// PATCH /api/tasks/:id - mark task completed or not
router.patch('/:id', taskController.updateTask);

// DELETE /api/tasks/:id - remove a task
router.delete('/:id', taskController.deleteTask);

module.exports = router;
