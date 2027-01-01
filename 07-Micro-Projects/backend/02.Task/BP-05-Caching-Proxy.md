# Micro Project 5: Caching Proxy for Public APIs

## Goal
Build a simple caching proxy that forwards requests to a public API and caches responses for 5 minutes.

## Acceptance Criteria
- GET `/proxy?url=<encoded-url>` fetches the URL via `fetch` and caches the response.
- Cache key = normalized URL (sort query params, trim).
- Responses cached for 5 minutes (TTL).
- On cache hit, return cached JSON directly.
- Use `node-cache` or in-memory Map.
- Handle errors (invalid URL, network failure) with 4xx/5xx.
- Limit cache size to 100 entries; evict LRU on overflow.
- Log cache hits/misses to console.

## Hints
- Use `node-cache` or a simple Map with timestamps.
- Normalize URL with `new URL()` and sort query params.
- Use `AbortController` for fetch timeouts (10s).

## Starter
```bash
mkdir my-proxy && cd my-proxy
npm init -y
npm install express node-cache
```
