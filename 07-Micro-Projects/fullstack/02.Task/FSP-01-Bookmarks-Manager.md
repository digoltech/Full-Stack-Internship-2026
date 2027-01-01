# Micro Project 1: Bookmarks Manager

## Goal
A fullstack app to add, list, and delete bookmarks. Frontend in React; backend in Express + SQLite.

## Acceptance Criteria
- Frontend: React + TypeScript + Tailwind.
- Backend: Express API with `/bookmarks` (GET, POST, DELETE).
- POST `/bookmarks` accepts `{ title: string, url: string }`; validates URL format.
- GET `/bookmarks` returns all bookmarks sorted by creation date.
- DELETE `/bookmarks/:id` removes a bookmark.
- Frontend shows a list; add/delete updates UI without full reload.
- Error handling: show toast on API failure.
- Responsive layout (mobile/desktop).

## Hints
- Backend: Use `express`, `sqlite3`, `zod`.
- Frontend: Use `fetch` or TanStack Query.
- Starter: `npx degit react-vite/react-ts my-bookmarks` for frontend; `mkdir my-bookmarks-api && cd my-bookmarks-api && npm init -y` for backend.

## Starter (optional)
```bash
# Frontend
npx degit react-vite/react-ts my-bookmarks
cd my-bookmarks
npm install

# Backend
mkdir my-bookmarks-api && cd my-bookmarks-api
npm init -y
npm install express sqlite3 zod
```
