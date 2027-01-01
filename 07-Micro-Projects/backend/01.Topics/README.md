# Backend Micro-Projects Overview

These five small projects sharpen your Node.js, Express, and database skills. Each is scoped to a few hours and includes runtime validation, error handling, and persistence.

## Projects

| # | Project | Skills Practiced | Starter |
|---|---|---|---|
| 1 | **Task API with SQLite** | CRUD, validation, SQLite, error handling | `npm install express sqlite3 zod` |
| 2 | **JWT Authentication API** | Auth, hashing, JWT, rate limiting | `npm install express sqlite3 jsonwebtoken bcrypt express-rate-limit zod` |
| 3 | **URL Shortener with Analytics** | Short codes, redirects, analytics, SQLite | `npm install express sqlite3 nanoid` |
| 4 | **File Upload API with Image Resizing** | Multer, Sharp, file storage, validation | `npm install express multer sharp uuid` |
| 5 | **Caching Proxy for Public APIs** | Caching, URL normalization, error handling | `npm install express node-cache` |

## Tips
- Use TypeScript for type safety.
- Keep routes small; extract logic to services.
- Add tests (Vitest + Supertest) if time permits.
- Use environment variables for secrets.
- Deploy to Render/Heroku for visibility.

## Submission
- Push each project to a separate GitHub repo.
- Include a short README with setup, env vars, and a live link.

**Goal:** Ship 3–5 of these to build confidence in backend APIs and databases.
