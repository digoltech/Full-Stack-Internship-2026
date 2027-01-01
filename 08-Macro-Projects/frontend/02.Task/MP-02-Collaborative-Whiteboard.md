# Macro Project 2: Real-time Collaborative Whiteboard

## Goal
Build a collaborative whiteboard where multiple users can draw shapes, add text, and see changes in real time. Support undo/redo, export as PNG, and presence indicators.

## Tech Stack
- Frontend: React + TypeScript + Tailwind + Canvas API / react-konva + Socket.IO Client + Zustand
- Backend: Node.js + Express + TypeScript + Socket.IO + Redis (pub/sub) + Sharp (PNG export)
- Deployment: Docker + Docker Compose; backend on Render, frontend on Vercel/Netlify

## Architecture
```
Frontend
├── src/
│   ├── components/
│   │   ├── Canvas.tsx
│   │   ├── Toolbar.tsx
│   │   ├── Presence.tsx
│   │   └── ExportButton.tsx
│   ├── features/
│   │   ├── canvas/
│   │   │   ├── useCanvas.ts (Zustand store)
│   │   │   └── shapes.ts
│   │   └── socket/
│   │       └── useSocket.ts
│   └── App.tsx

Backend
├── src/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   │   ├── canvas.ts
│   │   └── export.ts
│   ├── sockets/
│   │   └── whiteboard.ts
│   └── app.ts
├── package.json
└── .env
```

## Acceptance Criteria
- Canvas supports: pencil, rectangle, circle, text, eraser.
- Real-time collaboration: changes from any client appear on all others.
- Presence indicators: show other users’ cursors/names.
- Undo/Redo: keyboard shortcuts (Ctrl+Z / Ctrl+Y) or toolbar buttons.
- Export as PNG: button generates a downloadable PNG of the canvas.
- Rooms: users join a room via URL param (e.g., `/board?room=project1`).
- Error handling: show toast on connection loss; auto-reconnect.
- Responsive: canvas scales to viewport; tools adapt to mobile.
- Tests: unit tests for shape logic; integration tests for socket events.

## Starter (optional)
```bash
# Frontend
npx degit remix-vite/react-ts my-whiteboard-frontend
cd my-whiteboard-frontend
npm install socket.io-client konva react-konva zustand axios
npm run dev

# Backend
mkdir my-whiteboard-backend && cd my-whiteboard-backend
npm init -y
npm install express socket.io redis sharp cors helmet
npm install -D typescript ts-node nodemon @types/node
```

## Hints
- Use `react-konva` for canvas rendering and event handling.
- Store canvas state in a Zustand store; sync via Socket.IO.
- Use Redis pub/sub for horizontal scaling (optional stretch).
- Implement operational transforms or CRDTs for conflict-free collaboration (stretch).
- Add a simple room service to list/create rooms.
- Write tests with Vitest + `@testing-library/react`.

## Stretch Goals
- Collaborative cursor chat.
- Version history / snapshots.
- Multiplayer drawing games.
- Whiteboard templates.
