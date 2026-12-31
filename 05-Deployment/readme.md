# Deployment

Your app runs on your computer. Now you put it on the internet, one part at a time: first the database, then the backend, then the frontend.

```mermaid
flowchart LR
    S1[1. Prepare] --> S2[2. Database] --> S3[3. Backend] --> S4[4. Frontend] --> S5[5. Automate<br/>and watch] --> S6[6. Own server<br/>optional] --> S7[7. Final project]
```

**Why this order?** The backend needs the address of the database, and the frontend needs the address of the backend. Each step gives you the piece for the next one.

## The Steps

| Step | Topic | At the end you have |
|---|---|---|
| 1 | [Before you deploy](Step-01-Before-You-Deploy/readme.md) | A project that is ready to go online |
| 2 | [Deploy the database](Step-02-Deploy-the-Database/readme.md) | PostgreSQL or MongoDB in the cloud |
| 3 | [Deploy the backend](Step-03-Deploy-the-Backend/readme.md) | A public API |
| 4 | [Deploy the frontend](Step-04-Deploy-the-Frontend/readme.md) | A website that uses your API |
| 5 | [Automate and watch](Step-05-Automate-and-Watch/readme.md) | Tests before each deployment, a domain, alerts |
| 6 | [Your own server](Step-06-Your-Own-Server/readme.md) (optional) | Everything on one Linux server with Docker |
| 7 | [Final project](Step-07-Final-Project/readme.md) | A complete app online, with proof that it works |

Steps 1 to 5 fit in about one week. Step 6 needs two more days.

## The Complete Picture

```mermaid
flowchart LR
    U[Visitor's browser] --> V[Frontend<br/>Vercel]
    V -- "/api requests" --> R[Backend<br/>Render]
    R --> N[(PostgreSQL<br/>Neon)]
    R -.-> M[(MongoDB<br/>Atlas)]
    G[GitHub] -- push --> V
    G -- push --> R
```

## Which Companies?

| Part | We use | Alternatives |
|---|---|---|
| PostgreSQL | Neon | Supabase, AWS RDS |
| MongoDB | MongoDB Atlas | |
| Backend | Render | Railway, Fly.io, your own server |
| Frontend | Vercel | Netlify, Cloudflare Pages |

All of them had a free plan when these notes were written (December 2026). Limits, prices and button names change often. If your screen looks different, read the current guide of the company. The ideas stay the same.

## How Each Step Is Organised

```text
Step-NN-Name/
├── readme.md     summary and a session guide for the trainer
├── 01.Topics/    up to three lessons
└── 02.Task/      practice with a checklist and marks
```

## Before You Start

- The [Node and Express](../03-Node-Express/readme.md) and [Database and ORM](../04-Database-ORM/readme.md) parts
- A React app and an API that work together on your computer, for example your shop or your capstone
- A GitHub account

[Day 13 of the database part](../04-Database-ORM/Day-13-Production-and-Deployment/readme.md) explains the ideas behind production. Here you do it, click by click.
