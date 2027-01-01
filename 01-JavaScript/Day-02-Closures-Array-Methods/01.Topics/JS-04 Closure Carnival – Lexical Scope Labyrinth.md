# JS-04 Closure Carnival – Lexical Scope Labyrinth

## Learning Objectives

By the end of this session, students should understand lexical scope, nested functions, closures, and how closures help maintain private data.

## 1. Lexical Scope

Lexical scope means a function can access variables defined in its surrounding scope. JavaScript determines this from where the function is written, not where it is called.

```javascript
const course = "MERN Stack";

function displayCourse() {
  console.log(course);
}

displayCourse(); // MERN Stack
```

The function can access `course` because it is declared in the outer scope.

## 2. Nested Functions

A function can be declared inside another function. The inner function can access variables from its parent function.

```javascript
function outer() {
  const message = "Hello from outer";

  function inner() {
    console.log(message);
  }

  inner();
}

outer(); // Hello from outer
```

The inner function has access to `message`, but the outer function cannot directly access variables declared only inside `inner()`.

## 3. What Is a Closure?

A closure is when an inner function remembers and accesses variables from its outer function, even after the outer function has finished executing.

```javascript
function createCounter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const counter = createCounter();

counter(); // 1
counter(); // 2
counter(); // 3
```
**How it works:**

1. `createCounter()` creates the variable `count`.
2. It returns an inner function.
3. The returned function retains access to `count`.
4. Each call updates the same retained variable.


```
function greet() {
  let name = "Rahil";

  return function () {
    console.log("Hello " + name);
  };
}

const sayHello = greet();

sayHello(); // Hello Rahil

```


This is a closure.

## 4. Multiple Closures

Each call to a function that creates a closure can maintain its own separate state.

```javascript
function createCounter() {
  let count = 0;

  return () => ++count;
}

const counterA = createCounter();
const counterB = createCounter();

console.log(counterA()); // 1
console.log(counterA()); // 2
console.log(counterB()); // 1
```

`counterA` and `counterB` have separate `count` variables.


## Practice Tasks

### Task 1 — Lexical Scope
Create a global variable `company` and access it inside a function. Then create a local variable with the same name and observe the result.

### Task 2 — Nested Functions
Create an outer function containing a `name` variable and an inner function that prints it.

### Task 3 — Counter Closure
Create a counter that starts at 10 and increases by 2 every time it is called.

### Task 4 — Private Data
Create a function `createUser()` that stores a username privately and returns a method to retrieve it.

### Task 5 — Independent Closures
Create two counters using the same counter factory. Demonstrate that their values are independent.

## Review Questions

1. What is lexical scope?
2. What is a closure?
3. Does a closure retain access to outer variables after the outer function returns?
4. Why does each counter in the example maintain a separate value?
5. Give one practical use case for closures.

## Completion Criteria

Students should be able to explain closures, write a counter using a closure, and demonstrate how closures retain access to surrounding variables.
