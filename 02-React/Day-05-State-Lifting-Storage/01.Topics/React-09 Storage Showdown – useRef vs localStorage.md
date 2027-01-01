# React-09 Storage Showdown – useRef vs localStorage

**Topics:** Lifting state up, props down / events up, derived state, immutable updates, `localStorage`, `useRef`.

**Suggested Duration:** 90–120 minutes
**Total Marks:** 50

---

## Section A — MCQs (10 Marks)

*Each question carries 1 mark.*

**1. Two sibling components need the same data. Where should the state live?**

A. In the first sibling.

B. In the second sibling.

C. In their closest common parent.

D. In `localStorage` only.

**2. How does a child component tell its parent that something happened?**

A. By changing the parent's state directly.

B. By calling a function received as a prop.

C. By using `document.getElementById`.

D. By re-importing the parent.

**3. What is prop drilling?**

A. Passing props through intermediate components that do not use them.

B. Deleting props.

C. Passing props to a `<form>`.

D. Writing props in CSS.

**4. Which of these is derived data?**

A. The list of tasks entered by the user.

B. The currently selected filter.

C. The number of completed tasks calculated from the list.

D. The text typed in the input.

**5. Which statement removes a task immutably?**

A. `tasks.splice(index, 1)`

B. `tasks.pop()`

C. `tasks.filter((t) => t.id !== id)`

D. `delete tasks[index]`

**6. What is wrong with this code?**

```jsx
function toggle(id) {
  const task = tasks.find((t) => t.id === id);
  task.completed = !task.completed;
  setTasks(tasks);
}
```

A. Nothing.

B. It mutates state directly.

C. `find` cannot be used in React.

D. `setTasks` cannot take an array.

**7. What does `localStorage.setItem("tasks", tasks)` store if `tasks` is an array of objects?**

A. A real array.

B. The string `"[object Object]"` style text, not usable data.

C. A JSON string automatically.

D. Nothing, it throws an error always.

**8. Which is the correct lazy initialiser?**

A. `useState(loadTasks())`

B. `useState(loadTasks)`

C. `useState = loadTasks`

D. `useState[loadTasks]`

**9. Changing `ref.current` ...**

A. Triggers a re-render.

B. Does not trigger a re-render.

C. Resets all state.

D. Is not allowed.

**10. Which is the best use of `useRef`?**

A. Storing the list of tasks displayed on screen.

B. Focusing an input after submitting a form.

C. Replacing `useEffect`.

D. Storing the filter shown in buttons.

---

## Section B — Short Answer Questions (10 Marks)

*Each question carries 2 marks.*

1. Explain "data down, events up" using a parent `App` and a child `TaskForm`.
2. Why should we avoid storing `completedCount` in its own state when we already have `tasks`?
3. Explain why spreading `{ ...user, address: { ...user.address, city: "Pune" } }` is needed to update a nested value.
4. Why do we wrap `JSON.parse(localStorage.getItem(...))` in `try/catch`?
5. Compare `useState` and `useRef` in two points.

---

## Section C — Predict the Output (5 Marks)

*Each question carries 1 mark.*

**Q1.** What is displayed after one click?

```jsx
function Demo() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  return <button onClick={handleClick}>{count}</button>;
}
```

**Q2.** What is displayed after one click?

```jsx
function handleClick() {
  setCount((c) => c + 1);
  setCount((c) => c + 1);
  setCount((c) => c + 1);
}
```

**Q3.** What is `b` after this code?

```js
const a = [1, 2, 3];
const b = [...a, 4];
console.log(a.length, b.length);
```

**Q4.** What does this log?

```js
const original = { name: "Asha", address: { city: "Pune" } };
const copy = { ...original };
copy.address.city = "Mumbai";
console.log(original.address.city);
```

**Q5.** The button is clicked 3 times. What does the screen show, and why?

```jsx
function Demo() {
  const clicks = useRef(0);

  return (
    <button onClick={() => { clicks.current += 1; }}>
      Clicked {clicks.current} times
    </button>
  );
}
```

---

## Section D — Coding Exercises (15 Marks)

*Each exercise carries 5 marks.*

### Exercise 1: Shared Cart Counter

Build an `App` with:

- A `Navbar` component that shows `Cart: N`.
- Three `ProductCard` components (name, price, **Add to cart** button).
- A **Clear cart** button inside the `Navbar`.

Requirements:

- State lives in `App`.
- Both `Add` and `Clear` are implemented as functions passed down as props.
- The navbar must show the total price as well as the item count (use a `cart` array, not just a number).

### Exercise 2: Immutable List Operations

Create a component with an array of numbers in state and buttons that:

- Add a random number to the end.
- Remove the first number.
- Sort the numbers ascending.
- Double every number.

