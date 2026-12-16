# 04 · Cal.com Case Study Exercises

> **Cal.com case study** · [← Understand the codebase](01-understanding-the-codebase.md) · [Find the bug](02-finding-a-bug.md) · [Fix it end to end](03-fixing-the-issue-end-to-end.md)

The case study follows a real bug in `truncateOnWord`: the function ignored its `maxLength` argument, and text without spaces (such as Japanese) could become only `...`. Complete the tasks using the lesson and patch. If you try the upstream repository, use a separate branch and follow its contribution rules.

## Multiple-choice questions

1. What is the confirmed bug in the original function?
   - A. It changes the caller's profile bio
   - B. It hard-codes a cut length instead of respecting `maxLength`
   - C. It always returns the original text
   - D. It removes all punctuation
2. Why does the original implementation return only `...` for a long string with no spaces?
   - A. `lastIndexOf(" ")` returns `-1`, producing an empty truncated portion
   - B. The browser cannot render Japanese
   - C. `maxLength` becomes a negative number
   - D. The metadata caller deletes the string
3. Which tests best cover the reported behaviour?
   - A. One snapshot of the landing page
   - B. A short string, a custom maximum, ellipsis disabled, and long no-space text
   - C. Only a test that calls the function with no arguments
   - D. A test that confirms the old hard-coded value
4. Why should the fix be limited to the helper and its tests?
   - A. The helper is the root cause; callers already pass the intended maximum
   - B. Callers must never be tested
   - C. A small diff cannot contain bugs
   - D. Metadata does not use this function
5. What should the output-length assertion verify when ellipsis is enabled?
   - A. The result is no longer than the requested maximum, including the ellipsis
   - B. The result always has exactly 148 characters
   - C. The result is always empty
   - D. The result contains a space
6. What is the best evidence that a regression test is useful?
   - A. It fails on the buggy behaviour and passes after the fix
   - B. It has a long name
   - C. It passes only after being deleted
   - D. It checks an unrelated page

## Hands-on tasks

### Task 1: Reproduce and reason about edge cases

For each input below, write the expected behaviour and the property you would assert:

- Text shorter than `maxLength`.
- Long text containing spaces, with `maxLength` set to 30.
- Long text without spaces, with `maxLength` set to 30.
- Long text with `ellipsis` disabled.

Explain why the no-space case must not collapse to an empty description.

### Task 2: Design a regression test set

Write test names and pseudocode (or tests in a local copy) for the four cases above. Include a length assertion for the truncated cases. Do not modify the upstream project unless you have checked its current contribution instructions and created a dedicated branch.

### Task 3: Prepare a reviewable bug-fix report

Write a concise issue and PR summary containing:

- The user-visible impact and a reproducible example.
- The root cause, clearly separated from the impact.
- The files that should change and why the callers are not part of the fix.
- The targeted test command/result you would report.
- One behaviour you will deliberately leave out of scope.

## Short-answer questions

1. Why is a function-level reproduction useful when the full application cannot run?
2. What does following a function's callers tell you about the people affected?
3. Why is "the app builds" not enough evidence for this text utility bug?
4. How should the PR report checks that could not be run?

<details>
<summary><b>MCQ answers and task check</b></summary>

**MCQs:** 1-B, 2-A, 3-B, 4-A, 5-A, 6-A.

**Tasks:** short strings remain unchanged; truncated outputs obey the requested maximum; text without a space still yields useful truncated text rather than only an ellipsis; disabling the ellipsis omits the suffix. Tests should fail against the original defect and pass with the fix. A good report identifies the bio/link-preview impact, limits the change to the helper and tests, and distinguishes checks run from checks not run.

**Questions:** answers should connect isolated reproduction to fast feedback, callers to user impact, targeted tests to the exact regression, and transparent reporting to reviewer trust.

</details>
