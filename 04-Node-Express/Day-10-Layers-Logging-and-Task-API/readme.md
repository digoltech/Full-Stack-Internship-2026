# Node and Express Day 10 — Layers, Logging and the Task API

Your API works. Can someone else find a bug in it in five minutes? Today is about **structure**: where each piece of code belongs, and how to see what the app is doing.

## Lessons

- [10.1 — Routes, Controllers and Services](01.Topics/10.1-Routes-Controllers-Services.md): one job for each layer.
- [10.2 — Logging with Pino](01.Topics/10.2-Logging-with-Pino.md): useful logs without secrets.
- [10.3 — Debugging a Backend](01.Topics/10.3-Debugging-a-Backend.md): a method, breakpoints and common errors.

## Practice

- [10.4 — Exercise: Layers and Debugging](02.Task/10.4-Exercise-Layers-and-Debugging.md)
- [10.5 — Weekly Project: Task API](02.Task/10.5-Project-Task-API.md)

## Learning Outcomes

By the end of this day, you should be able to organise an API into layers, choose a log level, and find a bug with a debugger instead of guessing.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:10 | Show a 60-line route handler. Ask: "Where would you add a rule? How would you test it?" |
| 0:10–0:55 | Lesson 10.1. Refactor that handler into three layers, live |
| 0:55–1:25 | Lesson 10.2 |
| 1:25–1:40 | Break |
| 1:40–2:15 | Lesson 10.3. Set a real breakpoint in VS Code and step through a request |
| 2:15–2:50 | Exercise 10.4 |
| 2:50–5:00 | Weekly project 10.5, which may continue over the weekend |

**Remind interns:** this project is extended with login next week, so clean code now saves them time.
