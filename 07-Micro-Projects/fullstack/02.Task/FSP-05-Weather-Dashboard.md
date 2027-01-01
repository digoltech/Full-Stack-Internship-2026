# Micro Project 5: Weather Dashboard with City Search

## Goal
A weather dashboard that fetches weather for a city and caches results for 10 minutes. Frontend in React; backend proxies a public weather API.

## Acceptance Criteria
- Frontend: React + TypeScript + Tailwind.
- Backend: Express proxy `/weather?city=<name>` that calls a public API (e.g., OpenWeatherMap).
- Backend caches responses for 10 minutes (in-memory or SQLite).
- Frontend shows current temperature, conditions, and city name.
- Search input triggers API call on submit; show loading/error states.
- Add basic validation (city name non-empty).
- Error handling: show toast on API failure.
- Responsive layout.

## Hints
- Backend: Use `express`, `node-cache` or SQLite, `node-fetch` or `axios`.
- Frontend: Use `fetch` or TanStack Query.
- Starter: `npx degit react-vite/react-ts my-weather` for frontend; `mkdir my-weather-api && cd my-weather-api && npm init -y` for backend.

## Starter (optional)
```bash
# Frontend
npx degit react-vite/react-ts my-weather
cd my-weather
npm install

# Backend
mkdir my-weather-api && cd my-weather-api
npm init -y
npm install express node-cache axios
```
