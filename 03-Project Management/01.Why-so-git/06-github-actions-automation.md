# 06 · GitHub Actions and Automation

> **Course:** [Home](README.md) · [01 Git fundamentals](01-git-fundamentals.md) · [02 Branching](02-branching-merging-conflicts.md) · [03 GitHub](03-github-collaboration.md) · [04 Naming](04-naming-conventions.md) · [05 Project files](05-project-files-env-security.md) · **06 Actions** · [07 Project workflow](07-project-workflow-management.md)
>
> **Time:** Week 2 (about 3 hours; interns read it, leads set it up) · **You'll learn:** what CI/CD is, how GitHub Actions works, how to read a failing check, and ready-to-use workflows for checks, deployments and dependency updates.

---

## Contents

1. [What is CI/CD?](#1-what-is-cicd)
2. [How GitHub Actions works](#2-how-github-actions-works)
3. [Your first workflow, step by step](#3-your-first-workflow-step-by-step)
4. [The CI workflow: checks on every PR](#4-the-ci-workflow-checks-on-every-pr)
5. [Reading results and fixing a failing check](#5-reading-results-and-fixing-a-failing-check)
6. [Making checks required](#6-making-checks-required)
7. [Secrets and variables in Actions](#7-secrets-and-variables-in-actions)
8. [Dependabot: automatic dependency updates](#8-dependabot-automatic-dependency-updates)
9. [CD: automatic deployments](#9-cd-automatic-deployments)
10. [More useful automations](#10-more-useful-automations)
11. [Costs, limits and good practice](#11-costs-limits-and-good-practice)
12. [Real-life example: the bug that never shipped](#12-real-life-example-the-bug-that-never-shipped)
13. [Practice exercises](#13-practice-exercises)
14. [Check yourself](#14-check-yourself)

---

## 1. What is CI/CD?

| Term | Stands for | Meaning |
|---|---|---|
| **CI** | Continuous Integration | Every time code is pushed, a robot **automatically checks it**: does it build, does it follow the style rules, do the tests pass? |
| **CD** | Continuous Delivery / Deployment | When code is merged, a robot **automatically deploys it** to the staging or live site |

**Real-life example: a car factory.** Every car (PR) goes down the line past automatic inspection stations (CI): the brakes are tested, the lights are checked, the paint is scanned. A car that fails any check doesn't leave the factory. Cars that pass are driven straight to the showroom (CD), with no one having to remember to do it.

```mermaid
flowchart LR
    A[Developer pushes<br/>or opens a PR] --> B[🤖 CI<br/>install · lint · test · build]
    B -- "❌ fails" --> C[PR blocked<br/>developer fixes it]
    C --> A
    B -- "✅ passes" --> D[Human review<br/>and merge]
    D --> E[🚀 CD<br/>deploy automatically]
    E --> F[dev → staging site<br/>main → live site]
```

**Why it matters for a team of interns:**

- Catches broken code **before** a reviewer even looks at it, which saves the lead and manager hours.
- Enforces style rules automatically, so reviews focus on logic, not spaces.
- Deployments become one consistent, boring, repeatable process, with nobody running commands by hand on a server.

---

## 2. How GitHub Actions works

**GitHub Actions** is GitHub's built-in CI/CD system. You describe what should happen in a **YAML file** inside `.github/workflows/`, and GitHub runs it on its own servers.

### The building blocks

| Term | Meaning | Real-life comparison |
|---|---|---|
| **Workflow** | One automated process, defined in one `.yml` file | A recipe |
| **Event (trigger)** | What starts it: a push, a PR, a schedule, a button | "When guests arrive…" |
| **Job** | A group of steps that run on one machine | One cook at one station |
| **Step** | A single command or action | "Chop the onions" |
| **Action** | A reusable, ready-made step (e.g. `actions/checkout`) | A ready-made sauce from the shop |
| **Runner** | The virtual machine that runs the job (Ubuntu, Windows, macOS) | The kitchen |

```mermaid
flowchart TD
    E["⚡ Event<br/>pull_request into dev"] --> W["📄 Workflow<br/>.github/workflows/ci.yml"]
    W --> J1["🧑‍🍳 Job: lint<br/>runs-on: ubuntu-latest"]
    W --> J2["🧑‍🍳 Job: test<br/>runs-on: ubuntu-latest"]
    J1 --> S1["Step: checkout code"] --> S2["Step: setup Node"] --> S3["Step: npm ci"] --> S4["Step: npm run lint"]
    J2 --> T1["Step: checkout code"] --> T2["Step: setup Node"] --> T3["Step: npm ci"] --> T4["Step: npm test"]
```

Jobs run **in parallel** by default. Steps inside a job run **in order**, and if one fails, the job stops.

### Reading YAML

YAML is a settings format where **indentation matters** (use spaces, never tabs).

```yaml
name: CI              # key: value
on:                   # a nested group (indented below)
  pull_request:
    branches: [dev]   # a list
steps:
  - name: First step  # "-" starts a list item
    run: echo "hi"
```

---

## 3. Your first workflow, step by step

**Goal:** print a message every time someone pushes.

1. In the repo, create the file `.github/workflows/hello.yml`:

```yaml
name: Hello

on: [push]

jobs:
  say-hello:
    runs-on: ubuntu-latest
    steps:
      - name: Check out the code
        uses: actions/checkout@v7

      - name: Say hello
        run: echo "Hello from ${{ github.actor }} on branch ${{ github.ref_name }}!"

      - name: List the files
        run: ls -la
```

2. Commit and push it on a branch.
3. Go to the repo's **Actions** tab. You'll see the "Hello" workflow running (🟡), then passed (✅).
4. Click it → click the `say-hello` job → expand each step to see the output.

🎉 You've just run code on a GitHub server.

| Line | Meaning |
|---|---|
| `on: [push]` | Run on every push to any branch |
| `runs-on: ubuntu-latest` | Use a fresh Linux virtual machine |
| `uses:` | Use a ready-made action |
| `run:` | Run a shell command |
| `${{ github.actor }}` | A built-in variable: who pushed |

---

## 4. The CI workflow: checks on every PR

This is the workflow every project should have. It runs on every PR into `dev` or `main`.

### 4.1 Node.js / JavaScript project

`.github/workflows/ci.yml`:

```yaml
name: CI

on:
  pull_request:
    branches: [dev, main]
  push:
    branches: [dev, main]

# Cancel an older run on the same branch when a new commit is pushed
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

permissions:
  contents: read

jobs:
  checks:
    name: Lint, test and build
    runs-on: ubuntu-latest
    timeout-minutes: 15

    steps:
      - name: Check out the code
        uses: actions/checkout@v7

      - name: Set up Node.js
        uses: actions/setup-node@v7
        with:
          node-version-file: .nvmrc     # or: node-version: 24
          cache: npm

      - name: Install dependencies
        run: npm ci                     # clean, exact install from package-lock.json

      - name: Lint
        run: npm run lint

      - name: Run tests
        run: npm test

      - name: Build
        run: npm run build
```

> **Why `npm ci` instead of `npm install`?** `npm ci` installs exactly what's in `package-lock.json` and fails if it doesn't match `package.json`. That's what you want on a server.

Your `package.json` needs matching scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "test": "vitest run"
  }
}
```

### 4.2 Python project

```yaml
name: CI

on:
  pull_request:
    branches: [dev, main]

permissions:
  contents: read

jobs:
  checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-python@v7
        with:
          python-version: "3.13"
          cache: pip

      - run: pip install -r requirements.txt
      - run: ruff check .          # lint
      - run: pytest                # tests
```

### 4.3 Using a database in tests (services)

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:17
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: quickbite_test
        ports: ["5432:5432"]
        options: >-
          --health-cmd pg_isready --health-interval 5s --health-retries 10
    env:
      DATABASE_URL: postgres://postgres:postgres@localhost:5432/quickbite_test
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npm run db:migrate
      - run: npm test
```

The database password here is a throwaway one for a temporary test database that's deleted when the job ends, so it's fine in the file. Real secrets go in [GitHub secrets](#7-secrets-and-variables-in-actions).

---

## 5. Reading results and fixing a failing check

At the bottom of every PR, you'll see the checks:

```text
✅ CI / Lint, test and build (pull_request)   Successful in 1m 42s
❌ CI / Lint, test and build (pull_request)   Failing after 38s  — Details
🟡 CI / Lint, test and build (pull_request)   In progress
```

### When a check fails, step by step

```mermaid
flowchart TD
    A["❌ Check failed on my PR"] --> B[Click Details]
    B --> C[Find the step with the red ❌<br/>and expand it]
    C --> D[Read the error from the BOTTOM up]
    D --> E{Which step failed?}
    E -- "Lint" --> F["Run npm run lint locally<br/>fix the style errors<br/>(often: npm run lint -- --fix)"]
    E -- "Test" --> G["Run npm test locally<br/>read which test failed and why"]
    E -- "Build" --> H["Run npm run build locally<br/>usually a typo, bad import or type error"]
    E -- "Install" --> I["package-lock.json out of sync?<br/>run npm install, commit the lock file"]
    F & G & H & I --> J[Commit the fix and push<br/>the checks re-run automatically]
    J --> K{Passing now?}
    K -- No --> L[Stuck for 2 hours?<br/>Ask your lead, with the log link]
    K -- Yes --> M([✅ Ready for review])
```

**Golden rule: run the same commands locally before you push.** If `npm run lint && npm test && npm run build` pass on your laptop, CI almost always passes too.

### Common failures

| Log says | Likely cause | Fix |
|---|---|---|
| `npm ci` … `lock file's … does not satisfy` | You changed `package.json` without updating the lock file | `npm install`, commit `package-lock.json` |
| `'x' is defined but never used` | Lint rule | Remove the unused variable |
| `Expected 20.01, received 20.009999…` | A real bug that the test caught | Fix the code, not the test |
| `Cannot find module './Header'` | Wrong file name or capital letters (`header.jsx` vs `Header.jsx`) | Match the file name exactly; Linux is case-sensitive |
| `Process completed with exit code 1` | Generic: the real error is a few lines above | Scroll up |

> 🚫 **Never** delete or skip a failing test to make CI green. A failing test is CI doing its job.

---

## 6. Making checks required

A check only protects you if a PR **can't be merged** while it's failing.

Repo → **Settings → Rules → Rulesets** → edit `protect-main-and-dev` ([module 03](03-github-collaboration.md#9-protected-branches-and-rulesets)) → ✅ **Require status checks to pass** → **Add checks** → choose `Lint, test and build`.

Now the merge button is disabled until CI is green:

```text
❌ Merging is blocked
   Required status check "Lint, test and build" has not succeeded.
```

---

## 7. Secrets and variables in Actions

Workflows sometimes need secrets, for example a deploy token. **Never write them in the YAML file.** Store them in GitHub instead.

### Add a secret

Repo → **Settings → Secrets and variables → Actions → New repository secret** → Name: `STAGING_DEPLOY_HOOK` → Value: the URL → **Add secret**.

### Use it in a workflow

```yaml
steps:
  - name: Trigger staging deploy
    run: curl -fsS -X POST "${{ secrets.STAGING_DEPLOY_HOOK }}"
```

| Type | For | Visible in logs? |
|---|---|---|
| **Secrets** (`secrets.NAME`) | Passwords, tokens, keys | No, GitHub hides them as `***` |
| **Variables** (`vars.NAME`) | Non-secret settings (e.g. `APP_URL`) | Yes |
| **Environment secrets** | Different values for `staging` and `production` | No |

### Environments

**Settings → Environments → New environment**: create `staging` and `production`. For `production`, set **Required reviewers** to the manager, so deployments to the live site wait for their approval.

```mermaid
flowchart LR
    A[Workflow wants to deploy<br/>to production] --> B{Environment<br/>'production'}
    B --> C["⏸️ Waiting for approval<br/>(manager gets notified)"]
    C -- "Manager approves" --> D[🚀 Deploy runs<br/>with production secrets]
    C -- "Rejected" --> E[❌ Stopped]
```

> ⚠️ Workflows triggered by PRs from **forks** can't read your secrets, by design. And never print secrets with `echo`.

---

## 8. Dependabot: automatic dependency updates

Libraries you install get security fixes all the time. **Dependabot** checks your dependencies and opens PRs to update them.

**Real-life example:** a car service reminder. Dependabot is the garage that texts you "your brakes need a check" and books the slot for you.

`.github/dependabot.yml`:

```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
      day: "monday"
    target-branch: "dev"
    open-pull-requests-limit: 5
    commit-message:
      prefix: "chore"
      include: "scope"
    groups:
      minor-and-patch:
        update-types: ["minor", "patch"]

  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "monthly"
    target-branch: "dev"
```

Also turn on **Settings → Code security → Dependabot alerts** and **Dependabot security updates**.

**Handling Dependabot PRs (lead intern task):** check that CI passes, skim the release notes for "breaking" changes, run the app if it's a big update, then merge. Treat them like any other PR.

---

## 9. CD: automatic deployments

Most hosting platforms (Vercel, Netlify, Render, Railway) can deploy straight from GitHub **without** any Actions file: connect the repo in their dashboard, set `dev` → staging and `main` → production, and they handle it. **That's the simplest option and fine for most intern projects.**

Use an Actions workflow when you need more control: deploying to your own server, running migrations first, or requiring approval.

### Our deployment flow

```mermaid
sequenceDiagram
    actor Dev as Intern
    participant GH as GitHub
    participant CI as Actions
    participant ST as Staging site
    actor M as Manager
    participant LV as Live site

    Dev->>GH: PR merged into dev
    GH->>CI: push to dev
    CI->>CI: lint + test + build
    CI->>ST: Deploy automatically 🧪
    Note over ST: Team tests on staging
    M->>GH: Release PR: dev → main, merge
    GH->>CI: push to main
    CI->>CI: lint + test + build
    CI-->>M: ⏸️ Approve production deploy?
    M->>CI: Approve
    CI->>LV: Deploy 🚀
```

### Example: deploy workflow using a deploy hook

`.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [dev, main]

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version-file: .nvmrc, cache: npm }
      - run: npm ci
      - run: npm test
      - run: npm run build

  deploy-staging:
    if: github.ref_name == 'dev'
    needs: test                      # only runs if "test" passed
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - name: Trigger staging deploy
        run: curl -fsS -X POST "${{ secrets.DEPLOY_HOOK }}"

  deploy-production:
    if: github.ref_name == 'main'
    needs: test
    runs-on: ubuntu-latest
    environment: production          # waits for the manager's approval
    steps:
      - name: Trigger production deploy
        run: curl -fsS -X POST "${{ secrets.DEPLOY_HOOK }}"
```

`DEPLOY_HOOK` is stored as an **environment secret** with a different value in `staging` and `production`. Most hosting platforms give you a deploy hook URL in their settings.

---

## 10. More useful automations

### 10.1 Check PR titles follow our naming rules

Because we squash-merge, the PR title becomes the commit. This workflow fails if the title doesn't follow [Conventional Commits](04-naming-conventions.md#5-pull-request-titles-and-descriptions).

`.github/workflows/pr-title.yml`:

```yaml
name: PR title

on:
  pull_request:
    types: [opened, edited, synchronize, reopened]

permissions:
  pull-requests: read

jobs:
  check-title:
    runs-on: ubuntu-latest
    steps:
      - uses: amannn/action-semantic-pull-request@v6
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

`GITHUB_TOKEN` is created automatically for every run; you don't add it yourself.

### 10.2 Run something on a schedule

```yaml
on:
  schedule:
    - cron: "30 3 * * 1"     # every Monday 03:30 UTC
  workflow_dispatch:          # also adds a "Run workflow" button
```

| Cron | Means |
|---|---|
| `0 * * * *` | Every hour |
| `30 3 * * 1` | Mondays at 03:30 UTC |
| `0 9 * * 1-5` | Weekdays at 09:00 UTC |

### 10.3 Other ideas

| Automation | How |
|---|---|
| Auto-add new issues to the project board | Projects → Workflows → **Auto-add to project** (built in, no YAML) |
| Move card to Done when the PR merges | Projects → Workflows → **Item closed / Pull request merged** (built in) |
| Auto-request reviewers | `CODEOWNERS` file ([module 05](05-project-files-env-security.md#8-other-important-files)) |
| Delete branches after merge | **Settings → General → Automatically delete head branches** |
| Release notes | **Releases → Generate release notes** (built in) |

---

## 11. Costs, limits and good practice

- **Public repos:** Actions minutes on standard GitHub-hosted runners are free.
- **Private repos:** each plan includes a monthly allowance of free minutes; check **Settings → Billing** of the organization. Keep workflows fast to stay within it.
- Use `cache: npm` / `cache: pip`, `concurrency` with `cancel-in-progress`, and `timeout-minutes` to save minutes.
- Pin actions to a major version (`@v7`); Dependabot keeps them updated.
- Give workflows the **least permissions** they need (`permissions: contents: read`).
- Only use actions from trusted publishers (`actions/…`, verified creators, or well-known projects).
- Workflow files can deploy and access secrets, so changes to `.github/workflows/` should be reviewed by the manager (use [CODEOWNERS](05-project-files-env-security.md#codeowners-example)).

---

## 12. Real-life example: the bug that never shipped

1. Ravi changes the cart code and accidentally breaks the discount calculation. It looks fine when he clicks around.
2. He opens a PR. Within 2 minutes, CI shows ❌: test `applies 10% student discount` expected `180`, received `200`.
3. Ravi reads the log, finds the typo (`discount = 0.1` became `discount = 0`), fixes it and pushes. CI goes ✅.
4. Asha reviews logic and naming, not typos, and merges.
5. Staging deploys automatically. The manager releases to live on Friday with one approval click.

**Without CI**, students would have been overcharged for days until someone complained. **With CI**, the bug lived for 2 minutes and nobody outside the team ever saw it.

---

## 13. Practice exercises

**Exercise 6.1: Hello workflow (20 min)**
Add `hello.yml` from [section 3](#3-your-first-workflow-step-by-step) to the practice repo on a branch. Push, watch it run in the Actions tab, and find your username in the log.

**Exercise 6.2: Break it on purpose (30 min)**
Add a step `run: exit 1`. Push, watch it fail, find the failing step in the log, remove the step, push again.

**Exercise 6.3: Real CI (lead interns, 45 min)**
Add the CI workflow from [section 4](#4-the-ci-workflow-checks-on-every-pr) to your real project via a PR. Then (with the manager) make it a required check.

**Exercise 6.4: Secret (15 min)**
Add a repository secret `GREETING` with any value. Print `echo "${{ secrets.GREETING }}"` in a workflow and confirm the log shows `***`.

**Exercise 6.5: PR title check (15 min)**
Add `pr-title.yml`. Open a PR titled `updates` and watch it fail; rename it to `docs: update readme` and watch it pass.

---

## 14. Check yourself

- [ ] What's the difference between CI and CD?
- [ ] Name the parts of a workflow: event, job, step, action, runner.
- [ ] Where do workflow files live?
- [ ] Your PR's check is red. What are your first three steps?
- [ ] Where do you store a deploy token, and how do you use it in YAML?
- [ ] What does Dependabot do, and which branch should its PRs target?
- [ ] Why should production deploys require approval?

---

**Previous:** [← 05 · Project files](05-project-files-env-security.md) · **Next:** [07 · Managing the whole project →](07-project-workflow-management.md)
