# Fullstack Micro-Projects Overview

These five small projects combine React frontend, Node/Express backend, and SQLite persistence. Each is scoped to a few hours and includes API design, state management, and error handling.

## Projects

| # | Project | Skills Practiced | Starter |
|---|---|---|---|
| 1 | **Bookmarks Manager** | CRUD, SQLite, React state, validation | Frontend: `npx degit react-vite/react-ts my-bookmarks`; Backend: `npm install express sqlite3 zod` |
| 2 | **Expense Tracker** | Grouping, totals, React forms, validation | Frontend: `npx degit react-vite/react-ts my-expenses`; Backend: `npm install express sqlite3 zod` |
| 3 | **Polling App** | Real-time updates, voting logic, SQLite | Frontend: `npx degit react-vite/react-ts my-poll`; Backend: `npm install express sqlite3 zod` |
| 4 | **Markdown Editor** | Live preview, static serving, optional drafts | Frontend: `npx degit react-vite/react-ts my-md-editor`; Backend: `npm install express` |
| 5 | **Weather Dashboard** | API proxy, caching, city search | Frontend: `npx degit react-vite/react-ts my-weather`; Backend: `npm install express node-cache axios` |

## Tips
- Use TypeScript on both sides.
- Keep components small; extract logic to services.
- Add tests (Vitest + Supertest) if time permits.
- Use environment variables for secrets.
- Deploy frontend to Vercel/Netlify and backend to Render/Heroku.

## Submission
- Push each project to a single GitHub repo (monorepo or separate repos).
- Include a short README with setup, env vars, and live links.

**Goal:** Ship 3–5 of these to build confidence in fullstack apps and API integration.
