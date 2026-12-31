# Database and ORM Day 6 — Prisma Schema and Migrations

Last week you wrote SQL as text inside JavaScript. This week a tool writes most of it for you, and you describe your data in one readable file.

## Lessons

- [6.1 — What Is an ORM?](01.Topics/6.1-What-Is-an-ORM.md): what it does for you, and what it costs.
- [6.2 — The Prisma Schema](01.Topics/6.2-The-Prisma-Schema.md): install Prisma and describe the shop.
- [6.3 — Migrations and Seeding](01.Topics/6.3-Migrations-and-Seeding.md): change a database safely, step by step.

## Practice

- [6.4 — Exercise: Schema and Migrations](02.Task/6.4-Exercise-Schema-and-Migrations.md)
- [6.5 — Task: Move Your Shop to Prisma](02.Task/6.5-Task-Move-Your-Shop-to-Prisma.md)
- [6.6 — Capstone Brief](02.Task/6.6-Capstone-Brief.md): your final project starts today, as homework

## Learning Outcomes

By the end of this day, you should be able to write a Prisma schema with relations, create and apply migrations, and fill a database with test data.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:20 | Show two good weekend projects. Ask: "Which part was boring?" The answers lead to the ORM |
| 0:20–0:50 | Lesson 6.1 |
| 0:50–1:45 | Lesson 6.2, typed together from an empty folder |
| 1:45–2:00 | Break |
| 2:00–2:40 | Lesson 6.3. Open the generated SQL file and let interns explain every line. They can, because of last week |
| 2:40–3:10 | Exercise 6.4 |
| 3:10–4:15 | Task 6.5 |
| 4:15–4:45 | Present the capstone brief. Interns choose a topic by Wednesday |

**Version note:** the lessons use Prisma 7 (`prisma@7`). Prisma 8 is a new design with a different way of working. Install the version shown in the lesson, or commands will not match.
