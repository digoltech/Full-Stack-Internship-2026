# 04 · Flows: What Happens, Step by Step

> **00 Start from 0** · [← Modules and features](03-modules-and-features.md) · [Index](README.md) · [Next: Role flows →](05-role-flows.md)

---

## Contents

1. [What a flow is](#1-what-a-flow-is)
2. [Four kinds of flow](#2-four-kinds-of-flow)
3. [How to draw a flow](#3-how-to-draw-a-flow)
4. [Flow 1: Sign up and log in](#4-flow-1-sign-up-and-log-in)
5. [Flow 2: Browse, cart and checkout](#5-flow-2-browse-cart-and-checkout)
6. [Flow 3: The order life cycle (states)](#6-flow-3-the-order-life-cycle-states)
7. [Flow 4: Payment, with a failure path](#7-flow-4-payment-with-a-failure-path)
8. [Flow 5: Data flow behind one tap](#8-flow-5-data-flow-behind-one-tap)
9. [Flow 6: Developer flow, from issue to production](#9-flow-6-developer-flow-from-issue-to-production)
10. [Happy path, edge paths, error paths](#10-happy-path-edge-paths-error-paths)
11. [How to trace a flow in code](#11-how-to-trace-a-flow-in-code)

---

## 1. What a flow is

A **flow** is the sequence of steps, decisions and hand-offs that make something happen. The architecture shows the **parts**; modules show the **abilities**; **flows show them moving**.

> **Real-life comparison:** an order in a real restaurant: guest orders, waiter writes it, kitchen cooks, waiter serves, guest pays. If the kitchen runs out of an ingredient, the waiter must go back. That "go back" step is part of the flow too.

## 2. Four kinds of flow

| Kind | Shows | Diagram type | Example |
|---|---|---|---|
| **User flow** | What a person does and sees, screen by screen | Flowchart | Browse → cart → pay |
| **Process flow** | Business steps and decisions | Flowchart | Refund approval |
| **Data flow / sequence** | Which system sends what to whom | Sequence diagram | App → API → DB |
| **State flow** | The stages one thing moves through | State diagram | Order: placed → delivered |

Use the one that answers your question. Mixing them in one diagram confuses everyone.

## 3. How to draw a flow

1. **Name the start and the goal.** ("Customer opens app" → "Order confirmed")
2. **List the steps** in plain verbs.
3. **Mark every decision** (diamond) with the yes/no answers.
4. **Add the unhappy paths:** what if payment fails, the restaurant is closed, the item is sold out?
5. **Name the actor** of each step (user, system, restaurant, admin).
6. **Check it with someone** who knows the product.

In Mermaid (which GitHub renders), the symbols are:

| Shape | Written as | Means |
|---|---|---|
| Box | `A[Text]` | A step |
| Diamond | `A{Question?}` | A decision |
| Cylinder | `A[(Name)]` | A database |
| Arrow with label | `A -- yes --> B` | A branch |

## 4. Flow 1: Sign up and log in

```mermaid
flowchart TD
    A[Open app] --> B{Has an account?}
    B -- no --> C[Enter phone number]
    C --> D[Server sends OTP by SMS]
    D --> E[Enter OTP]
    E --> F{OTP correct?}
    F -- no --> G[Show error, allow retry, limit attempts]
    G --> E
    F -- yes --> H[Account created, role = customer]
    B -- yes --> I[Enter phone, get OTP]
    I --> F
    H --> J[Logged in: go to Home]
```

Notes for implementers:
- The **role** is assigned by the **server**, never chosen by the client.
- Limit OTP attempts (security).
- OTP codes and phone numbers are **personal data**: never paste them into AI tools or logs.

## 5. Flow 2: Browse, cart and checkout

The **main customer journey**. Every real project has one flow like this that matters most.

```mermaid
flowchart TD
    A[Home] --> B[Search or pick a restaurant]
    B --> C[View menu]
    C --> D[Add items to cart]
    D --> E{Restaurant open and<br/>items available?}
    E -- no --> F[Show message,<br/>remove unavailable items]
    F --> C
    E -- yes --> G[Open cart]
    G --> H{Apply coupon?}
    H -- yes --> I[Validate coupon,<br/>recalculate total]
    I --> J
    H -- no --> J[Choose address]
    J --> K[Choose payment method]
    K --> L[Pay]
    L --> M{Payment successful?}
    M -- yes --> N[Order placed]
    M -- no --> O[Show failure, keep the cart,<br/>offer retry]
    O --> K
    N --> P[Confirmation screen and SMS]
```

**Look for the loops back** (`F → C`, `O → K`). Real products are mostly **recovery paths**. If you only build the "yes" arrows, users will meet a broken product.

## 6. Flow 3: The order life cycle (states)

An **order** is a thing that **changes state**. A state flow lists **every legal state** and **every legal move**.

```mermaid
stateDiagram-v2
    [*] --> Placed
    Placed --> Accepted: restaurant accepts
    Placed --> Rejected: restaurant rejects
    Placed --> Cancelled: customer cancels
    Accepted --> Preparing
    Preparing --> ReadyForPickup
    ReadyForPickup --> OutForDelivery: partner picks up
    OutForDelivery --> Delivered
    Accepted --> Cancelled: cancelled before cooking
    Rejected --> Refunded
    Cancelled --> Refunded
    Delivered --> [*]
    Refunded --> [*]
```

Why this matters in code:
- The `orders.status` column holds exactly one of these values.
- A bug often comes from an **illegal move** (for example Delivered → Preparing). Good code checks that a move is allowed.
- Each state change usually triggers a **notification** and sometimes **money movement**.

| Status | Who can change it | Customer sees |
|---|---|---|
| Placed | System after payment | "Order placed" |
| Accepted / Rejected | Restaurant | "Restaurant is preparing" / "Sorry, rejected, refund started" |
| Preparing, Ready | Restaurant | Progress bar |
| Out for delivery | Delivery partner | Live map |
| Delivered | Delivery partner | "Enjoy! Rate your meal" |
| Cancelled | Customer (early) or admin | "Cancelled, refund started" |

## 7. Flow 4: Payment, with a failure path

Money flows are where care matters most. The payment company tells us the real result by **webhook**; we never trust only the browser saying "paid".

```mermaid
sequenceDiagram
    participant C as Customer app
    participant S as Our server
    participant G as Payment gateway
    participant D as Database
    C->>S: POST /orders (cart, address)
    S->>D: Create order with status = Pending payment
    S->>G: Create payment for order total
    G-->>S: Payment link or token
    S-->>C: Show payment screen
    C->>G: Customer pays
    G-->>S: Webhook: payment succeeded (signed)
    S->>S: Check the signature
    S->>D: Set status = Placed
    S-->>C: Confirmation (via polling or push)
```

| Decision | Reason |
|---|---|
| Order is created as **Pending payment** first | We can recover if the customer's phone dies |
| We wait for the **webhook** | The browser could lie or be closed |
| We **verify the signature** | Anyone could fake a webhook otherwise |
| Amounts are **integer rupees** | No floating-point rounding errors |

**Failure path:** if the webhook never arrives, a background job checks pending orders after 15 minutes and asks the gateway. If still unpaid, the order is cancelled.

## 8. Flow 5: Data flow behind one tap

What really happens when the customer taps **Add to cart**:

```mermaid
sequenceDiagram
    participant U as UI component
    participant ST as App state
    participant API as API client
    participant R as Route
    participant SV as Cart service
    participant DB as Database
    U->>ST: Item added (update the screen at once)
    U->>API: POST /cart/items
    API->>R: HTTP request with auth token
    R->>R: Is the user logged in?
    R->>SV: addItem(userId, itemId, qty)
    SV->>DB: Check item is available
    SV->>DB: Save cart row
    DB-->>SV: Saved
    SV-->>R: Updated cart with total
    R-->>API: 200 and JSON
    API-->>ST: Replace local cart with server cart
    ST-->>U: Screen shows the true total
```

Two lessons:
1. The **screen updates immediately** for speed, then **the server's answer wins**.
2. The total comes **from the server**, never calculated only in the UI.

## 9. Flow 6: Developer flow, from issue to production

This is the flow **you** are part of. It joins this course to the Git course.

```mermaid
flowchart TD
    A[Issue on the board:<br/>story, rules, criteria] --> B[Branch from dev:<br/>feat/58-free-delivery]
    B --> C[Understand the module<br/>and its flow]
    C --> D[Write a failing test]
    D --> E[Implement the change]
    E --> F[Run tests and the app locally]
    F --> G[Commit and push]
    G --> H[Open a PR into dev<br/>Closes #58]
    H --> I{CI green and<br/>1 approval?}
    I -- no --> J[Fix review comments]
    J --> G
    I -- yes --> K[Squash merge into dev]
    K --> L[Auto deploy to staging,<br/>team tests it]
    L --> M{Staging OK?}
    M -- no --> N[New issue or fix branch]
    N --> B
    M -- yes --> O[Manager merges dev into main<br/>and releases]
    O --> P[Production]
```

Details: [Git course, module 07](../git-course/07-project-workflow-management.md).

## 10. Happy path, edge paths, error paths

Every flow has three kinds of path. Interns usually build only the first.

| Path | Meaning | Checkout example |
|---|---|---|
| **Happy** | Everything works | Pay, order placed |
| **Edge** | Unusual but valid | Order of exactly ₹500; coupon bigger than the order; one item only |
| **Error** | Something fails | Card declined; restaurant closed; network lost mid-payment |

**Edge and error checklist for any flow:**

- [ ] Empty (no items, no results)
- [ ] First time vs returning user
- [ ] Zero, one, many
- [ ] Very long text, special characters
- [ ] Slow network or timeout
- [ ] User presses Back or double-taps
- [ ] Not logged in, or the wrong role
- [ ] The other side says no (restaurant rejects, payment fails)

## 11. How to trace a flow in code

```mermaid
flowchart LR
    A[Find the screen<br/>search for its visible text] --> B[Find the click handler]
    B --> C[Find the API call it makes]
    C --> D[Find the route for that URL]
    D --> E[Follow into the service]
    E --> F[See which tables it touches]
```

Concrete steps:

1. **Search the repo for a word on the screen** (for example "Apply coupon"). That finds the component.
2. In the component, find what happens on click. It usually calls a function in an `api/` folder.
3. Note the **method and URL** (`POST /cart/coupon`).
4. Search the backend for that URL. It leads to a route, then a service.
5. In the service, note which tables it reads and writes.
6. Confirm with the **Network tab** that the real request matches.

This is the same technique used in the [codebase course](../codebase-course/01-reading-code-you-didnt-write.md).

## Try it on your project

1. Draw the project's **main user flow** with at least one **error path** and one **loop back**.
2. Find the **status list** of its most important object (order, ticket, booking) and draw it as a state diagram.
3. Trace one tap from the screen to the database and write the file names in order.

---

**Next:** [Role flows →](05-role-flows.md)
