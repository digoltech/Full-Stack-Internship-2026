# Database and ORM Day 12 — Redis and Docker

Two tools you find in nearly every company: a very fast memory for repeated answers, and a box that makes your app run everywhere.

## Lessons

- [12.1 — Caching with Redis](01.Topics/12.1-Caching-with-Redis.md): answer from memory.
- [12.2 — Keeping the Cache Correct](01.Topics/12.2-Keeping-the-Cache-Correct.md): clearing, shared rate limits, and what happens when Redis is gone.
- [12.3 — Docker and Docker Compose](01.Topics/12.3-Docker-and-Compose.md): pack your app and start everything with one command.

## Practice

- [12.4 — Exercise: Redis and Docker](02.Task/12.4-Exercise-Redis-and-Docker.md)
- [12.5 — Task: Fast and Packed](02.Task/12.5-Task-Fast-and-Packed.md)

## Learning Outcomes

By the end of this day, you should be able to cache a slow route, clear the cache at the right moment, and start API, PostgreSQL and Redis with Docker Compose.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:15 | Capstone check: routes, transaction and tests |
| 0:15–0:50 | Lesson 12.1. Ask the same difficult sum twice. The second answer comes at once: that is a cache |
| 0:50–1:25 | Lesson 12.2 |
| 1:25–1:40 | Break |
| 1:40–2:40 | Lesson 12.3 |
| 2:40–4:30 | Exercise 12.4, then Task 12.5, ideally in the capstone project |

**Before class:** install Docker Desktop. On Windows it needs WSL 2 and a restart. If a computer is too weak, the intern works with a partner for lesson 12.3.
