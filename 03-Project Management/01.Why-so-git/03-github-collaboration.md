# 03 · GitHub and Team Collaboration

> **Course:** [Home](README.md) · [01 Git fundamentals](01-git-fundamentals.md) · [02 Branching](02-branching-merging-conflicts.md) · **03 GitHub** · [04 Naming](04-naming-conventions.md) · [05 Project files](05-project-files-env-security.md) · [06 Actions](06-github-actions-automation.md) · [07 Project workflow](07-project-workflow-management.md)
>
> **Time:** Day 2 (about 4 hours) · **You'll learn:** how to use GitHub with your team: cloning, pushing, pull requests, code review, protected branches and permissions.

---

## Contents

1. [A tour of GitHub](#1-a-tour-of-github)
2. [Set up your GitHub account](#2-set-up-your-github-account)
3. [Clone, push, pull and fetch](#3-clone-push-pull-and-fetch)
4. [Pull requests (PRs)](#4-pull-requests-prs)
5. [Opening a PR, step by step](#5-opening-a-pr-step-by-step)
6. [Code review: receiving feedback](#6-code-review-receiving-feedback)
7. [Code review: giving feedback (lead interns)](#7-code-review-giving-feedback-lead-interns)
8. [Merging a PR](#8-merging-a-pr)
9. [Protected branches and rulesets](#9-protected-branches-and-rulesets)
10. [Roles and permissions](#10-roles-and-permissions)
11. [Forks (open source)](#11-forks-open-source)
12. [Markdown: writing on GitHub](#12-markdown-writing-on-github)
13. [Real-life example: a PR from start to finish](#13-real-life-example-a-pr-from-start-to-finish)
14. [Practice exercises](#14-practice-exercises)
15. [Check yourself](#15-check-yourself)

---

## 1. A tour of GitHub

Every repository on GitHub has the same tabs. You'll use all of them.

| Tab | What it's for | You'll use it to |
|---|---|---|
| **Code** | Files, branches, commits, README | Browse code, copy the clone URL, see history |
| **Issues** | Tasks, bugs and ideas | Pick up and discuss work |
| **Pull requests** | Proposed changes waiting for review | Open PRs, review teammates' code |
| **Actions** | Automated checks and deployments | See if tests passed on your PR ([module 06](06-github-actions-automation.md)) |
| **Projects** | Kanban boards | Move your task between To do / In progress / In review / Done |
| **Wiki** | Longer documentation (optional) | Read project docs |
| **Security** | Vulnerability and secret alerts | Managers watch this |
| **Settings** | Repo configuration (admins only) | Branch protection, collaborators, secrets |

```mermaid
mindmap
  root((GitHub repo))
    Code
      Branches
      Commits
      Releases and tags
      README
    Collaboration
      Issues
      Pull requests
      Code review
      Discussions
    Planning
      Projects board
      Milestones
      Labels
    Automation
      Actions CI/CD
      Dependabot
    Admin
      Settings
      Rulesets
      Secrets
      Collaborators
```

**Real-life comparison:** if Git is your personal notebook, GitHub is the **office**: the shared filing cabinet (Code), the task board on the wall (Projects), the to-do tickets (Issues), the review meetings (Pull requests) and the robot assistant who checks everything (Actions).

---

## 2. Set up your GitHub account

### Step 1: Create your account

1. Sign up at <https://github.com>. Use a **professional username** (e.g. `asha-patel`, not `xXcoderXx`). It's public and appears on every commit.
2. Add a profile photo and your real name.
3. **Turn on two-factor authentication (2FA):** Settings → Password and authentication. Most organizations require it.
4. Send your username to your manager, then accept the invitation email.

### Step 2: Connect your computer to GitHub

GitHub doesn't accept your account password for Git. Choose one of these methods.

**Option A: GitHub CLI (easiest, recommended)**

```bash
# Install from https://cli.github.com, then:
gh auth login
# Choose: GitHub.com → HTTPS → Yes (authenticate Git) → Login with a web browser
```

**Option B: SSH key**

```bash
ssh-keygen -t ed25519 -C "asha@example.com"     # press Enter to accept defaults
cat ~/.ssh/id_ed25519.pub                       # copy the output
# GitHub → Settings → SSH and GPG keys → New SSH key → paste
ssh -T git@github.com                           # test: "Hi asha-patel! You've successfully authenticated"
```

> 🔒 Your **private** key (`id_ed25519`, without `.pub`) never leaves your laptop. Never paste it anywhere.

---

## 3. Clone, push, pull and fetch

```mermaid
sequenceDiagram
    participant G as GitHub (origin)
    participant L as Your laptop
    G->>L: git clone (first time: whole repo + history)
    Note over L: You commit work locally
    L->>G: git push (send your commits)
    Note over G: Teammates push their work
    G->>L: git fetch (download, don't change your files)
    G->>L: git pull (= fetch + merge into your branch)
```

| Command | What it does | Real-life comparison |
|---|---|---|
| `git clone <url>` | Copies the whole repo to your laptop, once | Photocopying the whole binder |
| `git push` | Sends your new commits to GitHub | Adding your pages to the office binder |
| `git fetch` | Downloads others' new commits **without** changing your files | Checking the mailbox without opening the letters |
| `git pull` | `fetch` + merge into your current branch | Collecting the letters **and** filing them |

### Step by step

```bash
# 1. Clone (copy the URL from the green "Code" button on GitHub)
git clone https://github.com/quickbite-team/quickbite-web.git
cd quickbite-web

# 2. Check the connection
git remote -v
# origin  https://github.com/quickbite-team/quickbite-web.git (fetch)
# origin  https://github.com/quickbite-team/quickbite-web.git (push)

# 3. Push a NEW branch for the first time (-u links it to GitHub)
git push -u origin feature/12-login-page

# 4. After that, just
git push

# 5. Get the latest changes
git pull
```

### Common push errors

| Error | Meaning | Fix |
|---|---|---|
| `rejected ... (fetch first)` | GitHub has commits you don't have | `git pull`, fix any conflicts, `git push` |
| `protected branch hook declined` | You tried to push to `main` or `dev` | Create a feature branch and open a PR |
| `The current branch has no upstream branch` | First push of a new branch | `git push -u origin <branch-name>` |
| `Permission denied` / `403` | Not logged in, or no access | Run `gh auth login`, or ask your manager for access |

---

## 4. Pull requests (PRs)

A **pull request** is how your code gets from your branch into `dev`. It says: *"Here are my changes. Please review them and merge them."*

**Real-life comparison:** a journalist writes an article (branch), then submits it to the editor (PR). The editor leaves comments, the journalist revises, and when the editor approves, it's published (merged).

A PR gives the team:

- 👀 **Review:** a second person checks every change before it's merged.
- 🤖 **Automatic checks:** tests and linting run on every PR ([module 06](06-github-actions-automation.md)).
- 💬 **Discussion:** comments on specific lines of code.
- 📜 **Record:** months later, you can see *why* a change was made.
- 🔗 **Linking:** `Closes #12` closes the issue when the PR merges.

### The PR lifecycle

```mermaid
stateDiagram-v2
    [*] --> Draft: open as draft (work in progress)
    [*] --> Open: open PR
    Draft --> Open: Ready for review
    Open --> ChangesRequested: reviewer requests changes
    ChangesRequested --> Open: author pushes fixes
    Open --> Approved: reviewer approves + checks pass
    Approved --> Merged: reviewer merges
    Open --> Closed: abandoned
    Merged --> [*]
```

---

## 5. Opening a PR, step by step

### Before you open it

```bash
git checkout feature/12-login-page
git pull origin dev           # bring in the latest dev, fix conflicts
# run the app, click through your change
git push
```

Self-check:

- [ ] It works on my machine, and I've tested the edge cases
- [ ] No `console.log`, commented-out code or `TODO`s left behind
- [ ] No secrets or `.env` files ([module 05](05-project-files-env-security.md))
- [ ] It does **one task** only

### On GitHub

1. Go to the repo. GitHub shows a yellow banner: **"feature/12-login-page had recent pushes"** → click **Compare & pull request**.
2. Check the branches at the top: **base: `dev`** ← **compare: `feature/12-login-page`**. ⚠️ Never `main`.
3. **Title:** `feat(auth): add login page (#12)` ([naming rules](04-naming-conventions.md#5-pull-request-titles-and-descriptions)).
4. **Description:** the PR template fills in automatically. Complete every section: what, why, how to test, screenshots.
5. **Right sidebar:**
   - **Reviewers:** your lead intern (or the manager)
   - **Assignees:** yourself
   - **Labels:** e.g. `type: feature`
   - **Projects:** your project board
   - **Development:** the linked issue (automatic if you wrote `Closes #12`)
6. Click **Create pull request** (or **Create draft pull request** if it isn't finished and you just want early feedback).
7. Move your card to **In review** on the board.

From the terminal instead:

```bash
gh pr create --base dev \
  --title "feat(auth): add login page (#12)" \
  --body "Closes #12" \
  --reviewer asha-patel
```

### What makes a good PR

| ✅ Good PR | ❌ Bad PR |
|---|---|
| One task, under ~300 changed lines | 40 files: login, cart fix and a CSS rewrite together |
| Clear title and filled-in template | Title "updates", empty description |
| Screenshots for UI changes | "Just check it" |
| Tested by the author first | Reviewer finds that it doesn't even start |
| Linked issue: `Closes #12` | No idea which task it's for |

---

## 6. Code review: receiving feedback

Your first PRs will get lots of comments. **That's normal and expected.** Review is the main way you learn on the job.

**How to respond:**

1. Read all the comments first.
2. For each comment, either:
   - **Fix it**, push, and reply "Done" (or "Fixed in `a1b2c3d`"), or
   - **Ask** if you don't understand: "Could you show me an example?", or
   - **Explain** politely if you disagree: "I used X because Y. Happy to change it if you prefer."
3. Push fixes to the **same branch**. The PR updates automatically. Never open a new PR for review fixes.
4. When everything's addressed, click **Re-request review** (🔄 icon next to the reviewer's name).

```bash
# Fix review comments
git add .
git commit -m "fix(auth): show error when password is empty"
git push
```

> 💡 **Remember:** comments are about the **code**, not about **you**. Senior developers get review comments every day.

---

## 7. Code review: giving feedback (lead interns)

### The review checklist

```mermaid
flowchart TD
    A[New PR to review] --> B{Do the automatic<br/>checks pass?}
    B -- No --> B1[Ask the author to fix them first]
    B -- Yes --> C{Does it do what<br/>the issue asked?}
    C -- No --> C1[Request changes:<br/>point to the acceptance criteria]
    C -- Yes --> D["Pull the branch and run it<br/>git fetch → git checkout branch"]
    D --> E{Does it work,<br/>including edge cases?}
    E -- No --> E1[Request changes with<br/>steps to reproduce]
    E -- Yes --> F{Any secrets, debug code,<br/>huge files, copy-paste?}
    F -- Yes --> F1[Request changes]
    F -- No --> G{Readable? Good names?<br/>Follows conventions?}
    G -- Mostly --> H[Approve with<br/>small suggestions]
    G -- Yes --> I[Approve ✅ and merge]
```

### How to write a good comment

| ❌ Unhelpful | ✅ Helpful |
|---|---|
| "Wrong." | "This crashes if `cart` is empty. Could you add a check before line 14?" |
| "Bad naming." | "`d` is hard to follow. Maybe `deliveryDate`?" |
| "Why??" | "I'm not sure why we need this loop. Could you explain, or add a comment?" |
| (silence on good work) | "Nice, this is much cleaner than before 👍" |

Use prefixes so the author knows what's required:

- **`blocking:`** must fix before merge
- **`suggestion:`** nice to have
- **`question:`** I want to understand
- **`nit:`** tiny style point; optional

### The three review buttons

| Button | Use it when |
|---|---|
| **Comment** | General feedback, no decision yet |
| **Approve** | Ready to merge (small nits are OK) |
| **Request changes** | Something must be fixed before merging |

Use **suggested changes** for small fixes: in a line comment, click the ± icon, edit the code, and the author can apply it with one click.

---

## 8. Merging a PR

The reviewer merges once the PR is **approved** and **all checks pass**.

| Merge method | What happens | Our rule |
|---|---|---|
| **Squash and merge** | All the PR's commits become **one** commit on `dev`, using the PR title | ✅ **Default for feature → dev** |
| **Create a merge commit** | All commits are kept, plus a merge commit | Used for `dev` → `main` releases |
| **Rebase and merge** | Commits are replayed in a line | Turned off |

After merging:

1. Click **Delete branch** on GitHub.
2. The linked issue closes, and the board card moves to **Done**.
3. Locally:

```bash
git checkout dev
git pull
git branch -d feature/12-login-page
```

---

## 9. Protected branches and rulesets

**Protection** stops mistakes before they happen: nobody (not even by accident) can push straight to `main` or `dev`.

### Set it up (managers)

Repo → **Settings** → **Rules** → **Rulesets** → **New ruleset** → **New branch ruleset**:

| Setting | Value |
|---|---|
| Ruleset name | `protect-main-and-dev` |
| Enforcement status | **Active** |
| Target branches | Add `main` and `dev` (Include by pattern) |
| ✅ Restrict deletions | On |
| ✅ Require a pull request before merging | On, **1 required approval** |
| ✅ Dismiss stale approvals when new commits are pushed | On |
| ✅ Require conversation resolution before merging | On |
| ✅ Require status checks to pass | On, add your CI check (after [module 06](06-github-actions-automation.md)) |
| ✅ Block force pushes | On |
| Bypass list | Only the manager (for emergencies) |

For `main`, add a second ruleset with **Restrict updates** so only the manager can merge releases.

### What interns see

```text
$ git push origin dev
remote: error: GH013: Repository rule violations found for refs/heads/dev.
remote: - Changes must be made through a pull request.
 ! [remote rejected] dev -> dev (push declined due to repository rule violations)
```

That's the protection working. Create a branch and open a PR.

---

## 10. Roles and permissions

| Role | Who | Can |
|---|---|---|
| **Admin** | Manager | Everything: settings, rulesets, secrets, delete the repo |
| **Maintain** | Lead intern | Manage issues, PRs and labels, merge PRs into `dev` |
| **Write** | Interns | Push branches, open and review PRs |
| **Triage** | Testers, designers | Manage issues and labels, no code |
| **Read** | Clients, observers | View and comment only |

Organize people with **Teams** (Organization → Teams), e.g. `quickbite-devs`, and give each team access to its repos. When an intern leaves, remove them from the organization the same day.

---

## 11. Forks (open source)

A **fork** is your own copy of **someone else's** repo on GitHub. It's how open-source contributions work when you don't have write access.

```mermaid
flowchart LR
    U[("Original repo<br/>facebook/react")] -- "Fork" --> F[("Your fork<br/>asha-patel/react")]
    F -- "git clone" --> L[Your laptop]
    L -- "git push" --> F
    F -- "Pull request" --> U
```

**In our team you won't fork.** You have write access to our repos, so you push branches directly. Forks are for contributing to projects you don't belong to.

---

## 12. Markdown: writing on GitHub

READMEs, issues, PR descriptions and comments all use **Markdown**.

| You type | You get |
|---|---|
| `# Heading` / `## Subheading` | Headings |
| `**bold**` / `*italic*` | **bold** / *italic* |
| `` `code` `` | `code` |
| `- item` | Bullet list |
| `- [ ] task` | ☐ Checkbox |
| `[text](https://url)` | Link |
| `![alt](image.png)` | Image (or drag and drop a screenshot into the box) |
| `#12` | Link to issue or PR 12 |
| `@asha-patel` | Mentions and notifies Asha |
| ```` ```js ```` … ```` ``` ```` | Highlighted code block |
| ```` ```mermaid ```` … ```` ``` ```` | A diagram, like the ones in this course |

---

## 13. Real-life example: a PR from start to finish

**Issue #12:** *Add login page with email and password.* Assigned to Ravi.

```mermaid
sequenceDiagram
    actor R as Ravi
    participant GH as GitHub
    participant CI as GitHub Actions
    actor A as Asha (lead)

    R->>R: git checkout dev, git pull
    R->>R: git checkout -b feature/12-login-page
    R->>R: 5 commits over 1.5 days
    R->>GH: git push, open PR into dev<br/>"feat(auth): add login page (#12)"
    GH->>CI: Run lint + tests
    CI-->>GH: ✅ All checks passed
    GH-->>A: Review requested
    A->>GH: Request changes: "Empty password<br/>shows no error (line 42)"
    R->>GH: Fix, push, reply "Done", re-request review
    GH->>CI: Run checks again ✅
    A->>GH: Approve, Squash and merge
    GH->>GH: Issue #12 closed, card → Done
    GH->>GH: dev deploys to the staging site
```

Total time from task to merged: about 2 days. That's a healthy pace for an intern task.

---

## 14. Practice exercises

**Exercise 3.1: Account and access (30 min)**
Create your account, turn on 2FA, run `gh auth login`, and clone the `git-practice` repo.

**Exercise 3.2: First PR (30 min)**
Create a branch, add `team/<your-name>.md` with 3 lines about yourself, push and open a PR into `dev` with a full description. Request your trainer's review.

**Exercise 3.3: Review cycle (30 min × 3)**
Fix your trainer's comments on the same branch, reply to each comment, re-request review. Repeat with a new PR until it's routine.

**Exercise 3.4: Be a reviewer (20 min)**
Review a teammate's PR. Leave one `question:`, one `suggestion:` and one positive comment.

**Exercise 3.5: See protection work (5 min)**
Try `git push origin dev`. Read the error, and explain it to your partner.

---

## 15. Check yourself

- [ ] What's the difference between `git fetch` and `git pull`?
- [ ] What's the base branch for your PRs?
- [ ] What 4 things should every PR description have?
- [ ] What do you do after getting "Request changes"?
- [ ] Why can't you push directly to `dev`?
- [ ] What does "Squash and merge" do?

---

**Previous:** [← 02 · Branching](02-branching-merging-conflicts.md) · **Next:** [04 · Naming conventions →](04-naming-conventions.md)
