# 02 · Branching, Merging and Conflicts

> **Course:** [Home](README.md) · [01 Git fundamentals](01-git-fundamentals.md) · **02 Branching** · [03 GitHub](03-github-collaboration.md) · [04 Naming](04-naming-conventions.md) · [05 Project files](05-project-files-env-security.md) · [06 Actions](06-github-actions-automation.md) · [07 Project workflow](07-project-workflow-management.md)
>
> **Time:** Day 2 morning and Day 3 (about 5 hours) · **You'll learn:** what branches are, the branch model our team uses, how merging works, and how to resolve merge conflicts without panic.

---

## Contents

1. [What is a branch?](#1-what-is-a-branch)
2. [Working with branches, step by step](#2-working-with-branches-step-by-step)
3. [Our branch model: main, dev and task branches](#3-our-branch-model-main-dev-and-task-branches)
4. [How merging works](#4-how-merging-works)
5. [Merge conflicts](#5-merge-conflicts)
6. [Keeping your branch up to date](#6-keeping-your-branch-up-to-date)
7. [Stash: parking unfinished work](#7-stash-parking-unfinished-work)
8. [Hotfixes: urgent fixes to the live site](#8-hotfixes-urgent-fixes-to-the-live-site)
9. [Merge vs rebase (for later)](#9-merge-vs-rebase-for-later)
10. [Real-life example: two features, one conflict](#10-real-life-example-two-features-one-conflict)
11. [Practice exercises](#11-practice-exercises)
12. [Check yourself](#12-check-yourself)

---

## 1. What is a branch?

A **branch** is a separate line of work. You can change anything on your branch, and nobody else is affected until you **merge** it back.

### Real-life example: the restaurant kitchen

QuickBite's menu is printed and on every table. That's `main`. A chef wants to try a new pizza recipe. They don't scribble on the printed menu. They test it in a **separate test kitchen** (a branch). Only when the head chef has tasted it and approved it (a pull request review) does it go onto the printed menu (merge into `main`).

```mermaid
gitGraph
    commit id: "menu v1"
    commit id: "add pasta"
    branch new-pizza
    checkout new-pizza
    commit id: "try dough"
    commit id: "adjust sauce"
    checkout main
    commit id: "fix price typo"
    checkout new-pizza
    commit id: "final recipe"
    checkout main
    merge new-pizza id: "pizza on menu"
```

**What this shows:** while the chef experimented on `new-pizza`, someone else fixed a typo on `main`. Neither got in the other's way. At the end, the finished recipe was merged in.

### Why branches matter for a team

- 🧑‍💻 **Asha** builds the login page on her branch.
- 🧑‍💻 **Ravi** fixes the cart bug on his branch.
- 🧑‍💻 **Meera** changes the homepage on hers.

All three work at the same time, on the same project, without breaking each other's code. A branch is cheap: Git creates one in milliseconds, so make one for **every** task.

---

## 2. Working with branches, step by step

```bash
# See your branches (* = the one you're on)
git branch

# See all branches, including the ones on GitHub
git branch -a

# Create a new branch AND switch to it
git checkout -b feature/12-login-page
# (newer equivalent: git switch -c feature/12-login-page)

# Switch to an existing branch
git checkout dev
# (newer equivalent: git switch dev)

# Delete a branch that has been merged
git branch -d feature/12-login-page

# Rename the branch you're on
git branch -m feature/12-login-form
```

### Important: always create branches from an up-to-date `dev`

```bash
git checkout dev
git pull                               # get the latest
git checkout -b feature/12-login-page  # now branch off
```

If you branch from an old `dev`, you start with outdated code and get more conflicts later.

### What happens to my files when I switch branches?

Git swaps the files in your folder to match the branch. If you switch from your feature branch to `dev`, your new login page files **disappear from the folder**. Don't panic: they're safe in your branch. Switch back and they reappear.

> ⚠️ Git won't let you switch if you have uncommitted changes that would be overwritten. Commit them or [stash](#7-stash-parking-unfinished-work) them first.

---

## 3. Our branch model: main, dev and task branches

Every project uses the same model.

| Branch | What it holds | Deployed to | Who merges into it | Lives for |
|---|---|---|---|---|
| `main` | The **live** product. Must always work. | Live site (production) | **Only the manager** | Forever |
| `dev` | Reviewed work, combined and tested together | Staging (test) site | Lead intern or manager, through an approved PR | Forever |
| `feature/...`, `fix/...`, etc. | One task | Nowhere (your laptop) | You commit to it | Until its PR is merged |
| `hotfix/...` | An urgent fix for the live site | — | Manager only | Hours |

```mermaid
gitGraph
    commit id: "v1.0.0" tag: "v1.0.0"
    branch dev
    checkout dev
    commit id: "start sprint"
    branch feature/12-login-page
    checkout feature/12-login-page
    commit id: "login form"
    commit id: "validation"
    checkout dev
    branch fix/15-cart-total
    checkout fix/15-cart-total
    commit id: "round total"
    checkout dev
    merge fix/15-cart-total id: "PR #16"
    merge feature/12-login-page id: "PR #17"
    commit id: "tested on staging"
    checkout main
    merge dev id: "release" tag: "v1.1.0"
```

### How code travels to the live site

```mermaid
flowchart LR
    A["Your laptop<br/>feature/12-login-page"] -- "push + PR<br/>review + approve" --> B["dev<br/>staging site<br/>test.quickbite.com"]
    B -- "team tests it<br/>manager approves release" --> C["main<br/>live site<br/>quickbite.com"]
    C -. "tag v1.1.0" .-> T[(Release)]
```

**Why two long-lived branches?** `dev` is the safety buffer. Bugs are caught on the staging site, where only the team sees them, instead of on the live site, where customers do.

### Branch rules

1. **Never commit directly to `main` or `dev`.** GitHub blocks it (see [03 · Protected branches](03-github-collaboration.md#9-protected-branches-and-rulesets)).
2. **One branch per task.** Don't reuse an old branch for new work.
3. **Branch from the latest `dev`**, and open your PR back into `dev`.
4. **Delete your branch after it's merged.**
5. Naming rules are in [04 · Naming conventions](04-naming-conventions.md#3-branch-names).

---

## 4. How merging works

**Merging** takes the commits from one branch and combines them into another.

```bash
# Merge feature/12-login-page INTO dev
git checkout dev
git merge feature/12-login-page
```

> In our team you'll rarely run `git merge` into `dev` yourself. Merging happens on GitHub when a PR is approved. You will use merge to bring `dev` **into your branch** (see [section 6](#6-keeping-your-branch-up-to-date)).

### Two kinds of merge

**Fast-forward:** `dev` hasn't changed since you branched. Git just moves the `dev` pointer forward. No new commit is needed.

**Three-way merge:** both branches have new commits. Git combines them and creates a **merge commit** with two parents.

```mermaid
gitGraph
    commit id: "A"
    commit id: "B"
    branch feature
    checkout feature
    commit id: "C (yours)"
    checkout main
    commit id: "D (someone else's)"
    merge feature id: "M (merge commit)"
```

Git is clever: if you changed `login.js` and someone else changed `cart.js`, it combines them automatically. It even combines different parts of the **same file**. It only stops and asks you when **the same lines** were changed in both branches. That's a conflict.

---

## 5. Merge conflicts

### 5.1 Why conflicts happen

A conflict means **two branches changed the same lines of the same file**, and Git can't know which version is right. It's not an error and nothing is broken. Git is asking a human to decide.

**Real-life example:** two editors both rewrite the first sentence of the same article. The publisher can't print both, so someone has to pick one or blend them.

```mermaid
sequenceDiagram
    participant D as dev
    actor A as Asha
    actor R as Ravi
    A->>A: Branch from dev, change header text to "Order food fast"
    R->>R: Branch from dev, change header text to "Hungry? Order now"
    A->>D: PR merged ✅
    R->>D: PR: "This branch has conflicts" ⚠️
    R->>R: git pull origin dev → CONFLICT in header.html
    R->>R: Choose the final text, remove the markers, commit
    R->>D: PR merged ✅
```

### 5.2 What a conflict looks like

```text
$ git pull origin dev
Auto-merging src/header.html
CONFLICT (content): Merge conflict in src/header.html
Automatic merge failed; fix conflicts and then commit the result.
```

Inside `src/header.html`:

```html
<header>
<<<<<<< HEAD
  <h1>Hungry? Order now</h1>
=======
  <h1>Order food fast</h1>
>>>>>>> origin/dev
</header>
```

| Marker | Meaning |
|---|---|
| `<<<<<<< HEAD` | Start of **your** version (the branch you're on) |
| `=======` | Divider |
| `>>>>>>> origin/dev` | End of **the incoming** version (from `dev`) |

### 5.3 How to resolve a conflict, step by step

```mermaid
flowchart TD
    A[git pull origin dev] --> B{CONFLICT?}
    B -- No --> Z([Carry on working])
    B -- Yes --> C["git status<br/>see files marked 'both modified'"]
    C --> D[Open each file<br/>find the conflict markers]
    D --> E{Which version is right?}
    E -- "Mine" --> F1[Keep your lines]
    E -- "Theirs" --> F2[Keep the incoming lines]
    E -- "Both / a mix" --> F3[Combine them by hand]
    E -- "Not sure" --> F4[Ask the person who<br/>wrote the other version]
    F1 & F2 & F3 & F4 --> G[Delete ALL three marker lines]
    G --> H[Run the app and check it works]
    H --> I["git add the-file<br/>git commit"]
    I --> J[git push]
    J --> Z
```

1. **See which files conflict:** `git status` lists them under "both modified".
2. **Open each file.** In VS Code, you'll see coloured blocks with buttons: **Accept Current Change** (yours), **Accept Incoming Change** (theirs), **Accept Both Changes**, and **Compare Changes**.
3. **Decide the final content.** For the header example, Ravi and Asha agree on `Hungry? Order food fast`:

   ```html
   <header>
     <h1>Hungry? Order food fast</h1>
   </header>
   ```

4. **Make sure every `<<<<<<<`, `=======` and `>>>>>>>` line is gone.** Search the file for `<<<<` to check.
5. **Run the app** to confirm it still works.
6. **Stage and commit:**

   ```bash
   git add src/header.html
   git commit -m "chore: resolve merge conflict in header"
   git push
   ```

> 🆘 **Panic button:** if you're lost in the middle of a conflict, run `git merge --abort`. Everything goes back to how it was before the pull. Then ask your lead for help.

### 5.4 Conflict types you'll meet

| Type | Example | What to do |
|---|---|---|
| Same line edited | Both changed the page title | Pick one or combine |
| Edited vs deleted | You edited `old-banner.js`; someone deleted it | Ask: is the file still needed? Then `git rm` it or `git add` it |
| Both added the same file | Both created `utils/format.js` | Combine both versions into one |
| Lock file conflict | `package-lock.json` conflicts | Don't edit by hand. Accept `dev`'s version, then run `npm install` and commit the result |

### 5.5 How to avoid most conflicts

- ✅ `git pull origin dev` into your branch **every morning** and before you push.
- ✅ Keep tasks and PRs **small** (1–2 days). Long-lived branches drift further from `dev` and conflict more.
- ✅ Say in the standup if you're editing a **shared file** (the main layout, routes, global CSS).
- ✅ Don't reformat a whole file (e.g. changing indentation) in the same PR as a feature.
- ❌ Don't let a PR sit for a week unmerged.

---

## 6. Keeping your branch up to date

While you work on your branch, teammates merge their work into `dev`. Bring their changes into your branch regularly:

```bash
# On your feature branch
git pull origin dev
```

```mermaid
gitGraph
    commit id: "A"
    branch dev
    checkout dev
    commit id: "B"
    branch feature/12-login-page
    checkout feature/12-login-page
    commit id: "login form"
    checkout dev
    commit id: "Ravi's cart fix"
    commit id: "Meera's homepage"
    checkout feature/12-login-page
    merge dev id: "pull origin dev"
    commit id: "validation"
```

Now your branch has your work **and** the latest `dev`. Any conflicts appear on your laptop, where you can fix them calmly, instead of in the PR.

---

## 7. Stash: parking unfinished work

**Real-life example:** you're halfway through cooking when someone asks you to make a quick cup of tea. You put your pan aside (stash), make the tea, then bring the pan back (pop).

```bash
git stash                 # park your uncommitted changes
git checkout dev          # do something else
git pull
git checkout feature/12-login-page
git stash pop             # bring your changes back

git stash list            # see everything you've parked
git stash push -m "half-done validation"   # stash with a label
```

Don't leave things in the stash for days; it's easy to forget them. For anything longer, commit to your branch instead.

---

## 8. Hotfixes: urgent fixes to the live site

Sometimes the live site breaks and can't wait for the normal `dev` → `main` cycle. **Only the manager** (or someone they choose) does a hotfix:

```mermaid
gitGraph
    commit id: "v1.1.0" tag: "v1.1.0"
    branch dev
    checkout dev
    commit id: "new features in progress"
    checkout main
    branch hotfix/21-payment-crash
    checkout hotfix/21-payment-crash
    commit id: "fix payment crash"
    checkout main
    merge hotfix/21-payment-crash id: "v1.1.1" tag: "v1.1.1"
    checkout dev
    merge main id: "bring fix into dev"
```

1. Branch `hotfix/...` from `main` (not `dev`, because `dev` contains unreleased work).
2. Fix, PR into `main`, review, merge, deploy, tag.
3. **Merge `main` back into `dev`** so the fix isn't lost in the next release.

---

## 9. Merge vs rebase (for later)

You'll hear about `git rebase`. It moves your commits so they sit on top of the latest `dev`, giving a straight-line history. It's useful, but it **rewrites history** and can cause real damage on shared branches.

| | `git pull origin dev` (merge) | `git rebase dev` |
|---|---|---|
| History | Keeps everything, adds a merge commit | Straight line, rewritten commits |
| Safety | Safe for beginners | Needs care; never on shared branches |
| Our rule | **Use this** | Only after your lead shows you, from month 2 |

---

## 10. Real-life example: two features, one conflict

**Situation:** Asha is adding a "Track order" link to the navbar (issue #30). Meera is adding an "Offers" link to the navbar (issue #31). Both edit `navbar.html` on the same line.

```mermaid
sequenceDiagram
    actor A as Asha
    actor M as Meera
    participant G as GitHub (dev)
    A->>A: git checkout -b feature/30-track-order-link
    M->>M: git checkout -b feature/31-offers-link
    A->>A: Add Track order link, commit
    M->>M: Add Offers link, commit
    A->>G: Push, PR #32, approved, merged
    M->>G: Push, PR #33: "This branch has conflicts"
    M->>M: git pull origin dev
    Note over M: CONFLICT in navbar.html
    M->>M: Keep BOTH links, delete markers, test
    M->>M: git commit, git push
    G->>G: PR #33 approved, merged ✅
```

The resolved navbar keeps both links:

```html
<nav>
  <a href="/menu">Menu</a>
  <a href="/track">Track order</a>
  <a href="/offers">Offers</a>
</nav>
```

**Lesson:** a conflict usually means "two good changes touched the same place". The answer is often to keep both.

---

## 11. Practice exercises

**Exercise 2.1: Branch basics (20 min)**
1. In your `git-playground` repo, create `dev` from `main`: `git checkout -b dev`.
2. From `dev`, create `feature/1-add-hobbies`. Add `hobbies.md` and commit.
3. Switch to `dev`. Is `hobbies.md` there? Switch back. Is it there now? Explain why.
4. Merge your branch into `dev` and delete it.

**Exercise 2.2: Make your own conflict (20 min)**
1. From `dev`, create `feature/2-title-a` and change line 1 of `about-me.md`. Commit.
2. Switch to `dev`, create `feature/3-title-b`, change the **same line** differently. Commit.
3. Merge `feature/2-title-a` into `dev`, then try to merge `feature/3-title-b`.
4. Resolve the conflict, commit, and check `git log --oneline --graph`.

**Exercise 2.3: Pair conflict on GitHub (45 min)**
Done in the practice repo with a partner: see exercise P5 in [07 · Practice repo exercises](07-project-workflow-management.md#11-practice-repo-exercises).

**Exercise 2.4: Stash (10 min)**
Start editing a file, stash it, switch branches, switch back and `git stash pop`.

---

## 12. Check yourself

- [ ] Why do we make a new branch for every task?
- [ ] What are `main` and `dev` for, and who can merge into each?
- [ ] What causes a merge conflict? What do the three markers mean?
- [ ] What does `git merge --abort` do?
- [ ] How do you bring the latest `dev` into your branch?
- [ ] Why does a hotfix branch start from `main`?

---

**Previous:** [← 01 · Git fundamentals](01-git-fundamentals.md) · **Next:** [03 · GitHub and collaboration →](03-github-collaboration.md)
