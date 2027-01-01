# Macro Project 1: Enterprise-grade RESTful API with Microservices Architecture

## Goal
Build a modular, scalable backend API suite with microservices, API Gateway, message queue, and observability. Use clean architecture and domain-driven design (DDD) principles.

## Tech Stack
- Node.js + TypeScript + Express + Prisma + PostgreSQL + Redis (caching + pub/sub) + Bull (queues) + Prometheus + Grafana (metrics) + OpenTelemetry
- Auth: OAuth2 + JWT + refresh tokens; roles: `admin`, `editor`, `viewer`
- Services: User, Product, Order, Notification, Billing (Stripe webhooks)
- API Gateway: Express gateway or Kong (optional stretch)
- Message Broker: Redis Streams or RabbitMQ (optional stretch)
- Deployment: Docker + Kubernetes (local Minikube) or Docker Compose for dev

## Architecture
```
monorepo/
├── packages/
│   ├── api-gateway/          # Express gateway routing to services
│   ├── user-service/         # Auth, users, roles
│   ├── product-service/      # Product catalog, categories
│   ├── order-service/        # Orders, carts, line items
│   ├── notification-service/ # Email/SMS notifications
│   ├── billing-service/      # Stripe webhooks, invoices
│   ├── shared/               # Prisma schema, types, utils
│   └── observability/        # Prometheus, Grafana, OpenTelemetry
├── docker-compose.yml        # Local dev: PostgreSQL, Redis, Minio (S3 mock)
└── README.md
```

## Acceptance Criteria
- Each service exposes RESTful CRUD APIs with OpenAPI docs.
- API Gateway routes `/users`, `/products`, `/orders`, `/notifications`, `/billing`.
- Auth service issues JWT and refresh tokens; protected routes enforce roles.
- Redis caching: cache product listings (TTL 5m) and user profiles (TTL 1h).
- Message queue: order created → notification service sends email.
- Stripe webhook: `/billing/webhook` handles `invoice.paid`, `customer.subscription.created`.
- Observability: Prometheus metrics (`http_requests_total`, `db_query_duration`), Grafana dashboard.
- Tests: unit tests for services; integration tests for key flows.
- Dockerized: each service runs in its own container; compose spins up infra.
- CI: GitHub Actions runs lint, test, and build on push.

## Starter (optional)
```bash
mkdir macro-backend && cd macro-backend
npm init -y
npm install -D typescript ts-node nodemon
mkdir -p packages/{api-gateway,user-service,product-service,order-service,notification-service,billing-service,shared,observability}
cd packages/shared && npm init -y && npm install prisma @prisma/client zod
npx prisma init
cd ../..
```

## Hints
- Use Prisma for schema and client; shared schema across services.
- Implement a shared `AuthMiddleware` for JWT validation.
- Use Redis for caching and pub/sub; Bull for job queues.
- Add health checks (`/health`) for Kubernetes liveness probes.
- Write tests with Vitest + Supertest.

## Stretch Goals
- Horizontal scaling with Kubernetes.
- gRPC between services.
- Canary deployments.
- Distributed tracing with Jaeger.
