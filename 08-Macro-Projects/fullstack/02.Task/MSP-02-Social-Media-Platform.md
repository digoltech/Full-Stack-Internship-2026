# Macro Project 2: Fullstack Social Media Platform with Posts, Likes, Comments, and Feeds

## Goal
Build a social media platform where users can create posts, like/comment, follow others, and see a personalized feed. Include notifications and basic moderation.

## Tech Stack
- Frontend: React + TypeScript + Tailwind + React Router + TanStack Query + React Hook Form + Zod + Socket.IO Client (optional real-time)
- Backend: Node.js + Express + TypeScript + PostgreSQL + Prisma ORM + JWT + Redis (caching + pub/sub) + Bull (queues for notifications) + Minio/S3 (image storage)
- Deployment: Docker + Docker Compose; backend on Render, frontend on Vercel/Netlify

## Architecture
```
Frontend
├── src/
│   ├── components/
│   │   ├── PostCard.tsx
│   │   ├── Feed.tsx
│   │   ├── CreatePost.tsx
│   │   ├── Profile.tsx
│   │   ├── Notifications.tsx
│   │   └── Search.tsx
│   ├── features/
│   │   ├── auth/
│   │   ├── posts/
│   │   ├── likes/
│   │   ├── comments/
│   │   ├── follows/
│   │   ├── notifications/
│   │   └── search/
│   ├── lib/
│   │   ├── api.ts
│   │   └── auth.ts
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Profile.tsx
│   │   ├── Notifications.tsx
│   │   └── Search.tsx
│   └── App.tsx

Backend
├── src/
│   ├── controllers/
│   │   ├── auth.ts
│   │   ├── posts.ts
│   │   ├── likes.ts
│   │   ├── comments.ts
│   │   ├── follows.ts
│   │   ├── notifications.ts
│   │   └── uploads.ts
│   ├── middlewares/
│   │   ├── auth.ts
│   │   └── upload.ts
│   ├── models/
│   ├── routes/
│   │   ├── auth.ts
│   │   ├── posts.ts
│   │   ├── likes.ts
│   │   ├── comments.ts
│   │   ├── follows.ts
│   │   ├── notifications.ts
│   │   └── uploads.ts
│   ├── services/
│   │   ├── posts.ts
│   │   ├── likes.ts
│   │   ├── comments.ts
│   │   ├── follows.ts
│   │   ├── notifications.ts
│   │   └── uploads.ts
│   ├── workers/
│   │   └── notification-worker.ts (Bull queue)
│   ├── uploads/
│   ├── prisma/
│   │   └── schema.prisma
│   └── app.ts
├── package.json
└── .env
```

## Acceptance Criteria
- Auth: signup/login with email/password; JWT protected routes
- Posts: create, edit, delete; upload images/videos; feed shows posts from followed users (paginated)
- Likes/Comments: like/unlike posts; comment on posts; nested comments allowed
- Follows: follow/unfollow users; feed updates in real time (optional Socket.IO)
- Notifications: in-app notifications for likes, comments, follows; mark as read
- Search: search users and posts
- Moderation: admin can delete posts/comments; users can report content
- Responsive: works on mobile and desktop
- Tests: unit tests for services; integration tests for key flows

## Starter (optional)
```bash
# Frontend
npx degit remix-vite/react-ts my-social-frontend
cd my-social-frontend
npm install @tanstack/react-query react-router-dom axios react-hook-form zod socket.io-client
npm run dev

# Backend
mkdir my-social-backend && cd my-social-backend
npm init -y
npm install express jsonwebtoken prisma @prisma/client cors helmet express-rate-limit bull redis sharp minio swagger-ui-express
npx prisma init
npm install -D typescript ts-node nodemon @types/node
```

## Hints
- Use Prisma for schema and relations (User, Post, Like, Comment, Follow, Notification).
- Implement feed with a materialized path or recursive CTE for follows.
- Use Bull queue for sending in-app notifications.
- Add image upload with `multer` and `sharp`.
- Write tests with Vitest + Supertest.

## Stretch Goals
- Real-time feed with WebSockets.
- Direct messages.
- Hashtag and trending topics.
- Admin dashboard for moderation.
