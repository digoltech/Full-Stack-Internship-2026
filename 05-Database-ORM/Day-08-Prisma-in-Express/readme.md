# Database and ORM Day 8 — Prisma in Express

Express, validation, layers, and now a real database with an ORM. Today all the parts become one application.

## Lessons

- [8.1 — Prisma in Your Layers](01.Topics/8.1-Prisma-in-Your-Layers.md): repositories, error translation, and a separate test database.
- [8.2 — Transactions with Prisma](01.Topics/8.2-Transactions-with-Prisma.md): place an order safely.
- [8.3 — The N+1 Problem](01.Topics/8.3-The-N-plus-1-Problem.md): one page, 101 queries, and how to fix it.

## Practice

- [8.4 — Exercise: Prisma in an API](02.Task/8.4-Exercise-Prisma-in-an-API.md)
- [8.5 — Project: Shop API on PostgreSQL](02.Task/8.5-Project-Shop-API-on-PostgreSQL.md)

## Learning Outcomes

By the end of this day, you should be able to connect Prisma with a layered Express app, protect the stock in a transaction, and find pages that send too many queries.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:15 | Check the capstone topics and ER diagrams (first milestone) |
| 0:15–1:00 | Lesson 8.1 |
| 1:00–1:40 | Lesson 8.2. Run the race example with and without the condition |
| 1:40–1:55 | Break |
| 1:55–2:30 | Lesson 8.3. Count the queries aloud together |
| 2:30–3:00 | Exercise 8.4 |
| 3:00–5:00 | Start project 8.5. It continues as homework until Day 10 |
