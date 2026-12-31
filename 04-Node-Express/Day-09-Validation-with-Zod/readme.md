# Node and Express Day 9 — Validation with Zod

Yesterday you wrote many `if` statements to check input. Today you describe what valid data **looks like**, and let Zod do the checking.

## Lessons

- [9.1 — Schemas with Zod](01.Topics/9.1-Schemas-with-Zod.md): describe and check data.
- [9.2 — Validation Middleware](01.Topics/9.2-Validation-Middleware.md): validate body, params and query in one reusable step.

## Practice

- [9.3 — Exercise: Zod](02.Task/9.3-Exercise-Zod.md)
- [9.4 — Task: Event Booking Validation](02.Task/9.4-Task-Event-Booking-Validation.md)

## Learning Outcomes

By the end of this day, you should be able to write Zod schemas with clear messages, convert query values safely, and return every validation problem to the client at once.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:15 | Ask interns to break yesterday's API: strings for numbers, huge text, missing fields. Collect the best attacks |
| 0:15–1:05 | Lesson 9.1. They met Zod with React Hook Form on React Day 18, so start from that example |
| 1:05–1:20 | Break |
| 1:20–2:10 | Lesson 9.2. Replace the `if` statements from Day 8 with one line in the route |
| 2:10–4:30 | Exercise 9.3, then Task 9.4 |

**Key message:** the same schema idea works in React and on the server, but only the server check protects your data.
