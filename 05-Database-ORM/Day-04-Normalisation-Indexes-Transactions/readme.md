# Database and ORM Day 4 — Normalisation, Indexes and Transactions

Three topics that separate "it works on my computer" from "it works with a million rows and a thousand users".

## Lessons

- [4.1 — Normalisation](01.Topics/4.1-Normalisation.md): store each fact once.
- [4.2 — Indexes and Fast Queries](01.Topics/4.2-Indexes-and-Fast-Queries.md): find one row among a million.
- [4.3 — Transactions](01.Topics/4.3-Transactions.md): all or nothing, even when two users act at once.

## Practice

- [4.4 — Exercise: Design, Speed and Safety](02.Task/4.4-Exercise-Design-Speed-Safety.md)
- [4.5 — Task: Fix a Bad Database](02.Task/4.5-Task-Fix-a-Bad-Database.md)

## Learning Outcomes

By the end of this day, you should be able to repair a table with repeated data, read a simple query plan, and place an order without ever selling the last item twice.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:45 | Lesson 4.1. Show a messy spreadsheet and ask what goes wrong when one person moves house |
| 0:45–1:35 | Lesson 4.2. Run the same query before and after the index, and compare the times |
| 1:35–1:50 | Break |
| 1:50–2:40 | Lesson 4.3. Open two `psql` windows side by side. This demo is the highlight of the week |
| 2:40–4:30 | Exercise 4.4, then Task 4.5 |

**For the demo in 4.3:** practise it once before class. The order of the commands in the two windows matters.
