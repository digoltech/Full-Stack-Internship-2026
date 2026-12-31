# Node and Express Day 7 — Middleware and Errors

If you understand one idea in Express, make it **middleware**. Logging, login checks, validation and error handling all use it.

## Lessons

- [7.1 — How Middleware Works](01.Topics/7.1-How-Middleware-Works.md): the chain, `next()` and order.
- [7.2 — Writing Useful Middleware](01.Topics/7.2-Writing-Useful-Middleware.md): a logger, a request ID and a configurable check.
- [7.3 — Central Error Handling](01.Topics/7.3-Central-Error-Handling.md): one place for every error.

## Practice

- [7.4 — Exercise: Middleware and Errors](02.Task/7.4-Exercise-Middleware-and-Errors.md)
- [7.5 — Task: Logger and Error Handler](02.Task/7.5-Task-Logger-and-Error-Handler.md)

## Learning Outcomes

By the end of this day, you should be able to predict the order in which middleware runs, write your own, and return every error in one consistent format.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:15 | Role play: three interns stand in a line as security, reception and doctor. A "request" (a paper) passes along, and any of them may stop it |
| 0:15–0:55 | Lesson 7.1. Use the output-order example as a live quiz |
| 0:55–1:35 | Lesson 7.2 |
| 1:35–1:50 | Break |
| 1:50–2:35 | Lesson 7.3. Throw an error in a route and follow it to the handler |
| 2:35–4:30 | Exercise 7.4, then Task 7.5 |

**Watch for:** a missing `next()`, which looks like a frozen browser, and an error handler with only three parameters.