None of the handlers may mutate the existing array.

### Exercise 3: Persistent Notes

Create a notes page with a `<textarea>` and a **Save** button.

- When the page loads, the note must be read from `localStorage`.
- Clicking **Save** stores it.
- Show a small "Saved at HH:MM" message after saving.
- Use `useRef` to focus the textarea on page load.

---

## Section E — Debugging Challenge (10 Marks)

Find and fix **all** the problems in the code below.

```jsx
import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("tasks")));
  const [completed, setCompleted] = useState(0);

  function addTask(title) {
    tasks.push({ id: tasks.length, title, done: false });
    setTasks(tasks);
  }

  function toggle(id) {
    const task = tasks.find((t) => t.id === id);
    task.done = !task.done;
    setCompleted(tasks.filter((t) => t.done).length);
  }

  return (
    <div>
      <button onClick={addTask("Test")}>Add</button>
      <p>Completed: {completed}</p>
      <ul>
        {tasks.map((task, index) => (
          <li key={index} onClick={() => toggle(task.id)}>
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
```

Questions:

1. Identify at least **six** problems.
2. Rewrite the component correctly.
3. Add saving to `localStorage`.

---

## Trainer Answer Key

### Section A

1. C
2. B
3. A
4. C
5. C
6. B
7. B
8. B
9. B
10. B

### Section B — Expected Points

1. The parent owns the state and passes a function (`onAddTask`) to the child. The child calls it with the new data. The parent updates its state and passes the new data back down.
2. It is duplicate information that can go out of sync. It can be calculated: `tasks.filter(t => t.completed).length`.
3. Spread is shallow. Without copying `address`, the new object would share the same `address` object with the old state (mutation risk). Every level that changes must be copied.
4. Stored data can be missing or corrupted, and `JSON.parse` throws on invalid text. A crash would break the whole app on start.
5. `useState` re-renders when changed and is used for displayed data. `useRef` does not re-render; it is used for DOM access and mutable values that are not displayed.

### Section C

1. `1` (all three calls read the same `count` value of 0).
2. `3`.
3. `3 4`.
4. `"Mumbai"` (spread is shallow; the nested object is shared).
5. The screen keeps showing `Clicked 0 times`. Changing `ref.current` does not trigger a re-render, so the new value is never displayed (it is only read on the next render caused by something else). Use `useState` for values that must appear on screen.

### Section D — Marking Guide

| Exercise | Key points | Marks |
|---|---|---|
| 1 | State in parent, callbacks as props, total price derived with `reduce` | 5 |
| 2 | `[...arr, x]`, `slice(1)`, `[...arr].sort((a,b)=>a-b)`, `map` | 5 |
| 3 | Lazy initialiser or effect for load, `setItem`, `useRef` focus | 5 |

Sample for Exercise 2:

```jsx
setNumbers((prev) => [...prev, Math.floor(Math.random() * 100)]);
setNumbers((prev) => prev.slice(1));
setNumbers((prev) => [...prev].sort((a, b) => a - b));
setNumbers((prev) => prev.map((n) => n * 2));
```

### Section E — Problems and Fix

Problems:

1. `JSON.parse(null)` returns `null`, so `tasks` may be `null` and `tasks.map` crashes. Use a fallback (`?? []`) with `try/catch`.
2. `JSON.parse(...)` is evaluated on every render; use a lazy initialiser.
3. `completed` is duplicate state; derive it.
4. `tasks.push` mutates state.
5. `setTasks(tasks)` passes the same reference.
6. `id: tasks.length` can create duplicate ids after deletion; use `crypto.randomUUID()`.
7. `toggle` mutates the task object.
8. `onClick={addTask("Test")}` calls the function during render.
9. `key={index}` is a poor key for changing lists.
10. Nothing writes to `localStorage`.

Corrected version:

```jsx
import { useEffect, useState } from "react";

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem("tasks")) ?? [];
  } catch {
    return [];
  }
}

function App() {
  const [tasks, setTasks] = useState(loadTasks);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title) {
    setTasks((prev) => [...prev, { id: crypto.randomUUID(), title, done: false }]);
  }

  function toggle(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  const completed = tasks.filter((t) => t.done).length;

  return (
    <div>
      <button onClick={() => addTask("Test")}>Add</button>
      <p>Completed: {completed}</p>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} onClick={() => toggle(task.id)}>
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
```

## Submission Requirements

Students should submit:

1. Source code for Exercises 1–3.
2. The corrected Debugging Challenge.
3. Written answers for Section B.
4. The main assignment in `../02.Task/5.3-Exercise-Task-Manager.md`.

## End-of-Day Outcome

Students should be able to share state between components, update arrays and objects without mutation, persist data across refreshes, and use `useRef` appropriately.
