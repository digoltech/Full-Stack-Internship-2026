# Macro Project 2: Real-time Chat Platform with Message History and File Sharing

## Goal
Build a real-time chat platform with message history, file uploads, presence indicators, and search. Support 1:1 and group channels.

## Tech Stack
- Backend: Node.js + Express + TypeScript + Socket.IO + PostgreSQL + Prisma + Minio/S3 (file storage) + Redis (presence + pub/sub) + Sharp (image thumbnails)
- Frontend (optional): React + TypeScript + Tailwind + Socket.IO Client + Zustand
- Deployment: Docker + Docker Compose; backend on Render, frontend on Vercel/Netlify

## Architecture
```
Backend
├── src/
│   ├── controllers/
│   │   ├── auth.ts
│   │   ├── channels.ts
│   │   ├── messages.ts
│   │   └── uploads.ts
│   ├── middlewares/
│   │   ├── auth.ts
│   │   └── upload.ts
│   ├── models/
│   ├── routes/
│   │   ├── auth.ts
│   │   ├── channels.ts
│   │   ├── messages.ts
│   │   └── uploads.ts
│   ├── services/
│   │   ├── channels.ts
│   │   ├── messages.ts
│   │   ├── uploads.ts
│   │   └── presence.ts
│   ├── sockets/
│   │   └── chat.ts
│   ├── uploads/
│   ├── prisma/
│   │   └── schema.prisma
│   └── app.ts
├── package.json
└── .env
```

## Acceptance Criteria
- Auth: signup/login with email/password; JWT protected routes.
- Channels: create 1:1 and group channels; list channels for a user.
- Messages: real-time delivery via Socket.IO; history persisted in PostgreSQL.
- Presence: show online/offline status and typing indicators.
- File uploads: images/videos/docs; generate thumbnails for images; store in Minio/S3.
- Search: search messages within a channel (full-text search via Prisma or PostgreSQL `tsvector`).
- Error handling: show toast on connection loss; auto-reconnect.
- Tests: unit tests for services; integration tests for socket events.
- Responsive: works on mobile and desktop.

## Starter (optional)
```bash
mkdir macro-chat-backend && cd macro-chat-backend
npm init -y
npm install express jsonwebtoken prisma @prisma/client socket.io redis sharp minio @types/minio cors helmet express-rate-limit swagger-ui-express
npx prisma init
npm install -D typescript ts-node nodemon @types/node
```

## Hints
- Use Prisma for schema and relations (User, Channel, Message, Upload).
- Implement presence with Redis sets (`online:<userId>`).
- Use Socket.IO rooms for channel isolation.
- Add a simple search endpoint (`GET /messages/search?channelId=...&q=...`).
- Write tests with Vitest + Supertest.

## Stretch Goals
- Message reactions.
- Voice/video calls via WebRTC.
- Message threads.
- End-to-end encryption (optional).
