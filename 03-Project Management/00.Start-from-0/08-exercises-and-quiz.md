# 08 · Exercises and Quiz

> **00 Start from 0** · [← Brand kit](07-brand-kit.md)

---

## Hands-on task: Project Discovery (first week)

Pick **one real project** and produce a single notes document (a Markdown file in your own notes, not committed to the project) with these 8 sections. Your lead reviews it.

| # | Section | From file | Done when |
|---|---|---|---|
| 1 | **Product in one sentence** and the list of **roles** | [01](01-terminologies.md), [05](05-role-flows.md) | A lead agrees with it |
| 2 | **Glossary:** 10 project terms with a real example from the project | [01](01-terminologies.md) | Each has a file name or screen |
| 3 | **Architecture drawing:** five boxes with real names + the repo folder map | [02](02-system-architecture.md) | Your lead has corrected it |
| 4 | **Module list** (6 to 12) and a **module-to-code** row for two modules | [03](03-modules-and-features.md) | File paths are real |
| 5 | **Main flow** with one error path, and the **state diagram** of the key object | [04](04-flows.md) | Drawn in Mermaid |
| 6 | **Permission matrix** for 8 actions, plus one "not mine" test idea | [05](05-role-flows.md) | Matches how the code behaves |
| 7 | **Design review:** screen states for one screen, and what breaks at 360px | [06](06-ui-ux-design.md) | You opened it in dev tools |
| 8 | **Brand check:** token list, 2 contrast calculations, 3 rewritten messages | [07](07-brand-kit.md) | Numbers are calculated |

## Smaller exercises

| # | Exercise | Done when |
|---|---|---|
| X1 | Open the Network tab, do one action in the app, write the **method, URL and status code** | You can explain each |
| X2 | Draw the **order states** of QuickBite, then add one illegal move that must be blocked | You can say why it is illegal |
| X3 | Write a **user story with acceptance criteria** for "reorder a past order" | A teammate can test it |
| X4 | List 5 **edge cases** for "apply a coupon" | Includes one money edge case |
| X5 | Find a button that does not follow the **voice and tone** guide and rewrite its text | Rewritten text says what happens |
| X6 | Calculate the contrast for `#6B7280` text on white (the answer is in the quiz) | Calculation shown |

## Multiple-choice questions

Choose one answer for each question before opening the answer key.

1. A browser sends a request to load an order. Which sequence best describes a typical web architecture?
   - A. Database → browser → server
   - B. Browser/client → server/API → database (and, when needed, third-party services)
   - C. Third-party service → database → browser
   - D. CSS → database → server
2. Where must permission to refund an order be enforced?
   - A. Only by hiding the refund button
   - B. Only in a design specification
   - C. On the server, with the UI also reflecting the user's permissions
   - D. In the browser URL
3. A payment provider redirects the customer to a "success" page. What should the application use as authoritative confirmation that payment completed?
   - A. The page title
   - B. A verified payment-provider webhook or server-side confirmation
   - C. The customer's browser history
   - D. A screenshot of the page
4. What is the main purpose of a design token such as `--color-primary`?
   - A. To store customer passwords
   - B. To give a named, reusable design value a consistent source
   - C. To replace all accessibility checks
   - D. To make every button a different colour
5. Which set covers the common non-content screen states?
   - A. Loading, empty, error and success
   - B. Header, footer, sidebar and modal
   - C. Login, signup, logout and delete
   - D. HTML, CSS, JavaScript and JSON
6. A user changes an order ID in the URL and can see another customer's order. What is the core missing control?
   - A. A larger button
   - B. A server-side ownership/authorization check
   - C. A loading spinner
   - D. A different font
7. A feature is requested, but the project brief explicitly excludes it from this release. What should you do?
   - A. Add it quietly while working on a related task
   - B. Include it in the current PR to save time
   - C. Record it for later and confirm the current priority with the lead
   - D. Delete the project brief
8. Why should the server calculate or validate an order total?
   - A. The browser can be changed or bypassed, so it cannot be trusted as the source of truth
   - B. The server always has a faster screen
   - C. The UI cannot display numbers
   - D. It removes the need for tests

<details>
<summary><b>MCQ answer key</b></summary>

1. **B** — the client calls the server, which applies business rules and reads/writes data or calls services.
2. **C** — the server enforces authorization; the UI should still avoid offering unavailable actions.
3. **B** — a verified provider event or server-side status check is evidence the server can trust.
4. **B** — tokens centralize reusable design decisions.
5. **A** — these states make loading and failure outcomes explicit instead of showing a blank screen.
6. **B** — the server must check the requesting user's access to that specific order.
7. **C** — keep the release scope clear and ask what should be prioritized instead.
8. **A** — client-side values can be manipulated; the server must validate important business data.

</details>

## Quiz

1. What is the difference between **authentication** and **authorisation**?
2. Name the five boxes of the basic architecture picture.
3. Why must a price be calculated on the server, not only in the UI?
4. A module has a dependency arrow from Cart to Menu. What does that tell you before you change menu data?
5. What is the difference between a **happy path**, an **edge path** and an **error path**? Give one of each for payment.
6. Why do we wait for a **webhook** before marking an order as paid?
7. A customer changes `/orders/57` to `/orders/58` and sees another person's order. What kind of bug is it, and which check was missing?
8. Name the four states a screen should handle besides "content".
9. What is a design token, and why do we use them instead of raw colour codes?
10. Why does QuickBite have two oranges?
11. Rewrite "Error 500, invalid request" for a customer in the brand voice.
12. What does "out of scope" mean in an issue, and why does it matter?
13. Which role can issue refunds, and where must that be checked: the UI, the server, or both?
14. Where in the repo would you look first for business rules like "free delivery over ₹500"?
15. Your lead says "that is not MVP". What do you do?

<details>
<summary><b>Answers</b></summary>

1. Authentication = who you are (login). Authorisation = what you may do (permissions).
2. User, client, server, database, third-party services.
3. Users can change the UI or send their own requests, and the price must be correct and secure. The server is the source of truth.
4. Cart depends on menu data, so a change to menu prices or availability can break the cart (and checkout and orders). Ask before changing a shared model and test the dependents.
5. Happy: payment succeeds. Edge: the order is exactly the minimum, or the coupon exceeds the order. Error: the card is declined or the network drops.
6. The browser can be closed or tampered with. The payment company's signed message is the real proof.
7. An authorisation bug (insecure direct object reference). The "does this user own this record?" check was missing.
8. Loading, empty, error and success (also long or partial content).
9. A named design value such as `--color-primary`. You change it once and every use follows, and nobody invents near-miss colours.
10. The bright orange fails the contrast needed for small text (3.58:1), so it is for large graphics only. The darker primary passes (5.18:1).
11. For example: "We couldn't place your order. Please check your details and try again."
12. It lists things that must not be built in this task. It prevents scope creep and keeps the PR small.
13. Admin. Both the UI (to hide it) and, above all, the server (to enforce it).
14. In the services layer (for example `services/cart.js`), not the UI.
15. Do not start it now. Note it for later and ask what to work on instead.

**X6:** `#6B7280` on white is **4.83:1**, which passes the 4.5:1 minimum for normal text.

</details>

---

**You have finished "Start from 0".** Next: the [Git course](../01.Why-so-git/README.md), then [working on a real codebase](../02.Working-on-a-real-codebase/01-reading-code-you-didnt-write.md) and [Working with AI](../03.Make-AI-your-Teammate/README.md).
