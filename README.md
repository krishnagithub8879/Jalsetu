<!-- Purpose: Explains JalSetu features, organisation, setup, and API contracts. -->
# JalSetu — Citizen Water Issue Tracker (UN SDG 6)

JalSetu is a full-stack MERN application built in support of **UN Sustainable Development Goal 6: Clean Water and Sanitation**. It enables citizens to report local water problems—such as contaminated tap water, pipe leakages, supply cut-offs, and low pressure—and track municipal resolution from initial submission through repair to verified completion.

---

## Features

- **Public Editorial Landing Page (`/`)**: Displays live platform counts (`getStats()`), supported issue categories with per-type counts, and the 3 newest citizen reports (`getReports()`).
- **Filterable Water Issue Ledger (`/reports`)**: Filter reports by status (`Reported`, `In Progress`, `Resolved`), issue type, city/area search, or logged-in user's own submissions (`?mine=1`).
- **Report Detail & Lifecycle Tracker (`/reports/:id`)**: Full report metadata with a 3-step visual progress tracker and admin status/delete controls.
- **Analytics Dashboard (`/dashboard`)**: KPI cards and interactive Recharts visualizations (status breakdown donut chart and issue-type bar chart).
- **Issue Submission (`/new`)**: Protected form with client- and server-side validation.
- **User Profile (`/profile`)**: Protected account page showing citizen/admin summary counts, recent submissions, and display name editing.
- **Role-Based Access Control (JWT + bcrypt)**:
  - **Visitor**: Browse landing page, public reports, report details, and dashboard.
  - **Citizen (`user`)**: Register/log in, submit reports, filter own reports, and update display name.
  - **Admin (`admin`)**: Update report statuses and delete reports (enforced server-side).

---

## Tech Stack

- **Frontend (`client/`)**: React 18, Vite, React Router v6, Tailwind CSS, Lucide React, Recharts, Axios
- **Backend (`server/`)**: Node.js, Express, MongoDB, Mongoose, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `express-validator`, `helmet`, `cors`, `express-rate-limit`, `morgan`

---

## How this project is organised

- `client/src/main.jsx` starts the React application, while `App.jsx` defines the routes and shared shell.
- `client/src/pages/` contains route-level screens; each page keeps its request and page state close to the screen that uses it.
- `client/src/components/` contains reusable UI pieces, grouped by feature such as `landing/`, `reports/`, `report-detail/`, `profile/`, and `sidebar/`.
- `client/src/api.js` is the single frontend request layer, and `AuthContext.jsx` owns the logged-in session and profile actions.
- `client/src/constants.js` stores shared issue and status values, while `client/src/utils/formatters.js` stores shared date and initials formatting.
- `server/src/server.js` loads configuration, connects to MongoDB, and starts the HTTP server; `app.js` assembles Express middleware and routes.
- `server/src/routes/` maps URLs to controllers, `controllers/` handles request/response logic, and `middleware/` handles authentication, validation, and errors.
- `server/src/models/` defines the User and Report database schemas; `config/db.js` contains the MongoDB connection helper.
- `server/src/utils/stripReporterEmails.js` is a retained maintenance utility; `server/src/utils/seed.js` is only for intentionally preparing a fresh local database.
- The frontend calls the backend through `api.js`, routes pass requests to controllers, controllers use models for MongoDB access, and JSON responses return to the page components.

---

## Folder Structure

```text
Jalsetu/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/         # Shared UI components + landing/ sections
│   │   ├── pages/              # Route pages (Landing, Reports, Detail, Dashboard, Profile, Auth)
│   │   ├── api.js              # Axios client + interceptors
│   │   ├── AuthContext.jsx     # Session + JWT state management
│   │   └── constants.js        # Shared constants (ISSUE_TYPES, REPORT_STATUSES)
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js          # Dev proxy (/api -> http://localhost:5000)
├── server/                     # Node.js + Express + MongoDB backend
│   ├── src/
│   │   ├── config/db.js        # Mongoose connection helper
│   │   ├── controllers/        # Auth and report route handlers
│   │   ├── middleware/         # JWT auth, role guard, validation, error handler
│   │   ├── models/             # User and Report Mongoose schemas
│   │   ├── routes/             # Express routers
│   │   ├── utils/seed.js       # Database seed script
│   │   ├── app.js              # Express app & security middleware
│   │   └── server.js           # HTTP server entry point
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

---

## Prerequisites

- **Node.js** v18 or higher (`npm` included)
- **MongoDB** (local MongoDB Community Server or MongoDB Atlas connection URI)

---

## Setup Instructions

### 1. Configure & Start the Backend (`server/`)

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` and set your `MONGO_URI` and a strong random `JWT_SECRET`, then start the API server:

> **Danger: `npm run seed` deletes all users and reports before inserting demo data. Use it only on a fresh local database. Never run it against deployed or valuable data.**

```bash
npm run seed
npm run dev
```

The backend runs on `http://localhost:5000` by default.

### 2. Configure & Start the Frontend (`client/`)

Open a second terminal:

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

---

## Environment Variables

### `server/.env.example`

| Variable | Description | Default / Example |
| --- | --- | --- |
| `PORT` | Express server port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/jalsetu` |
| `JWT_SECRET` | Secret key used to sign JWTs | `replace_with_a_long_random_secret` |
| `JWT_EXPIRES_IN` | JWT expiration duration | `7d` |
| `CLIENT_URL` | Allowed CORS origin | `http://localhost:5173` |

### `client/.env.example`

| Variable | Description | Default / Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL for Axios API calls | `/api` |

---

---

## API Endpoints (`/api`)

### Authentication & Profile

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public (Rate-limited) | Register a new citizen account (`role: "user"`) and return `{ token, user }` |
| `POST` | `/api/auth/login` | Public (Rate-limited) | Authenticate credentials and return `{ token, user }` |
| `GET` | `/api/auth/me` | Protected (JWT) | Return the authenticated user |
| `PUT` | `/api/auth/me` | Protected (JWT) | Update display name (2–50 characters) |
| `GET` | `/api/users/me/summary` | Protected (JWT) | Return user profile and report counts (`total`, `active`, `resolved`) |

### Water Issue Reports

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/reports` | Public (Optional JWT) | List reports filtered by `status`, `issueType`/`type`, `city`, or `mine=1` (with valid token) |
| `GET` | `/api/reports/stats/summary` | Public | Return aggregate counts and chart arrays (`byStatus`, `byIssueType`) |
| `GET` | `/api/reports/:id` | Public | Return a single report by ObjectId |
| `POST` | `/api/reports` | Protected (JWT) | Create a new report (`status: "Reported"`) |
| `PUT` | `/api/reports/:id/status` | Admin Only | Update report status (`Reported`, `In Progress`, `Resolved`) |
| `DELETE` | `/api/reports/:id` | Admin Only | Delete a report by ID |

Report responses do not include personal data such as reporter email addresses. They expose the reporter's display name and an opaque `reportedBy` user ID for authenticated ownership checks.

---

## Screenshots

- _Landing Page (`/`): Hero Status Board, issue categories, and recent citizen reports._
- _Reports Directory (`/reports`): Multi-filter ledger with status badges and admin controls._
- _Analytics Dashboard (`/dashboard`): Recharts status distribution and issue-type bar chart._
- _User Profile (`/profile`): Personal submission summary, name editor, and recent reports._

---

## Future Scope

- Geolocation pin-drop and interactive ward/locality map view
- Photo evidence uploads stored in object storage (e.g., S3 or Cloudinary)
- Automated municipal SLA alerts and email/SMS status notifications
- Public resolution remarks and citizen verification feedback on closed issues
