# 07 · Managing the Whole Project

> **Course:** [Home](README.md) · [01 Git fundamentals](01-git-fundamentals.md) · [02 Branching](02-branching-merging-conflicts.md) · [03 GitHub](03-github-collaboration.md) · [04 Naming](04-naming-conventions.md) · [05 Project files](05-project-files-env-security.md) · [06 Actions](06-github-actions-automation.md) · **07 Project workflow**
>
> **Time:** Day 5, then used every day · **You'll learn:** how everything from modules 01–06 fits together to run a real project: roles, setup, planning, the daily loop, communication, releases, and the Week 1 training plan with exercises.

---

## Contents

1. [The big picture](#1-the-big-picture)
2. [Roles and team structure](#2-roles-and-team-structure)
3. [Project brief](#3-project-brief)
4. [Team rules](#4-team-rules)
5. [Setting up a new project, step by step](#5-setting-up-a-new-project-step-by-step)
6. [Planning with issues, milestones and boards](#6-planning-with-issues-milestones-and-boards)
7. [The daily workflow, end to end](#7-the-daily-workflow-end-to-end)
8. [Communication rhythm](#8-communication-rhythm)
9. [Releases, hotfixes and rollbacks](#9-releases-hotfixes-and-rollbacks)
10. [Week 1 training plan and ramp-up](#10-week-1-training-plan-and-ramp-up)
11. [Practice repo exercises](#11-practice-repo-exercises)
12. [Managing 5–6 projects at once](#12-managing-56-projects-at-once)
13. [Common traps and how to avoid them](#13-common-traps-and-how-to-avoid-them)
14. [Real-life example: a two-week sprint on QuickBite](#14-real-life-example-a-two-week-sprint-on-quickbite)
15. [Printable cheat sheet](#15-printable-cheat-sheet)
16. [Trainer checklist](#16-trainer-checklist)
17. [Check yourself](#17-check-yourself)

---

## 1. The big picture

Here's how a single idea becomes a feature on the live site, and which module covers each step.

```mermaid
flowchart LR
    A["💡 Idea / request<br/>from client or manager"] --> B["📋 Issue<br/>with acceptance criteria<br/>(04 Naming)"]
    B --> C["🗂️ Board: To do<br/>prioritized, assigned"]
    C --> D["🌿 Branch from dev<br/>(02 Branching)"]
    D --> E["💾 Small commits<br/>(01 Fundamentals)"]
    E --> F["🔀 Pull request<br/>(03 GitHub)"]
    F --> G["🤖 CI checks<br/>(06 Actions)"]
    G --> H["👀 Code review<br/>(03 GitHub)"]
    H --> I["✅ Merge into dev<br/>→ staging site"]
    I --> J["🧪 Team tests<br/>on staging"]
    J --> K["🚀 Release: dev → main<br/>→ live site · tag vX.Y.Z"]
```

**Real-life comparison: a restaurant.** The manager takes the order (issue), the head chef assigns it to a cook (board), the cook prepares it at their station (branch and commits), the head chef tastes it (review), it's plated at the pass (dev / staging), and only then served to the customer (main / live).

---

## 2. Roles and team structure

Interns work in **teams of 2–3 per project**, with **one lead intern** per project. The manager talks to 5–6 leads, not 20 interns.

```mermaid
flowchart TD
    M["👔 Manager<br/>owns all projects"]
    M --> L1["⭐ Lead: QuickBite"]
    M --> L2["⭐ Lead: Project B"]
    M --> L3["⭐ Lead: Project C"]
    M --> L4["⭐ Lead: Projects D–F"]
    L1 --> I1["Intern"]
    L1 --> I2["Intern"]
    L2 --> I3["Intern"]
    L2 --> I4["Intern"]
    L3 --> I5["Intern"]
    L3 --> I6["Intern"]
```

### Who does what

| Activity | Manager | Lead intern | Intern |
|---|---|---|---|
| Write the project brief | ✅ Owns | Helps | Reads |
| Create and prioritize issues | ✅ Final say | ✅ Writes most | Suggests, reports bugs |
| Pick up tasks | Assigns if needed | Balances the load | ✅ Picks from To do |
| Write code and open PRs | — | ✅ | ✅ |
| Review PRs into `dev` | ✅ Spot checks | ✅ Main reviewer | Reviews peers (from week 3) |
| Merge into `dev` | ✅ | ✅ | ❌ |
| Merge `dev` → `main` and deploy live | ✅ Only the manager | ❌ | ❌ |
| Repo settings, secrets, access | ✅ | ❌ | ❌ |
| Run the daily standup thread | Reads | ✅ | Posts |
| Weekly demo | Watches, gives feedback | ✅ Hosts | Demos own work |

### Choosing lead interns

Pick the person who **communicates** best, not necessarily the strongest coder: they unblock others, ask for help early and keep the board accurate. Rotate the role every 6–8 weeks if you want to develop more people.

---

## 3. Project brief

Each project gets a one-page `PROJECT_BRIEF.md` at the root of the repo. **If an intern can't explain the brief, they shouldn't start coding.**

```markdown
# Project Brief: QuickBite Web

**Manager:** …   **Lead intern:** …   **Team:** …
**Board:** <link>   **Staging:** <link>   **Live:** <link>

## Goal
Let customers of QuickBite restaurants browse the menu, order and pay online,
so that phone orders drop by 50% within 3 months.

## Who it's for
- Customers ordering from their phones (80% mobile)
- Restaurant staff who see incoming orders

## Scope of this phase (by 31 Jan)
- Menu browsing and search
- Cart and checkout with online payment
- Order history and reorder

## Out of scope (for now)
- Loyalty points, delivery tracking map

## Tech stack
Frontend: React + Vite · Backend: Node.js + Express · DB: PostgreSQL · Hosting: …

## How to run it
See README.md.

## What "done" means
- [ ] Works on mobile and desktop (Chrome, Safari)
- [ ] Reviewed and merged into dev; tested on staging
- [ ] No console errors; CI passes
- [ ] Manager has signed off in the weekly demo
```

---

## 4. Team rules

Copy this section into `CONTRIBUTING.md` in every repo.

### Git and GitHub rules

1. **Nobody pushes directly to `main` or `dev`.** Both are protected. All changes go through a PR.
2. **Every task starts as a GitHub issue** with acceptance criteria.
3. **One branch per issue**, named `type/issue-number-short-description` ([04](04-naming-conventions.md#3-branch-names)).
4. **Commit messages** use `type(scope): what changed` ([04](04-naming-conventions.md#4-commit-messages)).
5. **One PR = one small task**, into `dev`, with the template filled in, screenshots for UI, and `Closes #issue`.
6. **CI must pass** and **one approval** (lead or manager) is required to merge.
7. **Squash and merge** feature PRs; delete the branch after.
8. **Only the manager** merges `dev` → `main` and deploys to live.
9. **Never commit secrets.** `.env` stays on your machine ([05](05-project-files-env-security.md#4-environment-variables-and-env)).
10. **Pull before you push**: `git pull origin dev` first.
11. **Never** use `git push --force`, `git reset --hard` or `rebase` on shared branches without your lead.

### Working rules

1. **Stuck for 2 hours? Ask.** Post in the project group: what you're trying, what you tried, the error. Nobody gets credit for suffering quietly.
2. **Post your standup** before 10:30 every working day.
3. **Keep your board card accurate:** To do → In progress → In review → Done.
4. **One owner per task.** If you can't finish it, say so early, and it gets reassigned without blame.
5. **No deploying to production** in your first month.
6. **Show working software** at the weekly demo, not slides.
7. **Review requests within one working day** (leads).

---

## 5. Setting up a new project, step by step

A checklist for the manager (with the lead). Do it once per repo, before interns start.

```mermaid
flowchart TD
    A[1. Create repo<br/>private, README, .gitignore] --> B[2. Create dev branch<br/>set dev as default branch]
    B --> C[3. Rulesets: protect main and dev<br/>PR + 1 approval + no force push]
    C --> D[4. Add files: .env.example, README,<br/>CONTRIBUTING, PROJECT_BRIEF, templates]
    D --> E[5. Labels + Project board<br/>+ built-in board workflows]
    E --> F[6. CI workflow + Dependabot<br/>make CI a required check]
    F --> G[7. Hosting: dev → staging<br/>main → live]
    G --> H[8. Team access<br/>leads: Maintain · interns: Write]
    H --> I[9. Write the first 5–10<br/>good-first-issue tasks]
```

| # | Step | Where | Details in |
|---|---|---|---|
| 1 | Create the repo (private), named `product-part` | GitHub → New repository | [04 · Repo names](04-naming-conventions.md#8-repository-names) |
| 2 | Create `dev`; set it as the **default branch** so PRs target it automatically | Settings → General → Default branch | [02 · Branch model](02-branching-merging-conflicts.md#3-our-branch-model-main-dev-and-task-branches) |
| 3 | Ruleset protecting `main` and `dev` | Settings → Rules → Rulesets | [03 · Rulesets](03-github-collaboration.md#9-protected-branches-and-rulesets) |
| 4 | Allow **only Squash merge** for PRs; turn on **auto-delete head branches** | Settings → General → Pull Requests | [03 · Merging](03-github-collaboration.md#8-merging-a-pr) |
| 5 | `.gitignore`, `.env.example`, `README.md`, `CONTRIBUTING.md`, `PROJECT_BRIEF.md` | Repo root | [05 · Files](05-project-files-env-security.md#1-anatomy-of-a-well-organized-repo) |
| 6 | PR template, issue templates, `CODEOWNERS` | `.github/` | [05 · Templates](05-project-files-env-security.md#7-github-templates) |
| 7 | Standard labels | Issues → Labels | [04 · Labels](04-naming-conventions.md#6-labels) |
| 8 | Project board with views and built-in workflows | Projects → New project | [Section 6](#6-planning-with-issues-milestones-and-boards) |
| 9 | CI workflow, Dependabot, secret scanning and push protection | `.github/workflows/`, Settings → Code security | [06 · CI](06-github-actions-automation.md#4-the-ci-workflow-checks-on-every-pr) |
| 10 | Hosting: `dev` → staging, `main` → live (with approval) | Hosting dashboard / Environments | [06 · CD](06-github-actions-automation.md#9-cd-automatic-deployments) |
| 11 | Team access | Settings → Collaborators and teams | [03 · Roles](03-github-collaboration.md#10-roles-and-permissions) |
| 12 | First 5–10 small issues labelled `good first issue` | Issues | [Section 6](#6-planning-with-issues-milestones-and-boards) |

---

## 6. Planning with issues, milestones and boards

### 6.1 The building blocks

| Thing | What it is | Example |
|---|---|---|
| **Issue** | One task or bug, 1–2 days | `#42 Add password reset link to login page` |
| **Sub-issue** | A task inside a bigger issue | `#50 Checkout` → `#51 Address form`, `#52 Payment` |
| **Milestone** | A deadline grouping many issues | `Sprint 3 (Jan 6–17)` or `v1.4.0` |
| **Label** | A tag for type, priority, area | `type: bug`, `priority: high` |
| **Project (board)** | A board/table showing all issues and their status | `QuickBite Board` |

### 6.2 Create the project board, step by step

1. Organization (or repo) → **Projects** → **New project** → **Board** template. Name it `QuickBite Board`.
2. Set the **Status** columns to: `To do`, `In progress`, `In review`, `Done`. (Optional: `Backlog` before To do, `Blocked` as a label.)
3. Add custom fields (⚙️ → **New field**):
   - **Priority:** single select (High / Medium / Low)
   - **Size:** single select (S = half day, M = 1 day, L = 2 days)
   - **Iteration:** 2-week sprints
4. Add **views** (tabs):
   - **Board** grouped by Status: the daily view
   - **By person** (Table, grouped by Assignee): who's doing what
   - **Roadmap** by Iteration or milestone: the manager's view
5. Turn on built-in **Workflows** (⋯ → Workflows):
   - **Auto-add to project**: new issues from the repo land in To do
   - **Item closed** → Done
   - **Pull request merged** → Done
   - **Pull request linked to issue** → In review

### 6.3 How a card moves

```mermaid
stateDiagram-v2
    [*] --> ToDo: issue created (auto-added)
    ToDo --> InProgress: intern assigns self,<br/>creates branch
    InProgress --> InReview: PR opened
    InReview --> InProgress: changes requested
    InReview --> Done: PR merged (automatic)
    InProgress --> ToDo: unassigned / deprioritized
    Done --> [*]
```

### 6.4 Writing tasks interns can actually finish

Vague tasks are the main reason interns get stuck. Every issue needs:

- A **verb-first title** ([04](04-naming-conventions.md#2-issues-how-to-create-and-name-them))
- **Acceptance criteria** as checkboxes
- A **size** of 1–2 days max (split anything bigger)
- **Links**: designs, API docs, related issues
- **One assignee**

| ❌ Vague | ✅ Ready to start |
|---|---|
| "Make the menu page better" | "Add category filter tabs (Pizza, Burgers, Drinks) to menu page" + 4 acceptance criteria + Figma link |
| "Fix checkout" | "Show error when delivery address is empty on checkout" + steps to reproduce |

### 6.5 Sprints (2-week cycle)

```mermaid
timeline
    title A two-week sprint
    Day 1 (Mon) : Sprint planning 45 min : Pick issues into the milestone : Everyone has 2–3 tasks
    Days 2–9 : Daily standup posts : Build, PR, review, merge : Twice-weekly 15-min call
    Day 5 (Fri) : Weekly demo 1
    Day 10 (Fri) : Weekly demo 2 : Retro 15 min : Manager releases dev → main
```

**Sprint planning (45 min, lead + manager + team):** review what's left, pick issues for the next two weeks, check each has acceptance criteria and a size, and assign them.

**Retro (15 min):** three questions: what went well, what didn't, what we'll change.

---

## 7. The daily workflow, end to end

This is the loop every intern repeats for every task. It combines everything in modules 01–06.

```mermaid
flowchart TD
    A([📋 Pick an issue from To do<br/>assign yourself → In progress]) --> B["git checkout dev<br/>git pull"]
    B --> C["git checkout -b feature/42-short-name"]
    C --> D[✍️ Write code · run the app · test it]
    D --> E["git add .<br/>git commit -m 'feat(scope): what changed'"]
    E --> F{Task finished?}
    F -- No --> D
    F -- Yes --> G["git pull origin dev<br/>resolve conflicts · run lint/tests locally"]
    G --> H["git push -u origin feature/42-short-name"]
    H --> I["Open PR into dev<br/>title: feat(scope): summary (#42)<br/>body: template + Closes #42"]
    I --> J{🤖 CI checks}
    J -- "❌" --> K[Read the log · fix · push]
    K --> J
    J -- "✅" --> L{👀 Review}
    L -- "Changes requested" --> M[Fix · push · reply · re-request review]
    M --> J
    L -- "Approved" --> N[Lead squash-merges<br/>issue closes · card → Done<br/>staging deploys]
    N --> O["git checkout dev · git pull<br/>git branch -d feature/42-short-name"]
    O --> A
```

### The same flow as commands

```bash
# ── Start ─────────────────────────────────────
git checkout dev
git pull
git checkout -b feature/42-password-reset-link

# ── Work (repeat) ─────────────────────────────
git status
git add .
git commit -m "feat(auth): add reset link to login form"

# ── Get ready to share ────────────────────────
git pull origin dev              # fix conflicts if any
npm run lint && npm test         # same checks as CI
git push -u origin feature/42-password-reset-link

# ── Open the PR ───────────────────────────────
gh pr create --base dev \
  --title "feat(auth): add password reset link (#42)" \
  --body "Closes #42"

# ── Review fixes ──────────────────────────────
git add .
git commit -m "fix(auth): validate email before sending reset link"
git push

# ── After merge ───────────────────────────────
git checkout dev
git pull
git branch -d feature/42-password-reset-link
```

### An intern's typical day

| Time | What |
|---|---|
| 09:30 | `git checkout dev && git pull`, then `git pull origin dev` into your branch |
| 10:00 | Post standup in the project group |
| 10:00–13:00 | Work; commit after each small step |
| 14:00 | Review a teammate's PR (from week 3) |
| 14:00–17:30 | Work; push at least once a day so your work is backed up |
| 17:30 | Update your board card; push your branch |

---

## 8. Communication rhythm

| When | What | Who | How long |
|---|---|---|---|
| Every day, by 10:30 | **Async standup** in the project chat | Everyone | 5 min |
| Twice a week | **Project call** | Lead + team (manager optional) | 15 min |
| Every Friday | **Weekly demo**: working software, not slides | Each team, manager | 10 min per project |
| Every 2 weeks | **Sprint planning + retro** | Lead + team + manager | 1 hour |
| Every day | **Manager's review hour**: PRs and blockers | Manager | 1 hour |

### Standup template

```text
📅 Standup – Tue 16 Dec – Ravi
✅ Yesterday: finished login form validation (#12), PR #17 open
🔨 Today: fix review comments on #17, start #15 (cart rounding)
🚧 Blocked by: need Stripe test key for checkout (@manager)
```

### Asking for help well

```mermaid
flowchart LR
    A[Stuck] --> B[Try for up to 2 hours:<br/>read the error, search,<br/>check the docs]
    B --> C{Solved?}
    C -- Yes --> D([Carry on])
    C -- No --> E[Post in project group:<br/>goal · what I tried ·<br/>exact error · link to branch/PR]
    E --> F[Lead or teammate helps]
    F --> G{Still stuck<br/>after 1 more hour?}
    G -- Yes --> H[Lead escalates to manager]
    G -- No --> D
```

**Good help request:**
> "Trying to send the reset email (#42). `sendMail()` returns `ECONNREFUSED 127.0.0.1:587`. I checked `.env` has `SMTP_HOST` set, and restarted the server. Branch: `feature/42-password-reset-link`. Any ideas?"

**Bad help request:**
> "email not working"

---

## 9. Releases, hotfixes and rollbacks

### 9.1 Release process (manager)

```mermaid
sequenceDiagram
    actor M as Manager
    participant D as dev / staging
    participant GH as GitHub
    participant L as main / live

    M->>D: Team has tested staging ✅
    M->>GH: Open PR dev → main<br/>title "release: v1.4.0"
    GH->>GH: CI passes ✅
    M->>GH: Merge (merge commit)
    GH->>L: Deploy (approve production environment)
    M->>GH: Tag v1.4.0 + Generate release notes
    M->>M: Smoke-test live site
    M->>M: Announce in team chat 🎉
```

**Release checklist:**

- [ ] All PRs for this release are merged into `dev`
- [ ] Tested on staging: main user flows work on mobile and desktop
- [ ] CI is green on `dev`
- [ ] New environment variables added to production settings
- [ ] Database migrations reviewed
- [ ] PR `dev` → `main` titled `release: vX.Y.Z`, merged
- [ ] Production deploy approved and finished
- [ ] Tag + GitHub release notes created ([04 · Versions](04-naming-conventions.md#7-release-tags-and-versions))
- [ ] Smoke test on live: home, login, main feature, payment
- [ ] `CHANGELOG.md` updated

**When to release:** a fixed, predictable time (e.g. Friday after the demo, before 3 pm). **Never** late on a Friday evening or just before a holiday.

### 9.2 Hotfix

Urgent live bug? See [02 · Hotfixes](02-branching-merging-conflicts.md#8-hotfixes-urgent-fixes-to-the-live-site): branch `hotfix/…` from `main`, PR into `main`, release a PATCH version, then merge `main` back into `dev`.

### 9.3 Rollback

If a release breaks the live site:

1. **Fastest:** most hosting platforms have **Redeploy / Rollback to previous deployment**. Use it first.
2. **Then fix properly** in Git:

```bash
git checkout main && git pull
git checkout -b hotfix/99-revert-release-1-4-0
git revert -m 1 <merge-commit-id>    # undo the release merge with a new commit
git push -u origin hotfix/99-revert-release-1-4-0
# PR into main → merge → deploy → tag v1.4.1
```

`git revert` is safe: it adds a new commit that undoes the change, without rewriting history.

---

## 10. Week 1 training plan and ramp-up

### 10.1 Week 1 (about 4 hours of training a day)

| Day | Topic | Modules | Interns do | Done when |
|---|---|---|---|---|
| **Mon** | Git basics and setup | [01](01-git-fundamentals.md) | Install, configure, Exercises 1.1–1.4 | Everyone has a local repo with 5+ commits |
| **Tue** | GitHub, PRs and naming | [03](03-github-collaboration.md), [04](04-naming-conventions.md) | Exercises 3.1–3.5, practice repo P1–P4, naming drill | Everyone has merged 3 PRs after review |
| **Wed** | Branching and conflicts | [02](02-branching-merging-conflicts.md) | Exercises 2.1–2.4, P5–P6 | Everyone has resolved a conflict alone |
| **Thu** | Project files, `.env`, real setup | [05](05-project-files-env-security.md) | Exercises 5.1–5.5, P7, clone and run the real project | The real app runs on every laptop |
| **Fri** | Team workflow and first real task | 07 (this module) | Pick a `good first issue`, open a real PR, first standup | Everyone has a real PR open |

Module [06 · Actions](06-github-actions-automation.md) is read in week 2; lead interns set up CI with the manager.

**Day 4 rule:** if an intern gets stuck setting up the real project, they fix the README in a PR. That's their first real contribution.

### 10.2 Ramp-up path

```mermaid
timeline
    title What interns work on
    Week 1 : Git training : Practice repo : Real project running locally
    Weeks 2–3 : Small bugs : UI tweaks : README and text fixes : Read module 06
    Weeks 4–5 : Small features with clear specs : Start reviewing peers' PRs
    Week 6+ : Own a whole module or page : Leads review and merge into dev
```

Expect the first PRs to be messy. **Treat review as teaching**, not as gatekeeping.

---

## 11. Practice repo exercises

### Trainer setup (before Day 1)

1. Create a private repo `git-practice` with `README.md`, `team/` folder, and the `.gitignore` from [05](05-project-files-env-security.md#32-our-starter-gitignore).
2. Create `dev` and set it as the default branch.
3. Add a ruleset on `main` and `dev`: require a PR, 1 approval, block force pushes.
4. Add the PR template and issue templates from [05](05-project-files-env-security.md#7-github-templates), and the labels from [04](04-naming-conventions.md#6-labels).
5. Create a project board with the built-in workflows on.
6. Add all interns with **Write** access.

### P1: Clone and explore (15 min)

```bash
git clone https://github.com/<org>/git-practice.git
cd git-practice
git status
git log --oneline
git branch -a
```

✅ You can explain what each command showed.

### P2: See the protection (10 min)

```bash
git checkout dev
echo "# Hi, I'm Asha" > team/asha.md
git add team/asha.md
git commit -m "docs: add Asha's intro"
git push      # ❌ rejected: dev is protected
```

✅ You've seen the rejection. Undo the local commit with `git reset --soft HEAD~1` (keeps the file) for P3.

### P3: Issue → branch → PR (30 min)

1. Create an issue `Add Asha's intro to team folder` with the **Task** template, label `type: docs`, assigned to yourself. Say it's **#5**.
2. Branch, commit, push:

```bash
git checkout -b docs/5-add-asha-intro
git add team/asha.md
git commit -m "docs: add Asha's intro"
git push -u origin docs/5-add-asha-intro
```

3. Open a PR into `dev`: title `docs: add Asha's intro (#5)`, body with `Closes #5`. Request the trainer's review.

✅ Issue, branch, commit and PR are all named correctly, and the card is in **In review**.

### P4: Review cycle (30 min, repeat 3 times)

The trainer comments, e.g. *"Add one line about your favourite programming language."*

```bash
# edit team/asha.md
git add team/asha.md
git commit -m "docs: add favourite language to Asha's intro"
git push
```

Reply "Done", re-request review. The trainer squash-merges; issue #5 closes; the card moves to Done. Clean up:

```bash
git checkout dev && git pull
git branch -d docs/5-add-asha-intro
```

✅ You've done the full cycle 3 times, each with a new issue, without looking at the guide.

### P5: Pair conflict (45 min, in pairs)

1. Each intern creates an issue: `Change team page title to The Best Team` (#8) and `Change team page title to Team Awesome` (#9).
2. Both: `git checkout dev && git pull`.
3. **Intern A:** `git checkout -b docs/8-team-title`, change line 1 of `README.md` to `# The Best Team`, commit, push, PR.
4. **Intern B:** `git checkout -b docs/9-team-title`, change line 1 to `# Team Awesome`, commit, push, PR.
5. Trainer merges A's PR. B's PR now says **"This branch has conflicts"**.
6. **Intern B** resolves it:

```bash
git pull origin dev
# CONFLICT in README.md → choose the final title, delete the markers
git add README.md
git commit -m "chore: resolve conflict in team page title"
git push
```

7. Trainer merges B's PR. **Swap roles and repeat.**

✅ Each intern has resolved a conflict alone.

### P6: Team simulation (60 min, groups of 3)

The trainer creates 3 issues that all touch `index.html`: **#14** `Add header to home page`, **#15** `Add footer to home page`, **#16** `Add contact section to home page`.

Each intern:
1. Assigns one issue to themselves → **In progress**.
2. Branches (`feature/14-home-header`), makes **at least two** well-named commits.
3. Opens a PR titled like `feat(home): add header (#14)` with `Closes #14`.
4. Reviews **one teammate's** PR with one `question:` and one `suggestion:`.
5. Gets their PR merged, resolving conflicts.

✅ All three issues closed automatically by merged PRs, and the board shows them in Done.

### P7: Secrets drill (15 min)

1. Create `.env` with `API_KEY=test123`. Run `git status`: `.env` must **not** appear.
2. Create `.env.example` with `API_KEY=` and a comment; commit it through a PR.

✅ You can explain why `.env` is ignored and `.env.example` isn't.

---

## 12. Managing 5–6 projects at once

### The manager's week

| When | What | Time |
|---|---|---|
| Daily | Read standups across all projects; unblock anything 🚧 | 20 min |
| Daily | Review/spot-check PRs (prioritize leads' reviews and risky areas: payments, auth, workflows) | 40 min |
| Twice weekly | 15-min call with each lead | 1.5 hours total |
| Friday | Demos (10 min per project) + releases | 1.5 hours |
| Every 2 weeks | Sprint planning with each lead | 3 hours total |

### One dashboard for everything

Create an **organization-level project** called `All Projects Overview` that pulls issues from every repo. Add a table view grouped by **Repository** and a filter for `label:blocked` and `label:"priority: high"`.

Useful GitHub searches (bookmark them):

| Search | Shows |
|---|---|
| `is:pr is:open review-requested:@me` | PRs waiting for your review |
| `is:pr is:open org:<org> created:<@today-3d` | PRs open more than 3 days (stalled) |
| `is:issue is:open label:blocked org:<org>` | Blocked work across all projects |
| `is:issue is:open no:assignee org:<org>` | Unowned tasks |

### Health signals to watch

| Signal | Healthy | Warning |
|---|---|---|
| PR size | Under ~300 lines | 1,000+ lines |
| Time from PR opened to merged | 1–2 days | A week or more |
| Standups posted | Every day | Missing for 2+ days |
| Cards in "In progress" per intern | 1 (max 2) | 4+ |
| Blocked issues | Cleared within a day | Sitting for days |
| Demo | Working software | "It works on my machine" / slides |

---

## 13. Common traps and how to avoid them

| Trap | What it looks like | Prevention |
|---|---|---|
| Silent struggling | An intern is stuck for 3 days and says nothing | The 2-hour rule; standups with "Blocked by"; leads check in |
| Vague tasks | "Improve the dashboard" | Acceptance criteria on every issue |
| Giant PRs | 2,000-line PR after two weeks | 1–2 day tasks; push daily; draft PRs for early feedback |
| Long-lived branches | Endless conflicts when merging | Merge often; `git pull origin dev` every morning |
| Secrets in code | API key in `config.js` | `.env` + `.gitignore` + push protection + review checklist |
| "Works on my machine" | Fails for everyone else | Lock files, `.nvmrc`, `.env.example`, CI, a good README |
| Manager as bottleneck | 20 PRs waiting for one person | Lead interns review and merge into `dev` |
| Live-site incidents | An intern deploys on Friday night | Only the manager releases; production approval in Environments |
| Lost knowledge when interns leave | Nobody knows how module X works | README, PR descriptions, issues with context; offboarding handover |

### Offboarding an intern

- [ ] All their branches are merged or closed, and open issues reassigned
- [ ] Handover notes for anything they owned, in the README or a docs page
- [ ] Removed from the GitHub organization, the hosting platform and the chat
- [ ] Any secrets they had access to are rotated

---

## 14. Real-life example: a two-week sprint on QuickBite

**Sprint 3 goal:** *"Customers can reorder a past order in one tap."*

| Day | What happened |
|---|---|
| Mon (planning) | Manager and Asha split the goal into issues: **#88** `Add reorder button to order history page` (Ravi, M), **#89** `Add API endpoint to copy past order into cart` (Meera, L), **#90** `Show message when a dish is no longer available` (Asha, S). All added to milestone `Sprint 3`. |
| Tue | Meera: `feature/89-reorder-endpoint`, 3 commits, draft PR for early feedback. |
| Wed | Ravi's PR #91 fails CI: lint error. He fixes it in 10 minutes. Asha requests a change: the button should be disabled while loading. |
| Thu | Ravi's standup: *"🚧 Blocked: need #89's endpoint to test."* Asha pairs Ravi and Meera for 30 min; Meera merges first. |
| Fri (demo 1) | Reorder works on staging for simple orders. Manager: *"What if a dish was removed from the menu?"* → that's #90, already planned. |
| Mon–Wed | #90 merged. Ravi and Meera both edited `OrderCard.jsx` → conflict; Ravi keeps both changes, tests, pushes. |
| Thu | Team tests on staging on phones. Meera finds a bug: the quantity is lost on reorder → new issue **#95**, fixed the same day. |
| Fri (demo 2 + release) | Manager opens `release: v1.4.0` (dev → main), approves the production deploy, tags `v1.4.0`, generates release notes. Retro: *"Split backend and frontend issues earlier so nobody waits."* |

Every step used something from this course: issues and naming (04), branches and conflicts (02), PRs and review (03), CI (06), and the release process (this module).

---

## 15. Printable cheat sheet

```text
┌──────────────────────────────────────────────────────────────────┐
│                   GIT & GITHUB DAILY CHEAT SHEET                 │
├──────────────────────────────────────────────────────────────────┤
│ START A TASK                                                     │
│   Pick an issue → assign yourself → In progress                  │
│   git checkout dev && git pull                                   │
│   git checkout -b type/42-short-description                      │
│                                                                  │
│ SAVE WORK (often)                                                │
│   git status                                                     │
│   git add .                                                      │
│   git commit -m "type(scope): what changed"                      │
│                                                                  │
│ SHARE WORK                                                       │
│   git pull origin dev           ← fix conflicts                  │
│   npm run lint && npm test      ← same as CI                     │
│   git push -u origin type/42-short-description   (first time)    │
│   PR into dev: "type(scope): summary (#42)" + "Closes #42"       │
│                                                                  │
│ AFTER MERGE                                                      │
│   git checkout dev && git pull                                   │
│   git branch -d type/42-short-description                        │
│                                                                  │
│ TYPES: feat fix docs style refactor test perf chore ci           │
│                                                                  │
│ LOOK AROUND            │ UNDO (safe)                             │
│   git log --oneline    │   git restore <file>                    │
│   git diff             │   git restore --staged <file>           │
│   git branch           │   git stash / git stash pop             │
│                        │   git merge --abort                     │
│                        │   git revert <commit>                   │
│                                                                  │
│ NEVER (without asking): push --force · reset --hard · commit .env│
│                                                                  │
│            STUCK FOR 2 HOURS? ASK IN THE PROJECT GROUP.          │
└──────────────────────────────────────────────────────────────────┘
```

---

## 16. Trainer checklist

### Before Week 1

- [ ] `git-practice` repo ready ([section 11](#11-practice-repo-exercises))
- [ ] All interns invited to the GitHub organization, with 2FA on
- [ ] Each real project set up with the [12-step checklist](#5-setting-up-a-new-project-step-by-step)
- [ ] Lead intern chosen for each project
- [ ] 5–10 `good first issue` tasks on each board
- [ ] A chat group per project for standups
- [ ] Demo slot booked for Friday

### End of Week 1: every intern can

- [ ] Explain Git vs GitHub, and the three areas
- [ ] Create a well-titled issue with acceptance criteria
- [ ] Create a correctly named branch from the latest `dev`
- [ ] Write Conventional Commit messages, push, and open a PR with the template
- [ ] Respond to review on the same PR and re-request review
- [ ] Resolve a merge conflict alone
- [ ] Explain `.env` vs `.env.example` and what never gets committed
- [ ] Run their real project locally
- [ ] Post a proper standup and keep their card accurate

### End of Week 2

- [ ] Each intern has at least 2 merged PRs on the real project
- [ ] CI runs on every repo and is a required check
- [ ] Leads are reviewing and merging into `dev`

---

## 17. Check yourself

- [ ] Draw the path from idea to live site from memory.
- [ ] Who can merge into `dev`? Into `main`?
- [ ] What makes an issue "ready to start"?
- [ ] What goes in a standup, and when?
- [ ] What's the 2-hour rule?
- [ ] What are the steps of a release, and how do you roll one back?

---

**Previous:** [← 06 · GitHub Actions](06-github-actions-automation.md) · **Back to:** [Course home](README.md)
