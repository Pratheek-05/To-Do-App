# Full-Stack React To-Do App (Vite + Express)

## Project structure

- `backend/` - Express API for todos
- `frontend/` - React + Vite web app

## Setup

### 1. Backend
```bash
cd backend
npm install
npm run dev
```
API runs at `http://localhost:4000`.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

## Features

- Create/Edit/Delete/Toggle tasks
- Full-stack REST API
- Inline, dynamic UI with animations
- Responsive design with modern styling

## Notes

- Tasks are in-memory; restart backend resets data.
- Easy to switch to a database (MongoDB/PostgreSQL) by replacing `todos` array.
