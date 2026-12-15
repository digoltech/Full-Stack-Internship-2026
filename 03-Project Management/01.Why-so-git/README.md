# Git & GitHub: The Complete Intern Course

> A step-by-step course that takes interns from **"What is Git?"** to **running a real project as a team**. Seven modules, each with explanations, diagrams, real-life examples, exercises and a self-check.

---

## How to use this course

**Interns:** work through the modules **in order**. Do every exercise yourself, in your own terminal. Don't move on until you can tick every box in the module's "Check yourself" section.

**Trainers and lead interns:** each module is one teaching session. Walk through it, demo the commands live, then let interns do the exercises. [Module 07](07-project-workflow-management.md) has the Week 1 plan, practice repo setup and trainer checklist.

**Everyone, later:** use it as a reference. The [cheat sheet](07-project-workflow-management.md#15-printable-cheat-sheet) and [naming quick reference](04-naming-conventions.md#quick-reference) are worth printing.

> All diagrams are written in Mermaid, which GitHub draws automatically. Put this folder in a GitHub repo (e.g. `team-handbook`) and every diagram renders.

---

## The learning path

```mermaid
flowchart LR
    M1["01<br/>Git<br/>fundamentals"] --> M2["02<br/>Branching,<br/>merging,<br/>conflicts"]
    M2 --> M3["03<br/>GitHub and<br/>collaboration"]
    M3 --> M4["04<br/>Naming<br/>conventions"]
    M4 --> M5["05<br/>Project files,<br/>.env, security"]
    M5 --> M6["06<br/>GitHub Actions<br/>and automation"]
    M6 --> M7["07<br/>Managing the<br/>whole project"]
```

| # | Module | You'll learn | When |
|---|---|---|---|
| 01 | [Git fundamentals](01-git-fundamentals.md) | What Git and GitHub are, setup, the three areas, everyday commands, history, undoing safely | Day 1 |
| 02 | [Branching, merging and conflicts](02-branching-merging-conflicts.md) | Branches, our `main` / `dev` / feature model, merging, resolving conflicts, stash, hotfixes | Days 2–3 |
| 03 | [GitHub and collaboration](03-github-collaboration.md) | Accounts and access, clone/push/pull, pull requests, code review, merging, protected branches, roles | Day 2 |
| 04 | [Naming conventions](04-naming-conventions.md) | How to name issues, branches, commits, PRs, labels, releases, repos and files | Day 2 |
| 05 | [Project files, `.env` and security](05-project-files-env-security.md) | What to commit and what never to, `.gitignore`, `.env`, README, templates, important files, leaked secrets | Day 4 |
| 06 | [GitHub Actions and automation](06-github-actions-automation.md) | CI/CD, workflows, fixing failing checks, secrets in Actions, Dependabot, deployments | Week 2 |
| 07 | [Managing the whole project](07-project-workflow-management.md) | Roles, project setup, boards, the daily workflow, standups, releases, Week 1 plan, exercises | Day 5, then daily |

---

## Week 1 at a glance

| Day | Modules | Goal by the end of the day |
|---|---|---|
| **Mon** | 01 | Git installed; a local repo with 5+ commits |
| **Tue** | 03 + 04 | 3 PRs merged in the practice repo, all correctly named |
| **Wed** | 02 | Every intern has resolved a merge conflict alone |
| **Thu** | 05 | The real project runs on every laptop |
| **Fri** | 07 | Every intern has a real PR open and has posted a standup |

Full plan: [07 · Week 1 training plan](07-project-workflow-management.md#10-week-1-training-plan-and-ramp-up).

---

## The whole flow on one page

```mermaid
flowchart TD
    A["📋 Issue #42<br/>Add password reset link to login page"] --> B["🌿 git checkout -b feature/42-password-reset-link<br/>(from the latest dev)"]
    B --> C["💾 git commit -m 'feat(auth): add reset link to login form'"]
    C --> D["☁️ git push → PR into dev<br/>feat(auth): add password reset link (#42) · Closes #42"]
    D --> E{"🤖 CI checks<br/>lint · test · build"}
    E -- "❌" --> C
    E -- "✅" --> F{"👀 Review by lead"}
    F -- "changes requested" --> C
    F -- "approved" --> G["✅ Squash merge into dev<br/>issue closes · staging deploys"]
    G --> H["🚀 Manager releases dev → main<br/>live site · tag v1.4.0"]
```

---

## Our conventions at a glance

| What | Rule | Example | Details |
|---|---|---|---|
| Branches | `main` = live (manager only) · `dev` = staging · one branch per task | — | [02](02-branching-merging-conflicts.md#3-our-branch-model-main-dev-and-task-branches) |
| Issue title | Verb + what + where | `Add password reset link to login page` | [04](04-naming-conventions.md#2-issues-how-to-create-and-name-them) |
| Branch name | `type/issue-number-short-description` | `feature/42-password-reset-link` | [04](04-naming-conventions.md#3-branch-names) |
| Commit | `type(scope): what changed` | `fix(cart): round total to 2 decimal places` | [04](04-naming-conventions.md#4-commit-messages) |
| PR | Into `dev` · title like a commit + `(#42)` · `Closes #42` | `feat(auth): add password reset link (#42)` | [03](03-github-collaboration.md#5-opening-a-pr-step-by-step) |
| Merging | CI green + 1 approval · squash merge | — | [03](03-github-collaboration.md#8-merging-a-pr) |
| Secrets | Only in `.env` (ignored); `.env.example` committed | — | [05](05-project-files-env-security.md#4-environment-variables-and-env) |
| Releases | Manager merges `dev` → `main`, tags `vX.Y.Z` | `v1.4.0` | [07](07-project-workflow-management.md#9-releases-hotfixes-and-rollbacks) |
| Getting help | Stuck for 2 hours? Ask. | — | [07](07-project-workflow-management.md#8-communication-rhythm) |

---

## Copy-ready templates

| Template | Save as | Find it in |
|---|---|---|
| Pull request template | `.github/pull_request_template.md` | [05 · 7.1](05-project-files-env-security.md#71-pull-request-template-githubpull_request_templatemd) |
| Task issue template | `.github/ISSUE_TEMPLATE/task.md` | [05 · 7.2](05-project-files-env-security.md#72-task-template-githubissue_templatetaskmd) |
| Bug report template | `.github/ISSUE_TEMPLATE/bug.md` | [05 · 7.3](05-project-files-env-security.md#73-bug-template-githubissue_templatebugmd) |
| Starter `.gitignore` | `.gitignore` | [05 · 3.2](05-project-files-env-security.md#32-our-starter-gitignore) |
| `.env.example` | `.env.example` | [05 · 4.3](05-project-files-env-security.md#43-envexample-the-committed-menu) |
| README | `README.md` | [05 · 6](05-project-files-env-security.md#6-readmemd) |
| CODEOWNERS, `.editorconfig`, CHANGELOG | various | [05 · 8](05-project-files-env-security.md#8-other-important-files) |
| CI workflow | `.github/workflows/ci.yml` | [06 · 4](06-github-actions-automation.md#4-the-ci-workflow-checks-on-every-pr) |
| Deploy workflow | `.github/workflows/deploy.yml` | [06 · 9](06-github-actions-automation.md#9-cd-automatic-deployments) |
| PR title check | `.github/workflows/pr-title.yml` | [06 · 10.1](06-github-actions-automation.md#101-check-pr-titles-follow-our-naming-rules) |
| Dependabot | `.github/dependabot.yml` | [06 · 8](06-github-actions-automation.md#8-dependabot-automatic-dependency-updates) |
| Project brief | `PROJECT_BRIEF.md` | [07 · 3](07-project-workflow-management.md#3-project-brief) |
| Team rules | `CONTRIBUTING.md` | [07 · 4](07-project-workflow-management.md#4-team-rules) |
| Standup message | chat | [07 · 8](07-project-workflow-management.md#8-communication-rhythm) |

---

## About the example project

Every module follows the same team building **QuickBite**, a food-ordering website: **Asha** (lead intern), **Ravi** and **Meera**, plus their manager. The examples (issue #42 for password reset, the cart rounding bug, the navbar conflict, the leaked key) come from situations every real team runs into.

---

## Keep improving it

This course lives in Git too. If something confused you, or a step was wrong, open an issue or a PR:
`docs(course): clarify conflict markers in module 02 (#issue)`. The guide gets better every time someone asks a question.

**Start here → [01 · Git fundamentals](01-git-fundamentals.md)**
