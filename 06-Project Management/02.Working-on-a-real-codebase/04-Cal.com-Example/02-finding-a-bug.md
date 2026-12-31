# 04 · Cal.com — Part 2: Finding a Real Bug

> **Course:** Working on a real codebase · **04 Cal.com:** [Part 1: Understanding](01-understanding-the-codebase.md) · **Part 2** · [Part 3: Fixing it end to end](03-fixing-the-issue-end-to-end.md)
>
> **What this is:** how I found, confirmed and reported a real bug in Cal.com (commit `ae027bb`), step by step, with the actual code, commands and output.

---

## Contents

1. [Where bugs come from on a real project](#1-where-bugs-come-from-on-a-real-project)
2. [Step 1: Something looked wrong](#2-step-1-something-looked-wrong)
3. [Step 2: Read the function with the 5 questions](#3-step-2-read-the-function-with-the-5-questions)
4. [Step 3: Check the tests](#4-step-3-check-the-tests)
5. [Step 4: Find who uses it and who it hurts](#5-step-4-find-who-uses-it-and-who-it-hurts)
6. [Step 5: Reproduce it](#6-step-5-reproduce-it)
7. [Step 6: Write the bug report](#7-step-6-write-the-bug-report)
8. [The bug-hunting checklist](#8-the-bug-hunting-checklist)

---

## 1. Where bugs come from on a real project

| Source | How you'd normally get it |
|---|---|
| **The issue tracker** | Filter by labels like `🐛 bug` or `good first issue`. **Start here on a real job.** |
| Users and support | "My link preview looks broken" |
| Error monitoring | Sentry alerts with stack traces |
| Failing tests or CI | A red check on someone's PR |
| **Reading code** | You notice something odd while tracing a feature |

**Honest note:** the environment I worked in couldn't open GitHub's issue pages, so I found my bug the last way: **by reading code carefully while tracing a feature**. It's a skill you'll use every day, because most bugs you fix will be in code you're reading for another reason.

---

## 2. Step 1: Something looked wrong

While tracing the booking page in [Part 1](01-understanding-the-codebase.md#76-a-side-trip-that-led-to-my-bug), I opened `apps/web/app/_utils.tsx` and saw:

```ts
openGraph: {
  description: truncateOnWord(description, 158),
  …
},
```

`openGraph.description` is the text shown in **link previews** on WhatsApp, Slack, LinkedIn and so on. I pressed `F12` on `truncateOnWord` and landed in `packages/lib/text.ts`:

```ts
export const truncateOnWord = (text: string, maxLength: number, ellipsis = true) => {
  if (text.length <= maxLength) return text;

  // First split on maxLength chars
  let truncatedText = text.substring(0, 148);

  // Then split on the last space, this way we split on the last word,
  // which looks just a bit nicer.
  truncatedText = truncatedText.substring(0, Math.min(truncatedText.length, truncatedText.lastIndexOf(" ")));

  if (ellipsis) truncatedText += "...";

  return truncatedText;
};
```

Two things caught my eye:

1. 🚩 The comment says *"split on maxLength chars"*, but the code says `148`. The `maxLength` parameter is **never used** after the first line.
2. 🚩 `lastIndexOf(" ")` returns **-1** when there's no space. What happens then?

---

## 3. Step 2: Read the function with the 5 questions

From [module 01](../01-reading-code-you-didnt-write.md#6-reading-a-file-or-function):

| Question | Answer |
|---|---|
| **Name** | `truncateOnWord`: shorten text, ending on a whole word |
| **Inputs** | `text`, `maxLength`, `ellipsis` (add `...` or not) |
| **Output** | The shortened string |
| **Side effects** | None. It's a pure function, which makes it easy to test |
| **Callers** | Found in step 4 |

Then I "ran" it in my head for edge cases:

| Input | What the code does | Result | Expected |
|---|---|---|---|
| 200 chars of English, `maxLength` 158 | Cuts at **148**, then at the last space | ~147 chars + `...` | Up to 158 |
| Any text, `maxLength` 30 | Still cuts at **148** | Way over 30 | ≤ 30 |
| 200 chars of **Japanese** (no spaces) | `lastIndexOf(" ")` = **-1** → `Math.min(148, -1)` = -1 → `substring(0, -1)` = `""` | **`"..."`** | The first ~155 chars + `...` |

The last row is the real problem. **Languages like Japanese, Chinese and Thai don't put spaces between words.** For them, the function returns nothing but three dots.

---

## 4. Step 3: Check the tests

```bash
ls packages/lib/text*
# packages/lib/text.test.ts   packages/lib/text.ts
```

`text.test.ts` imports only `truncate`. **`truncateOnWord` had no tests at all.** Untested code is where bugs hide, and it means my fix should add tests.

---

## 5. Step 4: Find who uses it and who it hurts

```bash
grep -rn "truncateOnWord" --include=*.ts --include=*.tsx apps packages
```

```text
packages/lib/text.ts:7:          export const truncateOnWord = …
apps/web/app/_utils.tsx:43:      description: truncateOnWord(description, 158),
apps/web/app/_utils.tsx:101:     description: truncateOnWord(description, 158),
```

Two callers, both building page metadata. Then I followed **who passes the description in**:

```text
apps/web/app/(booking-page-wrapper)/[user]/page.tsx
  → generateMeetingMetadata(meeting, () => profile.name, () => markdownStrippedBio, …)
      → _generateMetadataWithoutImage(…)
          → openGraph.description = truncateOnWord(description, 158)

apps/web/server/lib/[user]/getServerSideProps.ts:184
  const markdownStrippedBio = stripMarkdown(user?.bio || "");
```

So the **user's profile bio** becomes the link-preview description of their public page.

```mermaid
flowchart LR
    U["User writes a bio<br/>in Settings"] --> DB[(users.bio)]
    DB --> GSSP["getServerSideProps<br/>stripMarkdown(bio)"]
    GSSP --> PAGE["[user]/page.tsx<br/>generateMetadata"]
    PAGE --> MM["generateMeetingMetadata<br/>(_utils.tsx)"]
    MM --> T["truncateOnWord(bio, 158)<br/>🐛"]
    T --> OG["og:description<br/>meta tag"]
    OG --> PREVIEW["Link preview on<br/>WhatsApp / Slack / LinkedIn"]
```

**Who it hurts:** anyone whose bio is longer than 158 characters and written without spaces. When they share their booking link, the preview shows `...` instead of their introduction. Event type pages (`[user]/[type]/page.tsx`) go through the same function too.

**How serious:** low risk (nothing breaks, no data is lost), but visible to real users and their customers. A good first fix: small, safe and easy to test.

---

## 6. Step 5: Reproduce it

I couldn't run the full app (no Docker, see [Part 1](01-understanding-the-codebase.md#what-i-did-not-run-and-why)), so I reproduced it at the function level, which is the most precise level anyway.

### 6.1 A quick script

```ts
// /tmp/demo/run.mts  (a throwaway script, not committed)
import { truncateOnWord } from "./text_before.ts";   // a copy of the original file

const jp = "東京在住のプロダクトデザイナーです。スタートアップの新規事業立ち上げやUXリサーチを支援しています。".repeat(4);
const en = "Product designer in Tokyo. I help startups launch new products, run UX research and design onboarding flows. Book a 30 minute intro call to talk about your roadmap and hiring.";

console.log(jp.length, JSON.stringify(truncateOnWord(jp, 158)));
console.log(en.length, truncateOnWord(en, 158).length);
```

```bash
node --experimental-strip-types run.mts
```

Output:

```text
200 "..."
175 147
```

✅ **Confirmed:** a 200-character Japanese bio becomes `"..."`, and English text is cut at 147 characters even though 158 were allowed.

### 6.2 Failing tests

Then I turned the reproduction into **tests that fail** (on a new branch, see [Part 3](03-fixing-the-issue-end-to-end.md)). A failing test is the best possible bug report: anyone can run it and see the bug.

```bash
TZ=UTC yarn vitest run packages/lib/text.test.ts
```

```text
× should respect the max length passed in
× should not add the ellipsis when ellipsis is false
× should cut mid-word when the text has no spaces, instead of returning only the ellipsis

AssertionError: expected '...' to deeply equal '日本語の自己紹介日本語の自己紹介…'
Expected: "日本語の自己紹介日本語の自己紹介…..."
Received: "..."

Tests  3 failed | 4 passed (7)
```

---

## 7. Step 6: Write the bug report

On a real project, write this as a GitHub issue **before** fixing, or put it in the PR if the fix is tiny. This is what I'd post (I didn't post it: this was a training exercise, and we don't post on other projects' trackers without a reason).

```markdown
**Title:** Link preview shows only "..." for long bios without spaces (e.g. Japanese)

## What happens
`truncateOnWord` (packages/lib/text.ts) builds the og:description for profile and
event-type pages. For text longer than the limit that contains no spaces, it returns
just "...". It also ignores its `maxLength` argument and always cuts at 148 characters.

## Steps to reproduce
1. Set a profile bio of 200 Japanese characters with no spaces.
2. Open the public page `/<username>` and view the og:description meta tag
   (or paste the link into Slack).
3. The description is "...".

Function-level reproduction:
truncateOnWord("あ".repeat(200), 158)  // → "..."

## Expected
The first ~155 characters followed by "...".

## Cause
`lastIndexOf(" ")` returns -1 when there is no space, and `substring(0, -1)` is "".
The hardcoded 148 means `maxLength` is never used.

## Environment
Commit ae027bb · found by reading code, confirmed with a unit test.
```

---

## 8. The bug-hunting checklist

What I did, as a checklist you can reuse:

```mermaid
flowchart TD
    A["🚩 Something looks odd<br/>(unused parameter, magic number,<br/>-1 not handled)"] --> B["Read it with the 5 questions"]
    B --> C["Run edge cases in your head:<br/>empty, very long, no spaces,<br/>other languages, negative, null"]
    C --> D["Check for tests<br/>(none = risk)"]
    D --> E["grep for callers,<br/>trace who is affected"]
    E --> F["Reproduce: script,<br/>then failing test"]
    F --> G["Write the bug report:<br/>what, steps, expected, cause"]
```

**Red flags worth a closer look**

- A parameter that's accepted but never used
- A magic number (`148`) next to a comment that says something else
- `indexOf` / `lastIndexOf` / `find` results used without checking for "not found" (`-1` / `undefined`)
- Text handling that assumes English (spaces between words, A–Z only, left-to-right)
- Functions with no tests

---

**Previous:** [← Part 1: Understanding](01-understanding-the-codebase.md) · **Next:** [Part 3: Fixing it end to end →](03-fixing-the-issue-end-to-end.md)
