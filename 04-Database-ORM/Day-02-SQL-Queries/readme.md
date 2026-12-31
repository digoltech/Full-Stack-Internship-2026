# Database and ORM Day 2 — SQL Queries

Today you learn to ask a database questions. The five words `SELECT`, `WHERE`, `ORDER BY`, `GROUP BY` and `LIMIT` answer most of them.

## Lessons

- [2.1 — Reading Data with SELECT](01.Topics/2.1-Reading-Data-with-SELECT.md): choose, filter, sort and page.
- [2.2 — Insert, Update and Delete](01.Topics/2.2-Insert-Update-Delete.md): change data without an accident.
- [2.3 — Counting and Grouping](01.Topics/2.3-Counting-and-Grouping.md): totals, averages and groups.

## Practice

- [2.4 — Exercise: SQL Query Workbook](02.Task/2.4-Exercise-SQL-Query-Workbook.md)
- [2.5 — Task: Shop Reports](02.Task/2.5-Task-Shop-Reports.md)

## Prepare the Sample Shop

From the folder `04-Database-ORM/sample-data`:

```bash
psql -U postgres -c "CREATE DATABASE shop"
psql -U postgres -d shop -f shop.sql
psql -U postgres -d shop
```

If your data becomes messy, run the second command again. It resets everything.

## Learning Outcomes

By the end of this day, you should be able to answer common questions about one table, change rows safely, and explain the difference between `WHERE` and `HAVING`.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:15 | Everyone loads the sample data. Nobody continues until `SELECT count(*) FROM products;` shows 8 |
| 0:15–1:05 | Lesson 2.1. Ask questions in normal language, and let interns translate them |
| 1:05–1:35 | Lesson 2.2. Tell a true-to-life story about an `UPDATE` without `WHERE` |
| 1:35–1:50 | Break |
| 1:50–2:35 | Lesson 2.3. Group real people first: "Stand together by city. Now count each group" |
| 2:35–4:30 | Exercise 2.4, then Task 2.5 |
