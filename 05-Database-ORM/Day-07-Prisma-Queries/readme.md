# Database and ORM Day 7 — Prisma Queries

You can describe data. Today you work with it: create, read, change and delete, across several tables, without writing a join.

## Lessons

- [7.1 — CRUD with Prisma](01.Topics/7.1-CRUD-with-Prisma.md): the basic methods and their errors.
- [7.2 — Relations and Selecting Fields](01.Topics/7.2-Relations-and-Selecting-Fields.md): load connected data, but only what you need.
- [7.3 — Filters, Pages and Totals](01.Topics/7.3-Filters-Pages-and-Totals.md): search, sort, page and calculate.

## Practice

- [7.4 — Exercise: Prisma Queries](02.Task/7.4-Exercise-Prisma-Queries.md)
- [7.5 — Task: Shop Admin Queries](02.Task/7.5-Task-Shop-Admin-Queries.md)

## Prepare

Continue in the `shop-prisma` project from lessons 6.2 and 6.3. Copy [sample-data/shop-seed.js](../sample-data/shop-seed.js) to `prisma/seed.js`, and run:

```bash
npx prisma db seed
```

You now have the same shop as last week. Run it again whenever you want fresh data.

## Learning Outcomes

By the end of this day, you should be able to write the queries of a typical app with Prisma, avoid returning private fields, and explain the SQL behind them.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:20 | Everyone loads the new seed. Two interns show their schema from yesterday |
| 0:20–1:00 | Lesson 7.1 |
| 1:00–1:40 | Lesson 7.2. For each query, ask: "Which SQL join is this?" |
| 1:40–1:55 | Break |
| 1:55–2:35 | Lesson 7.3 |
| 2:35–4:30 | Exercise 7.4, then Task 7.5 |

**Teaching idea:** turn on the SQL log from lesson 7.1 and leave it on all day.
