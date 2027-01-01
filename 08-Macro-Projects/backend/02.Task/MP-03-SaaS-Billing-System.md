# Macro Project 3: Multi-tenant SaaS Billing and Subscription Management System

## Goal
Build a SaaS billing and subscription management system that handles tenants, plans, usage-based billing, invoices, and Stripe integration. Support proration, trials, and discounts.

## Tech Stack
- Backend: Node.js + Express + TypeScript + PostgreSQL + Prisma + Stripe + Bull (invoices + emails) + Redis (caching) + Handlebars (email templates)
- Auth: JWT + refresh tokens; roles: `admin`, `tenant-admin`, `user`
- Tenancy: Row-level security (RLS) in PostgreSQL or middleware-based tenant isolation
- Deployment: Docker + Docker Compose; backend on Render/Heroku

## Architecture
```
Backend
├── src/
│   ├── controllers/
│   │   ├── auth.ts
│   │   ├── tenants.ts
│   │   ├── plans.ts
│   │   ├── subscriptions.ts
│   │   ├── invoices.ts
│   │   └── usage.ts
│   ├── middlewares/
│   │   ├── tenant.ts
│   │   └── auth.ts
│   ├── models/
│   ├── routes/
│   │   ├── auth.ts
│   │   ├── tenants.ts
│   │   ├── plans.ts
│   │   ├── subscriptions.ts
│   │   ├── invoices.ts
│   │   └── usage.ts
│   ├── services/
│   │   ├── billing.ts
│   │   ├── stripe.ts
│   │   ├── invoices.ts
│   │   └── usage.ts
│   ├── workers/
│   │   └── invoice-worker.ts (Bull queue)
│   ├── emails/
│   │   └── templates/
│   ├── prisma/
│   │   └── schema.prisma
│   └── app.ts
├── package.json
└── .env
```

## Acceptance Criteria
- Tenant signup: `POST /tenants` creates a tenant and admin user.
- Plan management: CRUD plans (name, price, interval, features).
- Subscription lifecycle: create, cancel, pause, resume; proration on plan change.
- Stripe integration: create customers, subscriptions, invoices; handle webhooks (`invoice.paid`, `customer.subscription.created`, `invoice.payment_failed`).
- Usage tracking: track usage metrics (e.g., API calls) and bill accordingly.
- Invoices: generate PDF invoices; store in DB and optionally upload to S3.
- Admin dashboard: list tenants, plans, subscriptions, invoices; filter by tenant.
- RBAC: roles enforced on every API route.
- Caching: cache tenant plans and subscription status (Redis).
- Tests: unit tests for billing logic; integration tests for Stripe webhooks.

## Starter (optional)
```bash
mkdir macro-billing-backend && cd macro-billing-backend
npm init -y
npm install express jsonwebtoken prisma @prisma/client stripe bull redis cors helmet express-rate-limit swagger-ui-express nodemailer @types/nodemailer
npx prisma init
npm install -D typescript ts-node nodemon @types/node
```

## Hints
- Use Prisma for schema and tenant-aware queries (`where: { tenantId }`).
- Extract tenant from JWT or subdomain.
- Implement a Bull queue for invoice generation and email sending.
- Use Stripe test keys; create a Stripe webhook endpoint.
- Add email templates with Handlebars.
- Write tests with Vitest + Supertest.

## Stretch Goals
- Coupon/discount codes.
- Annual subscriptions with discounts.
- Multi-currency support.
- Analytics dashboard for revenue/churn.
