# 01 · Git Fundamentals

> **Course:** [Home](README.md) · **01 Git fundamentals** · [02 Branching](02-branching-merging-conflicts.md) · [03 GitHub](03-github-collaboration.md) · [04 Naming](04-naming-conventions.md) · [05 Project files](05-project-files-env-security.md) · [06 Actions](06-github-actions-automation.md) · [07 Project workflow](07-project-workflow-management.md)
>
> **Time:** Day 1 (about 4 hours) · **You'll learn:** what Git is, why every company uses it, how to set it up, and the commands to save and share your work.

---

## Contents

1. [What problem does Git solve?](#1-what-problem-does-git-solve)
2. [What is Git? What is GitHub?](#2-what-is-git-what-is-github)
3. [Key words in plain language](#3-key-words-in-plain-language)
4. [Install and set up Git](#4-install-and-set-up-git)
5. [How Git thinks: the three areas](#5-how-git-thinks-the-three-areas)
6. [Your first repository, step by step](#6-your-first-repository-step-by-step)
7. [The commands you'll use every day](#7-the-commands-youll-use-every-day)
8. [Reading history](#8-reading-history)
9. [Undoing things safely](#9-undoing-things-safely)
10. [Real-life example: a day on QuickBite](#10-real-life-example-a-day-on-quickbite)
11. [Practice exercises](#11-practice-exercises)
12. [Check yourself](#12-check-yourself)

> **Our example project:** throughout this course we follow a team building **QuickBite**, a food-ordering website. The team is Asha (lead intern), Ravi and Meera, plus their manager.

---

## 1. What problem does Git solve?

Imagine three interns building a website **without** Git:

```text
website-final.zip
website-final-v2.zip
website-final-v2-ravi-changes.zip
website-final-REALLY-final.zip
website-final-REALLY-final-meera-fixed.zip   ← which one is the real one?
```

Things that go wrong:

- **Lost work:** Ravi copies his folder over Meera's, and her whole day of work disappears.
- **No history:** the site breaks on Friday. What changed since Wednesday? Nobody knows.
- **No safety net:** you can't go back to "the version that worked yesterday".
- **No review:** anyone's half-finished code can reach the live site.

### Real-life comparison

| Without Git | With Git |
|---|---|
| Emailing Word files back and forth with "v2_final" names | Google Docs: one shared document with full **version history** |
| A video game with no saves: one mistake and you start over | A game with **save points** you can go back to at any time |
| Everyone writing in the same notebook at once | Everyone writes on their **own copy**, and changes are combined carefully |

**Git gives you:**

- ✅ A full **history** of every change: who made it, when, and why
- ✅ **Save points** (commits) you can return to
- ✅ **Parallel work** on separate branches, so people don't overwrite each other
- ✅ **Review** before anything reaches the live product

---

## 2. What is Git? What is GitHub?

People mix these up all the time. They're different things.

| | **Git** | **GitHub** |
|---|---|---|
| What it is | A **tool** (program) installed on your computer | A **website** that hosts Git repositories online |
| What it does | Tracks changes to files and keeps history | Stores the team's shared copy, plus pull requests, reviews, issues, boards and automation |
| Works offline? | Yes | No, it's online |
| Real-life comparison | Your **camera**, which takes the photos | **Google Photos**, where everyone shares and comments on them |
| Alternatives | (Git is the standard) | GitLab, Bitbucket, Azure DevOps |

```mermaid
flowchart LR
    subgraph PC1["Asha's laptop"]
        A1[Git]
    end
    subgraph PC2["Ravi's laptop"]
        A2[Git]
    end
    subgraph PC3["Meera's laptop"]
        A3[Git]
    end
    GH[("GitHub<br/>the team's shared copy<br/>+ PRs, reviews, issues, boards")]
    A1 <-- "push / pull" --> GH
    A2 <-- "push / pull" --> GH
    A3 <-- "push / pull" --> GH
```

Everyone has the **full project and its full history** on their own laptop. GitHub is the meeting point where everyone shares their work.

---

## 3. Key words in plain language

| Word | Meaning | Real-life comparison |
|---|---|---|
| **Repository (repo)** | A project folder that Git tracks, including its whole history | A project binder with every draft kept inside |
| **Commit** | A saved snapshot of your changes, with a message | A save point in a game, with a note "beat level 3" |
| **Branch** | A separate line of work | A photocopy of the recipe book where you test a new recipe without spoiling the original |
| **`main`** | The main branch, holding the working, live product | The official, published recipe book |
| **Clone** | Download a repo from GitHub to your computer | Photocopying the whole binder to take home |
| **Push** | Upload your commits to GitHub | Handing your pages back to the shared binder |
| **Pull** | Download the newest commits from GitHub | Collecting the latest pages others added |
| **Remote / `origin`** | The copy of the repo on GitHub (`origin` is its usual name) | The master binder at the office |
| **Staging area** | The list of changes you've picked for your next commit | Items in your shopping cart before you pay |
| **Merge** | Combining one branch into another | Copying the tested recipe into the official book |
| **Pull request (PR)** | A request on GitHub: "please review my branch and merge it" | Asking the head chef to taste the dish before it goes on the menu |
| **Conflict** | Two people changed the same lines; a human has to choose | Two editors rewrote the same paragraph differently |
| **HEAD** | "Where you are right now", usually the latest commit of your current branch | The "you are here" pin on a map |

---

## 4. Install and set up Git

Do this **once** per computer.

### Step 1: Install Git

| System | How |
|---|---|
| **Windows** | Download from <https://git-scm.com/download/win>, run it, and keep the default options. You'll get **Git Bash**, a terminal for Git commands. |
| **macOS** | Open Terminal and run `git --version`. If Git isn't installed, macOS offers to install it. |
| **Linux (Ubuntu/Debian)** | `sudo apt update && sudo apt install git` |

Check it worked:

```bash
git --version
# git version 2.x.x
```

### Step 2: Tell Git who you are

Every commit is stamped with your name and email. Use the **same email as your GitHub account**.

```bash
git config --global user.name "Asha Patel"
git config --global user.email "asha@example.com"
git config --global init.defaultBranch main
git config --global pull.rebase false
git config --global core.editor "code --wait"   # use VS Code to write messages
```

Check your settings:

```bash
git config --global --list
```

### Step 3: Install VS Code

Download from <https://code.visualstudio.com>. It shows changed files, branches and conflicts visually, which helps a lot in your first weeks. Open the **Source Control** panel (the branch icon on the left) to see your changes.

### Step 4: Connect to GitHub

Covered in [03 · GitHub and collaboration](03-github-collaboration.md#2-set-up-your-github-account). For now, Git works fully offline.

---

## 5. How Git thinks: the three areas

This is **the most important idea in Git**. Once you understand it, most Git confusion goes away.

```mermaid
flowchart LR
    W["📝 Working directory<br/>files you're editing<br/>(not saved in Git yet)"]
    S["📋 Staging area<br/>changes picked for<br/>the next commit"]
    R["📦 Local repository<br/>saved commits<br/>(history)"]
    G["☁️ GitHub<br/>(remote)<br/>shared with the team"]
    W -- "git add" --> S
    S -- "git commit" --> R
    R -- "git push" --> G
    G -- "git pull" --> W
```

### Real-life example: posting a parcel

| Git step | Parcel step |
|---|---|
| Edit files (working directory) | Gather items on your desk |
| `git add` (staging area) | Put the items you want **into the box** |
| `git commit` (local repository) | **Seal the box** and write a label on it |
| `git push` (GitHub) | **Send the box** to the office |

Why have a staging area at all? Because you might change 5 files but only want to save 2 of them as one logical change. Staging lets you choose.

### File states

Every file is in one of these states, and `git status` tells you which:

```mermaid
stateDiagram-v2
    [*] --> Untracked: create a new file
    Untracked --> Staged: git add
    Unmodified --> Modified: edit the file
    Modified --> Staged: git add
    Staged --> Unmodified: git commit
    Modified --> Unmodified: git restore (discard changes)
```

| State | What `git status` shows | Meaning |
|---|---|---|
| **Untracked** | red, under "Untracked files" | New file Git has never seen |
| **Modified** | red, under "Changes not staged" | Tracked file you've changed |
| **Staged** | green, under "Changes to be committed" | Will go into the next commit |
| **Unmodified** | not shown | Same as the last commit |

---

## 6. Your first repository, step by step

Follow along in a terminal.

### Step 1: Create a project folder and start tracking it

```bash
mkdir my-first-repo
cd my-first-repo
git init
```

`git init` creates a hidden `.git` folder. **That folder is the repository**: it holds all the history. Never edit or delete it by hand.

### Step 2: Create a file and check the status

```bash
echo "# My First Repo" > README.md
git status
```

```text
On branch main
Untracked files:
        README.md          ← red: Git sees it, but isn't tracking it yet
```

### Step 3: Stage it

```bash
git add README.md
git status
```

```text
Changes to be committed:
        new file:   README.md     ← green: staged
```

### Step 4: Commit it

```bash
git commit -m "docs: add README"
```

```text
[main (root-commit) a1b2c3d] docs: add README
 1 file changed, 1 insertion(+)
```

`a1b2c3d` is the **commit ID** (hash), a unique fingerprint for this save point.

### Step 5: Change it and commit again

```bash
echo "This is where I learn Git." >> README.md
git status          # README.md is modified (red)
git diff            # shows exactly which lines changed
git add README.md
git commit -m "docs: add description to README"
```

### Step 6: Look at the history

```bash
git log --oneline
```

```text
f4e5d6c (HEAD -> main) docs: add description to README
a1b2c3d docs: add README
```

🎉 You now have a repository with two save points. You can return to either at any time.

---

## 7. The commands you'll use every day

You only need these for your first month. Ignore everything else for now.

| # | Command | What it does | When |
|---|---|---|---|
| 1 | `git clone <url>` | Download a repo from GitHub | Once per project |
| 2 | `git status` | Show changed files and your current branch | **All the time.** When unsure, run it |
| 3 | `git checkout -b <name>` | Create a new branch and switch to it | At the start of each task |
| 4 | `git add <file>` / `git add .` | Stage changes (`.` means everything in this folder) | Before each commit |
| 5 | `git commit -m "msg"` | Save staged changes as a commit | After each small, finished step |
| 6 | `git pull` | Get the latest commits from GitHub | Start of day, before you push |
| 7 | `git push` | Send your commits to GitHub | When you want to share or open a PR |

Helpful extras that are always safe:

| Command | What it does |
|---|---|
| `git diff` | Show unstaged line-by-line changes |
| `git diff --staged` | Show what's staged for the next commit |
| `git log --oneline -10` | Show the last 10 commits |
| `git branch` | List your branches (`*` marks the current one) |
| `git checkout <branch>` | Switch to an existing branch |
| `git switch <branch>` | Newer, clearer way to switch branches |

> 🚫 **Don't use these yet without asking your lead:** `git push --force`, `git reset --hard`, `git rebase`, `git clean -fd`. They can delete work permanently.

### How often should I commit?

Commit every time you finish a **small, complete step**, for example "added the login form layout", then "added form validation". Think of it as saving a game after each level, not once at the end of the day.

| ✅ Good habit | ❌ Bad habit |
|---|---|
| 4–10 small commits a day, each with a clear message | 1 giant commit at 7 pm called "work" |
| Each commit leaves the app working | Committing code that doesn't run |

Commit message format is covered in [04 · Naming conventions](04-naming-conventions.md#4-commit-messages).

---

## 8. Reading history

```bash
git log                       # full history
git log --oneline             # one line per commit
git log --oneline --graph --all   # history as a tree, with all branches
git log -p README.md          # every change ever made to one file
git show a1b2c3d              # what one commit changed
git blame src/app.js          # who last changed each line (great for asking questions)
```

**Real-life use:** the QuickBite checkout page shows the wrong total. Ravi runs `git log -p src/cart.js`, sees that a commit two days ago changed the rounding, and knows exactly where to look.

---

## 9. Undoing things safely

```mermaid
flowchart TD
    Q{What do you want to undo?}
    Q --> A[Changes to a file<br/>I haven't staged]
    Q --> B[A file I staged<br/>by mistake]
    Q --> C[My last commit's message<br/>not pushed yet]
    Q --> D[A commit that's<br/>already pushed]
    Q --> E[I need to switch branches<br/>but I'm mid-work]
    A --> A1["git restore filename<br/>⚠️ the edits are lost"]
    B --> B1["git restore --staged filename<br/>(the edits stay)"]
    C --> C1["git commit --amend -m 'new message'"]
    D --> D1["git revert commit-id<br/>creates a new commit that undoes it"]
    E --> E1["git stash → switch → come back<br/>→ git stash pop"]
```

| Situation | Command | Safe? |
|---|---|---|
| Throw away edits to one file | `git restore <file>` | ⚠️ The edits are gone |
| Unstage a file (keep the edits) | `git restore --staged <file>` | ✅ |
| Fix the last commit's message (not pushed) | `git commit --amend -m "new message"` | ✅ |
| Add a forgotten file to the last commit (not pushed) | `git add <file>` then `git commit --amend --no-edit` | ✅ |
| Undo a commit that's already pushed | `git revert <commit-id>` | ✅ Adds a new "undo" commit; history stays intact |
| Park unfinished work for a while | `git stash`, later `git stash pop` | ✅ |

> **Golden rule:** never rewrite history that's already been pushed and shared (`--amend`, `reset`, `rebase` on pushed commits). Use `git revert` instead.

---

## 10. Real-life example: a day on QuickBite

Meera's task: *"Change the 'Order now' button colour to green."*

```mermaid
sequenceDiagram
    actor M as Meera
    participant L as Meera's laptop (Git)
    participant G as GitHub

    M->>L: git pull (get the team's latest work)
    M->>L: Edit button.css
    M->>L: git status → button.css modified
    M->>L: git diff → check the change
    M->>L: git add button.css
    M->>L: git commit -m "style(button): make order button green"
    M->>L: Edit button.css again (hover colour)
    M->>L: git add . && git commit -m "style(button): add hover colour"
    M->>G: git push
    Note over G: Ravi and Asha can now pull<br/>Meera's two commits
```

The next morning, the client says "the old colour was better". Because every step is saved, Meera can see exactly what changed and undo it with `git revert`, without touching anyone else's work.

---

## 11. Practice exercises

**Exercise 1.1: Your first repo (20 min)**
1. Create a folder `git-playground` and run `git init`.
2. Create `about-me.md` with your name. Stage and commit it.
3. Add your favourite food. Commit again.
4. Run `git log --oneline`. You should see two commits.

**Exercise 1.2: The three areas (15 min)**
1. Edit `about-me.md` and create a new file `hobbies.md`.
2. Run `git status`. Which file is untracked and which is modified?
3. Stage **only** `hobbies.md`, then run `git status` again. Explain to your partner what you see.
4. Commit it, then commit `about-me.md` separately.

**Exercise 1.3: Undo (15 min)**
1. Write some nonsense in `about-me.md`. Throw it away with `git restore`.
2. Stage a file, then unstage it with `git restore --staged`.
3. Make a commit with a typo in the message and fix it with `--amend`.

**Exercise 1.4: Detective (10 min)**
Run `git log -p about-me.md` and explain each change to your partner.

---

## 12. Check yourself

You're ready for the next module when you can answer these without looking:

- [ ] What's the difference between Git and GitHub?
- [ ] What are the three areas, and which command moves changes between them?
- [ ] What does `git status` show, and when do you run it?
- [ ] What's a commit, and what makes a good one?
- [ ] How do you throw away changes to a file? How do you undo a pushed commit?

---

**Next:** [02 · Branching, merging and conflicts →](02-branching-merging-conflicts.md)
