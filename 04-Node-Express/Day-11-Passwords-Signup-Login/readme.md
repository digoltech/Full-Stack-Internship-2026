# Node and Express Day 11 — Passwords, Signup and Login

In React you called a login API. Today you build one, starting with the most important rule: **your server must never know a user's password after it has checked it.**

## Lessons

- [11.1 — Storing Passwords Safely](01.Topics/11.1-Storing-Passwords-Safely.md): hashing, salt and bcrypt.
- [11.2 — Signup and Login](01.Topics/11.2-Signup-and-Login.md): the two flows, step by step.

## Practice

- [11.3 — Exercise: Passwords and Login](02.Task/11.3-Exercise-Passwords-and-Login.md)
- [11.4 — Task: Auth Routes](02.Task/11.4-Task-Auth-Routes.md)

## Learning Outcomes

By the end of this day, you should be able to explain hashing to a non-technical person, store passwords with bcrypt, and build signup and login that do not reveal who has an account.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:15 | Story: a company's database is stolen. What does the thief see if passwords are plain text, encrypted, or hashed? |
| 0:15–1:00 | Lesson 11.1. Hash the same password twice and ask why the results differ |
| 1:00–1:15 | Break |
| 1:15–2:15 | Lesson 11.2. Build signup and login live |
| 2:15–4:30 | Exercise 11.3, then Task 11.4 |

**Important:** interns must use invented passwords in exercises, never a real one.
