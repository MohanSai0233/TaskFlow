# TaskFlow

TaskFlow is a React and Express task management application backed by Supabase Auth and PostgreSQL.

## Project structure

```text
TaskFlow/
├── frontend/       # React and Vite application
├── backend/        # Express API
├── supabase/       # PostgreSQL schema and RLS configuration
├── .env            # Combined local environment configuration
├── .env.example    # Combined environment variable template
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js and npm
- A Supabase project

## Environment setup

Copy `.env.example` to `.env` in the repository root, then replace the placeholders:

```env
PORT=5000
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_PUBLISHABLE_KEY=your-publishable-key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
VITE_API_URL=http://localhost:5000/api
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Never commit `.env` or real credentials.

Do not use a Supabase secret/service-role key in the frontend or browser configuration.

Run [supabase/schema.sql](supabase/schema.sql) in the Supabase SQL editor to create the `tasks` table and row-level security policies.

## Install and run

From the repository root:

```powershell
cd backend
npm install
npm run dev
```

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- API base: `http://localhost:5000/api`

Restart both servers after changing environment variables.

## Frontend

The frontend is built with React and Vite. It uses `VITE_API_URL` for API requests and requires API responses to contain `user` and `token` for authentication, `tasks` for task lists, and `task` for task-by-ID/create/update responses.

Validation:

```powershell
cd frontend
npm run lint
npm run build
```

## Backend

The backend is built with Node.js, Express, MongoDB/Mongoose, JWT authentication, bcryptjs, and CORS.

Backend scripts:

```powershell
cd backend
npm start
npm run dev
```

Create or update Supabase configuration in the root `.env`.

## API

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in a user |
| GET | `/api/auth/me` | Get authenticated user details |

Protected endpoints require `Authorization: Bearer YOUR_JWT_TOKEN`.

### Tasks

All task endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get user tasks |
| GET | `/api/tasks/stats` | Get task statistics |
| GET | `/api/tasks/:id` | Get a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Tasks support filtering and pagination query parameters such as `status`, `priority`, `search`, `page`, and `limit`.
