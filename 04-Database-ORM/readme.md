# Database and ORM

Your API works, but its data lives in arrays and JSON files. In these three weeks it gets a real memory: first PostgreSQL with pure SQL, then Prisma, then MongoDB. At the end, it goes online.

```mermaid
flowchart LR
    N[Node and Express] --> W4[Week 4<br/>SQL and PostgreSQL] --> W5[Week 5<br/>Prisma, then MongoDB] --> W6[Week 6<br/>Speed, production, capstone]
```

## Week 4: SQL and PostgreSQL

| Day | Topic | You build |
|---|---|---|
| 1 | [Database basics](Day-01-Database-Basics/readme.md) | A shop schema with an ER diagram |
| 2 | [SQL queries](Day-02-SQL-Queries/readme.md) | Reports on real data |
| 3 | [Relationships and joins](Day-03-Relationships-and-Joins/readme.md) | The queries of a dashboard |
| 4 | [Normalisation, indexes, transactions](Day-04-Normalisation-Indexes-Transactions/readme.md) | A repaired cinema database |
| 5 | [Node with PostgreSQL](Day-05-Node-with-PostgreSQL/readme.md) | **Project:** products API on raw SQL |

## Week 5: Prisma and MongoDB

| Day | Topic | You build |
|---|---|---|
| 6 | [Prisma schema and migrations](Day-06-Prisma-Schema-and-Migrations/readme.md) | Your shop in Prisma. The capstone starts |
| 7 | [Prisma queries](Day-07-Prisma-Queries/readme.md) | The data functions of an admin area |
| 8 | [Prisma in Express](Day-08-Prisma-in-Express/readme.md) | **Project:** shop API on PostgreSQL |
| 9 | [MongoDB basics](Day-09-MongoDB-Basics/readme.md) | A library of movies, series and podcasts |
| 10 | [Mongoose](Day-10-Mongoose/readme.md) | **Project:** the shop on MongoDB |

## Week 6: Production and Capstone

| Day | Topic | You build |
|---|---|---|
| 11 | [Aggregation and choosing a database](Day-11-Aggregation-and-Choosing/readme.md) | A sales summary |
| 12 | [Redis and Docker](Day-12-Redis-and-Docker/readme.md) | A fast app that starts with one command |
| 13 | [Production and deployment](Day-13-Production-and-Deployment/readme.md) | A live API, and a restored backup |
| 14 | [Final assessment](Day-14-Final-Assessment/readme.md) | 100 marks across all six weeks |
| 15 | [Capstone demo and interview](Day-15-Capstone-Demo-and-Interview/readme.md) | Your own project, presented |

The [capstone brief](Day-06-Prisma-Schema-and-Migrations/02.Task/6.6-Capstone-Brief.md) is given out on Day 6 and is homework until Day 15.

## Sample Data

All lessons use the same small shop, so you can compare the databases.

| File | For | Load it with |
|---|---|---|
| [shop.sql](sample-data/shop.sql) | PostgreSQL, Days 2 to 5 | `psql -U postgres -d shop -f shop.sql` |
| [shop-seed.js](sample-data/shop-seed.js) | Prisma, Days 7 and 8 | Copy it to `prisma/seed.js`, then `npx prisma db seed` |
| [shop-mongo.js](sample-data/shop-mongo.js) | MongoDB, Days 9 to 11 | `mongosh shop shop-mongo.js` |

Loading a file again resets the data.

## How Each Day Is Organised

```text
Day-NN-Name/
├── readme.md     summary, outcomes and a session guide for the trainer
├── 01.Topics/     up to three lessons
└── 02.Task/      an exercise with answers, and a task or project
```

## What You Need

| Tool | From day | How |
|---|---|---|
| Node.js LTS, 22.18 or newer, or 24.11 or newer | 5 | Already installed |
| PostgreSQL | 1 | [Lesson 1.3](Day-01-Database-Basics/01.Topics/1.3-PostgreSQL-Setup-and-First-Table.md) |
| MongoDB and mongosh, or an Atlas account | 9 | [Lesson 9.1](Day-09-MongoDB-Basics/01.Topics/9.1-Documents-and-Collections.md) |
| Docker Desktop | 12, useful earlier | [Lesson 12.3](Day-12-Redis-and-Docker/01.Topics/12.3-Docker-and-Compose.md) |

The course uses **Prisma 7** and **Mongoose 9**. Install the versions shown in the lessons. Newer main versions can have different commands.

Before this part: [Node and Express](../03-Node-Express/readme.md)

After this part: [Deployment](../05-Deployment/readme.md)
