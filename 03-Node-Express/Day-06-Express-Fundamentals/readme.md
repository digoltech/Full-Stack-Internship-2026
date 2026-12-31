# Node and Express Day 6 — Express Fundamentals

On Day 5 you wrote routing, body parsing and responses by hand. **Express** gives you these tools, so you can spend your time on the application.

## Lessons

- [6.1 — Your First Express Server](01.Topics/6.1-Your-First-Express-Server.md): setup and the first routes.
- [6.2 — Routes, Params and Query](01.Topics/6.2-Routes-Params-and-Query.md): reading data from the URL, and route order.
- [6.3 — Requests, Responses and Routers](01.Topics/6.3-Requests-Responses-and-Routers.md): JSON bodies, response helpers and splitting routes into files.

## Practice

- [6.4 — Exercise: Express Fundamentals](02.Task/6.4-Exercise-Express-Fundamentals.md)
- [6.5 — Task: Movie Library API](02.Task/6.5-Task-Movie-Library-API.md)

## Learning Outcomes

By the end of this day, you should be able to create an Express 5 app, read params, query and body correctly, and organise routes with `express.Router()`.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:15 | Bring back the "what was annoying?" list from Day 5. Tick off each item as Express solves it |
| 0:15–0:50 | Lesson 6.1. Put the Day 5 server and the Express server side by side |
| 0:50–1:35 | Lesson 6.2. Demonstrate the wrong route order on purpose |
| 1:35–1:50 | Break |
| 1:50–2:30 | Lesson 6.3. Move routes from `app.js` into a router, live |
| 2:30–4:30 | Exercise 6.4, then Task 6.5 |

**Watch for:** `req.body` being `undefined` because `express.json()` is missing, and comparing `req.params.id` with a number.
