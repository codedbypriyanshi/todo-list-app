/**
 * Express server entry point
 * Serves REST API for the To-Do List application
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware: parse JSON bodies and allow frontend (different port) to call API
app.use(cors());
app.use(express.json());

// Root URL — this server is API-only; the React UI runs on port 3000
app.get('/', (req, res) => {
  res.json({
    message: 'To-Do API is running. Open the app at http://localhost:3000',
    endpoints: {
      health: 'GET /api/health',
      tasks: 'GET /api/tasks',
    },
  });
});

// Health check - useful when testing if server is running
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'To-Do API is running' });
});

// All task endpoints live under /api/tasks
app.use('/api/tasks', taskRoutes);

app.listen(PORT, () => {
  console.log(`API server: http://localhost:${PORT}`);
  console.log(`Open the app: http://localhost:3000 (run "npm run dev" in frontend/)`);
});
