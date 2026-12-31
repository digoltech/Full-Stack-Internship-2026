# Node and Express Day 1 — Backend and Node Basics

Until now you built screens that asked *someone else's* server for data. Today you learn what happens on the other side.

## Lessons

- [1.1 — How a Backend Works](01.Topics/1.1-How-a-Backend-Works.md): client, server, database, and why the rules live on the server.
- [1.2 — HTTP Requests and Responses](01.Topics/1.2-HTTP-Requests-and-Responses.md): methods, status codes, headers and JSON bodies.
- [1.3 — The Node.js Runtime](01.Topics/1.3-Node-Runtime.md): running JavaScript without a browser, and why Node handles many users at once.

## Practice

- [1.4 — Exercise: Backend Basics](02.Task/1.4-Exercise-Backend-Basics.md)
- [1.5 — Task: Trace a Login Request](02.Task/1.5-Task-Trace-a-Login-Request.md)

## Learning Outcomes

By the end of this day, you should be able to draw the path of a request from browser to database and back, choose a suitable HTTP method and status code, and run and explain a Node.js program.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:10 | Ask: "When you log in to Instagram, where is your password checked?" Collect answers without correcting them |
| 0:10–0:45 | Lesson 1.1. Draw the restaurant picture on the board, then the real request diagram |
| 0:45–1:30 | Lesson 1.2. Open DevTools → Network on any site and read one real request aloud together |
| 1:30–1:45 | Break |
| 1:45–2:30 | Lesson 1.3. Live-run the blocking and non-blocking examples and let interns predict the output first |
| 2:30–4:30 | Exercise 1.4, then Task 1.5 |
| 4:30–4:45 | Return to the opening question. Each intern answers it in one sentence |

**Watch for:** interns who think hiding a button in React is security, and interns who mix up `401` and `403`.

## Before You Start

Install the current **Node.js LTS** from [nodejs.org](https://nodejs.org/), plus VS Code and [Postman](https://www.postman.com/downloads/). Check with `node --version`. This course needs Node 22.18 or newer on the 22 line, or Node 24.11 or newer.
