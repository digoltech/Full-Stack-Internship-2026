# Micro Project 4: Markdown Editor with Preview

## Goal
A simple Markdown editor with live preview. Frontend in React; backend serves static assets and optionally saves drafts.

## Acceptance Criteria
- Frontend: React + TypeScript + Tailwind.
- Backend: Static file server (Express `express.static`) serving `/public`; optional `/drafts` (GET/POST).
- Editor textarea updates preview in real time (no full reload).
- Backend serves `index.html` and bundles (Vite build output).
- Optional: POST `/drafts` saves markdown to `drafts/{id}.md`; GET `/drafts/:id` returns markdown.
- Add basic validation (markdown length).
- Error handling: show toast on API failure.
- Responsive layout.

## Hints
- Frontend: Use `marked` or `react-markdown` for preview.
- Backend: Use `express.static` for production; add a simple `/drafts` JSON API.
- Starter: `npx degit react-vite/react-ts my-md-editor` for frontend; `mkdir my-md-editor-api && cd my-md-editor-api && npm init -y` for backend.

## Starter (optional)
```bash
# Frontend
npx degit react-vite/react-ts my-md-editor
cd my-md-editor
npm install
npm run build

# Backend
mkdir my-md-editor-api && cd my-md-editor-api
npm init -y
npm install express
```
