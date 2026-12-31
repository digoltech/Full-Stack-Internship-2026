# Database and ORM Day 5 — Node with PostgreSQL

This week you typed SQL by hand. Today your Express app does it. The JSON files finally retire.

## Lessons

- [5.1 — Connecting with pg](01.Topics/5.1-Connecting-with-pg.md): connection strings, pools and the first query.
- [5.2 — Safe Queries and SQL Injection](01.Topics/5.2-Safe-Queries-and-SQL-Injection.md): the most famous attack on databases, and the simple defence.
- [5.3 — Repositories and Transactions in Node](01.Topics/5.3-Repositories-and-Transactions-in-Node.md): SQL in the right layer.

## Practice

- [5.4 — Exercise: Node and SQL](02.Task/5.4-Exercise-Node-and-SQL.md)
- [5.5 — Weekly Project: Products API on SQL](02.Task/5.5-Project-Products-API-on-SQL.md)

## Learning Outcomes

By the end of this day, you should be able to query PostgreSQL from Node, protect every query against injection, and run a transaction from a service.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:10 | Recap: one intern draws the shop diagram from memory |
| 0:10–0:50 | Lesson 5.1 |
| 0:50–1:30 | Lesson 5.2. Perform the attack on the practice database. Interns remember it for years |
| 1:30–1:45 | Break |
| 1:45–2:30 | Lesson 5.3 |
| 2:30–3:00 | Exercise 5.4 |
| 3:00–5:00 | Weekly project 5.5, finished over the weekend |

**Remind interns:** try injection only on your own practice database.

**Why raw SQL before an ORM?** Next week Prisma writes most SQL for you. Interns who know what it writes can fix it when it is slow or wrong.
