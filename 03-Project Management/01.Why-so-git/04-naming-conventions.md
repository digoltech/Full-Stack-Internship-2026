# 04 · Naming Conventions

> **Course:** [Home](README.md) · [01 Git fundamentals](01-git-fundamentals.md) · [02 Branching](02-branching-merging-conflicts.md) · [03 GitHub](03-github-collaboration.md) · **04 Naming** · [05 Project files](05-project-files-env-security.md) · [06 Actions](06-github-actions-automation.md) · [07 Project workflow](07-project-workflow-management.md)
>
> **Time:** Day 2 afternoon (about 2 hours) · **You'll learn:** exactly how to name issues, branches, commits, PRs, labels, releases, repos and files, with good and bad examples for each.

---

## Contents

1. [Why naming matters](#1-why-naming-matters)
2. [Issues: how to create and name them](#2-issues-how-to-create-and-name-them)
3. [Branch names](#3-branch-names)
4. [Commit messages](#4-commit-messages)
5. [Pull request titles and descriptions](#5-pull-request-titles-and-descriptions)
6. [Labels](#6-labels)
7. [Release tags and versions](#7-release-tags-and-versions)
8. [Repository names](#8-repository-names)
9. [Files, folders and code](#9-files-folders-and-code)
10. [Real-life example: one task, every name](#10-real-life-example-one-task-every-name)
11. [Practice: the naming drill](#11-practice-the-naming-drill)
12. [Check yourself](#12-check-yourself)

---

## 1. Why naming matters

**Real-life example:** a hospital labels every medicine, file and room the same way. A new nurse on their first night can find anything. If every nurse labelled things their own way, mistakes would be guaranteed.

Code is the same. Good names let anyone on the team look at a branch, commit or PR and know **what it's for** and **which task it belongs to**, without asking.

Every piece of work follows one chain, and the **issue number** links every step:

```mermaid
flowchart LR
    I["📋 Issue #42<br/>Add password reset link<br/>to login page"] --> B["🌿 Branch<br/>feature/42-password-reset-link"]
    B --> C1["💾 Commit<br/>feat(auth): add reset link to login form"]
    B --> C2["💾 Commit<br/>feat(auth): send reset email"]
    C1 --> P["🔀 PR into dev<br/>feat(auth): add password reset link (#42)<br/>body: Closes #42"]
    C2 --> P
    P -- "merged" --> D["✅ Issue #42 closes<br/>automatically"]
```

### Quick reference

| What | Format | Example |
|---|---|---|
| Issue (task) | Verb + what + where | `Add password reset link to login page` |
| Issue (bug) | What's wrong + where + when | `Cart total shows 3 decimals on checkout page` |
| Branch | `type/issue-number-short-description` | `feature/42-password-reset-link` |
| Commit | `type(scope): what changed` | `feat(auth): add reset link to login form` |
| PR title | Commit format + `(#issue)` | `feat(auth): add password reset link (#42)` |
| Label | `group: value` | `type: bug`, `priority: high` |
| Release tag | `vMAJOR.MINOR.PATCH` | `v1.3.0` |
| Repository | `product-part`, lowercase, hyphens | `quickbite-web`, `quickbite-api` |

### The type words

The same **type** is used in the branch, commits and PR, so they all match.

| Type | Use it for | Branch prefix | Commit / PR prefix | Example |
|---|---|---|---|---|
| Feature | New functionality a user can see or use | `feature/` | `feat:` | Add a search bar |
| Bug fix | Something broken now works | `fix/` | `fix:` | Cart total was wrong |
| Docs | README, guides, comments only | `docs/` | `docs:` | Add setup steps |
| Style | Formatting, spacing, CSS, no logic change | `style/` | `style:` | Align footer icons |
| Refactor | Code restructured, behaviour unchanged | `refactor/` | `refactor:` | Split a big file |
| Test | Adding or fixing tests only | `test/` | `test:` | Test the login form |
| Performance | Faster, behaviour unchanged | `perf/` | `perf:` | Lazy-load images |
| Chore | Config, dependencies, cleanup | `chore/` | `chore:` | Update packages |
| CI | GitHub Actions and pipelines | `ci/` | `ci:` | Add lint check |
| Hotfix | Urgent live-site fix (manager only) | `hotfix/` | `fix:` | Payment page crash |

---

## 2. Issues: how to create and name them

An **issue** is a task, bug or idea written on GitHub. **Every piece of work starts as an issue**, so nothing is done "off the books". The cards on your project board are issues.

### 2.1 How to create an issue, step by step

1. Open the repo → **Issues** tab → **New issue**.
2. Choose a template: **Task** or **Bug report** (templates are in [05 · Project files](05-project-files-env-security.md#7-github-templates)).
3. Write the **title** using the rules below.
4. Fill in the **body**: what needs doing, acceptance criteria, screenshots, links.
5. In the right sidebar, set:
   - **Assignees:** the one person doing it
   - **Labels:** one `type:` label, plus priority and area if useful
   - **Projects:** your project board (it appears in **To do**)
   - **Milestone:** the sprint or release, if used
6. Click **Create**. GitHub gives it a number like **#42**. That number goes into your branch name and PR.

From the terminal:

```bash
gh issue create \
  --title "Add password reset link to login page" \
  --body "Users who forget their password can't recover their account." \
  --label "type: feature" \
  --assignee @me
```

### 2.2 How to name an issue

- **Task / feature:** start with a **verb**, then say **what** and **where**.
- **Bug:** describe the **problem as the user sees it**: what goes wrong, where, and when.

| ✅ Good | ❌ Bad | Why the bad one fails |
|---|---|---|
| `Add password reset link to login page` | `Login` | Says nothing about what to do |
| `Show error when signup email is already used` | `Signup errors` | Not clear what the change is |
| `Navbar overlaps logo on mobile screens` | `Navbar broken!!!` | Doesn't say how or where |
| `Photo upload fails for files over 2 MB` | `Upload not working` | Missing the condition that causes it |
| `Update README with local setup steps` | `Docs` | Too vague to assign |
| `Remove unused packages from package.json` | `Cleanup stuff` | No way to tell when it's done |
| `Add order history page for logged-in users` | `[FEATURE] order history page??` | Type belongs in a label, not the title |

**Rules:** under ~70 characters · sentence case · no full stop · no `[BUG]` prefixes (labels carry the type) · **one issue = 1–2 days of work**. Bigger? Split it.

### 2.3 Splitting big work

**Real-life example:** "Build the checkout" is a whole project, not a task. Split it:

```mermaid
flowchart TD
    E["Epic: Checkout<br/>(milestone or parent issue)"] --> T1["#50 Add cart summary to checkout page"]
    E --> T2["#51 Add delivery address form"]
    E --> T3["#52 Validate address fields"]
    E --> T4["#53 Connect payment provider"]
    E --> T5["#54 Show order confirmation page"]
    E --> T6["#55 Send order confirmation email"]
```

GitHub supports **sub-issues**: open the parent issue and click **Create sub-issue**, so progress shows on the parent.

### 2.4 Writing a good issue body

```markdown
## What needs to be done
Add a "Forgot password?" link under the password field on the login page.
Clicking it opens /reset-password, where the user enters their email.

## Acceptance criteria
- [ ] The link appears under the password field on desktop and mobile
- [ ] /reset-password has an email field and a "Send reset link" button
- [ ] An empty or invalid email shows an error message
- [ ] After submitting, the user sees "Check your inbox"

## Notes
Design: <Figma link>. The email itself is a separate issue (#43).
```

**Acceptance criteria** are the most important part: a checklist that tells everyone when the task is **done**. Vague tasks are the #1 reason interns get stuck.

A **bug report** must say how to make the bug happen:

```markdown
## What happens
The cart total shows 20.009999999999998 instead of 20.01.

## Steps to reproduce
1. Add 3 × Veg Burger (₹6.67) to the cart
2. Go to /checkout

## What should happen
Total shows 20.01, rounded to 2 decimal places.

## Screenshot / device / browser
<screenshot> · Windows 11 · Chrome
```

---

## 3. Branch names

**Format:** `type/issue-number-short-description`

```text
feature/42-password-reset-link
│       │  └─ 2–5 words, lowercase, joined with hyphens
│       └──── the issue number (without #)
└──────────── type of work (see the type table)
```

| ✅ Good | ❌ Bad | What's wrong |
|---|---|---|
| `feature/42-password-reset-link` | `asha-branch` | No type, no task, named after a person |
| `fix/57-cart-total-decimals` | `fix` | Not specific; everyone's would be called `fix` |
| `docs/61-local-setup-steps` | `Docs/Update README` | Capitals and a space |
| `chore/64-remove-unused-packages` | `feature/new-stuff-and-fixes-and-cleanup` | Several tasks; too long |
| `refactor/70-split-user-service` | `feature_42_reset` | Underscores instead of `/` and hyphens |
| `style/73-align-footer-icons` | `test123` / `final-final` / `main-copy` | Meaningless |

**Rules:**

- **Lowercase**, words joined with **hyphens**. No spaces, underscores or capitals.
- **Always include the issue number.** (Practice work with no issue can skip it.)
- **One branch = one issue.** Don't reuse old branches.
- **2–5 words** after the number.
- Never name a branch `main`, `dev`, `master`, `test` or after yourself.
- **Delete it** after it's merged.

**Shortcut:** on the issue page, under **Development** in the sidebar, click **Create a branch**. GitHub names it from the issue and links them.

**Renaming a wrongly named branch:**

```bash
# Not pushed yet
git branch -m feature/42-password-reset-link

# Already pushed: rename, push the new one, delete the old one on GitHub
git branch -m feature/42-password-reset-link
git push -u origin feature/42-password-reset-link
git push origin --delete old-branch-name
```

---

## 4. Commit messages

We use **Conventional Commits** (<https://www.conventionalcommits.org>), a format used by many companies and open-source projects.

### 4.1 Format

```text
type(scope): short summary in the imperative

Optional body: WHY you made this change, if it isn't obvious.
Wrap lines at about 72 characters.

Refs #42
```

```text
feat(auth): add reset link to login form
│    │      └─ summary: lowercase, imperative verb, no full stop, under ~72 chars
│    └──────── scope (optional): the part of the app — auth, cart, navbar, api, profile
└───────────── type: feat, fix, docs, style, refactor, test, perf, chore, ci
```

### 4.2 The imperative test

A good summary completes this sentence: ***"If applied, this commit will ___."***

- "If applied, this commit will **add reset link to login form**" ✅
- "If applied, this commit will **added reset link**" ❌
- "If applied, this commit will **fixing stuff**" ❌

### 4.3 Good and bad examples

| ✅ Good | ❌ Bad | What's wrong |
|---|---|---|
| `feat(auth): add reset link to login form` | `changes` | Says nothing |
| `fix(cart): round total to 2 decimal places` | `fixed bug` | Which bug? Past tense |
| `docs: add local setup steps to README` | `Updated README.md.` | Past tense, capital, full stop, no type |
| `style(footer): align social icons` | `css` | No information |
| `refactor(api): move order queries into order service` | `refactor` | Type only |
| `perf(menu): lazy-load dish images` | `faster` | Faster how? |
| `test(auth): add tests for empty password` | `tests` | Which tests? |
| `chore: remove unused lodash dependency` | `asdfgh` / `wip` / `final` | Meaningless |
| `ci: run lint on every pull request` | `update yml` | Which file? Why? |

### 4.4 One change per commit

If your summary needs the word **"and"**, it's probably two commits.

| ❌ One messy commit | ✅ Split into |
|---|---|
| `add search and fix footer and update css` | `feat(search): add search bar to menu page` |
| | `fix(footer): correct broken contact link` |
| | `style(footer): tidy spacing` |

Stage files separately to split work:

```bash
git add src/search/
git commit -m "feat(search): add search bar to menu page"
git add src/footer/Footer.jsx
git commit -m "fix(footer): correct broken contact link"
```

### 4.5 When to write a body

Add a body when **the reason** isn't obvious from the code:

```bash
git commit -m "fix(cart): round total to 2 decimal places" \
           -m "Prices like 6.67 × 3 produced 20.009999999999998 because of floating point maths. Rounding at display time keeps the stored values exact." \
           -m "Refs #57"
```

Or run `git commit` with no `-m`, and your editor opens. Write the summary on line 1, leave line 2 blank, and write the body from line 3.

### 4.6 Breaking changes

If a change breaks something others rely on (e.g. renames an API field), add `!` after the type and a footer:

```text
feat(api)!: rename "qty" to "quantity" in order response

BREAKING CHANGE: the mobile app must read "quantity" instead of "qty".
```

### 4.7 Fixing a message

```bash
git commit --amend -m "feat(auth): add reset link to login form"   # only if NOT pushed
```

If it's already pushed, leave it. With squash merge, the PR title becomes the final commit on `dev` anyway.

---

## 5. Pull request titles and descriptions

- **Title:** commit format describing the **whole** PR, plus the issue number:
  `feat(auth): add password reset link (#42)`
- **Base branch:** always `dev` (only release PRs go to `main`).
- **Description:** use the PR template, and include **`Closes #42`**. When the PR merges, GitHub closes issue #42 and the board card moves to Done. `Fixes #42` and `Resolves #42` also work.
- We use **Squash and merge**, so **the PR title becomes the commit on `dev`**. That's why it must follow the commit format.

| ✅ Good PR title | ❌ Bad PR title |
|---|---|
| `feat(auth): add password reset link (#42)` | `Feature/42 password reset link` (GitHub's default from the branch name) |
| `fix(cart): round total to 2 decimal places (#57)` | `Please review` |
| `docs: add local setup steps to README (#61)` | `Asha's changes` |
| `release: v1.3.0` (dev → main) | `Merge dev` |

---

## 6. Labels

Every repo uses the same labels, so all boards look the same.

| Group | Labels | Rule |
|---|---|---|
| Type | `type: feature`, `type: bug`, `type: docs`, `type: chore` | Exactly **one** on every issue |
| Priority | `priority: high`, `priority: medium`, `priority: low` | Set by the lead or manager |
| Area | `area: frontend`, `area: backend`, `area: database`, `area: design` | Optional |
| Status | `blocked`, `needs info`, `good first issue` | `good first issue` marks tasks for new interns |

Create labels in **Issues → Labels → New label**. Use consistent colours (e.g. red for bugs, green for features).

---

## 7. Release tags and versions

When the manager merges `dev` into `main` and deploys, they **tag** the release with a version: `vMAJOR.MINOR.PATCH` ([Semantic Versioning](https://semver.org)).

| What changed since the last release | Increase | Example |
|---|---|---|
| Only bug fixes | PATCH | `v1.2.0` → `v1.2.1` |
| New features, nothing broken | MINOR | `v1.2.1` → `v1.3.0` |
| Changes that break existing behaviour | MAJOR | `v1.3.0` → `v2.0.0` |

**Real-life example:** an app update from 4.2.0 to 4.2.1 is a bug fix; to 4.3.0 adds features; to 5.0.0 is a big redesign.

```bash
git checkout main && git pull
git tag -a v1.3.0 -m "Release v1.3.0: password reset, cart rounding fix"
git push origin v1.3.0
```

Then on GitHub: **Releases → Draft a new release → choose the tag → Generate release notes**. GitHub lists every PR in the release automatically, which is another reason good PR titles matter.

---

## 8. Repository names

| ✅ Good | ❌ Bad |
|---|---|
| `quickbite-web` | `Project1` |
| `quickbite-api` | `QuickBite_Backend_FINAL` |
| `quickbite-mobile` | `new-project-test` |
| `git-practice` | `asha-repo` |

**Rules:** lowercase, hyphens, `product-part`. Add a one-line **description** and **topics** in the repo's About section.

---

## 9. Files, folders and code

Follow the convention of your language or framework, and **be consistent within a project**. Common defaults:

| Thing | Convention | Example |
|---|---|---|
| Folders | `kebab-case` | `src/order-history/` |
| React components | `PascalCase` | `OrderCard.jsx` |
| Other JS/TS files | `kebab-case` or `camelCase` (pick one per project) | `format-price.js` |
| Python files and functions | `snake_case` | `order_service.py`, `get_total()` |
| JS variables and functions | `camelCase` | `deliveryFee`, `calculateTotal()` |
| Constants | `UPPER_SNAKE_CASE` | `MAX_CART_ITEMS` |
| CSS classes | `kebab-case` | `.order-button` |
| Environment variables | `UPPER_SNAKE_CASE` | `DATABASE_URL`, `STRIPE_SECRET_KEY` |
| Images and assets | `kebab-case`, descriptive | `hero-pizza-banner.webp` (not `IMG_2024.png`) |
| Special files | Exact names | `README.md`, `.gitignore`, `.env.example`, `LICENSE` |

**Names should explain themselves:**

| ✅ Good | ❌ Bad |
|---|---|
| `calculateDeliveryFee(distanceKm)` | `calc(d)` |
| `isUserLoggedIn` | `flag` |
| `pendingOrders` | `arr2` |

Never use spaces in file names. Avoid names that differ only by capitals (`Header.jsx` and `header.jsx`): macOS and Windows treat them as the same file, and Linux servers don't.

---

## 10. Real-life example: one task, every name

The manager wants a **"Reorder" button** on past orders.

| Step | Name |
|---|---|
| Issue | **#88** `Add reorder button to order history page` · labels `type: feature`, `area: frontend` |
| Branch | `feature/88-reorder-button` |
| Commit 1 | `feat(orders): add reorder button to order card` |
| Commit 2 | `feat(orders): add past items to cart on reorder` |
| Commit 3 (after review) | `fix(orders): disable reorder for unavailable dishes` |
| PR title | `feat(orders): add reorder button (#88)` · body includes `Closes #88` |
| Commit on `dev` after squash | `feat(orders): add reorder button (#88)` |
| Release | `v1.4.0` (a new feature → MINOR) |

```mermaid
gitGraph
    commit id: "v1.3.0" tag: "v1.3.0"
    branch dev
    checkout dev
    commit id: "earlier work"
    branch feature/88-reorder-button
    checkout feature/88-reorder-button
    commit id: "add button"
    commit id: "add to cart"
    commit id: "fix unavailable"
    checkout dev
    commit id: "squashed #88" type: HIGHLIGHT
    checkout main
    merge dev id: "release v1.4.0" tag: "v1.4.0"
```

(With squash merge, the three branch commits become the one highlighted commit on `dev`, with the message `feat(orders): add reorder button (#88)`.)

---

## 11. Practice: the naming drill

The trainer reads each bad name. Rewrite it, then compare answers.

| # | Bad name | Kind | One good answer |
|---|---|---|---|
| 1 | `Login` | Issue | `Add login page with email and password` |
| 2 | `button not working!!` | Issue | `Submit button does nothing on contact form` |
| 3 | `ravi-work` | Branch for #23 (search bar) | `feature/23-search-bar` |
| 4 | `Fix_Footer` | Branch for #31 (broken links) | `fix/31-footer-links` |
| 5 | `updated files` | Commit | `docs: update setup steps in README` |
| 6 | `Fixed the bug in cart.` | Commit | `fix(cart): stop total showing extra decimals` |
| 7 | `add search and fix footer and css` | Commit | Split into three (see [4.4](#44-one-change-per-commit)) |
| 8 | `Feature/23 search bar` | PR title | `feat(search): add search bar (#23)` |
| 9 | `Project Final` | Repo | `quickbite-admin` |
| 10 | `IMG_3381.PNG` | Image file | `menu-hero-banner.png` |

✅ **Pass:** 8 out of 10.

**Bonus exercise:** create a real issue in the practice repo, then a branch, two commits and a PR, all named correctly. Your lead checks every name.

---

## 12. Check yourself

- [ ] What's the branch format, and why does it include the issue number?
- [ ] Complete: "If applied, this commit will ___."
- [ ] What's wrong with `Fixed login bug.`?
- [ ] What does `Closes #42` do, and where does it go?
- [ ] Why must PR titles follow the commit format?
- [ ] A release has only bug fixes since `v2.3.1`. What's the next version?

---

**Previous:** [← 03 · GitHub](03-github-collaboration.md) · **Next:** [05 · Project files, .env and security →](05-project-files-env-security.md)
