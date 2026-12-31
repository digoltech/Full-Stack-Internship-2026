# Node and Express Day 13 — Roles and Security

You know **who** the user is. Today you decide **what they may do**, and protect the API from common attacks.

## Lessons

- [13.1 — Roles and Ownership](01.Topics/13.1-Roles-and-Ownership.md): authorisation in the right place.
- [13.2 — CORS Explained](01.Topics/13.2-CORS-Explained.md): why the browser blocks your React app, and the correct fix.
- [13.3 — Rate Limits, Headers and a Security Checklist](01.Topics/13.3-Rate-Limits-Headers-Checklist.md): practical protection for every API.

## Practice

- [13.4 — Exercise: Security](02.Task/13.4-Exercise-Security.md)
- [13.5 — Task: Secure the Task API](02.Task/13.5-Task-Secure-the-Task-API.md)

## Learning Outcomes

By the end of this day, you should be able to enforce roles and ownership on the server, configure CORS without opening it to everyone, and check an API against a security list.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:10 | Recap: `401` or `403`? Read five situations aloud and let the group vote |
| 0:10–0:50 | Lesson 13.1 |
| 0:50–1:35 | Lesson 13.2. Run a React app and the API together, and let everyone see the CORS error first |
| 1:35–1:50 | Break |
| 1:50–2:30 | Lesson 13.3 |
| 2:30–4:30 | Exercise 13.4, then Task 13.5. In Part C, pairs test each other's API |

**Rule for the class:** test security only on your own app, or on an app whose owner gave permission. Anything else can be illegal.
