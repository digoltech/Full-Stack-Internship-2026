# 04 · Cal.com — Part 3: Fixing the Issue End to End

> **Course:** Working on a real codebase · **04 Cal.com:** [Part 1: Understanding](01-understanding-the-codebase.md) · [Part 2: Finding a bug](02-finding-a-bug.md) · **Part 3**
>
> **What this is:** the complete process I followed to fix the bug from [Part 2](02-finding-a-bug.md): branch, failing tests, fix, checks, self-review, commit and PR description. Every command and result is real.
>
> **The finished fix:** [fix-truncate-on-word.patch](fix-truncate-on-word.patch) (apply it with `git am` on commit `ae027bb` to see it yourself).

---

## Contents

1. [The plan](#1-the-plan)
2. [Step 1: Create a branch](#2-step-1-create-a-branch)
3. [Step 2: Write failing tests first](#3-step-2-write-failing-tests-first)
4. [Step 3: Fix the code](#4-step-3-fix-the-code)
5. [Step 4: Run the checks the project asks for](#5-step-4-run-the-checks-the-project-asks-for)
6. [Step 5: Review your own diff](#6-step-5-review-your-own-diff)
7. [Step 6: Commit](#7-step-6-commit)
8. [Step 7: The pull request description](#8-step-7-the-pull-request-description)
9. [What I deliberately did not do](#9-what-i-deliberately-did-not-do)
10. [Lessons](#10-lessons)

---

## 1. The plan

```mermaid
flowchart LR
    A[Branch from main] --> B[Failing tests<br/>reproduce the bug]
    B --> C[Smallest fix]
    C --> D[Tests pass]
    D --> E[Lint + type check<br/>+ related tests]
    E --> F[Review own diff]
    F --> G[Commit with<br/>project's format]
    G --> H[PR description:<br/>what, why, how tested]
```

**Rule I set myself:** change only `packages/lib/text.ts` and its test file. The two callers in `_utils.tsx` already pass the right value (`158`); once the function respects it, they're fixed for free.

---

## 2. Step 1: Create a branch

Cal.com uses conventional commit types, so I named the branch the same way:

```bash
git checkout -b fix/truncate-on-word-max-length
```

(No issue number, because I didn't open an issue; see [section 9](#9-what-i-deliberately-did-not-do). In our team, it would be `fix/57-truncate-on-word-max-length`.)

---

## 3. Step 2: Write failing tests first

I added a `describe` block to the existing `packages/lib/text.test.ts`, **next to the tests for the similar `truncate` function, in the same style**:

```ts
describe("fn: truncateOnWord", () => {
  it("should return the original text when it is not longer than the max length", () => {
    expect(truncateOnWord("Book a call with me", 50)).toEqual("Book a call with me");
  });

  it("should respect the max length passed in", () => {
    const text = "Book a 30 minute intro call with me to talk about your product roadmap";
    const result = truncateOnWord(text, 30);

    expect(result).toEqual("Book a 30 minute intro call...");
    expect(result.length).toBeLessThanOrEqual(30);
  });

  it("should not add the ellipsis when ellipsis is false", () => {
    expect(truncateOnWord("Book a 30 minute intro call with me", 20, false)).toEqual("Book a 30 minute");
  });

  it("should cut mid-word when the text has no spaces, instead of returning only the ellipsis", () => {
    const text = "日本語の自己紹介".repeat(30);
    const result = truncateOnWord(text, 158);

    expect(result).toEqual(`${text.slice(0, 155)}...`);
  });
});
```

Each test covers one behaviour, with a name that says what should happen. Result **before** the fix: 3 of the 4 new tests fail (output in [Part 2, section 6.2](02-finding-a-bug.md#62-failing-tests)). The first one passes, which is correct: short text was never broken.

> **Why tests first?** It proves the tests actually catch the bug. A test written after the fix might pass for the wrong reason.

---

## 4. Step 3: Fix the code

### The diff

```diff
-export const truncateOnWord = (text: string, maxLength: number, ellipsis = true) => {
+export const truncateOnWord = (text: string, maxLength: number, ellipsis = true): string => {
   if (text.length <= maxLength) return text;

-  // First split on maxLength chars
-  let truncatedText = text.substring(0, 148);
+  let suffix = "";
+  if (ellipsis) suffix = "...";
+  const cutLength = maxLength - suffix.length;
+  // Searching from cutLength (not cutLength - 1) keeps a word that ends exactly at the limit.
+  const lastSpace = text.lastIndexOf(" ", cutLength);
+  // Text without spaces (e.g. Japanese or Chinese) has no word boundary, so cut it mid-word.
+  if (lastSpace <= 0) return `${text.slice(0, cutLength)}${suffix}`;

-  // Then split on the last space, this way we split on the last word,
-  // which looks just a bit nicer.
-  truncatedText = truncatedText.substring(0, Math.min(truncatedText.length, truncatedText.lastIndexOf(" ")));
-
-  if (ellipsis) truncatedText += "...";
-
-  return truncatedText;
+  return `${text.slice(0, lastSpace)}${suffix}`;
 };
```

### The decisions, and why

| Decision | Why |
|---|---|
| Use `maxLength` instead of `148` | That's the bug. The caller asks for 158; it should get up to 158 |
| Make the **whole result, including `...`**, fit in `maxLength` | Matches the existing `truncate` function in the same file, which also reserves 3 characters for `...` |
| `text.lastIndexOf(" ", cutLength)` | Searching from `cutLength` itself means if a word ends exactly at the limit (the next character is a space), we keep it. The test "Book a 30 minute intro call..." checks this |
| No space found → cut mid-word | Better a cut word than an empty preview. Covers Japanese, Chinese, Thai, and also a long URL |
| `if` instead of a ternary, explicit `: string` return type | Cal.com's Biome config flags ternaries and missing return types (see step 4). My first version used a ternary; I rewrote it so I didn't add new warnings |
| Comments explain **why**, not what | Cal.com's `AGENTS.md` rule |
| Don't touch `truncate` | It has its own small quirk, but its tests define that behaviour as intended. Out of scope for this fix |

### Result

```bash
TZ=UTC yarn vitest run packages/lib/text.test.ts
#  Tests  7 passed (7)
```

Before/after on real-looking input:

```text
                      BEFORE                                     AFTER
200-char Japanese bio "..."                                      first 155 chars + "..." (158 total)
175-char English bio  147 chars, ends "…intro call to talk..."   158 chars, ends "…talk about your..."
```

---

## 5. Step 4: Run the checks the project asks for

`AGENTS.md` lists: Biome lint, type check, and relevant tests.

### 5.1 Lint (Biome)

```bash
yarn biome check packages/lib/text.ts packages/lib/text.test.ts
```

| Finding | Before my change | After |
|---|---|---|
| `organizeImports` **error** in `text.test.ts` | ❌ already there | ✅ fixed with `biome check --write` (the file I was editing, so it's in scope) |
| `noTernary` / `useExplicitType` **infos** | 3 | 3 (I removed the ternary I'd added and added a return type) |

**Lesson:** compare lint output **before and after** your change, so you know which warnings are yours.

### 5.2 Type check

```bash
node_modules/.bin/tsc --noEmit -p packages/lib/tsconfig.json
```

This reported **69 errors**, which looked scary. So I checked them the same way:

```bash
git checkout HEAD~1 -- packages/lib/text.ts packages/lib/text.test.ts   # temporarily restore the originals
tsc …   # → 69 errors, exactly the same
git checkout HEAD -- packages/lib/text.ts packages/lib/text.test.ts    # back to my version
```

Same 69 errors without my change, none in `text.ts`. They come from generated files my partial setup didn't build (the app store generator). **Not caused by me**, and I'd mention that in the PR.

### 5.3 Related tests

```bash
TZ=UTC yarn vitest run packages/lib
# Test Files  45 passed (45)
#      Tests  443 passed | 1 skipped (444)
```

All the shared helper tests pass. I also re-checked that the only callers are the two lines in `_utils.tsx`, which pass `158` and don't depend on the old 148 behaviour.

---

## 6. Step 5: Review your own diff

```bash
git diff --stat
#  packages/lib/text.test.ts | 28 ++++++++++++++++++++++++++--
#  packages/lib/text.ts      | 19 +++++++++----------
#  2 files changed, 35 insertions(+), 12 deletions(-)
```

My self-review checklist:

- [x] Only the files I meant to change (2 files, 47 lines: well under their 500-line limit)
- [x] No debug code, no `console.log`
- [x] Tests cover the bug and the normal case
- [x] Follows the project's lint rules and comment style
- [x] I can explain every line ([module 03's explain test](../03-using-ai-tools-responsibly.md#the-explain-test))

---

## 7. Step 6: Commit

Cal.com uses conventional commits with a scope, like ours:

```text
fix(lib): respect maxLength in truncateOnWord and handle text without spaces

truncateOnWord ignored its maxLength argument (it always cut at 148
characters) and returned only "..." for text with no spaces, because
lastIndexOf(" ") returned -1. Profile and booking pages pass the bio or
event description through it for the og:description tag, so a bio
written in Japanese or Chinese produced a link preview of just "...".
```

```bash
git commit -am "fix(lib): respect maxLength in truncateOnWord and handle text without spaces" -m "…body…"
git log --oneline -1
# 522f437 fix(lib): respect maxLength in truncateOnWord and handle text without spaces
```

The **body explains the cause and the user impact**, not just the change.

---

## 8. Step 7: The pull request description

Cal.com asks for a summary at the top, `Fixes #…`, how it was tested, and **draft mode by default**. Here's what I'd write:

```markdown
## What does this PR do?
Fixes `truncateOnWord` so link previews (og:description) on profile and event-type pages
show the start of the text instead of "..." when the text has no spaces, and so the
function respects its `maxLength` argument.

Fixes #<issue number>

## Why
- The function always cut at 148 characters, ignoring `maxLength` (callers pass 158).
- For text with no spaces (Japanese, Chinese, Thai, long URLs), `lastIndexOf(" ")` is -1,
  so `substring(0, -1)` returned "" and the description became "...".

## Before / After
| Input | Before | After |
|---|---|---|
| 200-char Japanese bio | `...` | first 155 chars + `...` |
| 175-char English bio | 147 chars | 158 chars, ending on a whole word |

## How was this tested?
- Added 4 unit tests for `truncateOnWord` in `packages/lib/text.test.ts`
  (3 failed before the fix, all pass after).
- `TZ=UTC yarn vitest run packages/lib` → 45 files, 443 tests pass.
- `biome check` on both files: no new findings; fixed the import order in the test file.
- `tsc` on packages/lib: no errors in the changed files (69 pre-existing errors from
  generated files, identical before and after).

## Notes
`truncate` (same file) is unchanged; its tests define its current behaviour.
```

---

## 9. What I deliberately did not do

| Not done | Why |
|---|---|
| Open an issue or PR on Cal.com | This was a training exercise. We don't post on other people's projects without a real reason and permission. Also, their `CONTRIBUTING.md` says changes here no longer ship to cal.com itself |
| Push the branch | Same reason. The fix lives as a patch file next to this guide |
| Run the full app in a browser | No Docker in my environment (see [Part 1](01-understanding-the-codebase.md#6-step-5-install-and-run-what-you-can)). On a real PR, I'd also check the meta tag with the app running |
| Refactor `truncate` or the callers | Out of scope. One PR, one problem |

---

## 10. Lessons

- **Small, well-tested fixes are the best first contributions.** This one is 47 lines and easy to review.
- **Write the failing test first.** It's your proof, and your reviewer's.
- **Follow the project's own rules:** their commit format, lint config, comment style and PR template.
- **Compare before and after** for lint and type errors, so you only own what you caused.
- **Explain the user impact** in the commit and PR: "Japanese bios produce a preview of `...`" is far more convincing than "fix truncate".

---

**Previous:** [← Part 2: Finding a bug](02-finding-a-bug.md) · **Next:** [05 · Gumroad, Part 1 →](../05-gumroad/01-understanding-the-codebase.md)
