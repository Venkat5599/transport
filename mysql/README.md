# MySQL Setup

This folder is the database entry point for the project.

The backend already uses MySQL through Drizzle ORM in [backend/src/db/index.ts](../backend/src/db/index.ts), with the connection string coming from `DATABASE_URL`.

## What to use here

- [init.sql](init.sql): creates the `srm_drives` database and the tables used by the app.
- `DATABASE_URL`: points the backend to the MySQL instance.

## Default connection

```env
DATABASE_URL=mysql://root:password@localhost:3306/srm_drives
```

## Load the schema

Run `init.sql` against your MySQL server before starting the backend, or use it as the base schema for your own database container.

## Why this matters

The whole project depends on the database layer for users, routes, buses, bookings, live locations, feedback, and simulation state.
