# 03 · Modules and Features: What the Product Does

> **00 Start from 0** · [← System architecture](02-system-architecture.md) · [Index](README.md) · [Next: Flows →](04-flows.md)

---

## Contents

1. [Modules vs features](#1-modules-vs-features)
2. [QuickBite's modules](#2-quickbites-modules)
3. [Feature list per module](#3-feature-list-per-module)
4. [How modules depend on each other](#4-how-modules-depend-on-each-other)
5. [Module to code map](#5-module-to-code-map)
6. [Anatomy of one feature](#6-anatomy-of-one-feature)
7. [Priorities: MVP, next, later](#7-priorities-mvp-next-later)
8. [Reading a feature request](#8-reading-a-feature-request)
9. [Before you touch a module](#9-before-you-touch-a-module)

---

## 1. Modules vs features

| | Module | Feature |
|---|---|---|
| What | A **group** of related abilities with its own code and data | **One** thing a user can do |
| Size | Big: weeks of work | Small: hours or days |
| Example | **Cart** | "Apply a coupon" |
| Lives as | A folder or set of files | A few functions, a screen part, an endpoint, tests |

> **Real-life comparison:** in a restaurant, **Billing** is a module (the till, the receipts, the rules). "Apply a discount" and "Split the bill" are features inside it.

## 2. QuickBite's modules

```mermaid
flowchart TD
    Q[QuickBite]
    Q --> M1[Accounts and roles]
    Q --> M2[Restaurants and menus]
    Q --> M3[Search and discovery]
    Q --> M4[Cart and coupons]
    Q --> M5[Checkout and payments]
    Q --> M6[Orders and tracking]
    Q --> M7[Delivery]
    Q --> M8[Notifications]
    Q --> M9[Reviews and ratings]
    Q --> M10[Admin and reports]
```

| # | Module | In one line | Main users |
|---|---|---|---|
| 1 | **Accounts and roles** | Sign up, log in, who may do what | Everyone |
| 2 | **Restaurants and menus** | Restaurant profiles, items, prices, availability | Restaurant owner, customer |
| 3 | **Search and discovery** | Find restaurants and dishes | Customer |
| 4 | **Cart and coupons** | Choose items, apply offers, see the total | Customer |
| 5 | **Checkout and payments** | Address, pay, confirm | Customer |
| 6 | **Orders and tracking** | Order status from placed to delivered | Customer, restaurant, admin |
| 7 | **Delivery** | Assign a delivery partner, route, hand-over | Delivery partner, admin |
| 8 | **Notifications** | SMS, push and email updates | Everyone |
| 9 | **Reviews and ratings** | Feedback after delivery | Customer, restaurant |
| 10 | **Admin and reports** | Manage users, refunds, see numbers | Admin |

## 3. Feature list per module

A **feature list** is how a team tracks progress. Statuses: ✅ done, 🚧 in progress, 📝 planned.

### Cart and coupons (example in detail)

| Feature | Status | Notes |
|---|---|---|
| Add and remove items | ✅ | |
| Change quantity | ✅ | |
| Subtotal and total | ✅ | Money is integer rupees |
| Coupon: flat amount | ✅ | Discount can never exceed the subtotal (bug #57) |
| Coupon: percentage | ✅ | |
| Free delivery from ₹500 after coupon | 🚧 | Issue #58 |
| Save cart between visits | 📝 | |
| Minimum order value | 📝 | |

*(The #57 and #58 examples are from the [Working with AI worked example](../working-with-ai-2/06-worked-example-antigravity-and-opencode.md).)*

### Other modules, headline features

| Module | Key features |
|---|---|
| Accounts and roles | Phone/email sign-up, login, forgot password, roles, address book |
| Restaurants and menus | Create restaurant, add items with photos, set availability, opening hours |
| Search and discovery | Search by name, filters (veg, rating, price), sort, "near me" |
| Checkout and payments | Choose address, choose payment method, pay, retry failed payment, refund |
| Orders and tracking | Place order, accept/reject (restaurant), status steps, live tracking, cancel, reorder |
| Delivery | Assign partner, accept delivery, share location, mark delivered, earnings |
| Notifications | Order confirmed, out for delivery, delivered, promo (opt-in) |
| Reviews and ratings | Rate food and delivery, write a review, report a review |
| Admin and reports | Manage restaurants, handle refunds, view sales, manage coupons |

## 4. How modules depend on each other

Modules are not islands. Knowing the dependencies tells you **what your change can break**.

```mermaid
flowchart LR
    ACC[Accounts] --> CART[Cart]
    MENU[Restaurants and menus] --> CART
    CART --> CHK[Checkout and payments]
    CHK --> ORD[Orders]
    ORD --> DEL[Delivery]
    ORD --> NOT[Notifications]
    DEL --> NOT
    ORD --> REV[Reviews]
    ADM[Admin] -.manages.-> MENU
    ADM -.manages.-> ORD
```

**Reading it:** Cart needs Accounts and Menus. If you change how menu prices are stored, you affect Cart, Checkout and Orders. That is why you **ask** before changing a shared model.

## 5. Module to code map

For every module, know **where its code is**. Make this table for your own project in week 1.

| Module | Frontend | Backend | Database tables | Tests |
|---|---|---|---|---|
| Cart and coupons | `frontend/src/pages/Cart` | `backend/src/services/cart.js`, `coupons.js` | `carts`, `cart_items` | `backend/test/cart.test.js` |
| Orders and tracking | `frontend/src/pages/Orders` | `backend/src/services/orders.js` | `orders`, `order_items` | `backend/test/orders.test.js` |
| Accounts and roles | `frontend/src/pages/Login` | `backend/src/services/auth.js` | `users` | `backend/test/auth.test.js` |

*(Example paths. Your project will differ. The habit is what matters.)*

## 6. Anatomy of one feature

One small feature touches several layers. Follow "apply a coupon":

```mermaid
flowchart TD
    A[UI: coupon input box and Apply button] --> B[API client: POST /cart/coupon]
    B --> C[Route: receives code]
    C --> D[Service: coupons.js decides discount]
    D --> E[Service: cart.js applies it and caps it]
    E --> F[(Database: cart updated)]
    F --> G[Response: new total]
    G --> H[UI: updates total and shows a message]
```

| Piece | What it has to handle |
|---|---|
| UI | Empty input, loading state, error message ("Code expired"), success message |
| Route | Validate the request, check the user is logged in |
| Service | Business rules and edge cases |
| Database | Store which coupon was applied |
| Tests | Normal, edge, and error cases |

**Intern lesson:** a "small" feature is rarely one file. When you estimate time, count **every layer**.

## 7. Priorities: MVP, next, later

```mermaid
flowchart LR
    A[MVP:<br/>must have to launch] --> B[Next:<br/>soon after launch] --> C[Later:<br/>nice to have]
```

| Bucket | QuickBite examples |
|---|---|
| **MVP** | Sign-up, browse menu, cart, pay, place order, restaurant accepts, delivered |
| **Next** | Coupons, reviews, live tracking, reorder |
| **Later** | Loyalty points, scheduled orders, group orders |

If the team says "that is not MVP", it means **do not start it now**. Ask before you add extras.

## 8. Reading a feature request

A good request (an issue) has these parts. If a part is missing, **ask**.

```markdown
## Title
Free delivery for orders of ₹500 or more

## User story
As a customer, I want free delivery on bigger orders so that I order more.

## Rules
- Threshold is 500, measured on the food cost AFTER the coupon
- Exactly 500 counts as free
- Delivery fee line shows ₹0 with a "Free" label

## Acceptance criteria
- [ ] ₹520 order, no coupon: total ₹520
- [ ] ₹520 order with FLAT100: total ₹460 (fee charged)
- [ ] UI shows "Free delivery" when the fee is 0

## Out of scope
- Making the threshold editable by admins
```

| Part | Why it matters |
|---|---|
| User story | The **why** |
| Rules | The decisions already made |
| Acceptance criteria | How you and the reviewer test it |
| Out of scope | What **not** to build |

## 9. Before you touch a module

- [ ] I know which module this change belongs to
- [ ] I know which other modules depend on it
- [ ] I found the files, tables and tests for it (section 5)
- [ ] I read the issue's rules and acceptance criteria
- [ ] I know what is **out of scope**
- [ ] I asked my lead about anything unclear

## Try it on your project

1. List the project's **modules** (aim for 6 to 12) in one line each.
2. Pick one module and fill the **module to code map** row.
3. Pick one feature and draw its path through the layers like section 6.
4. Find one open issue and mark which of the 4 request parts (story, rules, criteria, out of scope) are missing.

---

**Next:** [Flows →](04-flows.md)
