# SRM Drives

SRM Drives is a smart bus tracking platform for campus transport operations. It provides role-based experiences for students, drivers, and admins, with real-time trip updates, bus search, booking, and operations management.

## Repository Layout

- frontend: React + Vite web app
- backend: Hono + Bun API service
- shared: shared type definitions
- infra: Docker and compose assets
- docs: project documentation

## Core Features

- Student flow
- Register and login
- Search buses by source and destination
- View route and live bus status
- Select and manage bookings
- Submit bus feedback

- Driver flow
- Access dashboard and assigned bus details
- Start and end trips
- Update live location and progress through stops

- Admin flow
- View stats and drivers
- Create, update, and delete buses
- Create, update, and delete routes
- Assign drivers to buses

## Tech Stack

- Frontend: React 18, TypeScript, Vite, Tailwind CSS, TanStack Query, React Router
- Backend: Hono, TypeScript, Bun runtime
- Database: MySQL + Drizzle ORM
- Auth: JWT access and refresh token flow

## Prerequisites

- Node.js 18+
- npm 9+
- Bun 1.1+
- MySQL 8+

## Local Setup

1. Clone the repository.
2. Install workspace dependencies from the repository root:

```bash
npm install
```

3. Create environment file from the sample:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

4. Update .env values as needed (database credentials and JWT secrets).
5. Ensure your MySQL server is running and create the database named srm_drives.
6. Push schema to the database:

```bash
npm run db:push
```

## Running The Project

Run both services from the repository root in separate terminals.

Backend:

```bash
npm run dev:backend
```

Frontend:

```bash
npm run dev:frontend
```

Default local URLs:

- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- Health check: http://localhost:3000/health

## Environment Variables

The project uses the following variables (see .env.example):

- DATABASE_URL
- JWT_SECRET
- JWT_REFRESH_SECRET
- JWT_EXPIRES_IN
- JWT_REFRESH_EXPIRES_IN
- PORT
- NODE_ENV
- FRONTEND_URL
- REDIS_URL (optional)

## NPM Scripts (Root)

- npm run dev:frontend
- npm run dev:backend
- npm run build:frontend
- npm run build:backend
- npm run db:generate
- npm run db:migrate
- npm run db:push
- npm run lint
- npm run typecheck

## API Overview

Base API path: /api

- Auth: /api/auth
- Buses: /api/buses
- Routes: /api/routes
- Student: /api/student
- Driver: /api/driver
- Admin: /api/admin
- Feedback: /api/feedback

See docs/API_REFERENCE.md for endpoint-level details.

## Database Entities

Main tables:

- students
- drivers
- admins
- routes
- route_stops
- buses
- live_locations
- bookings
- notifications
- feedback

## Project Notes

- Backend is configured with CORS for FRONTEND_URL.
- Protected routes use Bearer token authorization.
- Role checks are enforced in middleware for student, driver, and admin access.
