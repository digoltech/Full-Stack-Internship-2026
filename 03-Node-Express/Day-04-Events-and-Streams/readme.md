# Node and Express Day 4 — Events and Streams

How can a program with 200 MB of memory process a 5 GB file? By never holding the whole file. Today explains the two ideas underneath most of Node: **events** and **streams**.

## Lessons

- [4.1 — Events and EventEmitter](01.Topics/4.1-Events-and-EventEmitter.md): announce that something happened, and let other code react.
- [4.2 — Buffers and Streams](01.Topics/4.2-Buffers-and-Streams.md): process data piece by piece.
- [4.3 — Pipelines and Large Files](01.Topics/4.3-Pipelines-and-Large-Files.md): connect streams safely and read files line by line.

## Practice

- [4.4 — Exercise: Events and Streams](02.Task/4.4-Exercise-Events-and-Streams.md)
- [4.5 — Task: Process a Large Sales File](02.Task/4.5-Task-Process-a-Large-Sales-File.md)

## Learning Outcomes

By the end of this day, you should be able to use an `EventEmitter`, explain chunks and backpressure in plain words, and process a large file with low memory use.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:10 | Ask: "Does YouTube download the whole film before it starts playing?" |
| 0:10–0:50 | Lesson 4.1. Compare with `addEventListener`, which interns already know |
| 0:50–1:35 | Lesson 4.2. Run the memory comparison and write both numbers on the board |
| 1:35–1:50 | Break |
| 1:50–2:35 | Lesson 4.3. Build the pipeline one step at a time |
| 2:35–4:30 | Exercise 4.4, then Task 4.5 |

**If time is short:** teach 4.1 quickly and spend the time on 4.3. Interns use `pipeline` more often than custom emitters.
