# Micro Project 3: Polling App with Real-time Results

## Goal
Create a polling app where users can vote and see live results. Frontend in React; backend in Express.

## Acceptance Criteria
- Frontend: React + TypeScript + Tailwind.
- Backend: Express API with `/polls` (GET, POST, POST `/polls/:id/vote`).
- POST `/polls` creates a poll `{ question: string, options: string[] }`.
- POST `/polls/:id/vote` records a vote and increments the option count.
- GET `/polls/:id` returns poll data and vote counts.
- Frontend shows the poll and updates results in real time (no page reload).
- Add basic validation (question length, options non-empty).
- Error handling: show toast on API failure.
- Responsive layout.

## Hints
- Backend: Use `express`, `sqlite3`, `zod`.
- Frontend: Use `fetch` or TanStack Query; consider polling every 2s.
- Starter: `npx degit react-vite/react-ts my-poll` for frontend; `mkdir my-poll-api && cd my-poll-api && npm init -y` for backend.

## Starter (optional)
```bash
# Frontend
npx degit react-vite/react-ts my-poll
cd my-poll
npm install

# Backend
mkdir my-poll-api && cd my-poll-api
npm init -y
npm install express sqlite3 zod
```
