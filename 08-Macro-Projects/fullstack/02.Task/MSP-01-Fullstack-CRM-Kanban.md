# Macro Project 1: Fullstack CRM with Kanban Board and Analytics

## Goal
Build a customer relationship management (CRM) app with a Kanban board for deals, contacts, and tasks. Include analytics dashboards and role-based access.

## Tech Stack
- Frontend: React + TypeScript + Tailwind + React Router + TanStack Query + React Hook Form + Zod + Recharts (charts)
- Backend: Node.js + Express + TypeScript + PostgreSQL + Prisma ORM + JWT + Redis (optional caching) + Bull (queues for emails)
- Deployment: Docker + Docker Compose; backend on Render, frontend on Vercel/Netlify

## Architecture
```
Frontend
├── src/
│   ├── components/
│   │   ├── KanbanBoard.tsx
│   │   ├── DealCard.tsx
│   │   ├── ContactForm.tsx
│   │   ├── TaskList.tsx
│   │   ├── AnalyticsDashboard.tsx
│   │   └── Admin/
│   ├── features/
│   │   ├── auth/
│   │   ├── deals/
│   │   ├── contacts/
│   │   ├── tasks/
│   │   ├── analytics/
│   │   └── admin/
│   ├── lib/
│   │   ├── api.ts
│   │   └── auth.ts
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Deals.tsx
│   │   ├── Contacts.tsx
│   │   ├── Tasks.tsx
│   │   ├── Analytics.tsx
│   │   └── Admin/
│   └── App.tsx

Backend
├── src/
│   ├── controllers/
│   │   ├── auth.ts
│   │   ├── deals.ts
│   │   ├── contacts.ts
│   │   ├── tasks.ts
│   │   ├── analytics.ts
│   │   └── admin/
│   ├── middlewares/
│   │   ├── auth.ts
│   │   └── admin.ts
│   ├── models/
│   ├── routes/
│   │   ├── auth.ts
│   │   ├── deals.ts
│   │   ├── contacts.ts
│   │   ├── tasks.ts
│   │   ├── analytics.ts
│   │   └── admin/
│   ├── services/
│   │   ├── deals.ts
│   │   ├── contacts.ts
│   │   ├── tasks.ts
│   │   └── analytics.ts
│   ├── workers/
│   │   └── email-worker.ts (Bull queue)
│   ├── prisma/
│   │   └── schema.prisma
│   └── app.ts
├── package.json
└── .env
```

## Acceptance Criteria
- Auth: signup/login with email/password; JWT protected routes; roles: `admin`, `manager`, `sales`
- Deals: Kanban board (To Do, In Progress, Done); drag-and-drop; CRUD deals with stages, owners, amounts, close dates
- Contacts: CRUD contacts; link contacts to deals
- Tasks: CRUD tasks; assign to users; due dates
- Analytics: charts for deals by stage, revenue by month, tasks completed
- Admin: user management, role assignment
- Responsive: works on mobile and desktop
- Tests: unit tests for services; integration tests for key flows

## Starter (optional)
```bash
# Frontend
npx degit remix-vite/react-ts my-crm-frontend
cd my-crm-frontend
npm install @tanstack/react-query react-router-dom axios react-hook-form zod recharts
npm run dev

# Backend
mkdir my-crm-backend && cd my-crm-backend
npm init -y
npm install express jsonwebtoken prisma @prisma/client cors helmet express-rate-limit bull redis
npx prisma init
npm install -D typescript ts-node nodemon @types/node
```

## Hints
- Use Prisma for schema and relations (User, Deal, Contact, Task, Stage).
- Implement Kanban with drag-and-drop (e.g., `react-beautiful-dnd`).
- Add charts with Recharts.
- Use Bull queue for sending email notifications.
- Write tests with Vitest + Supertest.

## Stretch Goals
- Real-time updates with WebSockets.
- Email reminders for due tasks.
- Import/export contacts (CSV).
- API for mobile companion app.
