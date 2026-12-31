# 01 · Reading Code You Didn't Write

> **Course:** Working on a real codebase · **01 Reading code** · [02 Debugging](02-debugging-step-by-step.md) · [03 Using AI tools](03-using-ai-tools-responsibly.md)
>
> **When:** Week 2 · **Prerequisite:** the [Git & GitHub course](../git-course/README.md) · **You'll learn:** how to find your way around a codebase, trace a feature from the button to the database, draw what you find, and ask good questions.
>
> Examples use a common web stack: **React** (frontend), **Node.js + Express** (backend) and **PostgreSQL** (database). The method works the same in any stack.

---

## Contents

1. [The mindset](#1-the-mindset)
2. [How a web app fits together](#2-how-a-web-app-fits-together)
3. [Your first day in a new codebase, step by step](#3-your-first-day-in-a-new-codebase-step-by-step)
4. [Navigation tools you'll use every day](#4-navigation-tools-youll-use-every-day)
5. [Tracing a feature end to end](#5-tracing-a-feature-end-to-end)
6. [Reading a file or function](#6-reading-a-file-or-function)
7. [Draw what you learn: diagram skills](#7-draw-what-you-learn-diagram-skills)
8. [Making your first change safely](#8-making-your-first-change-safely)
9. [Asking good questions](#9-asking-good-questions)
10. [Practice exercises](#10-practice-exercises)
11. [Check yourself](#11-check-yourself)

---

## 1. The mindset

Developers spend far more time **reading** code than writing it. On a real project, most of your first tasks will be changing code someone else wrote.

**Real-life comparison: moving to a new city.** You don't memorize every street on day one. You learn the main roads, your route to work and where the shops are. The side streets you learn when you need them.

| ❌ Beginner habit | ✅ What works |
|---|---|
| Open the first file and read it top to bottom | Read **with a goal**: "How does Add to cart work?" |
| Try to understand everything before starting | Understand **just enough** for your task |
| Stay stuck in silence | Trace for a while, write notes, then **ask a specific question** |
| Change code you don't understand and hope | Find out **what else uses it** before changing it |

---

## 2. How a web app fits together

Almost every web app you'll work on has these layers. Learn this picture and you'll know roughly where any piece of code lives.

```mermaid
flowchart LR
    subgraph Browser["🖥️ Frontend (React) · runs in the browser"]
        P[Pages] --> C[Components]
        C --> S[State / hooks]
        C --> A[API client<br/>fetch / axios]
    end
    subgraph Server["⚙️ Backend (Node + Express) · runs on the server"]
        R[Routes] --> CT[Controllers]
        CT --> SV[Services<br/>business logic]
        SV --> M[Models / queries]
    end
    DB[("🗄️ Database<br/>PostgreSQL")]
    A -- "HTTP request<br/>POST /api/cart" --> R
    M --> DB
    DB --> M
    R -- "JSON response" --> A
```

| Layer | Job | Typical folder | QuickBite example |
|---|---|---|---|
| Page | One screen / URL | `src/pages/` | `MenuPage.jsx` |
| Component | Reusable piece of UI | `src/components/` | `DishCard.jsx` |
| State / hooks | Data the UI remembers | `src/hooks/`, `src/store/` | `useCart.js` |
| API client | Calls the backend | `src/api/` | `cartApi.js` |
| Route | Maps a URL to a function | `server/routes/` | `cart.routes.js` |
| Controller | Reads the request, sends the response | `server/controllers/` | `cart.controller.js` |
| Service | Business rules | `server/services/` | `cart.service.js` |
| Model / query | Talks to the database | `server/models/`, `server/db/` | `cart.model.js` |

Folder names vary between projects, but the **layers** are almost always there.

---

## 3. Your first day in a new codebase, step by step

Spend your first 2–3 hours on this, with a notes file open.

```mermaid
flowchart TD
    A[1. Read README and PROJECT_BRIEF] --> B[2. Run the app locally]
    B --> C[3. Use the app like a customer]
    C --> D[4. Read package.json scripts]
    D --> E[5. Skim the folder structure]
    E --> F[6. Find the entry points]
    F --> G[7. Read .env.example]
    G --> H[8. Look at recent history]
    H --> I[9. Trace one feature end to end]
```

| Step | What to do | What you learn |
|---|---|---|
| 1 | Read `README.md` and `PROJECT_BRIEF.md` | What the app is for, who uses it |
| 2 | Run it locally. Fix the README if a step was missing | That your setup works |
| 3 | Click through every page as a user | What features exist, in user words |
| 4 | Open `package.json` → `"scripts"` | How to run, test, build, lint |
| 5 | Look at the top two folder levels only | Where each layer lives |
| 6 | Find the entry points (table below) | Where the app starts |
| 7 | Read `.env.example` | Which outside services it depends on (payments, email, maps) |
| 8 | `git log --oneline -20` and the last few merged PRs | What the team is working on now |
| 9 | Trace one feature ([section 5](#5-tracing-a-feature-end-to-end)) | How the layers connect |

### Entry points: where the app starts

| Part | Look for | What it does |
|---|---|---|
| React (Vite) | `src/main.jsx` | Mounts the app into the page |
| React app shell | `src/App.jsx` | Layout and **routes**: which URL shows which page |
| Next.js | `app/` or `pages/` folder | Each file is a route |
| Express server | `server/index.js`, `server.js` or `app.js` | Starts the server, registers routes |
| Express routes | `app.use('/api/cart', cartRoutes)` | Which file handles which URL |

**Tip:** the frontend router (in `App.jsx`) and the backend route list (in `server/index.js`) are the two best maps of any web app. Read them first.

```jsx
// src/App.jsx: URL → page
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/menu" element={<MenuPage />} />
  <Route path="/cart" element={<CartPage />} />
  <Route path="/orders" element={<OrderHistoryPage />} />
</Routes>
```

```js
// server/index.js: URL prefix → route file
app.use('/api/menu', menuRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
```

---

## 4. Navigation tools you'll use every day

### VS Code

| Shortcut (Windows/Linux · Mac) | Does | Use it to |
|---|---|---|
| `Ctrl+P` · `Cmd+P` | Open file by name | Jump to `cart.service.js` |
| `Ctrl+Shift+F` · `Cmd+Shift+F` | Search all files | Find where text or a name appears |
| `F12` | Go to definition | Jump to where a function is written |
| `Shift+F12` | Find all references | See **everything that uses** a function |
| `Alt+←` · `Ctrl+-` | Go back | Return after jumping around |
| `Ctrl+Shift+O` · `Cmd+Shift+O` | List symbols in file | See all functions in a long file |
| Hover over a name | Shows its type and docs | Quick look without jumping |

### Other tools

| Tool | Use it to |
|---|---|
| **Browser DevTools → Network tab** | See exactly which API URL a button calls (great starting point, see [02 · Debugging](02-debugging-step-by-step.md#4-browser-devtools)) |
| **React DevTools** (browser extension) | Click a part of the page and see which component draws it |
| `git log -p <file>` | See how a file changed and why |
| `git blame <file>` (or **GitLens** in VS Code) | See who last changed each line, so you know who to ask |
| GitHub search (press `/` on the repo) | Search code on GitHub without cloning |

---

## 5. Tracing a feature end to end

**This is the most important skill in this module.** Pick something visible in the app and follow it all the way through.

**Task:** "How does the **Add to cart** button on the menu page work?"

### Step 1: Start from something you can see

The button says **"Add to cart"**. Search for that exact text: `Ctrl+Shift+F` → `Add to cart`.

```text
src/components/DishCard.jsx   line 24   <button onClick={handleAdd}>Add to cart</button>
```

### Step 2: Follow the click handler (`F12` on `handleAdd`)

```jsx
// src/components/DishCard.jsx
export default function DishCard({ dish }) {
  const { addItem } = useCart();

  const handleAdd = () => addItem(dish.id, 1);

  return (
    <div className="dish-card">
      <h3>{dish.name}</h3>
      <p>₹{dish.price}</p>
      <button onClick={handleAdd}>Add to cart</button>
    </div>
  );
}
```

### Step 3: Follow `addItem` into the hook (`F12`)

```js
// src/hooks/useCart.js
export function useCart() {
  const [cart, setCart] = useState({ items: [], total: 0 });

  async function addItem(dishId, quantity) {
    const updated = await cartApi.add(dishId, quantity);
    setCart(updated);                       // React re-draws the cart badge
  }

  return { cart, addItem };
}
```

### Step 4: Follow the API call

```js
// src/api/cartApi.js
export const cartApi = {
  add: (dishId, quantity) =>
    fetch('/api/cart/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dishId, quantity }),
    }).then((res) => res.json()),
};
```

You've crossed to the backend: the URL is `POST /api/cart/items`. **Confirm it** by clicking the button with the **Network tab** open.

### Step 5: Find the backend route

`server/index.js` has `app.use('/api/cart', cartRoutes)`, so open the cart routes file:

```js
// server/routes/cart.routes.js
router.post('/items', requireLogin, cartController.addItem);
```

### Step 6: Controller → service → database

```js
// server/controllers/cart.controller.js
async function addItem(req, res) {
  const { dishId, quantity } = req.body;
  const cart = await cartService.addItem(req.user.id, dishId, quantity);
  res.json(cart);
}

// server/services/cart.service.js
async function addItem(userId, dishId, quantity) {
  const dish = await dishModel.findById(dishId);
  if (!dish.available) throw new Error('Dish unavailable');
  await cartModel.upsertItem(userId, dishId, quantity, dish.price);
  return cartModel.getCartWithTotal(userId);
}
```

### Step 7: Draw it

```mermaid
sequenceDiagram
    actor U as Customer
    participant DC as DishCard.jsx
    participant H as useCart.js
    participant API as cartApi.js
    participant R as cart.routes.js
    participant C as cart.controller.js
    participant S as cart.service.js
    participant DB as Database

    U->>DC: clicks "Add to cart"
    DC->>H: addItem(dishId, 1)
    H->>API: cartApi.add()
    API->>R: POST /api/cart/items
    R->>C: requireLogin → addItem
    C->>S: addItem(userId, dishId, qty)
    S->>DB: find dish, upsert cart item
    DB-->>S: cart rows
    S-->>C: cart + total
    C-->>API: 200 JSON
    API-->>H: updated cart
    H->>DC: setCart → badge shows new count
```

Now you understand the feature **and** where every bug in it could be. Notice the business rule (*"unavailable dishes can't be added"*) lives in the **service**, not the button. That's typical.

### The tracing recipe

```mermaid
flowchart LR
    A[Something visible<br/>text, URL, button] --> B[Search for it]
    B --> C[F12 into each function call]
    C --> D[Network tab:<br/>which API URL?]
    D --> E[Backend route file]
    E --> F[Controller → service → model]
    F --> G[Draw it + write notes]
```

Good starting points: **visible text** (button labels, headings, error messages), **the page URL** (look it up in `App.jsx`), or **the API URL** (from the Network tab).

---

## 6. Reading a file or function

Don't read line by line from the top. Ask these questions in order:

1. **Name:** what does the name promise? (`calculateDeliveryFee` → returns a fee)
2. **Inputs:** what goes in? (parameters, props, `req.body`)
3. **Output:** what comes out? (return value, response, what's rendered)
4. **Side effects:** what else does it change? (database, state, emails, files)
5. **Callers:** who uses it? (`Shift+F12`)
6. **Only then** the details, if your task needs them.

```js
async function applyCoupon(userId, code) {           // 1. name, 2. inputs
  const coupon = await couponModel.findByCode(code);
  if (!coupon || coupon.expiresAt < new Date()) {
    throw new AppError('Invalid or expired coupon', 400);
  }
  await cartModel.setCoupon(userId, coupon.id);      // 4. side effect: saves to DB
  return cartModel.getCartWithTotal(userId);         // 3. output
}
```

**Reading tips**

- **Skip** logging, error formatting and imports on the first pass.
- **Read the tests** (`*.test.js`): they show what the code is *supposed* to do, with examples.
- **Unknown library function?** Hover for docs, or search "<library> <function>" in the official docs.
- **Write one sentence** per function in your notes: *"applyCoupon: checks the code is valid and not expired, saves it on the cart, returns the new total."*

---

## 7. Draw what you learn: diagram skills

A diagram forces you to understand, and it's the fastest way to explain your thinking to your lead. Draw on paper, or write **Mermaid** in any `.md` file, PR or issue on GitHub: it renders automatically.

### The 3 diagrams you'll actually use

| Diagram | Shows | Use it for |
|---|---|---|
| **Flowchart** | Steps and decisions | Logic of a function, a user flow |
| **Sequence diagram** | Who calls whom, in order | Tracing a feature across files and layers |
| **Box diagram** (flowchart LR) | Parts and connections | How the app's parts fit together |

### Flowchart

````markdown
```mermaid
flowchart TD
    A[User clicks Apply coupon] --> B{Code valid?}
    B -- No --> C[Show error]
    B -- Yes --> D[Save coupon on cart]
    D --> E[Show new total]
```
````

```mermaid
flowchart TD
    A[User clicks Apply coupon] --> B{Code valid?}
    B -- No --> C[Show error]
    B -- Yes --> D[Save coupon on cart]
    D --> E[Show new total]
```

### Sequence diagram

````markdown
```mermaid
sequenceDiagram
    participant UI as CartPage
    participant API as Backend
    participant DB as Database
    UI->>API: POST /api/cart/coupon
    API->>DB: find coupon
    DB-->>API: coupon
    API-->>UI: new total
```
````

```mermaid
sequenceDiagram
    participant UI as CartPage
    participant API as Backend
    participant DB as Database
    UI->>API: POST /api/cart/coupon
    API->>DB: find coupon
    DB-->>API: coupon
    API-->>UI: new total
```

### Mermaid syntax cheat sheet

| You write | You get |
|---|---|
| `flowchart TD` / `flowchart LR` | Top-down / left-right flowchart |
| `A[Text]` | Box |
| `B{Question?}` | Decision diamond |
| `C([Start])` | Rounded start/end |
| `D[(Database)]` | Database cylinder |
| `A --> B` | Arrow |
| `A -- "label" --> B` | Arrow with text |
| `sequenceDiagram` | Sequence diagram |
| `participant X as Name` | A lane |
| `X->>Y: message` / `Y-->>X: reply` | Call / response |
| `Note over X: text` | Note |

Test diagrams at <https://mermaid.live> before pasting them.

### Diagram rules

- **One question per diagram** ("how does Add to cart work?"), not the whole app.
- **5–12 boxes.** More than that, split it.
- **Use real file and function names** so others can find the code.
- Put useful diagrams in the PR description or `docs/`, so the next intern benefits.

---

## 8. Making your first change safely

```mermaid
flowchart TD
    A[Understand the task<br/>and acceptance criteria] --> B[Trace the feature<br/>you're changing]
    B --> C[Find similar existing code<br/>and copy its pattern]
    C --> D[Shift+F12: who else<br/>uses what I'm changing?]
    D --> E[Make the smallest change<br/>that does the job]
    E --> F[Run the app · test the change<br/>and the other callers]
    F --> G[Read your own diff<br/>before opening the PR]
```

- **Follow the existing pattern.** If every API call lives in `src/api/`, yours does too, even if you'd do it differently. Consistency beats personal taste.
- **Check the callers.** Changing `formatPrice()` for the cart page also changes the menu, checkout and receipts.
- **Smallest change.** Don't rename, reformat or "clean up" unrelated code in the same PR.
- **Read your diff** (`git diff` or the PR's Files tab) as if you were the reviewer.

---

## 9. Asking good questions

**The 2-hour rule:** trace and search for up to 2 hours. Then ask. Asking isn't weakness; staying stuck for two days is the real cost.

### Template

```text
🎯 Goal: what I'm trying to do (issue #)
🔍 What I found: files/functions I traced
🧪 What I tried: and what happened
❓ Question: one specific question
```

| ❌ Hard to answer | ✅ Easy to answer |
|---|---|
| "I don't understand the cart." | "For #57, I traced Add to cart to `cart.service.js` → `getCartWithTotal()`. The total comes from a SQL `SUM`. Is rounding meant to happen in SQL or in `formatPrice()` on the frontend?" |
| "Where's the login code?" | "I found `LoginPage.jsx` and `POST /api/auth/login`. Where is the token stored after login: cookie or localStorage?" |
| "It doesn't work." | See [02 · Debugging](02-debugging-step-by-step.md#9-asking-for-help-with-a-bug) |

**Who to ask:** `git blame` shows who wrote the code. Ask in the project group first (so everyone learns), and tag the person.

---

## 10. Practice exercises

**Exercise 1: First-day tour (2 hours)**
Do the 9 steps in [section 3](#3-your-first-day-in-a-new-codebase-step-by-step) on your real project. Write a half-page note: what the app does, how to run it, the main folders, and the entry points.

**Exercise 2: Trace a feature (1.5 hours)**
Your lead picks a feature (e.g. login, search, place order). Trace it from the button to the database. Deliver a **sequence diagram** with real file names, and post it in the project group.

**Exercise 3: Explain a function (30 min)**
Your lead picks a function of 20–40 lines. Using [section 6](#6-reading-a-file-or-function), write: name, inputs, output, side effects, callers, and a one-sentence summary.

**Exercise 4: Who uses it? (20 min)**
Pick a shared helper (e.g. `formatPrice`). List every place it's used with `Shift+F12`. What would break if its output format changed?

**Exercise 5: Ask a good question (15 min)**
Write one real question about the codebase using the template in [section 9](#9-asking-good-questions).

---

## 11. Check yourself

- [ ] Name the layers of a web app, and where each usually lives.
- [ ] Which two files are the best map of a web app?
- [ ] What are three good starting points for tracing a feature?
- [ ] What do `F12` and `Shift+F12` do?
- [ ] What 5 questions do you ask before reading a function's details?
- [ ] Draw a sequence diagram for a feature you traced, from memory.

---

**Next:** [02 · Debugging step by step →](02-debugging-step-by-step.md)
