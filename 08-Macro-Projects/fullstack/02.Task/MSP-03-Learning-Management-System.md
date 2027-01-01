# Macro Project 3: Fullstack Learning Management System (LMS) with Video Streaming

## Goal
Build an LMS where instructors can create courses, upload videos, and track student progress. Students can enroll, watch videos, and complete quizzes. Support video streaming with adaptive bitrate.

## Tech Stack
- Frontend: React + TypeScript + Tailwind + React Router + TanStack Query + React Hook Form + Zod + HLS.js (video streaming)
- Backend: Node.js + Express + TypeScript + PostgreSQL + Prisma ORM + JWT + Multer (uploads) + Sharp (thumbnails) + FFmpeg (transcoding) + Redis (caching) + Bull (queues for transcoding)
- Storage: Local filesystem for dev; Minio/S3 for production
- Deployment: Docker + Docker Compose; backend on Render, frontend on Vercel/Netlify

## Architecture
```
Frontend
├── src/
│   ├── components/
│   │   ├── CourseCard.tsx
│   │   ├── VideoPlayer.tsx
│   │   ├── Quiz.tsx
│   │   ├── EnrollButton.tsx
│   │   └── Dashboard/
│   ├── features/
│   │   ├── auth/
│   │   ├── courses/
│   │   ├── videos/
│   │   ├── quizzes/
│   │   ├── enrollments/
│   │   └── dashboard/
│   ├── lib/
│   │   ├── api.ts
│   │   └── auth.ts
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Courses.tsx
│   │   ├── Course.tsx
│   │   ├── Video.tsx
│   │   ├── Quiz.tsx
│   │   └── Dashboard.tsx
│   └── App.tsx

Backend
├── src/
│   ├── controllers/
│   │   ├── auth.ts
│   │   ├── courses.ts
│   │   ├── videos.ts
│   │   ├── quizzes.ts
│   │   ├── enrollments.ts
│   │   └── uploads.ts
│   ├── middlewares/
│   │   ├── auth.ts
│   │   └── upload.ts
│   ├── models/
│   ├── routes/
│   │   ├── auth.ts
│   │   ├── courses.ts
│   │   ├── videos.ts
│   │   ├── quizzes.ts
│   │   ├── enrollments.ts
│   │   └── uploads.ts
│   ├── services/
│   │   ├── courses.ts
│   │   ├── videos.ts
│   │   ├── quizzes.ts
│   │   └── enrollments.ts
│   ├── workers/
│   │   └── transcode-worker.ts (Bull queue + FFmpeg)
│   ├── uploads/
│   │   ├── originals/
│   │   └── streams/
│   ├── prisma/
│   │   └── schema.prisma
│   └── app.ts
├── package.json
└── .env
```

## Acceptance Criteria
- Auth: signup/login with email/password; JWT protected routes; roles: `instructor`, `student`
- Courses: CRUD courses; instructors create courses with title, description, price, categories
- Videos: upload videos; backend transcodes to HLS (multiple bitrates); generate thumbnails
- Quizzes: create quizzes with multiple-choice questions; students complete quizzes; track scores
- Enrollments: students enroll in courses; progress tracked (completed videos, quiz scores)
- Video streaming: adaptive bitrate HLS; seekable; works on mobile and desktop
- Admin: manage users, courses, and content
- Responsive: works on mobile and desktop
- Tests: unit tests for services; integration tests for key flows

## Starter (optional)
```bash
# Frontend
npx degit remix-vite/react-ts my-lms-frontend
cd my-lms-frontend
npm install @tanstack/react-query react-router-dom axios react-hook-form zod hls.js
npm run dev

# Backend
mkdir my-lms-backend && cd my-lms-backend
npm init -y
npm install express jsonwebtoken prisma @prisma/client multer sharp ffmpeg-static bull redis swagger-ui-express
npx prisma init
npm install -D typescript ts-node nodemon @types/node @ffmpeg-installer/ffmpeg
```

## Hints
- Use Prisma for schema and relations (User, Course, Video, Quiz, Enrollment, Question, Answer).
- Implement video upload with `multer`; transcode with Bull queue + FFmpeg.
- Serve HLS streams from `/streams/<courseId>/<videoId>/master.m3u8`.
- Use `hls.js` on the frontend for adaptive streaming.
- Add progress tracking with localStorage and backend sync.
- Write tests with Vitest + Supertest.

## Stretch Goals
- Certificates for completed courses.
- Discussion forums per course.
- Live classes with WebRTC.
- Payment integration (Stripe).
