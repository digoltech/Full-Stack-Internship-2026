# Macro Projects (Fullstack) Overview

These three large-scale fullstack projects combine React frontends, Node/Express backends, PostgreSQL/Prisma, and real-world integrations. Each is designed to push your architecture, state management, and deployment skills to a professional level.

## Projects

| # | Project | Skills Practiced | Starter |
|---|---|---|---|
| 1 | **Fullstack CRM with Kanban Board** | React, TanStack Query, Prisma, Kanban drag-and-drop, charts, Bull queues | Frontend: `npx degit remix-vite/react-ts my-crm-frontend`; Backend: `npm install express jsonwebtoken prisma @prisma/client bull redis` |
| 2 | **Social Media Platform** | React, Socket.IO, Prisma, feeds, likes/comments, notifications, Bull queues, image uploads | Frontend: `npx degit remix-vite/react-ts my-social-frontend`; Backend: `npm install express jsonwebtoken prisma @prisma/client bull redis sharp minio` |
| 3 | **Learning Management System (LMS)** | React, HLS.js, FFmpeg transcoding, Prisma, courses, quizzes, enrollments, video streaming | Frontend: `npx degit remix-vite/react-ts my-lms-frontend`; Backend: `npm install express jsonwebtoken prisma @prisma/client multer sharp ffmpeg-static bull redis` |

## Tips
- Use TypeScript on both sides for type safety and better developer experience.
- Keep components small; extract logic to custom hooks and services.
- Implement proper error handling, validation, and loading states.
- Add tests (Vitest + React Testing Library / Supertest) for critical flows.
- Dockerize for local development and deploy to showcase your work.

## Submission
- Push each project to a single GitHub repo (monorepo or separate repos).
- Include a README with setup, env vars, architecture diagram, screenshots, and a live link.
- Aim to complete 1–2 of these to build a strong fullstack portfolio.

**Goal:** Ship production-ready fullstack apps that demonstrate architecture, state management, real-time features, and deployment skills.
