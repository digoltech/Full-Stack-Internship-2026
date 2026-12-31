# 05 · Gumroad — Part 3: Fixing the Issue End to End

> **Course:** Working on a real codebase · **05 Gumroad:** [Part 1: Understanding](01-understanding-the-codebase.md) · [Part 2: Finding a bug](02-finding-a-bug.md) · **Part 3**
>
> **What this is:** the complete process I followed to fix the bug from [Part 2](02-finding-a-bug.md): branch, failing tests, fix, checks, self-review, commit and PR description, all done Gumroad's way. Every command and result is real.
>
> **The finished fix:** [fix-price-input-leading-decimal.patch](fix-price-input-leading-decimal.patch) (apply it with `git am` on commit `cb7b7a24` to see it yourself).

---

## Contents

1. [The plan](#1-the-plan)
2. [Step 1: Read the project's contribution rules again](#2-step-1-read-the-projects-contribution-rules-again)
3. [Step 2: Create a branch](#3-step-2-create-a-branch)
4. [Step 3: Write failing tests first](#4-step-3-write-failing-tests-first)
5. [Step 4: Fix the code](#5-step-4-fix-the-code)
6. [Step 5: Run the checks](#6-step-5-run-the-checks)
7. [Step 6: Review your own diff](#7-step-6-review-your-own-diff)
8. [Step 7: Commit, Gumroad style](#8-step-7-commit-gumroad-style)
9. [Step 8: The pull request description](#9-step-8-the-pull-request-description)
10. [What I deliberately did not do](#10-what-i-deliberately-did-not-do)
11. [Cal.com vs Gumroad: what changed between the two fixes](#11-calcom-vs-gumroad-what-changed-between-the-two-fixes)
12. [Lessons](#12-lessons)

---

## 1. The plan

```mermaid
flowchart LR
    A[Re-read<br/>CONTRIBUTING.md] --> B[Branch]
    B --> C[Failing tests:<br/>helper + component]
    C --> D[Smallest fix<br/>in price.ts]
    D --> E[Targeted tests,<br/>full suite, tsc, eslint]
    E --> F[Review own diff]
    F --> G[Commit with<br/>AI provenance]
    G --> H[PR description:<br/>What, Why, Before/After,<br/>Test Results]
```

**Rule I set myself:** fix the problem where it starts. The bug is in `parseLocaleAwareCurrencyString` in `app/javascript/utils/price.ts`. `PriceInput` and the checkout form are fine; they just receive `null`. If the parser returns the right number, every screen that uses it is fixed at once.

---

## 2. Step 1: Read the project's contribution rules again

I read `CONTRIBUTING.md` in Part 1, but before changing code I went back to the parts about **pull requests and tests**. Gumroad's rules are stricter than most, and some of them change how you work, not just how you write the PR:

| Rule in `CONTRIBUTING.md` | What it meant for this fix |
|---|---|
| "Tests must fail when the fix is reverted" | I had to **prove** each new test fails on the old code. One of my drafts didn't (see [Part 2](02-finding-a-bug.md#a-surprise-worth-knowing)) |
| "Don't use 'should' in test descriptions" | Different from Cal.com, which uses "should…". Test names here say what happens: "parses an amount with no integer part" |
| Every PR needs a **video** and before/after evidence | I couldn't run the app (see [section 10](#10-what-i-deliberately-did-not-do)). A real PR would not be ready without it |
| A `Verification: verified @ <sha>` line in the PR | Proves the checks were run on the exact commit being reviewed |
| AI provenance trailers (`AI-Model`, `AI-Provider`, `AI-Prompt`) on every commit and at the end of the PR | Because AI helped, the commit has to say so |
| Commit messages are **plain sentences**, not `fix(scope):` | The opposite of Cal.com and of our own convention |

> **Lesson:** every project has its own rules. Our team uses Conventional Commits; Gumroad doesn't. When you work in someone else's repo, **their rules win**.

---

## 3. Step 2: Create a branch

```bash
git checkout -b fix/price-input-leading-decimal
```

Gumroad doesn't require a branch format, so I used ours: type, then a short description. (No issue number, because Gumroad takes bug reports by email rather than GitHub issues, and I didn't send one. In our team it would be `fix/63-price-input-leading-decimal`.)

---

## 4. Step 3: Write failing tests first

The bug lives in two layers, so I tested both.

**1. The helper**, in `app/javascript/utils/price.test.ts`, next to the existing `"$1.50"` test:

```ts
it("parses an amount with no integer part", () => {
  expect(parseUnitStringToPriceCents(".99", false)).toBe(99);
  expect(parseUnitStringToPriceCents("$.99", false)).toBe(99);
  expect(parseUnitStringToPriceCents(",50", false)).toBe(50);
});
```

**2. The real component**, in `app/javascript/components/PriceInput.test.tsx`, using the file's own `renderAmount` and `type` helpers so the test reads like its neighbours:

```tsx
it("reads an amount typed without a leading zero", () => {
  const { input, onChange, type } = renderAmount("usd");
  type(".99");

  expect(input.value).toBe("0.99");
  expect(onChange).toHaveBeenLastCalledWith(99);
});

it("reads a comma decimal typed without a leading zero", () => {
  const { input, onChange, type } = renderAmount("eur");
  type(",50");

  expect(input.value).toBe(",50");
  expect(onChange).toHaveBeenLastCalledWith(50);
});
```

Result **before** the fix, with all three tests in place:

```bash
npx vitest run app/javascript/utils/price.test.ts app/javascript/components/PriceInput.test.tsx
#  Test Files  2 failed (2)
#       Tests  3 failed | 36 passed (39)
```

All 3 new tests fail; the 36 existing ones pass. That's what we want: the tests catch the bug and nothing else is affected.

> **Why test both layers?** The helper test pins down the exact cause. The component test proves what the **user** sees is fixed. If someone later rewrites `PriceInput`, the component test still guards the behaviour.

---

## 5. Step 4: Fix the code

### The diff

```diff
   // Remove all non-numericals, period and comma
   let parsedCurrency = currencyString.replace(/[^0-9.,]/gu, "");
+  // ".99" and ",50" have no integer part, so the separator sits at index 0 and neither style below matches.
+  if (/^[.,]/u.test(parsedCurrency)) parsedCurrency = `0${parsedCurrency}`;
   const negativePrefix = /\s*-/u.exec(currencyString) ? "-" : "",
```

Two lines. That's the whole fix.

### How it works

```mermaid
flowchart TD
    A["User types .99"] --> B["Strip symbols: .99"]
    B --> C{"Starts with . or , ?"}
    C -- "yes (new)" --> D["Add a 0: 0.99"]
    C -- no --> E[Unchanged]
    D --> F["Existing US / Euro<br/>detection"]
    E --> F
    F --> G["99 cents"]
```

### The decisions, and why

| Decision | Why |
|---|---|
| Fix the parser, not `PriceInput` | The parser is where the wrong value comes from. Every caller gets the fix |
| Add a `0` instead of writing new detection rules | The existing code already handles `0.99` and `0,50` correctly. Making `.99` look like `0.99` reuses tested logic instead of adding a new path that could have its own bugs |
| Only when the string **starts** with `.` or `,` | Anything else goes through exactly the same code as before, so nothing that worked can break |
| The comment explains **why** the line exists | Someone reading `0${…}` later would wonder why. The comment tells them which case it handles |
| Same regex style as the line above (`/u` flag) | Gumroad's lint config wants the `u` flag; matching the surrounding code keeps the review easy |

### Checking the edge cases

A fix that's this small can still surprise you, so I ran a quick throwaway test with odd inputs (and deleted it afterwards):

| Input | Result (cents) | Is that right? |
|---|---|---|
| `.99` | 99 | ✅ the bug, fixed |
| `,50` | 50 | ✅ the bug, fixed |
| `.5` | 50 | ✅ |
| `.` alone | 0 | ✅ was `null`; 0 is reasonable for a half-typed value |
| `,500` | 50000 | ⚠️ read as "0,500" = 500, comma as thousands separator. That's how the parser already reads `0,500`, so it's existing behaviour, not something I introduced |
| `0.99`, `1,234.56`, `1.234,56` | 99, 123456, 123456 | ✅ unchanged |

> **Lesson:** when you find an odd case like `,500`, check whether **your change** caused it or the code already did that. Here it's existing behaviour. I'd mention it in the PR so the reviewer can decide, but not "fix" it in the same PR.

### Result

```bash
npx vitest run app/javascript/utils/price.test.ts app/javascript/components/PriceInput.test.tsx app/javascript/utils/currency
#  Test Files  3 passed (3)
#       Tests  53 passed (53)
```

---

## 6. Step 5: Run the checks

Gumroad's CI runs these on every PR, so I ran them myself first:

| Check | Command | Result |
|---|---|---|
| Related tests | `npx vitest run` on price, PriceInput and currency | **53 passed** |
| Full frontend suite | `npx vitest run` | **339 files, 4,050 tests passed** (after the `patch-package` setup step from [Part 1](01-understanding-the-codebase.md#my-first-full-test-run-3-failures-in-files-i-hadnt-touched)) |
| Type check | `npx tsc --noEmit` | exit code 0, no errors |
| Lint | `npx eslint` on the 3 changed files | exit code 0, no findings |
| Ruby specs (RSpec) | `bin/rspec` | **not run**: needs Ruby 3.4.12 and Docker services I didn't have. My change touches no Ruby code, but on a real PR, CI would run them |

```mermaid
flowchart LR
    A[53 related tests ✅] --> B[4,050 full suite ✅]
    B --> C[tsc ✅]
    C --> D[eslint ✅]
    D --> E[RSpec: not run<br/>no Ruby change]
```

> **Lesson:** say clearly what you **didn't** run, and why. "All checks pass" when you skipped one is how trust gets lost.

---

## 7. Step 6: Review your own diff

```bash
git diff --stat cb7b7a24
#  app/javascript/components/PriceInput.test.tsx | 16 ++++++++++++++++
#  app/javascript/utils/price.test.ts            |  6 ++++++
#  app/javascript/utils/price.ts                 |  2 ++
#  3 files changed, 24 insertions(+)
```

My self-review checklist:

- [x] 2 lines of code, 22 lines of tests. Gumroad asks for small PRs (around 100 lines); this is well under
- [x] No deletions, so no existing behaviour was removed
- [x] Every new test fails without the fix (checked by putting the old `price.ts` back and rerunning)
- [x] Test names don't use "should" (their rule)
- [x] No debug code or `console.log`; my edge-case test file is deleted (`git status` is clean)
- [x] I can explain every line ([module 03's explain test](../03-using-ai-tools-responsibly.md#the-explain-test))

---

## 8. Step 7: Commit, Gumroad style

Gumroad's history uses plain sentences, like `Terms 25.2: a Notice no longer obliges a written response…`. No `fix:` prefix. And because AI helped, the commit ends with **AI provenance trailers**:

```text
Fix PriceInput ignoring amounts typed without a leading zero

parseLocaleAwareCurrencyString returned null for ".99" and ",50":
both style checks require the separator index to be > 0, and a
separator-only string falls through to the final null branch. PriceInput
then reported null cents, so typing ".99" left the amount empty.
Prefixing a 0 when the string starts with a separator lets the existing
US/Euro detection handle it.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01XLt11p2wa7yNqi78Fd3xLp
AI-Model: claude-opus-5-5
AI-Provider: Anthropic
AI-Prompt: (summarised) Use Gumroad as a worked example for interns:
 understand the codebase, find a bug, and resolve it end to end,
 locally only.
```

```bash
git log --oneline -1
# a2fc7718 Fix PriceInput ignoring amounts typed without a leading zero
git log -1 --format='%(trailers:key=AI-Model)'
# AI-Model: claude-opus-5-5
```

Notes on this commit:

- **I forgot the provenance trailers the first time.** I only noticed while writing this guide and re-reading `CONTRIBUTING.md`, then fixed it with `git commit --amend` (fine, because the commit was never pushed). Checking the rules again before you finish catches this.
- The prompt is marked `(summarised)` because their rules allow that, and the continuation lines start with a space so git still reads them as trailers.
- `--amend` changes the commit's id. **Never amend a commit you've already pushed** to a shared branch.

---

## 9. Step 8: The pull request description

Gumroad wants **What / Why / Before-After / Test Results**, a Verification line, and the AI provenance block **last**. Here's what I'd write:

```markdown
## What
Typing a price without a leading zero (".99", or ",50" in euro format) into a price field
now gives 99 or 50 cents. Before, the field treated it as empty, so on a pay-what-you-want
product the buyer saw a "too low" error for a valid price.

## Why
`parseLocaleAwareCurrencyString` decides between US ("1,234.56") and euro ("1.234,56")
formats by the position of the last separator, and both checks require it to be after
index 0. A string that starts with the separator matched neither and returned null.

Prefixing a 0 ("0.99") reuses the existing, tested detection instead of adding a new
branch. Only strings that start with "." or "," take the new path.

Note for review: ",500" now parses as 500.00, the same as "0,500" already did (comma read
as a thousands separator). Happy to change that in a follow-up if you'd prefer.

## Before/After
<video: buyer types .99 into "Name a fair price" on a $0.99+ product, desktop + mobile,
light + dark. Before: "too low" error. After: accepted.>

## Test Results
- New: price.test.ts "parses an amount with no integer part"; PriceInput.test.tsx
  "reads an amount typed without a leading zero" and "reads a comma decimal typed
  without a leading zero". All 3 fail with the fix reverted.
- `npx vitest run` → 339 files, 4,050 tests pass
- `npx tsc --noEmit` → no errors
- `npx eslint` on the changed files → clean

Verification: verified @ a2fc7718 (ran: npx vitest run; saw: 339 files, 4050 tests passed)

AI-Model: claude-opus-5-5
AI-Provider: Anthropic
AI-Prompt: (summarised) Use Gumroad as a worked example for interns:
 understand the codebase, find a bug, and resolve it end to end,
 locally only.
```

> **The `<video…>` placeholder is honest:** I couldn't record it, and this PR is **not ready to submit** without it. Gumroad's own rule says a PR without media gets sent back.

---

## 10. What I deliberately did not do

| Not done | Why |
|---|---|
| Fork, push, open a PR or email Gumroad | This was a training exercise. We don't post on other people's projects without a real reason and permission. The fix lives as a patch file next to this guide |
| Record the before/after video | It needs the running app. Gumroad's Rails app needs Ruby 3.4.12, MySQL, Valkey, Elasticsearch and more through Docker; I had Ruby 3.3.6 and no Docker (see [Part 1](01-understanding-the-codebase.md#what-blocked-the-full-app)) |
| Run RSpec | Same reason. My change has no Ruby code |
| Change how `,500` is read | Existing behaviour, a separate decision. One PR, one problem |
| Touch `PriceInput` or the checkout code | They were right all along; they just got `null` from the parser |

If you do this for real on your own fork, these are the missing steps: boot the app, record the video, push the branch to **your fork**, open the PR there, and email Gumroad as their `CONTRIBUTING.md` says.

---

## 11. Cal.com vs Gumroad: what changed between the two fixes

| | [Cal.com fix](../04-calcom/03-fixing-the-issue-end-to-end.md) | Gumroad fix |
|---|---|---|
| Bug | Link preview shows "..." for Japanese bios | ".99" in a price field counts as empty |
| Found by | Reading a helper and asking "what if there are no spaces?" | Thinking about how real buyers type prices |
| Fix size | 2 files, 47 lines | 3 files, 24 lines |
| Commit style | `fix(lib): …` (Conventional Commits) | Plain sentence + AI provenance trailers |
| Test naming | "should …" | No "should" |
| PR needs | Summary, how tested, draft by default | What/Why/Before-After/Test Results, **video**, Verification line, AI provenance |
| Could I run the app? | No (needs Docker) | No (needs Docker + Ruby 3.4) |

**Same method, different rules.** The steps (understand, reproduce, test, fix, check, review, commit, describe) never change. The details always come from the project's own docs.

---

## 12. Lessons

- **Fix the cause, not the symptom.** Two lines in the parser fixed every price field in the app.
- **Reuse working code.** Turning `.99` into `0.99` let tested logic do the hard part.
- **Test with odd inputs after the fix too**, and check whether an odd result is yours or was already there.
- **Re-read the contribution rules before you finish.** I'd have missed the provenance trailers otherwise.
- **Be honest about what you didn't run.** A clear "not run, and here's why" is worth more than a vague "all good".

---

**Previous:** [← Part 2: Finding a bug](02-finding-a-bug.md) · **Back to the start:** [Course home: 01 Reading code you didn't write](../01-reading-code-you-didnt-write.md)
