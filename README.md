<!-- Purpose: Explains JalSetu features, organisation, setup, and API contracts. -->
<div align="center">

# JalSetu

**Citizen Water Issue Reporting and Tracking Platform**

Aligned with UN Sustainable Development Goal 6: Clean Water and Sanitation

![Stack](https://img.shields.io/badge/stack-MERN-1f6feb)
![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47a248?logo=mongodb&logoColor=white)
![SDG](https://img.shields.io/badge/UN%20SDG-6-26bde2)

[Live Application](https://jalsetu-kohl.vercel.app) · [API Health Check](https://jalsetu-eo93.onrender.com/api/health) · [Report an Issue](https://github.com/krishnagithub8879/Jalsetu/issues)

</div>

---

## Overview

JalSetu (from the Hindi words for *water* and *bridge*) is a full-stack web application that connects citizens and municipal authorities around water problems. Residents report issues such as contaminated water, pipe leakage, supply outages and low pressure, and follow each report through three public stages: **Reported**, **In Progress** and **Resolved**. Administrators review reports, update their status and monitor statistics on a dashboard. Anyone can browse reports without logging in, which keeps the process transparent.

The project was developed as a Full Stack Development capstone at Smt. Indira Gandhi College of Engineering (B.E. Computer Engineering). Its focus area is Mumbai, India, and it accepts reports from any city.

> **Note:** The backend is hosted on a free tier and may take up to a minute to respond to the first request while the service wakes up.

## Table of Contents

1. [Problem Statement](#problem-statement)
2. [Solution](#solution)
3. [Features](#features)
4. [System Workflow](#system-workflow)
5. [User Roles](#user-roles)
6. [Technology Stack](#technology-stack)
7. [Architecture and Deployment](#architecture-and-deployment)
8. [Security and Privacy](#security-and-privacy)
9. [Project Structure](#project-structure)
10. [Getting Started](#getting-started)
11. [Environment Variables](#environment-variables)
12. [API Reference](#api-reference)
13. [Demo Access](#demo-access)
14. [Screenshots](#screenshots)
15. [Roadmap](#roadmap)
16. [Author](#author)

---

## Problem Statement

Residents of Mumbai and other Indian cities have no single, transparent and trackable way to report unsafe or unavailable water. Complaints are made through scattered channels such as phone calls, ward offices and social media, and the resident usually cannot see whether a complaint was received, who is handling it or when it was resolved. Authorities, in turn, have no consolidated view of which problems are open, where they are and how long they have been waiting.

The scale of the issue, as reported in the press and by the WHO at the time of writing:

| Indicator | Reported figure |
| --- | --- |
| Deaths in India attributable to unsafe water, sanitation and hygiene (2023, WHO report, December 2026) | About 372,000, the highest of any country |
| Water leakage complaints in Mumbai, January 2022 to June 2025 | 96,496 |
| BMC water-meter leakage complaints, January to August 2026 | 17,906 |
| BMC contaminated-water complaints, January to August 2026 | 1,514 |
| Mumbai water demand versus supply (October 2026) | About 4,600 MLD versus about 4,100 MLD |

Sources are listed in the project report.

## Solution

JalSetu gives citizens a simple, transparent way to report water problems and gives authorities an organised record so that every complaint can be tracked until it is resolved.

| Challenge | How JalSetu addresses it |
| --- | --- |
| No single place to report water issues | One web form, accessible from any phone or computer, with fixed issue categories |
| Residents cannot see what happened to a complaint | Every report has a public status and a three-stage progress tracker |
| Authorities lack a consolidated view | A dashboard with totals by status and issue type, and reports filterable by city or area |
| Complaints can be altered or removed by anyone | Role-based access control, with every admin action verified on the server |

---

## Features

| Area | Description |
| --- | --- |
| **Landing page** (`/`) | Live counts of reported, in-progress and resolved issues, per-category totals and the three newest reports, all read from the database |
| **Reports ledger** (`/reports`) | Searchable list of reports with filters for status, issue type and city or area, plus a "My Reports Only" toggle (`?mine=1`). Filters combine and the result count updates instantly |
| **Report details** (`/reports/:id`) | Full description, report ID, location, reporter, dates and a three-step resolution tracker. Admin status and delete controls appear here |
| **Issue submission** (`/new`) | Protected form with title, issue type (Contaminated Water, No Supply, Pipe Leakage, Low Pressure, Other), area, city and a description of up to 300 characters, with client- and server-side validation |
| **Profile** (`/profile`) | Citizens see their own report counts (total, active, resolved), recent submissions and can edit their display name. Admins see platform-wide statistics |
| **Admin management** | Update report status from a dropdown, and delete reports after a confirmation dialog. Each change is confirmed with a toast message |
| **Analytics dashboard** (`/dashboard`) | KPI cards, a donut chart of reports by status, a bar chart of reports by issue type and a list of the latest reports |
| **Responsive design** | Adapts to phones, tablets and desktops, with a collapsible sidebar on large screens and a slide-over menu on small screens |

## System Workflow

1. A citizen registers and logs in. The server verifies the password (stored only as a bcrypt hash) and returns a signed JSON Web Token (JWT).
2. The citizen submits a report. The server validates the input and stores it with the status `Reported`.
3. The report appears on the public Reports page, the landing page and the dashboard statistics.
4. An administrator moves the report to `In Progress` while repair work is under way, and to `Resolved` once it is fixed. This action is restricted to the admin role and enforced on the server.
5. The citizen follows progress on the report's detail page and in My Reports, and dashboard figures update automatically.

## User Roles

| Role | Capabilities |
| --- | --- |
| **Visitor** | Browse the landing page, public reports, report details and the dashboard without logging in |
| **Citizen** (`user`) | Register and log in, submit reports, view and filter their own reports, track status, update display name |
| **Administrator** (`admin`) | All citizen capabilities, plus updating report status and deleting reports. Intended for municipal or ward staff |

Registration always creates a citizen account. Administrator accounts cannot be self-created and are assigned directly in the database.

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend (`client/`) | React 18, Vite, React Router v6, Tailwind CSS, Recharts, Lucide React, Axios |
| Backend (`server/`) | Node.js, Express, Mongoose, `jsonwebtoken`, `bcryptjs` |
| Security middleware | `helmet`, `cors`, `express-rate-limit`, `express-validator`, centralised error handler |
| Logging | `morgan` |
| Database | MongoDB Atlas (collections: `users`, `reports`) |
| Tooling | Git, GitHub, VS Code |

All client requests to the server are made through a single API module, `client/src/api.js`.

## Architecture and Deployment

| Layer | Responsibility | Hosting |
| --- | --- | --- |
| Client | User interface, forms, charts, routing | React application on Vercel |
| Server | Authentication, validation, business rules, role checks | Node.js and Express on Render |
| Database | Persistence for users and reports | MongoDB Atlas |

## Security and Privacy

- Passwords are hashed with bcrypt and are never stored in plain text.
- Authentication uses signed JSON Web Tokens.
- Protected routes on the client and role-based authorisation on the server for every admin action.
- Input validation on both client and server.
- Rate limiting on authentication routes.
- CORS restricted to the configured frontend origin, and secure HTTP headers through Helmet.
- Reporter email addresses are never returned by public API responses. Only the reporter's display name and an opaque `reportedBy` user ID, used for ownership checks, are exposed.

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

## Project Structure

```text
Jalsetu/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/         # Shared UI components and landing sections
│   │   ├── pages/              # Landing, Reports, Detail, Dashboard, Profile, Auth
│   │   ├── api.js              # Axios client and interceptors
│   │   ├── AuthContext.jsx     # Session and JWT state management
│   │   └── constants.js        # Shared constants (ISSUE_TYPES, REPORT_STATUSES)
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js          # Dev proxy (/api -> http://localhost:5000)
├── server/                     # Node.js + Express + MongoDB backend
│   ├── src/
│   │   ├── config/db.js        # Mongoose connection helper
│   │   ├── controllers/        # Auth and report handlers
│   │   ├── middleware/         # JWT auth, role guard, validation, error handler
│   │   ├── models/             # User and Report schemas
│   │   ├── routes/             # Express routers
│   │   ├── utils/seed.js       # Database seed script
│   │   ├── app.js              # Express app and security middleware
│   │   └── server.js           # HTTP server entry point
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 18 or later (includes `npm`)
- MongoDB: a local MongoDB Community Server or a MongoDB Atlas connection URI

### 1. Clone the repository

```bash
git clone https://github.com/krishnagithub8879/Jalsetu.git
cd Jalsetu
```

### 2. Start the backend

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` to set `MONGO_URI` and a strong, random `JWT_SECRET`. Then seed the database and start the server:

> **Danger: `npm run seed` deletes all users and reports before inserting demo data. Use it only on a fresh local database. Never run it against deployed or valuable data.**

```bash
npm run seed
npm run dev
```

The API runs on `http://localhost:5000`. Verify it at `http://localhost:5000/api/health`.

### 3. Start the frontend

In a second terminal:

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

The application runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`. Set `VITE_API_URL` only if the API is hosted on a different origin.

---

## Environment Variables

### Server (`server/.env`)

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | Express server port | `5000` |
| `MONGO_URI` | MongoDB connection string | Set locally in `.env` |
| `JWT_SECRET` | Secret used to sign JWTs | `replace_with_a_long_random_secret` |
| `JWT_EXPIRES_IN` | Token lifetime | `7d` |
| `CLIENT_URL` | Allowed CORS origin | `http://localhost:5173` |

### Client (`client/.env`)

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL for API requests | `/api` |

---

## API Reference

All endpoints are prefixed with `/api`.

### Health

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/health` | Public | Service health check |

### Authentication and Profile

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | Public, rate-limited | Create a citizen account (`role: "user"`) and return `{ token, user }` |
| `POST` | `/auth/login` | Public, rate-limited | Authenticate and return `{ token, user }` |
| `GET` | `/auth/me` | Authenticated | Return the current user |
| `PUT` | `/auth/me` | Authenticated | Update display name (2 to 50 characters) |
| `GET` | `/users/me/summary` | Authenticated | Return the user profile and report counts (`total`, `active`, `resolved`) |

### Reports

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/reports` | Public, optional JWT | List reports. Query parameters: `status`, `issueType` or `type`, `city`, `mine=1` (requires a valid token) |
| `GET` | `/reports/stats/summary` | Public | Aggregate counts and chart data (`byStatus`, `byIssueType`) |
| `GET` | `/reports/:id` | Public | Return a single report by ID |
| `POST` | `/reports` | Authenticated | Create a report with the status `Reported` |
| `PUT` | `/reports/:id/status` | Admin only | Set status to `Reported`, `In Progress` or `Resolved` |
| `DELETE` | `/reports/:id` | Admin only | Delete a report |

---

## Demo Access

Citizen accounts can be created from the **Register** page of the live application. Administrator accounts are provisioned by the project owner. No account credentials are stored in this README.

Data shown in the live application and in the project report is demonstration data entered during testing.

## Screenshots

Screenshots of the deployed application are included in the project report. They cover the following screens:

- Landing page with the live status board and issue categories
- Registration and login
- Report submission form with validation and character counter
- Reports ledger with filters and admin controls
- Report details with the resolution tracker
- Analytics dashboard
- User and administrator profiles
- Responsive mobile layout

---

## Roadmap

| Priority | Enhancement | Benefit |
| --- | --- | --- |
| High | Photo evidence upload | Helps authorities verify and prioritise reports |
| High | Map view and GPS location | Auto-fills location and highlights hotspots by ward |
| High | Email and SMS notifications | Keeps citizens informed and alerts admins to new reports |
| Medium | Escalation and SLA alerts | Flags reports that remain unresolved beyond a set time |
| Medium | Follow-up comments and public resolution remarks | Lets citizens add updates and verify closed issues |
| Medium | Advanced analytics | Average resolution time by area, repeat locations and exportable reports |
| Medium | Multilingual interface (Hindi, Marathi) | Wider accessibility for residents |
| Low | Mobile app or installable PWA | Faster reporting from a phone |
| Low | Integration with civic systems | Ward-level assignment and duplicate-report detection |

---

## Author

**Krishna Prajapati**
B.E. Computer Engineering, Smt. Indira Gandhi College of Engineering
Full Stack Development Capstone Project, UN SDG 6: Clean Water and Sanitation

Repository: [github.com/krishnagithub8879/Jalsetu](https://github.com/krishnagithub8879/Jalsetu)
