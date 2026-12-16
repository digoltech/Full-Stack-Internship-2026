# 00 · Start from 0: How to Work Around a Project

> **Who this is for:** interns on day one who have never worked on a live project. Read this **before** the [Git course](../git-course/README.md), the [codebase course](../codebase-course/01-reading-code-you-didnt-write.md) and [Working with AI](../working-with-ai-1/README.md).
> **Goal:** when you are dropped into a project, you can answer: *What is this product? Who uses it? What is it made of? How does a request move through it? What does it look like? What may I change?*

**Running example:** **QuickBite**, a food-ordering app. Customers order food from restaurants, delivery partners bring it, admins run the platform. QuickBite is an **example we invented for teaching**. Your real projects will have different parts. Use the same questions on them.

---

## What is in this course

| # | File | The question it answers |
|---|---|---|
| 01 | [Terminologies](01-terminologies.md) | What do all these words mean, where do I meet them, and what are they for? |
| 02 | [System architecture](02-system-architecture.md) | What is the project made of, and how do the parts connect? |
| 03 | [Modules and features](03-modules-and-features.md) | What does the product do, and where does each feature live? |
| 04 | [Flows](04-flows.md) | What happens, step by step, when someone does something? |
| 05 | [Role flows](05-role-flows.md) | Who can do what, and how does each person's journey differ? |
| 06 | [UI/UX design](06-ui-ux-design.md) | How are screens designed, and how do I build or change one correctly? |
| 07 | [Brand kit](07-brand-kit.md) | Which colours, fonts, logo and words must I use? |
| 08 | [Exercises and quiz](08-exercises-and-quiz.md) | Can I explore a new project on my own? |

## How the pieces fit

```mermaid
flowchart TD
    T[01 Words] --> A[02 Architecture:<br/>the parts]
    A --> M[03 Modules and features:<br/>what it does]
    M --> F[04 Flows:<br/>how it moves]
    F --> R[05 Role flows:<br/>who does what]
    R --> U[06 UI/UX:<br/>how it looks and feels]
    U --> B[07 Brand kit:<br/>the identity]
    B --> W[You can work on the project]
```

Think of a **restaurant**: the terminology is the menu vocabulary, the architecture is the building (kitchen, dining room, storeroom), modules are the stations, flows are an order's journey, role flows are the jobs of waiter, chef and manager, UI/UX is the dining room layout, and the brand kit is the signboard and uniform.

## The "first day on a project" checklist

Use this on **every** project. The files in this course teach each line.

- [ ] I can say in one sentence what the product is and who uses it
- [ ] I know the **roles** (customer, admin, ...) and what each can do
- [ ] I have drawn the **architecture** in 5 boxes
- [ ] I know the main **modules** and the repo folders that hold them
- [ ] I have traced **one flow** end to end
- [ ] I have run the project locally (or know who can help me)
- [ ] I know where the **design files** and **brand kit** are
- [ ] I know the **Git rules** (branches, PRs) from the [Git course](../git-course/README.md)
- [ ] I know who to ask, and the "stuck for 2 hours, ask" rule

## Where this fits in the whole training

```mermaid
flowchart LR
    Z[00 Start from 0] --> G[Git course<br/>week 1]
    G --> C[Codebase course<br/>weeks 2 to 3]
    C --> AI[Working with AI]
```

## How to learn from these files

1. Read one file at a time. Do not rush.
2. Do the **"Try it on your project"** box at the end of each file. This is where you learn.
3. Keep a personal **project notes** file. The exercises tell you what to write.
4. Ask questions. Nobody expects you to know a project on day one.
