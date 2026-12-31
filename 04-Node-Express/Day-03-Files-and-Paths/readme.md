# Node and Express Day 3 — Files and Paths

A browser cannot freely open files on a computer. A server can. Today you read, write and protect files, and learn to handle the errors that come with them.

## Lessons

- [3.1 — Reading and Writing Files](01.Topics/3.1-Reading-and-Writing-Files.md): `fs/promises`, JSON files and folders.
- [3.2 — Paths That Work Everywhere](01.Topics/3.2-Paths-That-Work-Everywhere.md): `path`, `import.meta.dirname` and path safety.
- [3.3 — Handling Errors in Node](01.Topics/3.3-Handling-Errors-in-Node.md): error codes, custom errors and clean failure.

## Practice

- [3.4 — Exercise: Files and Errors](02.Task/3.4-Exercise-Files-and-Errors.md)
- [3.5 — Task: Student Records on Disk](02.Task/3.5-Task-Student-Records-on-Disk.md)

## Learning Outcomes

By the end of this day, you should be able to store data in a JSON file, build paths that work on Windows and Linux, and handle a missing or damaged file without crashing.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:10 | Ask: "If I restart the server, where does an array of users go?" This leads to files, and later to databases |
| 0:10–1:00 | Lesson 3.1. Live-code the counter, then restart it to show the data survives |
| 1:00–1:40 | Lesson 3.2. Run the same script from two folders and watch the relative path fail |
| 1:40–1:55 | Break |
| 1:55–2:35 | Lesson 3.3. Damage a JSON file on purpose and handle it together |
| 2:35–4:30 | Exercise 3.4, then Task 3.5 |

**Watch for:** missing `await` before file calls, and empty `catch` blocks.
