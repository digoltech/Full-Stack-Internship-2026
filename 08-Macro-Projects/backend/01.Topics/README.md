# Macro Projects (Backend) Overview

These three large-scale backend projects push your architecture, scalability, and integration skills to a professional level. Each includes clean architecture, observability, and real-world integrations (Stripe, Redis, queues).

## Projects

| # | Project | Skills Practiced | Starter |
|---|---|---|---|
| 1 | **Enterprise-grade Microservices API** | Clean architecture, DDD, Prisma, Redis, queues, observability, Kubernetes | `mkdir -p packages/{api-gateway,user-service,product-service,...}` |
| 2 | **Real-time Chat Platform** | Socket.IO, PostgreSQL, Redis presence, file uploads, search, Minio/S3 | `npm install express jsonwebtoken prisma socket.io redis sharp minio` |
| 3 | **SaaS Billing and Subscription Management** | Multi-tenancy, Stripe integration, usage-based billing, invoices, Bull queues, email | `npm install express jsonwebtoken prisma stripe bull redis nodemailer` |

## Tips
- Use TypeScript for type safety and better maintainability.
- Keep services small; extract logic to services and workers.
- Implement proper error handling, validation, and logging.
- Add tests (Vitest + Supertest) for critical flows.
- Dockerize each service for local development.
- Deploy to Render/Heroku/Kubernetes to showcase your work.

## Submission
- Push each project to a separate GitHub repo (monorepo or separate repos).
- Include a README with setup, env vars, architecture diagram, and a live link.
- Aim to complete 1–2 of these to build a strong backend portfolio.

**Goal:** Ship production-grade backend systems that demonstrate architecture, scalability, and integration skills.
