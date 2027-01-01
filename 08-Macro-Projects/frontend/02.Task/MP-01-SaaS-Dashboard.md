# Macro Project 1: SaaS-Style Multi-Tenant SaaS Dashboard

## Goal
Build a multi-tenant SaaS dashboard where each tenant has isolated data and custom branding. Use role-based access control (RBAC) and tenant-aware APIs.

## Tech Stack
- Frontend: React + TypeScript + Tailwind + TanStack Query + React Router
- Backend: Node.js + Express + TypeScript + PostgreSQL + Prisma ORM + JWT + Redis (optional caching)
- Auth: JWT with refresh tokens; roles: `admin`, `tenant-admin`, `user`
- Tenancy: Row-level security (RLS) in PostgreSQL or middleware-based tenant isolation
- Deployment: Docker + Docker Compose; backend on Render/Heroku, frontend on Vercel/Netlify

## Architecture
```
Frontend
├── src/
│   ├── components/
│   ├── features/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── tenants/
│   │   └── profile/
│   ├── lib/
│   │   ├── api.ts (tenant-aware fetch)
│   │   └── auth.ts
│   ├── pages/
│   └── App.tsx

Backend
├── src/
│   ├── controllers/
│   ├── middlewares/
│   │   ├── tenant.ts (extract tenant from JWT/subdomain)
│   │   └── auth.ts
│   ├── models/
│   ├── routes/
│   │   ├── auth.ts
│   │   ├── tenants.ts
│   │   ├── users.ts
│   │   └── dashboard.ts
│   ├── services/
│   └── app.ts
├── prisma/
│   └── schema.prisma
├── .env
└── package.json
```

## Acceptance Criteria
- Tenant signup: `POST /api/tenants` creates a tenant and an admin user.
- Tenant login: `POST /api/auth/login` returns JWT and refresh token.
- Tenant dashboard: `GET /api/dashboard` returns tenant-specific metrics.
- User management: CRUD for users within a tenant; only tenant-admin can manage.
- Profile: Users can update their name/email; tenant branding is reflected in UI.
- RBAC: Roles enforced on every API route.
- Tenant isolation: Data from one tenant is never visible to another.
- Responsive UI with tenant-branded colors.
- API documentation: Swagger/OpenAPI at `/api/docs`.
- Tests: Unit tests for auth and tenant middleware; integration tests for key flows.

## Starter (optional)
```bash
# Frontend
npx degit remix-vite/react-ts my-saas-frontend
cd my-saas-frontend
npm install @tanstack/react-query react-router-dom axios zod
npm run dev

# Backend
mkdir my-saas-backend && cd my-saas-backend
npm init -y
npm install express jsonwebtoken bcrypt prisma @prisma/client cors helmet express-rate-limit swagger-ui-express
npx prisma init
npm install -D typescript ts-node nodemon @types/node
```

## Hints
- Use Prisma for schema and tenant-aware queries (`where: { tenantId }`).
- Extract tenant from JWT or subdomain (e.g., `tenant1.app.com`).
- Implement refresh token rotation.
- Use middleware to inject `tenantId` into every request.
- Add tenant branding fields (`primaryColor`, `logoUrl`) and reflect in UI.
- Write tests with Vitest + Supertest.

## Stretch Goals
- Real-time dashboard updates with WebSockets.
- Billing integration (Stripe webhooks).
- Audit logs for tenant actions.
- Automated tenant provisioning via webhook.
