# Micro Project 3: URL Shortener with Analytics

## Goal
Build a tiny URL shortener that tracks click counts and referrers.

## Acceptance Criteria
- POST `/shorten` accepts `{ url: string }` and returns `{ shortCode, originalUrl }`.
- Short codes are 6 chars (a-z, A-Z, 0-9).
- GET `/:code` redirects to the original URL (302).
- GET `/stats/:code` returns `{ clicks, referrers: { domain: count } }`.
- Store mappings and stats in SQLite (`shorts.db`).
- Use `nanoid` for short code generation.
- Handle duplicate URLs (reuse existing code).
- Basic error handling (invalid URL format, missing code).

## Hints
- Use `nanoid` for short codes.
- Track referrer via `req.headers.referer`.
- Use middleware to log clicks on redirect.

## Starter
```bash
mkdir my-shortener && cd my-shortener
npm init -y
npm install express sqlite3 nanoid
```
