# Database and ORM Day 9 — MongoDB Basics

A second kind of database. Data looks like the JavaScript objects you already know, and the design rules change.

## Lessons

- [9.1 — Documents and Collections](01.Topics/9.1-Documents-and-Collections.md): a new way of storing, and the setup.
- [9.2 — Finding Documents](01.Topics/9.2-Finding-Documents.md): filters, arrays and nested fields.
- [9.3 — Changing Documents](01.Topics/9.3-Changing-Documents.md): update operators, and safe changes.

## Practice

- [9.4 — Exercise: MongoDB Queries](02.Task/9.4-Exercise-MongoDB-Queries.md)
- [9.5 — Task: Content Library](02.Task/9.5-Task-Content-Library.md)

## Learning Outcomes

By the end of this day, you should be able to use the MongoDB shell, search inside arrays and nested objects, and update only a part of a document.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:15 | Ask: "How would you store the technical details of a lamp, a chair and a notebook in one SQL table?" Collect ideas. Then show a document |
| 0:15–0:50 | Lesson 9.1 with setup |
| 0:50–1:35 | Lesson 9.2 |
| 1:35–1:50 | Break |
| 1:50–2:30 | Lesson 9.3 |
| 2:30–4:30 | Exercise 9.4, then Task 9.5 |

**Capstone:** project 8.5 and the capstone schema are due tomorrow. Plan ten minutes for questions.

**Before class:** interns create a free Atlas cluster at home, or test that `docker run mongo:8` works.
