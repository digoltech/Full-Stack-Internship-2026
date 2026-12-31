# Node and Express Day 12 — JWT, Sessions and Cookies

The server checked the password. How does it recognise the same person on the next request? Today you compare two answers, sessions and tokens, and protect your routes.

## Lessons

- [12.1 — Sessions and Tokens](01.Topics/12.1-Sessions-and-Tokens.md): two ways to stay logged in, and how cookies work.
- [12.2 — JWT and Protected Routes](01.Topics/12.2-JWT-and-Protected-Routes.md): create, send and check a token.
- [12.3 — Refresh Tokens and Logout](01.Topics/12.3-Refresh-Tokens-and-Logout.md): short tokens without annoying the user.

## Practice

- [12.4 — Exercise: Staying Logged In](02.Task/12.4-Exercise-Staying-Logged-In.md)
- [12.5 — Task: Protect the Task API](02.Task/12.5-Task-Protect-the-Task-API.md)

## Learning Outcomes

By the end of this day, you should be able to explain what is inside a JWT, keep it in a safe cookie, protect routes with middleware, and log a user out properly.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:15 | Act it out: a cloakroom ticket (session) and a concert wristband (token). Which one needs a list at the desk? |
| 0:15–0:55 | Lesson 12.1 |
| 0:55–1:45 | Lesson 12.2. Decode a token on the screen to prove that anyone can read it |
| 1:45–2:00 | Break |
| 2:00–2:40 | Lesson 12.3. If the group is tired, teach the idea and leave the code for reading |
| 2:40–4:45 | Exercise 12.4, then Task 12.5 |

**Watch for:** interns who believe that a JWT is encrypted.
