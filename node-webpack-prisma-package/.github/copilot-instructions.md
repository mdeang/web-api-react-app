# Copilot Instructions for AI Agents

## Project Overview
- **Purpose:** This project provides an API for managing projects, webhooks, and performance runs, using Express.js and Prisma ORM with a MySQL backend.
- **Key Components:**
  - `src/server.js`: Main Express server, API endpoints, authentication, and business logic.
  - `prisma/schema.prisma`: Prisma schema defining models: `Project`, `Webhook`, `Run`.
  - `prisma/migrations/`: Database migration scripts.

## Data Flow & Architecture
- API requests are handled by Express routes in `src/server.js`.
- Authentication uses a hashed API token (`sha256`) checked against the `Project` model.
- Data is persisted in MySQL via Prisma ORM.
- Projects can have multiple webhooks and runs (see schema for relations).

## Developer Workflows
- **Start server (dev mode, auto-reload):**
  ```sh
  npm run dev
  ```
- **Start server (prod):**
  ```sh
  npm start
  ```
- **Database migration:**
  ```sh
  npm run db:migrate
  ```
- **Generate Prisma client:**
  ```sh
  npm run db:generate
  ```
- **Deploy migrations (prod):**
  ```sh
  npm run db:deploy
  ```
- **Lint & format:**
  ```sh
  npm run lint
  npm run format
  ```

## Project-Specific Patterns & Conventions
- All API endpoints expect and return JSON.
- Project authentication uses a Bearer token in the `Authorization` header, hashed and compared to `apiTokenHash` in the database.
- The `/v1/projects` POST endpoint is intended for one-time project bootstrap (should be locked down in production).
- Environment variables (e.g., `DATABASE_URL`) are required for DB connection.
- Use `prisma` CLI for DB management; do not edit the database directly.

## Integration Points
- **Prisma ORM:** Used for all DB access. See `prisma/schema.prisma` for model structure.
- **Express Middleware:** Used for JSON parsing and authentication.
- **External:** MySQL database (see `.env` for connection string).

## Examples
- Creating a project (see `Readme.md`):
  ```sh
  curl -X POST http://localhost:3000/v1/projects \
    -H "Content-Type: application/json" \
    -d '{
      "projectId": "demo-project",
      "name": "Demo React App",
      "apiToken": "dev-secret-token"
    }'
  ```

## Key Files
- `src/server.js`: Main API logic and entry point
- `prisma/schema.prisma`: Data model definitions
- `Readme.md`: Example API usage

---
For questions about project structure or conventions, review the above files for concrete examples.
