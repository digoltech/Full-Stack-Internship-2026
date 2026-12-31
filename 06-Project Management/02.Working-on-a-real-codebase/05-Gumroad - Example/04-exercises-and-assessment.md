# 05 · Gumroad Case Study Exercises

> **Gumroad case study** · [← Understand the codebase](01-understanding-the-codebase.md) · [Find the bug](02-finding-a-bug.md) · [Fix it end to end](03-fixing-the-issue-end-to-end.md)

The case study follows a price-input bug: `.99` and `,50` were rejected because the parser assumed a digit appeared before the decimal separator. Work with synthetic values only; never use real payment or customer data.

## Multiple-choice questions

1. What happened when a buyer typed `.99` in the original parser?
   - A. It was parsed as 99 cents
   - B. The parser returned `null`, so the UI treated the amount as missing
   - C. The amount became 99 dollars
   - D. The checkout submitted twice
2. What assumption caused the bug?
   - A. A decimal separator always has at least one digit before it
   - B. Every currency has the same symbol
   - C. Prices never contain digits
   - D. The UI always sends a number
3. Why test both the parser helper and the price input component?
   - A. The helper test covers parsing; the component test proves what a user typing sees
   - B. Tests should duplicate each other exactly
   - C. The component test can replace all parser tests
   - D. It avoids testing the changed code
4. The project uses different commit and PR rules from your internship project. Which rules should you follow?
   - A. Always use your preferred convention
   - B. Follow the repository's current contribution instructions
   - C. Ignore the contribution guide
   - D. Copy the Cal.com commit message exactly
5. A test that claims to reproduce the bug passes before the fix. What does that suggest?
   - A. The test may not actually detect the bug; inspect its setup and assertion
   - B. The bug is definitely fixed
   - C. The test should be deleted without review
   - D. The whole test suite is unnecessary
6. Which statement about scope is best?
   - A. Fix the parser's leading-separator case; do not bundle unrelated currency behaviour changes
   - B. Rewrite the checkout and payment provider at the same time
   - C. Change all prices to strings
   - D. Skip tests because the code change is small

## Hands-on tasks

### Task 1: Build an input/expected-results table

Using the case study's behaviour, complete a table for `.99`, `$.99`, `,50`, `0.99`, `1,234.56`, and `1.234,56`.

For each row, record the normalized input if applicable, whether parsing succeeds, and the expected amount in cents. Mark any locale assumptions instead of guessing.

### Task 2: Specify regression coverage

Write one helper-level test for inputs without an integer part and one component-level test that types `.99` or `,50` character by character. Include assertions for both the displayed value and cents sent to the callback. Add a check that a previously valid input still behaves as before.

### Task 3: Write a project-aware PR summary

Prepare a PR description with the observed failure, root cause, smallest proposed fix, tests and checks run, checks not run, and any project-specific commit/AI-provenance requirements. Explain why the fix belongs in the parser rather than the checkout screen.

## Short-answer questions

1. How can a field display `.99` while the application behaves as though no price was entered?
2. Why should you test typing through the real component as well as a parser helper?
3. What does "tests must fail when the fix is reverted" protect against?
4. Why must you not claim a full suite passed if you only ran targeted tests?

<details>
<summary><b>MCQ answers and task check</b></summary>

**MCQs:** 1-B, 2-A, 3-A, 4-B, 5-A, 6-A.

**Tasks:** `.99` should be interpreted as `0.99` (99 cents); `,50` should be handled as the locale-appropriate 50-cent input described in the case study. Already-valid forms should remain valid. Component tests should verify the visible field and callback value; helper tests pin down parsing. PR details must reflect the repository's rules and clearly state what was and was not verified.

**Questions:** the display string and parsed numeric state are separate; a helper test isolates parsing while a component test verifies integration; a test that fails on the old code proves it detects the regression; and honest test reporting lets reviewers assess remaining risk.

</details>
