# Micro Project 3: Debounced Search Input

## Goal
Create a search input that performs API requests only after the user stops typing for 300ms. Show a loading indicator and handle errors gracefully.

## Acceptance Criteria
- Typing in the input triggers a debounced fetch after 300ms of inactivity.
- While fetching, show a spinner or "Loading..." text.
- Display results in a list below the input.
- If the API fails, show an error message and allow retry.
- Clear button resets the input and results.
- Minimum 3 characters required to search.
- Use `fetch` and `AbortController` to cancel pending requests.

## Hints
- Implement debounce with `setTimeout` and `clearTimeout`.
- Use `AbortController` to cancel previous request on new input.
- Manage loading/error states with `useState`.

## Starter
```bash
npx degit react-vite/react-ts my-search
cd my-search
npm install
```
