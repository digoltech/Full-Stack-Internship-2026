# 08 · Git and GitHub Exercises

> **Git & GitHub course** · [← Course index](README.md) · Use these exercises after modules 01–07.

Work in a **temporary practice repository**, not a shared or production repository. Do not use destructive commands to "fix" a mistake; inspect `git status` and ask for help if you are unsure.

## Multiple-choice questions

Choose one answer for each question.

1. You edited a tracked file but have not run `git add`. Where is the change?
   - A. The working tree
   - B. The staging area
   - C. The remote repository
   - D. A GitHub pull request
2. What is a branch useful for?
   - A. Separating a task's changes so they can be reviewed and merged
   - B. Replacing the need to commit
   - C. Hiding changes from all collaborators forever
   - D. Automatically deploying every edit
3. In the course's branch model, where should an intern's feature PR normally go?
   - A. `main`
   - B. `dev`
   - C. A personal production server
   - D. Directly into a release tag
4. You see conflict markers in a file after a merge. What should you do?
   - A. Commit the markers as-is
   - B. Choose and combine the intended content, remove the markers, then test
   - C. Delete the entire repository
   - D. Force-push over the other branch
5. Which file should contain real local credentials?
   - A. A committed `.env.example`
   - B. A source file
   - C. A local `.env` excluded by `.gitignore`
   - D. A public issue
6. A secret was accidentally pushed to GitHub. What is the first priority?
   - A. Delete the line and assume the secret is safe
   - B. Revoke/rotate the secret and tell the responsible lead
   - C. Rename the branch
   - D. Wait for the next release
7. A required CI check fails on your PR. What is the best next step?
   - A. Merge anyway
   - B. Read the failing job output, reproduce or isolate the failure, fix it, and rerun checks
   - C. Disable all workflows
   - D. Change the expected result until it passes
8. What should a useful PR description communicate?
   - A. What changed, why it changed, and how it was tested
   - B. Only the author's name
   - C. A list of unrelated future ideas
   - D. The contents of `.env`
9. Why use a project board and small issues?
   - A. To make ownership, status and work-in-progress visible
   - B. To avoid speaking with teammates
   - C. To guarantee there will be no bugs
   - D. To replace code review
10. You need to undo a change but are not sure whether it is committed or shared. What is safest?
    - A. Run a destructive reset immediately
    - B. Inspect `git status` and history, then choose a recovery action appropriate to the state
    - C. Force-push
    - D. Delete `.git`

## Hands-on tasks

### Task 1: Make and review a small change

1. Create a temporary repository and add a `README.md` with a one-sentence project description.
2. Inspect `git status`, stage only the README, and make a commit with a clear message.
3. Create a task branch, add one feature note, and commit it separately.
4. Use `git log` and `git show` (or `git diff HEAD~1 HEAD`) to explain what changed and which commit contains it.

**Submit:** the commands you used, a short explanation of working tree vs staging area vs commit, and the final `git status`. Do not push this practice repo to a public remote.

### Task 2: Plan a team change

QuickBite needs a password-reset link on its login page. Write:

- An issue title, problem statement, and at least three testable acceptance criteria.
- A branch name, two commit messages, and a PR title that follow the course conventions.
- The target branch, required checks, reviewers, and a concise test plan.
- One explicit out-of-scope item.

**Submit:** a mock issue and PR description. No application code is required.

### Task 3: Protect the repository and diagnose CI

Given a project with `.env`, `node_modules/`, build output, and a committed `.env.example`:

1. List which items belong in Git and which must be ignored.
2. Draft the relevant `.gitignore` entries without adding actual credentials.
3. A CI run fails at the test step but passes lint. List the first three pieces of evidence you would inspect and how you would report the result.
4. Write the safe response if you discover a real credential was pushed.

**Submit:** your ignore/commit table and a short incident/check-failure response.

## Short-answer questions

1. Explain the difference between `git fetch` and `git pull`.
2. Why should a feature branch start from the latest agreed base branch?
3. When would `git revert` generally be safer than rewriting shared history?
4. What does "one issue, one focused PR" help reviewers and teammates understand?
5. Name the minimum evidence you want before merging a PR.
6. How would you surface a blocked task in a standup without hiding the risk?

<details>
<summary><b>MCQ answers and task check</b></summary>

**MCQs:** 1-A, 2-A, 3-B, 4-B, 5-C, 6-B, 7-B, 8-A, 9-A, 10-B.

**Task 1:** the README change should be staged before committing; the feature note should be on a task branch and in its own commit; the final status should be clean. The learner should be able to describe the three local Git areas and distinguish them from GitHub.

**Task 2:** acceptance criteria should be observable (for example, a user can request a reset link, sees a safe confirmation, and an invalid/expired link is handled); the task should target `dev`, include checks and review, and exclude unrelated features.

**Task 3:** keep `.env.example`; ignore `.env`, dependencies and generated output. For CI, inspect the failing step/log, the relevant test and recent diff before claiming a root cause. For a leaked credential, revoke/rotate it promptly and notify the lead; deleting the text alone is not enough.

**Short answers:** answers should reflect the course's branch and PR workflow, avoid rewriting shared history, and state actual evidence rather than claiming checks passed when they were not run.

</details>
