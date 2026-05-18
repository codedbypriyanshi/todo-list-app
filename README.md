# To-Do List — Full-Stack Web App

A full-stack task manager built with **React**, **Node.js**, **Express**, **MySQL**, and **Axios**. Tasks are stored in MySQL and accessed through a REST API.

## Features

- Add, view, complete, and delete tasks
- Tasks persisted in MySQL
- REST API on the backend
- Responsive, modern UI
- Functional React components with hooks

## Project Structure

```
todo-app/
├── backend/
│   ├── config/
│   │   └── db.js              # MySQL connection pool
│   ├── controllers/
│   │   └── taskController.js  # Request handlers
│   ├── database/
│   │   └── schema.sql         # Database setup script
│   ├── routes/
│   │   └── taskRoutes.js      # REST routes
│   ├── .env.example
│   ├── package.json
│   └── server.js              # Express entry point
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskItem.jsx
│   │   │   └── TaskList.jsx
│   │   ├── services/
│   │   │   └── api.js         # Axios API calls
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## REST API Endpoints

| Method | Endpoint         | Description             |
| ------ | ---------------- | ----------------------- |
| GET    | `/api/tasks`     | Get all tasks           |
| POST   | `/api/tasks`     | Create task `{ title }` |
| PATCH  | `/api/tasks/:id` | Update `{ completed }`  |
| DELETE | `/api/tasks/:id` | Delete a task           |
| GET    | `/api/health`    | Server health check     |

---

## Step-by-Step Setup

### Prerequisites

Install these before you start:

1. [Node.js](https://nodejs.org/) (v18 or newer recommended)
2. [MySQL](https://dev.mysql.com/downloads/) (MySQL Server + client)
3. A code editor (e.g. VS Code)

Verify installations:

```bash
node -v
npm -v
mysql --version
```

---

### Step 1: Clone or open the project

```bash
cd C:\Users\priya\projects\todo-app
```

---

### Step 2: Set up MySQL database

1. Start the MySQL service (Windows: Services app → MySQL → Start, or MySQL Workbench).

2. Log in to MySQL:

```bash
mysql -u root -p
```

3. Run the schema script (from the project folder):

```bash
mysql -u root -p < backend/database/schema.sql
```

Or paste the contents of `backend/database/schema.sql` into MySQL Workbench and execute.

This creates the `todo_db` database and the `tasks` table.

---

### Step 3: Configure the backend

1. Go to the backend folder:

```bash
cd backend
```

2. Copy the example environment file:

```bash
copy .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

3. Edit `.env` with your MySQL password:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_password
DB_NAME=todo_db
```

4. Install dependencies:

```bash
npm install
```

5. Start the server:

```bash
npm run dev
```

You should see: `Server running on http://localhost:5000`

6. Test the API in a browser or terminal:

```bash
curl http://localhost:5000/api/health
```

---

### Step 4: Set up the frontend

Open a **new terminal** (keep the backend running).

1. Go to the frontend folder:

```bash
cd C:\Users\priya\projects\todo-app\frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the URL shown in the terminal (usually **http://localhost:3000**).

The Vite dev server proxies `/api` requests to the Express server on port 5000.

---

### Step 5: Use the app

1. Type a task in the input and click **Add Task**.
2. Check the box to mark a task complete.
3. Click **×** to delete a task.
4. Refresh the page — tasks should still be there (loaded from MySQL).

---

## Troubleshooting

| Problem                            | Solution                                                         |
| ---------------------------------- | ---------------------------------------------------------------- |
| `ECONNREFUSED` / cannot load tasks | Start the backend (`npm run dev` in `backend/`)                  |
| MySQL access denied                | Check `DB_USER` and `DB_PASSWORD` in `.env`                      |
| Unknown database `todo_db`         | Run `backend/database/schema.sql` again                          |
| Port 5000 in use                   | Change `PORT` in `.env` and update `vite.config.js` proxy target |

---

## Production build (optional)

```bash
cd frontend
npm run build
```

Serve the `frontend/dist` folder with any static host. Point API calls to your deployed backend URL (update `baseURL` in `src/services/api.js`).

---

## Tech stack

- **Frontend:** React 18, Vite, Axios, CSS
- **Backend:** Node.js, Express.js
- **Database:** MySQL (mysql2 driver)
