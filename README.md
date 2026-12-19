# Orbit â€” Task & Habit Tracker

Full-stack task manager (`task_manager-`) for tracking daily tasks and habits: an Express REST API backend plus a React/Vite frontend.

## âœ¨ Features

- Task & habit tracking UI (Orbit dashboard)
- REST API backend with persistent JSON store (`backend/data/store.json`)
- Dev mode with auto-restart on the backend (`node --watch`)

## ðŸ› ï¸ Tech Stack

- **Backend:** Node.js, Express, CORS, dotenv, Morgan
- **Frontend:** React 18, Vite, Tailwind CSS, Lucide icons

## ðŸš€ Setup Guide

### Prerequisites

- Node.js 18+

### 1. Backend

```powershell
git clone https://github.com/bhnandan313-pixel/task_manager-.git
cd task_manager-\backend
npm install
Copy-Item .env.example .env   # then fill in your values in .env
npm start                     # production: node server.js
# or for development with auto-reload:
npm run dev                   # node --watch server.js
```

### 2. Frontend (new terminal)

```powershell
cd task_manager-\frontend
npm install
npm run dev
```

Open the Vite URL printed in your terminal (usually `http://localhost:5173`).

### Production build (frontend)

```powershell
cd frontend
npm run build
npm run preview
```

## ðŸ“ Project Structure

```
backend/
â”œâ”€â”€ server.js          # Express API entry point
â”œâ”€â”€ data/store.json    # Task/habit data store
â””â”€â”€ .env.example       # Environment variables template
frontend/
â”œâ”€â”€ index.html         # "Orbit | Task & Habit Tracker"
â””â”€â”€ src/               # React app
```

---

*Made by [Nandan B H](https://github.com/bhnandan313-pixel)*
