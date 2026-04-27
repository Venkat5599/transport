# API Reference

Base URL (local): http://localhost:3000

All API routes are mounted under /api.

## Authentication

Protected endpoints require header:

Authorization: Bearer <access_token>

## Health Endpoints

- GET /
- GET /health

## Auth Routes

Base path: /api/auth

- POST /register
- Creates student or driver account
- Admin registration is blocked

- POST /login?role=student|driver|admin
- Authenticates user and issues tokens

- POST /refresh
- Refreshes access token using refresh token

- GET /me
- Returns current authenticated user
- Auth required

- POST /logout
- Stateless logout acknowledgement
- Auth required

## Bus Routes

Base path: /api/buses

- GET /
- Returns all buses

- GET /search?from=<source>&to=<destination>
- Searches buses between locations

- GET /:id
- Returns bus details by id

- GET /:id/live
- Returns latest live location for a bus

## Route Routes

Base path: /api/routes

- GET /
- Returns all routes

- GET /:id
- Returns route details

- GET /:id/stops
- Returns ordered route stops

## Student Routes

Base path: /api/student

All student endpoints require:

- Authenticated user
- Role: student

Endpoints:

- GET /profile
- GET /bookings
- POST /select-bus
- PATCH /bookings/:id/cancel
- GET /favorites

## Driver Routes

Base path: /api/driver

All driver endpoints require:

- Authenticated user
- Role: driver

Endpoints:

- GET /dashboard
- POST /start-trip
- POST /update-location
- POST /mark-next-stop
- POST /end-trip

## Admin Routes

Base path: /api/admin

All admin endpoints require:

- Authenticated user
- Role: admin

Endpoints:

- GET /stats
- GET /drivers
- POST /buses
- PUT /buses/:id
- DELETE /buses/:id
- POST /routes
- PUT /routes/:id
- DELETE /routes/:id
- POST /assign-driver

## Feedback Routes

Base path: /api/feedback

All endpoints require authentication.

Endpoints:

- POST /
- Submit feedback for a bus

- GET /bus/:busId
- List feedback entries for a bus

## Standard Response Shape

Successful responses typically follow:

- success: true
- data: payload
- message: optional

Failure responses typically follow:

- success: false
- message: error details
