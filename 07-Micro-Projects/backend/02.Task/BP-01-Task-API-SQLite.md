# Micro Project 1: RESTful Task API with SQLite

## Goal
Build a simple CRUD API for tasks with validation and error handling. Use SQLite for persistence.

## Acceptance Criteria
- POST `/tasks` creates a task (title required, max 100 chars).
- GET `/tasks` returns all tasks sorted by creation date (newest first).
- GET `/tasks/:id` returns a single task or 404.
- PUT `/tasks/:id` updates a task; returns 400 if title invalid.
- DELETE `/tasks/:id` removes a task; returns 404 if missing.
- Invalid routes return 404.
- Use Zod for runtime validation.
- Store tasks in `tasks.db` (SQLite).
- Add basic error handling (try/catch, 500 responses).

## Hints
- Use `express`, `sqlite3`, and `zod`.
- Initialize DB on first run (create table if not exists).
- Use `req.params` and `req.body`.

## Starter
```bash
mkdir my-task-api && cd my-task-api
npm init -y
npm install express sqlite3 zod
```
