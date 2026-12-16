# 08 · Exercises and Quiz

> **00 Start from 0** · [← Brand kit](07-brand-kit.md) · [Index](README.md)

---

## The "Project Discovery" assignment (first week)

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

**You have finished "Start from 0".** Next: the [Git course](../git-course/README.md), then the [codebase course](../codebase-course/01-reading-code-you-didnt-write.md) and [Working with AI](../working-with-ai-1/README.md).
