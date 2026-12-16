# 04 · Reading, Debugging and Contributing Exercises

> **Working on a real codebase** · Use after modules 01–03. Do the work in a repository you are allowed to access; use synthetic data.

## Multiple-choice questions

1. When you first open an unfamiliar repository, what is the most useful starting approach?
   - A. Rewrite the entry point
   - B. Read the project docs, learn how to run it, and trace one small feature
   - C. Install every package suggested online
   - D. Rename folders to your preference
2. While tracing a feature, which path gives the clearest end-to-end understanding?
   - A. Follow a user action through UI, request/API, business logic and data, checking callers as needed
   - B. Read one random utility and assume it explains the whole app
   - C. Search only for CSS
   - D. Read commit messages only
3. A bug report says "checkout is broken." What should you do before changing code?
   - A. Reproduce the issue and record the exact input, steps and actual result
   - B. Update several dependencies
   - C. Change the error text
   - D. Disable checkout
4. What is the best first use of a stack trace?
   - A. Ignore it because it is long
   - B. Find the first relevant project frame and follow the call path with the error context
   - C. Copy it into a public chat with customer data
   - D. Delete the referenced function
5. You ask an AI tool to explain unfamiliar code. Which practice is safest?
   - A. Paste the whole private repository and all secrets
   - B. Share only permitted, minimal context; verify claims against code and tests
   - C. Accept every edit without reading it
   - D. Let it deploy its answer
6. An AI agent proposes changing existing tests so the suite passes. What should you do?
   - A. Accept automatically
   - B. Inspect why they fail; do not weaken existing tests without a justified, reviewed requirement
   - C. Delete the test suite
   - D. Hide the changed tests in the PR
7. Why is a small, focused first change valuable?
   - A. It makes the behaviour and risk easier to review and verify
   - B. It guarantees the code is perfect
   - C. It eliminates the need for a branch
   - D. It prevents all merge conflicts
8. A bug cannot be reproduced in your environment. What is the responsible next step?
   - A. Claim it is fixed
   - B. Record what you tried, collect safe evidence, and ask for missing environment details
   - C. Change the expected behaviour
   - D. Guess at a fix and merge it

## Hands-on tasks

### Task 1: Trace a feature

Choose one small, non-sensitive feature in a permitted codebase. Trace it from the user-visible entry point to the relevant data/API boundary and back.

**Submit:**
- A simple flow diagram or numbered trace with real file paths and symbol names.
- One sentence on each layer's responsibility.
- One test or command you would use to verify the feature.
- One question you would ask before changing a shared module.

### Task 2: Write a reproducible bug report

Use a harmless bug you can reproduce, or this scenario: "The cart total is wrong when a coupon is applied."

Write the preconditions, exact steps and input, expected result, actual result, environment, evidence, and likely affected layer. Separate observed facts from hypotheses. Then name one smallest test that could reproduce it.

### Task 3: Review an AI-assisted proposal

Scenario: an agent claims it fixed the cart total, changes the calculation, edits an existing test to expect the new wrong total, adds a dependency, and asks to read `.env` to check configuration.

Create a review checklist that identifies what to reject, what evidence to request, and the safe next steps. Write a narrow replacement prompt with scope, constraints, and verification criteria.

## Questions for discussion

1. What is the difference between an observation and a hypothesis in a bug investigation?
2. Why should you inspect callers and tests before changing a shared helper?
3. What information should you remove before sharing logs or error output?
4. How do you know when to ask a lead instead of continuing to guess?
5. What must you be able to explain before approving your own AI-assisted diff?

<details>
<summary><b>MCQ answers and task check</b></summary>

**MCQs:** 1-B, 2-A, 3-A, 4-B, 5-B, 6-B, 7-A, 8-B.

**Task 1:** a strong trace names the actual files and distinguishes presentation, request handling, business rules and persistence; it does not invent a path when evidence is missing.

**Task 2:** the report is repeatable and records expected versus actual behaviour. It labels the suspected layer as a hypothesis until evidence confirms it.

**Task 3:** do not expose `.env`; do not accept a weakened existing test or unapproved dependency. Ask for the minimal fix, tests that fail before and pass after the change, and a reviewable diff; inspect every changed line yourself.

**Discussion:** answers should be grounded in evidence, protect secrets/private data, and escalate blockers rather than conceal uncertainty.

</details>
