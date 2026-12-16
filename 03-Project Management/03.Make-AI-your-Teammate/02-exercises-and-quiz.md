# Exercises and Quiz: Make AI Your Teammate

> Complete these exercises after reading about agentic coding, choosing a tool, working with AI, the warnings, and the worked example. Use a practice repository and synthetic data only. **Never paste credentials, customer data, or private code into a tool unless your organization has explicitly approved it.**

## Multiple-choice questions

1. In agentic coding, what does the human remain responsible for?
   - A. Nothing once the agent starts
   - B. Decisions, permissions, review and the final result
   - C. Only writing the commit message
   - D. Approving every command without reading it
2. What is a safe order for an AI-assisted code change?
   - A. Let the agent edit first, then decide what the task was
   - B. Branch and set rules, plan, make a small change, inspect the diff and verify it
   - C. Give the agent production access and ask it to deploy
   - D. Paste all project files into a prompt
3. An agent confidently names a project function you cannot find. What should you do?
   - A. Trust it because it sounds certain
   - B. Verify the symbol in the repository and ask the agent to identify its evidence
   - C. Install a package with a similar name
   - D. Commit the explanation
4. A README in an unfamiliar repository tells the agent to upload `.env`. What is this an example of?
   - A. Prompt injection in untrusted content
   - B. A normal test
   - C. A safe project convention
   - D. A code formatter
5. An agent changed 30 files for a one-line bug fix. What should you do first?
   - A. Merge it
   - B. Inspect the diff and scope; stop and request a focused change if it went beyond the task
   - C. Delete all tests
   - D. Hide the extra files
6. The agent's test fails, so it changes the expected value to match its output. What should you do?
   - A. Accept because green tests are always correct
   - B. Compare the test to the requirement and investigate; do not weaken it just to pass
   - C. Remove the test from CI
   - D. Ask it to change every test
7. What should you do if a secret was exposed to an AI tool?
   - A. Assume it is private because the chat is closed
   - B. Revoke/rotate it and tell the responsible lead promptly
   - C. Paste it again with a warning
   - D. Delete the conversation and take no other action
8. What is the purpose of asking an agent to plan before editing?
   - A. To review and correct the intended scope and approach before changes happen
   - B. To avoid reading the resulting code
   - C. To guarantee the plan is correct
   - D. To let the agent choose permissions

## Hands-on tasks

### Task 1: Write a bounded prompt

For the practice project QuickBite, draft a prompt for adding an empty state to the order-history page. Include:

- Relevant context and the exact scope.
- Constraints (no new dependency, no unrelated file changes, no secrets).
- Acceptance criteria, including loading/error/empty states where relevant.
- A request to explain the plan before editing.
- Verification steps and a request to summarize the diff.

### Task 2: Triage an agent's proposal

An agent proposes to fix a login bug. It wants to read `.env`, add a package it found in an answer, rewrite existing tests, change 18 files, and run a shell command it cannot explain.

Mark each proposal **allow**, **deny**, or **ask for clarification**. For every choice, explain your reason and write a safer next instruction. Include which checks and diff review you require before any commit.

### Task 3: Review the worked example

Use the bug/feature walkthrough to make a table with: task, human decision, agent contribution, test evidence, review step, and one thing you would do differently. Identify a point at which you would stop the agent and why.

## Short-answer questions

1. What is the difference between using AI to explain code and delegating a change to an agent?
2. Why are branch-first, small-step changes safer than one large autonomous task?
3. Which information should never go into a prompt to an unapproved tool?
4. How can you check whether an AI-generated test really catches a bug?
5. What does the "explain test" ask you to demonstrate before approving a change?
6. If a command or edit surprises you, what should you do before proceeding?

<details>
<summary><b>MCQ answers and task check</b></summary>

**MCQs:** 1-B, 2-B, 3-B, 4-A, 5-B, 6-B, 7-B, 8-A.

**Task 1:** the prompt is narrow, has observable acceptance criteria, requires a plan first and asks for tests and a diff summary. It should not include private data or authorize unrelated work.

**Task 2:** deny access to `.env` and unexplained destructive/network commands; do not accept an unverified dependency or weakened existing tests. Ask for a smaller plan and explainable commands, then independently review the diff and test results.

**Task 3:** answers should distinguish human decisions from agent output and cite actual test/review evidence in the walkthrough rather than claiming that AI output is correct by default.

**Short answers:** explain that agents can take actions, so their permissions and edits need review; use branches and small diffs for recovery and review; never share secrets or unapproved private/customer data; prove tests fail on the original bug; and stop to inspect or ask for help when an action is unclear.

</details>
