# Micro Project 2: Expense Tracker with Categories

## Goal
Track expenses by category. Frontend shows a form to add expenses and a list grouped by category.

## Acceptance Criteria
- Frontend: React + TypeScript + Tailwind.
- Backend: Express API with `/expenses` (GET, POST).
- POST `/expenses` accepts `{ amount: number, category: string, note?: string }`.
- GET `/expenses` returns all expenses sorted by date (newest first).
- Frontend groups expenses by category and shows totals.
- Add validation: amount > 0, category required.
- Error handling: show toast on API failure.
- Responsive layout.

## Hints
- Backend: Use `express`, `sqlite3`, `zod`.
- Frontend: Use `fetch` or TanStack Query.
- Starter: `npx degit react-vite/react-ts my-expenses` for frontend; `mkdir my-expenses-api && cd my-expenses-api && npm init -y` for backend.

## Starter (optional)
```bash
# Frontend
npx degit react-vite/react-ts my-expenses
cd my-expenses
npm install

# Backend
mkdir my-expenses-api && cd my-expenses-api
npm init -y
npm install express sqlite3 zod
```
