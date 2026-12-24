# TaskFlow – Backend

The backend API for **TaskFlow**, a task management application built using the MERN stack.

It provides user authentication, task management, task filtering, and dashboard statistics.

## 🚀 Tech Stack

- **Node.js** – JavaScript runtime
- **Express.js** – Backend framework
- **MongoDB** – NoSQL database
- **Mongoose** – MongoDB object modeling
- **JWT** – User authentication
- **bcryptjs** – Password hashing
- **dotenv** – Environment variable management
- **CORS** – Cross-origin resource sharing
- **Nodemon** – Development server auto-restart

## 📁 Project Structure

```text
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── taskController.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── validateMiddleware.js
│   ├── errorMiddleware.js
│   └── notFoundMiddleware.js
│
├── models/
│   ├── User.js
│   └── Task.js
│
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
│
├── services/
│   ├── authService.js
│   └── taskService.js
│
├── utils/
│   ├── generateToken.js
│   └── ApiError.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the backend directory

```bash
cd taskflow/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the backend root directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_long_random_secret

CLIENT_URL=http://localhost:5173

NODE_ENV=development
```

Replace the placeholder values with your actual configuration.

**Important:** Never commit your `.env` file or expose your database credentials and JWT secret.

### 5. Start the development server

```bash
npm run dev
```

To start the server normally:

```bash
npm start
```

## 🌐 API Base URL

```text
http://localhost:5000/api
```

## 🔐 Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |
| GET | `/api/auth/me` | Get authenticated user details |

### Authentication

Protected endpoints require a valid JWT.

Include the token in the request header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📝 Task Management APIs

All task endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all user tasks |
| GET | `/api/tasks/stats` | Get task statistics |
| GET | `/api/tasks/:id` | Get a specific task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Task Filtering

The task API supports query parameters:

```text
GET /api/tasks?status=pending

GET /api/tasks?priority=high

GET /api/tasks?search=project

GET /api/tasks?page=1&limit=10
```

## 📊 Task Properties

| Property | Allowed values |
|---|---|
| title | String |
| description | String |
| status | pending, in-progress, completed |
| priority | low, medium, high |
| dueDate | Date |
| user | User ObjectId |

## 🛡️ Security Features

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected task routes.
- User-specific task access.
- Request validation.
- Centralized error handling.
- Environment-based secret management.

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm start` | Start the production server |
| `npm run dev` | Start the development server using Nodemon |

## 🧪 API Testing

API endpoints can be tested using Postman or another HTTP client.

Recommended testing sequence:

1. Register a new user.
2. Log in using the registered credentials.
3. Copy the returned JWT.
4. Use the JWT for protected requests.
5. Create a task.
6. Retrieve tasks.
7. Update a task.
8. Delete a task.
9. Check dashboard statistics.

## 👨‍💻 Project Information

**Project:** TaskFlow – Task Management System

**Architecture:** MERN Stack

**Backend:** Node.js, Express.js and MongoDB

**Frontend:** React.js

---

*TaskFlow – Organize your work. Manage your tasks. Track your progress.*