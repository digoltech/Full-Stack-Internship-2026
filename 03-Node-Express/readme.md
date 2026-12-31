# Node and Express

Build the backend for the applications you created in React. Three weeks take you from "what is a server?" to a tested API with login.

```mermaid
flowchart LR
    W1[Week 1<br/>Node.js] --> W2[Week 2<br/>Express and REST] --> W3[Week 3<br/>Login, security, tests] --> DB[(Next folder<br/>Databases and ORM)]
```

## Week 1: Node.js

| Day | Topic | You build |
|---|---|---|
| 1 | [Backend and Node basics](Day-01-Backend-and-Node-Basics/readme.md) | A request inspector |
| 2 | [Modules, npm, pnpm and Bun](Day-02-Modules-and-Package-Managers/readme.md) | An expense calculator, run with three tools |
| 3 | [Files and paths](Day-03-Files-and-Paths/readme.md) | Student records on disk |
| 4 | [Events and streams](Day-04-Events-and-Streams/readme.md) | A summary of one million sales rows |
| 5 | [HTTP server](Day-05-HTTP-Server-and-Notes-API/readme.md) | **Project:** file-based notes API |

## Week 2: Express and REST

| Day | Topic | You build |
|---|---|---|
| 6 | [Express fundamentals](Day-06-Express-Fundamentals/readme.md) | A movie library API |
| 7 | [Middleware and errors](Day-07-Middleware-and-Errors/readme.md) | A logger and central error handler |
| 8 | [REST and CRUD](Day-08-REST-and-CRUD/readme.md) | A products API |
| 9 | [Validation with Zod](Day-09-Validation-with-Zod/readme.md) | Event booking with safe input |
| 10 | [Layers and logging](Day-10-Layers-Logging-and-Task-API/readme.md) | **Project:** task API |

## Week 3: Login, Security and Testing

| Day | Topic | You build |
|---|---|---|
| 11 | [Passwords, signup and login](Day-11-Passwords-Signup-Login/readme.md) | Auth routes |
| 12 | [JWT, sessions and cookies](Day-12-JWT-Sessions-Cookies/readme.md) | Private projects for each user |
| 13 | [Roles and security](Day-13-Roles-and-Security/readme.md) | Teams, permissions and protection |
| 14 | [Lists, uploads and documentation](Day-14-Lists-Uploads-Documentation/readme.md) | Paging, attachments and `/docs` |
| 15 | [API testing](Day-15-API-Testing/readme.md) | **Project:** task API with login and tests |

The Task API from Day 10 grows through this week, so keep your code.

Next: [Database and ORM](../04-Database-ORM/readme.md)

## How Each Day Is Organised

```text
Day-NN-Name/
├── readme.md     summary, outcomes and a session guide for the trainer
├── 01.Topics/     up to three lessons
└── 02.Task/      an exercise with answers, and a task or project
```

Read the lessons in order, do the exercise without looking at the answers, then build the task.

## What You Need

- Node.js, current LTS: 22.18 or newer on the 22 line, or 24.11 or newer
- VS Code, Git and Postman
- The [JavaScript](../01-JavaScript/readme.md) and [React](../02-React/readme.md) folders completed

All code uses **ES modules**. Create a `package.json` with `"type": "module"` in your practice folder before you run the examples.
