# 05 · Gumroad — Part 1: Understanding the Codebase

> **Course:** Working on a real codebase · [01 Reading code](../01-reading-code-you-didnt-write.md) · [02 Debugging](../02-debugging-step-by-step.md) · [03 AI tools](../03-using-ai-tools-responsibly.md) · [04 Cal.com](../04-calcom/01-understanding-the-codebase.md) · **05 Gumroad:** **Part 1** · [Part 2: Finding a bug](02-finding-a-bug.md) · [Part 3: Fixing it end to end](03-fixing-the-issue-end-to-end.md)
>
> **What this is:** a real walkthrough. On 15 December 2026 I (Claude, working as a new contributor) cloned Gumroad's open-source code, worked out how it's organized, found a real bug that affects buyers at checkout, and fixed it on a local branch. These three files show **exactly what I did, the commands I ran and what I saw**.
>
> **Repo:** <https://github.com/antiwork/gumroad> · commit `cb7b7a24` (15 Dec 2026)
>
> **Why this one after Cal.com?** It's a different kind of stack: a **Ruby on Rails** backend with a **React** frontend. You'll see that the method is the same even when the language changes.

---

## Contents

1. [What Gumroad is](#1-what-gumroad-is)
2. [Step 1: Clone it](#2-step-1-clone-it)
3. [Step 2: Read the docs before the code](#3-step-2-read-the-docs-before-the-code)
4. [Step 3: Identify the stack](#4-step-3-identify-the-stack)
5. [Step 4: Map the folders](#5-step-4-map-the-folders)
6. [Step 5: Install and run what you can](#6-step-5-install-and-run-what-you-can)
7. [Step 6: Trace one feature end to end: buying a product](#7-step-6-trace-one-feature-end-to-end-buying-a-product)
8. [Cal.com vs Gumroad: same method, different stack](#8-calcom-vs-gumroad-same-method-different-stack)
9. [Your turn](#9-your-turn)

---

## 1. What Gumroad is

Gumroad lets creators sell digital products (ebooks, courses, software, memberships) directly to their audience. A creator makes a product page; buyers pay through a checkout; Gumroad handles payments, taxes, delivery and payouts.

It's a **mature, money-handling codebase**: about **13,000 files**, of which **6,866 are test files**. That ratio tells you something before you read a line: this team tests everything, and they'll expect you to as well.

---

## 2. Step 1: Clone it

```bash
git clone --depth 1 https://github.com/antiwork/gumroad.git gumroad
cd gumroad
git log -1 --format='%h %cd %s'
# cb7b7a24 Tue Dec 15 10:36:03 2026 +0000 Terms 25.2: a Notice no longer obliges a written response, …
```

Notice the commit message style: **plain sentences**, not `fix:` / `feat:` like Cal.com. Every project has its own conventions.

---

## 3. Step 2: Read the docs before the code

| File | What it told me |
|---|---|
| `README.md` | Needs **Ruby** (exact version in `.ruby-version`), **Node** (`.node-version`), **Docker** for services, and **MySQL 8.4**. Detailed setup steps, testing and linting commands |
| `CONTRIBUTING.md` | **They don't take PRs on their repo.** You fork it, open the PR **on your own fork**, then email them a link. And the bar is high: before/after **video** for anything visible, QA steps, test results, a **"Verification" line** tied to the exact commit, and an **AI provenance** block (which model, which prompts) |
| `AGENTS.md` | Comments should explain the non-obvious *why*, for a reader who already knows the codebase. Don't narrate how you found the bug |

**Lesson:** two open-source projects, two completely different contribution processes. Cal.com wants draft PRs on their repo; Gumroad wants a fork, a video and an email. **Always read `CONTRIBUTING.md` before you write any code.**

---

## 4. Step 3: Identify the stack

| Layer | Technology | Where I saw it |
|---|---|---|
| Backend | **Ruby on Rails 8.1** (Ruby 3.4) | `Gemfile`, `Gemfile.lock`, `app/controllers`, `app/models` |
| Frontend | **React 18 + TypeScript** | `package.json`, `app/javascript/` |
| How they connect | **Inertia.js**: Rails controllers render React pages directly (`render inertia: "Products/Index"`), with no separate API for most pages | `app/controllers/links_controller.rb` |
| Build tool | **Vite** | `vite.config.ts` |
| Database | **MySQL 8.4** | `docker/docker-compose-local.yml` |
| Other services | Valkey (Redis), Elasticsearch, MinIO (S3-style storage), DynamoDB local, Sidekiq background jobs | `docker/docker-compose-local.yml`, `app/sidekiq/` |
| Tests | **RSpec** (Ruby, 6,800+ files), **Vitest** (TypeScript, 339 files) | `spec/`, `vitest.config.ts` |

**What's Inertia?** Normally a React app calls a JSON API. With Inertia, a Rails controller says "render this React page with these props", and Inertia sends the props to React. It's why you'll find React pages in `app/javascript/pages/` named after controller actions.

---

## 5. Step 4: Map the folders

```text
gumroad/
├── app/
│   ├── controllers/     ← 343 files: handle requests (Rails)
│   ├── models/          ← 446 files: database tables + rules (Product, Purchase, Order…)
│   ├── services/        ← 437 files: business logic (Order::CreateService, Order::ChargeService…)
│   ├── javascript/
│   │   ├── pages/       ← React pages rendered by controllers through Inertia
│   │   ├── components/  ← 747 files: React components (Product, Checkout, PriceInput…)
│   │   ├── data/        ← functions that call the backend (order.ts, products.ts…)
│   │   └── utils/       ← 117 small helpers (price.ts, currency.ts…)  ← my bug was here
│   └── …                ← jobs, mailers, policies, presenters
├── config/routes.rb     ← every URL → controller#action
├── config/currencies.json
├── db/                  ← schema and migrations
├── spec/                ← RSpec tests
└── docker/              ← local services (MySQL, Redis, Elasticsearch…)
```

```mermaid
flowchart LR
    subgraph Browser["Browser (React + TypeScript)"]
        PG["pages/<br/>Inertia pages"] --> CMP["components/<br/>Product, Checkout,<br/>PriceInput"]
        CMP --> UT["utils/<br/>price.ts, currency.ts"]
        CMP --> DATA["data/<br/>order.ts"]
    end
    subgraph Rails["Server (Ruby on Rails)"]
        R["config/routes.rb"] --> C["controllers/<br/>OrdersController"]
        C --> S["services/<br/>Order::CreateService<br/>Order::ChargeService"]
        S --> M["models/<br/>Order, Purchase, Product"]
    end
    DB[(MySQL)]
    PAY["Stripe / PayPal"]
    DATA -- "POST /orders (JSON)" --> R
    C -- "render inertia:<br/>(props)" --> PG
    M --> DB
    S --> PAY
```

---

## 6. Step 5: Install and run what you can

### What blocked the full app

| Needed | What I had | Result |
|---|---|---|
| Ruby **3.4.12** (`.ruby-version`) | Ruby 3.3.6 | ❌ Rails won't boot on the wrong version |
| Docker for MySQL, Redis, Elasticsearch… | No Docker | ❌ No database |

So I couldn't run the Rails app or the RSpec tests. On your laptop, the README's setup (install the right Ruby with a version manager, `docker compose up`, `bin/setup`) would get you there. **I worked on the part I could run: the TypeScript frontend and its 4,050 Vitest tests.**

### Installing the frontend

```bash
npm ci --ignore-scripts
# added 973 packages in 31s
```

I used `--ignore-scripts` to skip install scripts. That turned out to matter.

### My first full test run: 3 failures in files I hadn't touched

```bash
npx vitest run
```

```text
FAIL  app/javascript/inertia/prefetch_rejection.test.ts
Error: @inertiajs/core in node_modules is missing patches/@inertiajs+core+2.3.13.patch
       — your install is stale; run npm install (or npx patch-package).
FAIL  app/javascript/pages/UrlRedirects/epubjs-patch.test.ts
Error: epubjs in node_modules is missing patches/epubjs+0.3.93.patch …
 Test Files  3 failed | 336 passed (339)
```

I ran the full suite for the first time **after** making my fix (Part 3), so my first thought was: did I break something? I set my change aside (`git stash`), reran those 3 files, and got the same failures. So they weren't mine. Then I **read the error**: it told me exactly what to do. Gumroad patches some libraries after install (the `patches/` folder), and `--ignore-scripts` had skipped that step.

```bash
npx patch-package
# @inertiajs/core@2.3.13 ✔
# epubjs@0.3.93 ✔
# react-dom@18.3.1 ✔
```

```bash
npx vitest run
#  Test Files  339 passed (339)
#       Tests  4050 passed (4050)
```

**Lessons:** run the full suite **before** you change anything (I should have; it would have saved me the scare), so you know any later failure is yours. And when a shortcut (`--ignore-scripts`) causes trouble, the error message usually says so.

---

## 7. Step 6: Trace one feature end to end: buying a product

I picked the feature that matters most to a business: **a buyer pays for a product**. I followed a "pay what you want" product, where the buyer types their own price.

### 7.1 The product page

Rails renders the product page; the React side is `app/javascript/components/Product/index.tsx`. The price and options section is `ConfigurationSelector.tsx`, which contains the **"Name a fair price:"** field:

```tsx
// app/javascript/components/Product/ConfigurationSelector.tsx
<Label htmlFor={uid}>Name a fair price:</Label>
<PriceInput
  id={uid}
  currencyCode={inputCurrency}
  cents={inputCents}
  onChange={handleChange}
  …
/>
```

Searching the visible text **"Name a fair price"** took me straight here, the method from [module 01](../01-reading-code-you-didnt-write.md#5-tracing-a-feature-end-to-end).

### 7.2 The price field

`PriceInput` (`app/javascript/components/PriceInput.tsx`) turns what the buyer types into **cents** (an integer, so there are no rounding errors):

```text
"12.50"  →  parseCurrencyUnitStringToCents("usd", "12.50")   (utils/currency.ts)
         →  parseUnitStringToPriceCents("12.50", false)      (utils/price.ts)
         →  1250
```

It handles both `12.50` (US style) and `12,50` (European style), and thousands like `7,900`. This is fiddly code, and fiddly code is where bugs live.

### 7.3 Checking the price

Back in `ConfigurationSelector`, the price is checked against the minimum:

```ts
price: { ...price, error: (price.value ?? 0) < (pwywMinimumPriceCents ?? discountedPriceCents) },
```

`config/currencies.json` says the minimum for USD is `"min_price": 99` (99 cents).

### 7.4 Paying

At checkout, `app/javascript/data/order.ts` sends the cart to Rails:

```ts
const response = await request({ method: "POST", url: Routes.orders_path(), accept: "json", data });
```

`config/routes.rb` maps that to `resources :orders, only: [:create]`, so `OrdersController#create`:

```ruby
# app/controllers/orders_controller.rb
def create
  order_params = build_order_params
  order, purchase_responses, offer_codes = Order::CreateService.new(buyer: logged_in_user, params: order_params, …).perform
  …
  charge_responses = Order::ChargeService.new(order:, params: order_params).perform
```

Rails convention: **thin controllers, logic in services.** `Order::CreateService` builds the order and purchases; `Order::ChargeService` charges the card through Stripe or PayPal.

### 7.5 The whole flow

```mermaid
sequenceDiagram
    actor B as Buyer
    participant PP as Product page<br/>(ConfigurationSelector)
    participant PI as PriceInput<br/>+ utils/price.ts
    participant CO as Checkout<br/>(data/order.ts)
    participant OC as OrdersController#create
    participant SV as Order::CreateService<br/>Order::ChargeService
    participant DB as MySQL
    participant ST as Stripe

    B->>PP: opens a pay-what-you-want product
    B->>PI: types a price, e.g. "12.50"
    PI->>PI: parse → 1250 cents
    PI->>PP: onChange(1250)
    PP->>PP: 1250 ≥ minimum (99)? ✅
    B->>CO: "I want this!" → checkout → Pay
    CO->>OC: POST /orders (cart, price, payment)
    OC->>SV: CreateService.perform
    SV->>DB: save order + purchases
    OC->>SV: ChargeService.perform
    SV->>ST: charge card
    ST-->>SV: success
    OC-->>CO: JSON result
    CO-->>B: receipt + download
```

While tracing step 7.2, I tried a few inputs a real buyer might type. One of them didn't work. That's [Part 2](02-finding-a-bug.md).

---

## 8. Cal.com vs Gumroad: same method, different stack

| | Cal.com | Gumroad |
|---|---|---|
| Backend | Next.js API routes + tRPC (TypeScript) | Ruby on Rails |
| Frontend | React in Next.js | React via Inertia |
| Database | PostgreSQL + Prisma | MySQL + ActiveRecord |
| Business logic lives in | `packages/features/**/services` | `app/services` |
| Commits | `fix(lib): …` (conventional) | Plain sentences |
| Contributions | PRs on their repo (draft first) | PR on **your fork** + email + video |
| Setup blocker for me | Yarn download, Prisma generate | Ruby version, Docker, skipped patches |
| What I could run | Unit tests for `packages/lib` | All 4,050 frontend tests |

**The method didn't change:** docs → stack → folder map → install what you can → trace one feature from the screen to the database.

---

## 9. Your turn

1. Find three differences between Gumroad's and Cal.com's `CONTRIBUTING.md`.
2. Open `config/routes.rb` and find which controller handles `POST /orders`.
3. Search for the text "Name a fair price" and follow `PriceInput` → `currency.ts` → `price.ts`.
4. Run `npx vitest run app/javascript/utils/price.test.ts` and read three of the tests. What does each one promise?

---

**Next:** [Part 2: Finding a real bug →](02-finding-a-bug.md)
