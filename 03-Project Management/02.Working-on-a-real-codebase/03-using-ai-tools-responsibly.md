# 03 · Using AI Tools Responsibly

> **Course:** Working on a real codebase · [01 Reading code](01-reading-code-you-didnt-write.md) · [02 Debugging](02-debugging-step-by-step.md) · **03 Using AI tools**
>
> **When:** Week 2–3 · **You'll learn:** how to use AI coding assistants (chat assistants, editor autocomplete, coding agents) to learn and work faster, without shipping code you don't understand or leaking anything you shouldn't.
>
> Examples use **React** and **Node.js + Express**. The rules apply to every AI tool and every stack.

---

## Contents

1. [The one rule](#1-the-one-rule)
2. [What AI is good and bad at](#2-what-ai-is-good-and-bad-at)
3. [What you must never paste into an AI tool](#3-what-you-must-never-paste-into-an-ai-tool)
4. [The workflow: think, ask, understand, verify](#4-the-workflow-think-ask-understand-verify)
5. [Writing good prompts](#5-writing-good-prompts)
6. [Using AI to learn, not just to finish](#6-using-ai-to-learn-not-just-to-finish)
7. [Verifying AI output](#7-verifying-ai-output)
8. [AI and your pull requests](#8-ai-and-your-pull-requests)
9. [Real-life examples: when AI got it wrong](#9-real-life-examples-when-ai-got-it-wrong)
10. [Practice exercises](#10-practice-exercises)
11. [Check yourself](#11-check-yourself)

---

## 1. The one rule

> ## Never submit code you can't explain.

**Your name is on the commit and the PR.** If AI wrote it and it breaks the checkout, it's still your bug. "The AI wrote it" isn't an answer in a code review.

**Real-life comparison: a calculator in a maths exam.** A calculator makes you faster, but only if you know which sum to type and can tell when an answer looks wrong. If you can't do the maths at all, a calculator just helps you get wrong answers faster.

### The explain test

Before you commit any AI-written code, you must be able to answer, without the AI:

- [ ] What does each line do?
- [ ] Why is it written this way and not another way?
- [ ] What happens with empty, wrong or unexpected input?
- [ ] What else in the codebase does this change affect?

If you can't, you're not done. Ask the AI to explain, read the docs, or ask your lead.

---

## 2. What AI is good and bad at

| ✅ Good at | ⚠️ Bad at |
|---|---|
| Explaining code, errors and concepts in plain words | Knowing **your** project's rules, structure and business logic |
| Boilerplate: forms, test scaffolds, repetitive code | Being right every time: it sounds confident when it's wrong |
| Suggesting several approaches to compare | Recent library versions; it may suggest outdated APIs |
| Turning an error message into a checklist of likely causes | Security: it often writes code that works but isn't safe |
| Writing a first draft of tests, docs or regex | Knowing what the client actually wants |
| Reviewing your code for obvious mistakes | Keeping changes small; it often rewrites more than needed |

**Think of it as a fast, well-read new colleague who has never seen your project and sometimes makes things up.** Useful, but you check its work.

---

## 3. What you must never paste into an AI tool

Anything you paste may be stored by the AI provider, depending on the tool and its settings.

| ❌ Never paste | Why |
|---|---|
| `.env` contents, API keys, passwords, tokens | Treat as leaked ([Git course · secrets](../git-course/05-project-files-env-security.md#5-if-a-secret-leaks)) |
| Customer data: names, emails, phone numbers, addresses, orders | Privacy law and client trust |
| Database dumps or production logs with personal data | Same |
| Whole private repos or client code, **unless** the tool is approved by your manager | Client contracts may forbid it |

**Before you start:** ask your manager **which AI tools are approved** for this project, and follow that list. When you need to share an error or data shape, replace real values with fake ones:

```js
// ❌ { email: "priya.sharma@gmail.com", phone: "98xxxxxx21", token: "eyJhbGci..." }
// ✅ { email: "user@example.com", phone: "0000000000", token: "<token>" }
```

---

## 4. The workflow: think, ask, understand, verify

```mermaid
flowchart TD
    A["1. Understand the task yourself<br/>read the issue, trace the code (module 01)"] --> B["2. Try first<br/>at least 20–30 min in your first months"]
    B --> C["3. Ask the AI with context<br/>goal, code, constraints, what you tried"]
    C --> D["4. Read every line of the answer<br/>ask it to explain anything unclear"]
    D --> E{Can I explain it all?<br/>The explain test}
    E -- No --> F[Ask for explanation,<br/>read docs, or ask your lead]
    F --> D
    E -- Yes --> G["5. Adapt it to our code<br/>naming, patterns, folders"]
    G --> H["6. Verify<br/>run it, test edge cases, check security"]
    H --> I["7. Review your own diff<br/>remove anything unneeded"]
    I --> J["8. PR: say how AI helped"]
```

**Why "try first"?** In your first months, the struggle is how you learn. If AI solves every problem for you, in six months you'll be fast at prompting but unable to debug, review code, or pass a technical interview. Try, then use AI to check, unblock or explain.

---

## 5. Writing good prompts

A good prompt gives the same information you'd give a senior developer: **context, goal, code, constraints, what you tried.**

### Template

```text
Context: React 19 + Node/Express app. [What this part of the app does.]
Goal: [What I want to achieve, from the issue.]
Code: [The relevant function or component only, with secrets removed.]
Constraints: [Our patterns: e.g. API calls live in src/api/, we use fetch not axios.]
Tried: [What I did and what happened.]
Ask: [Explain / suggest / review. Keep the change minimal.]
```

### Bad vs good

| ❌ Vague prompt | ✅ Good prompt |
|---|---|
| "fix my cart" | "In `useCart.js` (below), `cart.items.map` throws *Cannot read properties of undefined* on first render. The cart loads from `GET /api/cart` in a `useEffect`. Why does this happen, and what's the smallest fix that keeps our pattern?" |
| "write a login page" | "Write a React login form component with email and password fields and client-side validation (required, valid email). It should call `authApi.login(email, password)` from `src/api/authApi.js` and show the error message the API returns. Use our existing `<Button>` and `<Input>` components. Don't add new libraries." |
| "make this better" | "Review this Express controller for bugs, missing error handling and security issues. List problems first; don't rewrite the whole file." |

**Tips**

- **Ask for the smallest change.** Say "keep the change minimal" and "don't rename or reformat other code".
- **Ask for explanations with the code:** "explain each change".
- **One task per conversation.** Start fresh when switching tasks.
- **Push back:** "Are you sure that method exists in React Router 7? Show me where it's documented."

---

## 6. Using AI to learn, not just to finish

These prompts make you a better developer instead of just a faster one.

| Goal | Prompt |
|---|---|
| Understand code | "Explain this function line by line, like I'm new to React. What are its inputs, output and side effects?" |
| Understand an error | "Explain this error and stack trace. List the 3 most likely causes in order, and how to check each one. Don't fix it yet." |
| Learn a concept | "Explain `useEffect` dependency arrays with 3 small examples, including a common mistake." |
| Check your own solution | "Here's my fix. What edge cases or bugs am I missing? Don't rewrite it." |
| Compare options | "Give me two ways to store the cart (React context vs server only), with pros and cons for a small team." |
| Quiz yourself | "Ask me 5 questions to check I understand JWT authentication. Wait for my answers." |
| Make a diagram | "Draw a Mermaid sequence diagram of what happens when this route is called." (Then check it against the code.) |

**Real-life comparison: a driving instructor vs a taxi.** A taxi gets you there today. An instructor teaches you to drive. In your first months, use AI as the instructor.

---

## 7. Verifying AI output

AI answers can look perfect and still be wrong. Check every answer against this list.

```mermaid
flowchart LR
    A[AI answer] --> B{Does it run?}
    B -- No --> X[Don't use it]
    B -- Yes --> C{Do the APIs and<br/>packages really exist?}
    C -- No --> X
    C -- Yes --> D{Safe?<br/>no secrets, no injection,<br/>auth checked}
    D -- No --> X
    D -- Yes --> E{Fits our code?<br/>patterns, naming,<br/>no extra changes}
    E -- No --> F[Adapt it]
    F --> G
    E -- Yes --> G{Edge cases tested?<br/>empty, wrong, huge input}
    G -- No --> H[Test them]
    H --> G
    G -- Yes --> OK([✅ Use it])
```

### Verification checklist

- [ ] **It runs** and does what the issue asks, on my machine.
- [ ] **Every function and package exists.** AI sometimes invents ("hallucinates") methods or npm packages. Check the official docs and npmjs.com. Never `npm install` a package you haven't checked: fake package names are a known attack.
- [ ] **No security problems:**
  - No hardcoded secrets
  - No SQL built by string concatenation (`"... WHERE id = " + id`); use parameterized queries
  - Backend routes check the user is logged in and allowed
  - User input is validated on the **backend**, not just in the form
- [ ] **Follows our patterns:** folders, naming, existing helpers and components.
- [ ] **No unrelated changes:** AI loves to rename, reformat and "improve" other code. Remove it.
- [ ] **Edge cases tested:** empty cart, logged-out user, network error, very long text.
- [ ] **I pass the explain test** ([section 1](#1-the-one-rule)).

### Red flags

| You see | Be suspicious because |
|---|---|
| A method you've never heard of | It may not exist, or may be from another library or version |
| `npm install some-package` for something small | Adds a dependency (and risk) for something a few lines could do |
| `try { … } catch (e) {}` with an empty catch | Hides errors instead of fixing them |
| `// @ts-ignore`, `eslint-disable`, `!important` | Silences a warning instead of fixing the cause |
| Changes to 10 files for a 1-file task | It's rewriting things you didn't ask for |
| Deleting or changing tests so they pass | The test was probably right |
| "This should work" with no explanation | It's guessing |

---

## 8. AI and your pull requests

- **Say how AI helped** in the PR description. It's not a confession; it tells the reviewer where to look harder.

  ```markdown
  ## Notes
  Used an AI assistant to draft the validation regex and the first version of the tests.
  I checked the regex against the cases in the tests and simplified the error handling.
  ```

- **Expect to be asked "explain line X".** Reviewers may ask you to walk through any part. If you can't, the PR goes back.
- **Review your own diff first** in the PR's **Files changed** tab. AI-assisted PRs are often bigger than they need to be.
- **Leads:** when reviewing, ask the author to explain one or two non-obvious parts. It takes two minutes and catches "copied without understanding" quickly.

### Team rules for AI

1. Use only the AI tools your manager has approved.
2. Never paste secrets or personal data.
3. Never submit code you can't explain.
4. Never `npm install` a package an AI suggested without checking it.
5. Don't let AI change tests to make them pass.
6. Mention AI help in your PR.
7. In your first month, try for 20–30 minutes before asking AI, and type the code yourself instead of pasting it.

---

## 9. Real-life examples: when AI got it wrong

### Example 1: The fix that hid the bug

Meera asked an AI to *"fix this error"*: `TypeError: Cannot read properties of null (reading 'expiresAt')` in `applyCoupon`.

AI's answer:

```js
const expired = coupon?.expiresAt < new Date();   // no more crash
```

The crash stopped. But with `coupon` being `null`, `undefined < date` is `false`, so **invalid coupons were treated as valid** and customers got discounts with any code.

The real cause (found with the [debugging method](02-debugging-step-by-step.md#1-the-debugging-mindset)): the query lowercased the code while the database stored it in uppercase. The correct fix was in the query, plus an explicit `if (!coupon) throw new AppError('Invalid coupon', 400)`.

**Lesson:** "make the error go away" isn't the same as "fix the bug". Ask the AI *why* the error happens, not just how to silence it.

### Example 2: The package that didn't exist

Ravi asked for a way to format Indian phone numbers. The AI suggested `npm install react-indian-phone-format`. The name looked plausible; it didn't exist on npm, or worse, could have been registered by an attacker. A few lines of code with a regex did the job.

**Lesson:** check every suggested package on npmjs.com (weekly downloads, last update, GitHub repo) and ask your lead before adding a dependency.

### Example 3: The 600-line PR

An intern asked an AI agent to "add a sort dropdown to the menu page". The PR changed 14 files: it renamed components, switched the CSS approach and reformatted everything. The reviewer couldn't find the actual change, and it conflicted with three other PRs.

**Lesson:** ask for minimal changes, and remove everything unrelated to your issue before you push.

---

## 10. Practice exercises

**Exercise 1: Explain, don't fix (20 min)**
Take a function from your project that you don't fully understand. Ask an AI to explain it line by line. Then close the AI and explain it to your partner in your own words. Check anything you're unsure about in the code.

**Exercise 2: Spot the AI mistakes (30 min)**
Your lead gives you an AI-written snippet with planted problems (a made-up method, a SQL string concatenation, an empty `catch`, an extra unrelated change). Find all of them using the [checklist in section 7](#verification-checklist).

**Exercise 3: Prompt upgrade (20 min)**
Rewrite these three vague prompts using the [template in section 5](#5-writing-good-prompts): "fix login", "make the cart faster", "write tests". Compare the AI's answers to the vague and good versions.

**Exercise 4: The explain test in review (30 min, pairs)**
Each of you opens a small PR where AI helped. Your partner picks any 3 lines and asks you to explain them. Swap.

**Exercise 5: Learn mode (15 min)**
Use the "quiz yourself" prompt from [section 6](#6-using-ai-to-learn-not-just-to-finish) on a topic from your current task. Note what you got wrong and read up on it.

---

## 11. Check yourself

- [ ] What's the one rule, and what are the 4 questions of the explain test?
- [ ] Name four things you must never paste into an AI tool.
- [ ] What goes into a good prompt?
- [ ] Name four red flags in AI-written code.
- [ ] Why is "make the error go away" a dangerous prompt?
- [ ] What should your PR description say when AI helped?

---

**Previous:** [← 02 · Debugging](02-debugging-step-by-step.md) · **Back to:** [Git & GitHub course](../git-course/README.md)
