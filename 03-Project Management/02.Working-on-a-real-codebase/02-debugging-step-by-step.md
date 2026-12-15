# 02 · Debugging Step by Step

> **Course:** Working on a real codebase · [01 Reading code](01-reading-code-you-didnt-write.md) · **02 Debugging** · [03 Using AI tools](03-using-ai-tools-responsibly.md)
>
> **When:** Week 2 · **You'll learn:** a repeatable method for finding bugs, how to read errors and stack traces, and how to use browser DevTools, logging and breakpoints.
>
> Examples use **React**, **Node.js + Express** and **PostgreSQL**, in **Chrome** and **VS Code**. The method works in any stack.

---

## Contents

1. [The debugging mindset](#1-the-debugging-mindset)
2. [Reproduce the bug first](#2-reproduce-the-bug-first)
3. [Reading error messages and stack traces](#3-reading-error-messages-and-stack-traces)
4. [Browser DevTools](#4-browser-devtools)
5. [Frontend, backend or data? Find the layer](#5-frontend-backend-or-data-find-the-layer)
6. [Logging](#6-logging)
7. [Breakpoints in VS Code and Chrome](#7-breakpoints-in-vs-code-and-chrome)
8. [Common bugs in JavaScript and React](#8-common-bugs-in-javascript-and-react)
9. [Asking for help with a bug](#9-asking-for-help-with-a-bug)
10. [After the fix](#10-after-the-fix)
11. [Real-life example: the wrong cart total](#11-real-life-example-the-wrong-cart-total)
12. [Practice exercises](#12-practice-exercises)
13. [Check yourself](#13-check-yourself)

---

## 1. The debugging mindset

Debugging isn't guessing and changing random lines until it works. It's **detective work**: collect evidence, form a theory, test it.

**Real-life comparison: a doctor.** A good doctor doesn't prescribe medicine the moment you say "I feel ill". They ask questions, check symptoms, run tests, narrow it down, and only then treat the cause, not the symptom.

```mermaid
flowchart TD
    A["1. Reproduce<br/>make it happen on purpose"] --> B["2. Read the evidence<br/>error message, stack trace, Network tab"]
    B --> C["3. Find the layer<br/>frontend, backend or data?"]
    C --> D["4. Form a theory<br/>'I think X is undefined because…'"]
    D --> E["5. Test the theory<br/>log or breakpoint"]
    E --> F{Theory right?}
    F -- No --> D
    F -- Yes --> G["6. Fix the cause<br/>(not the symptom)"]
    G --> H["7. Verify<br/>bug gone, nothing else broken"]
    H --> I["8. Prevent<br/>test + clear PR"]
```

**Rules**

- **Change one thing at a time.** If you change five things and it works, you don't know which one fixed it.
- **Trust evidence, not assumptions.** "That function definitely returns a number" is a theory until you log it.
- **Read the error message.** Most of the time, it tells you exactly what's wrong and where.

---

## 2. Reproduce the bug first

You can't fix what you can't see. Before touching code, write down the exact steps:

```text
Bug #57: Cart total shows too many decimals

Steps:
1. Log in as test@quickbite.dev
2. Add 3 × Veg Burger (₹6.67)
3. Open /cart

Expected: Total ₹20.01
Actual:   Total ₹20.009999999999998
Happens:  every time · Chrome and Safari · staging and local
```

| Question | Why it matters |
|---|---|
| Does it happen **every time**? | "Sometimes" bugs often involve timing or caching |
| Only for **some users or data**? | Points to the data, not the code |
| Only in one **browser or device**? | Points to CSS or browser features |
| Locally, on staging, on live? | Points to config or `.env` differences |
| **When did it start?** | Check `git log` for changes around that time |

---

## 3. Reading error messages and stack traces

### 3.1 Anatomy of an error

```text
TypeError: Cannot read properties of undefined (reading 'map')
    at CartList (CartList.jsx:12:22)
    at renderWithHooks (react-dom.development.js:15486:18)
    at mountIndeterminateComponent (react-dom.development.js:20103:13)
    at CartPage (CartPage.jsx:30:7)
```

| Part | Meaning |
|---|---|
| `TypeError` | The **kind** of error |
| `Cannot read properties of undefined (reading 'map')` | **What** happened: you called `.map` on something that's `undefined` |
| `at CartList (CartList.jsx:12:22)` | **Where**: file `CartList.jsx`, line 12, column 22 |
| The lines below | **How you got there**: who called whom (the "call stack") |

**How to read a stack trace:**

1. Read the **message** first.
2. Go down the list until you reach the **first file that's yours** (skip `node_modules`, `react-dom` and other library files).
3. Open that line. That's where to start, though the real cause may be in the line that **passed the bad value in**.

```jsx
// CartList.jsx line 12
return items.map((item) => <CartRow key={item.id} item={item} />);
//     ^^^^^ items is undefined. Who passes it? Look at CartPage.jsx:30
```

### 3.2 Common errors and what they usually mean

| Error | Usually means | First thing to check |
|---|---|---|
| `TypeError: Cannot read properties of undefined (reading 'x')` | Something is `undefined` when you use it, often data that hasn't loaded yet | Log the object before that line; is the API data loaded? |
| `TypeError: x is not a function` | Wrong import, a typo, or the value isn't what you think | `console.log(typeof x, x)` and check the import |
| `ReferenceError: x is not defined` | Variable doesn't exist in this scope, or a typo | Spelling, imports |
| `SyntaxError: Unexpected token` | Broken code (missing bracket or comma), or JSON that isn't JSON | The line shown; for JSON, the API returned HTML or an error page |
| `Module not found: Can't resolve './Header'` | Wrong path or capital letters | File name and case: `Header.jsx` vs `header.jsx` |
| `ECONNREFUSED 127.0.0.1:5432` | The thing you're connecting to isn't running | Is the database or server started? Right port in `.env`? |
| `EADDRINUSE :::3000` | Port already used by another process | Stop the other server, or use another port |
| `Access to fetch … blocked by CORS policy` | Backend doesn't allow requests from the frontend's address | Backend CORS settings; is the API URL right? |
| `Warning: Each child in a list should have a unique "key" prop` | `.map()` without a `key` | Add `key={item.id}` |
| `Too many re-renders` / an infinite loop of requests | State set during render, or a `useEffect` without the right dependencies | The `useEffect` dependency array |

### 3.3 HTTP status codes

| Code | Meaning | Usually look at |
|---|---|---|
| `200` / `201` | OK / created | Request worked; if the UI is wrong, it's the frontend |
| `400` | Bad request: the server rejected the data you sent | The request **payload** |
| `401` | Not logged in | Token or cookie missing or expired |
| `403` | Logged in but not allowed | User role or permissions |
| `404` | URL doesn't exist | Typo in the URL, or the route isn't registered |
| `500` | Server crashed | The **backend terminal logs** |
| `(failed)` / `ERR_CONNECTION_REFUSED` | Server not running or wrong address | Is the backend running? |

---

## 4. Browser DevTools

Open with `F12` or `Ctrl+Shift+I` (`Cmd+Option+I` on Mac). These are the tabs you'll use.

| Tab | Use it to |
|---|---|
| **Console** | See errors and your `console.log` output; run JavaScript |
| **Network** | See every request to the backend: URL, status, what was sent and received |
| **Elements** | Inspect HTML and CSS; change styles live to test fixes |
| **Application** | Look at localStorage, sessionStorage and cookies (login tokens, saved carts) |
| **Sources** | Set breakpoints in frontend code |
| **React DevTools** (extension: Components tab) | See each component's props and state |

### 4.1 Network tab, step by step

1. Open DevTools → **Network** → filter **Fetch/XHR** (shows only API calls).
2. ✅ Tick **Preserve log** (keeps requests when the page reloads).
3. Do the action that's broken (e.g. click **Apply coupon**).
4. Click the request that appears and check:

| Sub-tab | Question it answers |
|---|---|
| **Headers** | Right URL? Right method (GET/POST)? What status code? |
| **Payload** | Did the frontend send the right data? |
| **Response** / **Preview** | What did the backend send back? |
| **Timing** | Is it slow? |

**Tip:** right-click a request → **Copy → Copy as fetch** or **Copy as cURL** to replay it, or to paste into a bug report.

### 4.2 Elements tab for CSS bugs

Right-click the broken part of the page → **Inspect**. In the **Styles** panel you can untick rules, edit values and see the change live. Crossed-out rules are being overridden by another rule. Once it looks right, copy the fix into your code.

Use the **device toolbar** (`Ctrl+Shift+M`) to test mobile sizes.

---

## 5. Frontend, backend or data? Find the layer

Use the Network tab to cut the problem in half before reading any code.

```mermaid
flowchart TD
    A[Bug on the page] --> B{Is there an API request<br/>for this action?<br/>Network tab}
    B -- "No request at all" --> F1["🖥️ Frontend<br/>click handler not called,<br/>JS error in Console"]
    B -- Yes --> C{Was the request<br/>payload correct?}
    C -- No --> F2["🖥️ Frontend<br/>sending wrong data"]
    C -- Yes --> D{Status code?}
    D -- "4xx / 5xx" --> E["⚙️ Backend<br/>check server terminal logs"]
    D -- "200" --> G{Is the response<br/>data correct?}
    G -- No --> H{Is the data in the<br/>database correct?}
    H -- No --> I["🗄️ Data<br/>bad records, missing migration"]
    H -- Yes --> J["⚙️ Backend<br/>query or business logic"]
    G -- Yes --> K["🖥️ Frontend<br/>displays it wrongly:<br/>state, formatting, rendering"]
```

**Real-life comparison:** a parcel didn't arrive. Was it never sent (frontend), lost at the warehouse (backend), or sent to the wrong address because the address book was wrong (data)? Check the tracking (Network tab) before blaming anyone.

---

## 6. Logging

Logging means printing values while the code runs, so you can see what's really happening.

### Frontend

```js
console.log('cart from API:', cart);            // always add a label
console.table(cart.items);                      // arrays of objects as a table
console.log({ subtotal, deliveryFee, total });  // several values with their names
console.error('Coupon failed:', err);           // shows in red
```

### Backend

`console.log` in Express code prints in the **terminal where the server runs**, not in the browser.

```js
// server/controllers/cart.controller.js
console.log('[addItem] body:', req.body, 'user:', req.user?.id);
```

### Logging well

| ✅ Do | ❌ Don't |
|---|---|
| Label every log: `'[applyCoupon] coupon:'` | `console.log(x)` five times with no labels |
| Log **before and after** the suspicious line | Log everything everywhere |
| Log the **type** when unsure: `typeof price` | Assume `price` is a number |
| **Remove** debug logs before committing | Leave `console.log('here!!!')` in the PR |
| Never log passwords, tokens or card details | `console.log(req.body)` on the login route in production |

Search your diff for leftover logs before pushing: `git diff | grep console.log`.

---

## 7. Breakpoints in VS Code and Chrome

A **breakpoint** pauses the code on a line so you can inspect every variable at that moment. It's like pausing a film to look at one frame, instead of guessing from the trailer.

Use logging for a quick look; use breakpoints when you need to see **many values** or follow the code **step by step**.

### 7.1 Frontend: breakpoints in Chrome

1. DevTools → **Sources** → `Ctrl+P` → type the file name (e.g. `CartPage.jsx`).
2. Click a line number to set a breakpoint (blue marker).
3. Do the action in the page. The code pauses on that line.
4. Hover over variables, or look at **Scope** on the right.

You can also write `debugger;` in your code: the browser pauses there when DevTools is open. **Remove it before committing.**

### 7.2 Backend: breakpoints in VS Code

The easiest way:

1. In VS Code: `Ctrl+Shift+P` → **Debug: JavaScript Debug Terminal**.
2. In that terminal, start the server as usual: `npm run dev`.
3. Click left of a line number in `cart.service.js` to set a breakpoint (red dot).
4. Trigger the request from the browser. VS Code pauses on the line.

Or add `.vscode/launch.json` (useful for the whole team, so commit it if your lead agrees):

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug server",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "dev"],
      "cwd": "${workspaceFolder}",
      "console": "integratedTerminal"
    }
  ]
}
```

Then press `F5`.

### 7.3 Controls when paused

| Button | Key (VS Code) | Does |
|---|---|---|
| ▶️ Continue | `F5` | Run until the next breakpoint |
| ⤵️ Step over | `F10` | Run this line, go to the next one |
| ⬇️ Step into | `F11` | Go **inside** the function on this line |
| ⬆️ Step out | `Shift+F11` | Finish this function, return to the caller |

| Panel | Shows |
|---|---|
| **Variables** | Every variable's current value |
| **Watch** | Expressions you add, e.g. `items.length`, `typeof price` |
| **Call stack** | How you got here (like a stack trace, but live) |

**Conditional breakpoint:** right-click the red dot → **Edit Breakpoint** → `dishId === 42`. It only pauses when that's true. Very useful inside loops.

---

## 8. Common bugs in JavaScript and React

| Bug | Example | Fix |
|---|---|---|
| **Using data before it loads** | `cart.items.map(...)` while `cart` is still `undefined` | Initial state `{ items: [] }`, or `cart?.items ?? []`, or show a loader |
| **Forgot `await`** | `const cart = cartApi.get();` → `cart` is a Promise | `const cart = await cartApi.get();` |
| **String vs number** | `"2" + 1` → `"21"` (values from inputs and URLs are strings) | `Number(qty) + 1` |
| **Money in floating point** | `6.67 * 3` → `20.009999999999998` | Store money in paise/cents (integers), format only for display |
| **Mutating state** | `cart.items.push(item); setCart(cart)` → no re-render | `setCart({ ...cart, items: [...cart.items, item] })` |
| **Stale state** | `setCount(count + 1)` twice → only +1 | `setCount((c) => c + 1)` |
| **`useEffect` loop or never runs** | Missing or wrong dependency array | List every value the effect uses: `[userId]` |
| **Comparing with `==`** | `0 == ''` is `true` | Always use `===` |
| **Off by one** | `for (let i = 0; i <= items.length; i++)` | `<`, not `<=` |
| **Missing env variable** | `process.env.STRIPE_KEY` is `undefined` | Compare `.env` with `.env.example`; restart the server after editing `.env` |

### "It works on my machine" checklist

Before deciding the bug is in the code, check the boring things. They cause a surprising number of bugs.

- [ ] Did I `git pull` the latest `dev`?
- [ ] Am I on the **right branch**? (`git status`)
- [ ] Did I run `npm install` after pulling (did `package.json` change)?
- [ ] Did I **restart the server** after changing `.env` or backend code?
- [ ] Is the database running, and are migrations up to date?
- [ ] **Hard refresh** (`Ctrl+Shift+R`) or test in an incognito window (cache, old login)
- [ ] Is my `.env` complete compared to `.env.example`?

---

## 9. Asking for help with a bug

After about 2 hours stuck, ask. Give your helper everything they need to help in 5 minutes.

```text
🐛 Bug: Applying a coupon returns 500 (#64)

🔁 Steps: log in → add any dish → /cart → code SAVE10 → Apply

✅ Expected: total drops by 10%
❌ Actual: "Something went wrong" toast; Network shows POST /api/cart/coupon → 500

📋 Server log:
TypeError: Cannot read properties of null (reading 'expiresAt')
    at applyCoupon (server/services/coupon.service.js:8:14)

🧪 Tried:
- Logged `coupon`: it's null for SAVE10
- Checked DB: SAVE10 exists, but in uppercase; the query lowercases the code

❓ Question: should codes be case-insensitive (fix the query) or always stored lowercase (fix the data)?

🌿 Branch: fix/64-coupon-500
```

| ❌ Not helpful | ✅ Helpful |
|---|---|
| "Coupon is broken" | Exact steps, expected vs actual |
| A phone photo of the screen | Copied error text and the stack trace |
| "I tried everything" | A list of what you tried and what you saw |
| No branch | Branch or PR link, so they can see your code |

Often, writing this message is what solves the bug. That's normal and has a name: **rubber duck debugging**, where explaining the problem step by step (even to a rubber duck) makes you spot it.

---

## 10. After the fix

1. **Verify:** follow the original reproduction steps. The bug is gone.
2. **Check nothing else broke:** test related features (`Shift+F12` on what you changed shows the callers).
3. **Remove debug code:** `console.log`, `debugger`, commented-out experiments.
4. **Add a test** if the project has tests, so the bug can't silently come back:

   ```js
   test('cart total is rounded to 2 decimals', () => {
     expect(formatTotal(2001)).toBe('20.01');
   });
   ```

5. **Commit and PR** with the cause explained (see [Git course · Naming](../git-course/04-naming-conventions.md#4-commit-messages)):

   ```text
   fix(cart): store prices in paise to avoid rounding errors (#57)

   Cause: prices were stored as floats (6.67), so 3 × 6.67 = 20.009999…
   Fix: store integer paise (667) and format only for display.
   ```

**Fix the cause, not the symptom.** Hiding an error with an empty `try/catch` or `?.` everywhere makes the bug invisible, not fixed.

---

## 11. Real-life example: the wrong cart total

**Bug #57:** customers see `₹20.009999999999998` on the cart page.

```mermaid
sequenceDiagram
    actor R as Ravi
    participant B as Browser (DevTools)
    participant S as Server (VS Code)
    participant DB as Database

    R->>B: Reproduce: 3 × Veg Burger → /cart ✅ bug shows
    R->>B: Network: GET /api/cart → 200
    B-->>R: Response: "total": 20.009999999999998
    Note over R: Response is already wrong<br/>→ not a display bug, it's the backend or data
    R->>DB: SELECT price FROM dishes → 6.67 (stored as float)
    R->>S: Breakpoint in getCartWithTotal()
    S-->>R: total = 6.67 * 3 = 20.009999999999998
    Note over R: Cause found: floating-point maths on money
    R->>R: Fix: store paise (667), format for display
    R->>R: Add test, remove logs, PR "fix(cart): … (#57)"
```

**What Ravi did right:** reproduced first, used the Network tab to rule out the frontend in one minute, confirmed the theory with a breakpoint, fixed the real cause, and added a test.

**What would have been wrong:** adding `.toFixed(2)` in the React component. The page would look right, but the backend would still charge the wrong amount, and emails and receipts would still show the bad number.

---

## 12. Practice exercises

Your lead prepares a branch of the practice project with planted bugs.

**Exercise 1: Read the stack trace (15 min)**
Given a stack trace from your project, find the first line of your code, open it, and explain what's `undefined` and where it came from.

**Exercise 2: Network detective (30 min)**
For three planted bugs, use only the Network tab and the [flowchart in section 5](#5-frontend-backend-or-data-find-the-layer) to decide: frontend, backend or data? Write one line of evidence for each.

**Exercise 3: Breakpoints (30 min)**
Set a breakpoint in a backend service, trigger it from the browser, step through with `F10` and `F11`, and add two **Watch** expressions. Then do the same in Chrome's Sources tab for a frontend file.

**Exercise 4: Full bug hunt (1–2 hours)**
Fix one planted bug end to end: reproduction steps → evidence → theory → fix → test → PR with the cause explained.

**Exercise 5: Help request (15 min)**
Write a help request for a bug using the [template in section 9](#9-asking-for-help-with-a-bug), even if you've already solved it.

---

## 13. Check yourself

- [ ] What are the 8 steps of the debugging loop?
- [ ] In a stack trace, which line do you open first?
- [ ] What does each of these mean: `400`, `401`, `404`, `500`?
- [ ] How do you tell in one minute whether a bug is in the frontend or the backend?
- [ ] Where do backend `console.log`s appear?
- [ ] What do Step over, Step into and Step out do?
- [ ] Name three things to check before assuming the code is wrong.

---

**Previous:** [← 01 · Reading code](01-reading-code-you-didnt-write.md) · **Next:** [03 · Using AI tools responsibly →](03-using-ai-tools-responsibly.md)
