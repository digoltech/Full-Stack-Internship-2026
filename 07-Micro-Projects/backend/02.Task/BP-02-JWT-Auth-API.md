# Micro Project 2: JWT Authentication API

## Goal
Implement a sign-up and login API using JWT and hashed passwords. Protect a `/profile` route.

## Acceptance Criteria
- POST `/auth/signup` creates a user (email, password required; email unique).
- Passwords are hashed with `bcrypt` (cost 10).
- POST `/auth/login` returns a JWT if credentials valid.
- GET `/profile` requires a valid JWT in `Authorization: Bearer <token>`.
- Invalid/expired tokens return 401.
- Use environment variables for secrets (`JWT_SECRET`, `BCRYPT_SALT`).
- Store users in SQLite (`users.db`).
- Add basic rate limiting (4 req/15s per IP).

## Hints
- Use `jsonwebtoken`, `bcrypt`, `express-rate-limit`.
- Validate email format and password strength (min 8 chars).
- Use middleware for protected routes.

## Starter
```bash
mkdir my-auth-api && cd my-auth-api
npm init -y
npm install express sqlite3 jsonwebtoken bcrypt express-rate-limit zod
```
