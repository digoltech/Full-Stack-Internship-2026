# Node and Express Day 2 — Modules and Package Managers

Real projects are split into many files and use code written by others. Today covers both, and explains **npm, pnpm and Bun** side by side.

## Lessons

- [2.1 — Modules in Node](01.Topics/2.1-Modules-in-Node.md): ES modules, CommonJS and built-in modules.
- [2.2 — npm and package.json](01.Topics/2.2-npm-and-package-json.md): installing, scripts, versions and the lockfile.
- [2.3 — npm, pnpm and Bun Compared](01.Topics/2.3-npm-pnpm-and-Bun.md): what each tool is, how they differ and how to choose.

## Practice

- [2.4 — Exercise: Modules and Packages](02.Task/2.4-Exercise-Modules-and-Packages.md)
- [2.5 — Task: One Project, Three Tools](02.Task/2.5-Task-One-Project-Three-Tools.md)

## Learning Outcomes

By the end of this day, you should be able to split a program into modules, read any `package.json`, explain version ranges and lockfiles, and choose between npm, pnpm and Bun for a reason.

## Session Guide for the Trainer

| Time | Activity |
|---|---|
| 0:00–0:10 | Recap: ask two interns to explain blocking code with the waiter story |
| 0:10–0:55 | Lesson 2.1. Split one long file into three, live |
| 0:55–1:40 | Lesson 2.2. Install a package, delete `node_modules`, and restore it with `npm ci` |
| 1:40–1:55 | Break |
| 1:55–2:40 | Lesson 2.3. Install the same project with all three tools and compare the folders |
| 2:40–4:30 | Exercise 2.4, then Task 2.5 |

**Watch for:** interns who think Bun is only a package manager, and interns who commit `node_modules`.

**Good question to ask:** "Your friend cloned the project and it does not run. Which command did they forget?"
