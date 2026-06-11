# TaskFlow — Frontend

#Login as Admin
- email/password, try below for admin login
- admin@test.com / admin123

React single-page application for a full-stack task management system. Includes user task management, admin dashboard, role-based routing, and a Tailwind CSS UI.

> **Requires the [backend API](../task-manager-backend)** running on `http://localhost:5000`.

---

## Prerequisites

| Tool | Version |
|------|---------|
| [Node.js](https://nodejs.org/) | v18 or higher |
| [Backend API](../task-manager-backend) | Running on port `5000` |
| Git | Latest |

---

## Quick Start

### 1. Clone the repository

```bash
git clone <your-frontend-repo-url>
cd task-manager-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment variables (optional)

The app defaults to `http://localhost:5000/api`. To override, create a `.env` file:

```bash
cp .env.example .env
```

```env
VITE_API_URL=http://localhost:5000/api
```

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API base URL (default: `http://localhost:5000/api`) |

### 4. Start the backend first

In a separate terminal:

```bash
cd task-manager-backend
npm install
cp .env.example .env
# configure MONGO_URI and JWT_SECRET
npm run dev
npm run seed:admin   # optional — creates admin@test.com / admin123
```

### 5. Start the frontend

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173` or `http://localhost:5174`).

> **CORS:** The backend allows `http://localhost:5174` by default. If Vite runs on a different port, update `origin` in the backend `server.js`.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production (`dist/`) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## Demo Accounts

After running `npm run seed:admin` on the backend:

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@test.com` | `admin123` |

Regular users can register at `/register`. Registration always creates a `user` role account.

---

## Application Routes

| Route | Access | Page |
|-------|--------|------|
| `/` | Auto-redirect | Dashboard or Admin based on role |
| `/login` | Public | Sign in |
| `/register` | Public | Create account |
| `/dashboard` | User (logged in) | My tasks — create, edit, delete, filter |
| `/admin` | Admin only | Analytics dashboard |
| `/admin/users` | Admin only | User management |
| `/admin/tasks` | Admin only | All tasks monitoring |
| `/admin/logs` | Admin only | Activity audit logs |

### Role-based behavior

- **Guests** → redirected to `/login`
- **Users** → see **My Tasks** in navbar; `/admin/*` redirects to `/dashboard`
- **Admins** → see admin menu; login redirects to `/admin`

---

## Features

### User Dashboard (`/dashboard`)

- Personal task statistics (total, completed, in progress, pending)
- Create, edit, and delete tasks
- Update task status inline
- Filter tasks by status

### Admin Dashboard (`/admin`)

- Platform analytics: total users, total tasks, completed, pending
- Completion rate overview
- Quick links to admin sections

### User Management (`/admin/users`)

- View all registered users
- Activate / deactivate accounts
- Delete users (non-admin)

### Task Monitoring (`/admin/tasks`)

- View all tasks across users
- Search by task title or owner
- Delete any task

### Activity Logs (`/admin/logs`)

- View platform activity (login, task CRUD, etc.)
- Filter by action type

---

## Project Structure

```
task-manager-frontend/
├── public/                  # Static assets
├── src/
│   ├── api/
│   │   ├── axios.js         # Axios instance (base URL, cookies)
│   │   ├── authApi.js       # Auth API helpers
│   │   └── adminApi.js      # Admin API helpers
│   ├── components/
│   │   ├── Navbar.jsx       # Role-based navigation
│   │   ├── Layout.jsx       # Page wrapper
│   │   ├── ProtectedRoute.jsx
│   │   ├── AdminRoute.jsx
│   │   ├── StatCard.jsx
│   │   ├── Modal.jsx
│   │   └── LoadingSpinner.jsx
│   ├── context/
│   │   ├── AuthContext.jsx  # Auth state & session
│   │   └── TaskContext.jsx  # User task state
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   └── admin/
│   │       ├── AdminDashboard.jsx
│   │       ├── UserManagement.jsx
│   │       ├── TaskMonitoring.jsx
│   │       └── ActivityLogs.jsx
│   ├── App.jsx              # Routes
│   ├── main.jsx             # Entry point
│   └── index.css            # Tailwind imports
├── index.html
├── vite.config.js
├── .env.example
└── package.json
```

---

## API Integration

All requests use **cookie-based JWT auth** (`withCredentials: true`).

| Frontend module | Backend endpoints |
|-----------------|-------------------|
| `AuthContext` | `POST /api/auth/register`, `login`, `logout`, `GET /me` |
| `TaskContext` | `POST/GET/PUT/DELETE /api/tasks` |
| `adminApi.js` | `GET/DELETE /api/admin/users`, `PUT /users/:id/status`, `GET/DELETE /api/admin/tasks`, `GET /api/admin/logs` |

---

## Production Build

```bash
npm run build
npm run preview
```

Set the production API URL before building:

```env
VITE_API_URL=https://your-api-domain.com/api
```

Deploy the `dist/` folder to any static host (Vercel, Netlify, etc.). Ensure the backend CORS `origin` includes your deployed frontend URL.

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| CORS error in browser | Backend must allow your frontend origin (e.g. `http://localhost:5174`) with `credentials: true` |
| `Network Error` / API unreachable | Ensure backend is running on port `5000` |
| Login returns `User not found` | Use `email` + `password`; confirm account exists |
| Admin pages redirect to dashboard | User needs `role: "admin"` — run `npm run seed:admin` on backend |
| Session lost on refresh | Check cookies are enabled; backend `JWT_SECRET` must be stable |
| Wrong API URL | Set `VITE_API_URL` in `.env` and restart `npm run dev` |

---

## Tech Stack

- **React 19** + **Vite 8**
- **React Router 7** — client-side routing
- **Tailwind CSS 4** — styling (`@tailwindcss/vite`)
- **Axios** — HTTP client with cookie credentials
- **Context API** — global auth & task state

---

## Full Stack Setup (Recruiter Checklist)

```bash
# Terminal 1 — Backend
cd task-manager-backend
npm install && cp .env.example .env
# edit .env → set MONGO_URI and JWT_SECRET
npm run dev
npm run seed:admin

# Terminal 2 — Frontend
cd task-manager-frontend
npm install
npm run dev
```

1. Open `http://localhost:5174` (or the port Vite prints)
2. Login as `admin@test.com` / `admin123` for admin features
3. Or register a new user at `/register` for the user dashboard
