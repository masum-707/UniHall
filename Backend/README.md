# UniHall Backend

Node.js + Express service for the UniHall project.

## Getting Started

1. Copy `.env.example` to `.env` and update the MySQL credentials.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server with auto-reload:
   ```bash
   npm run dev
   ```
4. Visit `http://localhost:5000/api/health` to confirm the API and database connectivity.

## Demo / Trial mode (no database)

If you want to deploy/run the backend without configuring MySQL (for a fixed trial with a few accounts), you can enable demo mode.

1. Set these environment variables:
  - `JWT_SECRET=...` (required)
  - `DEMO_MODE=true`
  - `ALLOW_START_WITHOUT_DB=true`

2. Start the server:
  ```bash
  npm start
  ```

3. Log in using one of the fixed demo accounts:
  - `admin@unihall.demo`
  - `staff@unihall.demo`
  - `examcontroller@unihall.demo`
  - `student@unihall.demo`

Passwords default to `demo12345` (override with `DEMO_PASSWORD` or role-specific demo password env vars).

Note: in demo/no-db mode, DB-backed endpoints (allocations, complaints, notifications, etc.) will not work until MySQL is configured.

## Scripts

- `npm run dev` – start the server with nodemon.
- `npm start` – start the server with Node.

## Project Structure

```
backend/
  config/
    db.js
  src/
    app.js
    server.js
    controllers/
      healthController.js
    middleware/
      errorHandler.js
      notFound.js
    routes/
      healthRoutes.js
      index.js
```

Extend the controllers and routes as you add new features (auth, allocations, etc.).
