# JS-14 JSON Jungle – Data Transform Safari

## Learning Objectives

Understand JSON, convert between JavaScript objects and JSON strings, process API-style data, and transform data into formats suitable for application interfaces.

## 1. What Is JSON?

JSON stands for JavaScript Object Notation. It is a text format used to exchange structured data between applications.

Example JSON:

```json
{
  "id": 1,
  "name": "Asha",
  "active": true,
  "skills": ["JavaScript", "React"]
}
```

JSON resembles JavaScript object syntax, but JSON property names and string values must use double quotes. JSON does not support functions, `undefined`, or comments.

## 2. `JSON.stringify()`

Use `JSON.stringify()` to convert a JavaScript value into a JSON string.

```javascript
const student = {
  name: "Asha",
  marks: 85
};

const jsonString = JSON.stringify(student);

console.log(jsonString);
console.log(typeof jsonString);
```

**Output:**
```text
{"name":"Asha","marks":85}
string
```

You can also format JSON for readability:

```javascript
console.log(JSON.stringify(student, null, 2));
```

## 3. `JSON.parse()`

Use `JSON.parse()` to convert valid JSON text into a JavaScript value.

```javascript
const jsonString = '{"name":"Ravi","marks":75}';

const student = JSON.parse(jsonString);

console.log(student.name);  // Ravi
console.log(student.marks); // 75
```

Invalid JSON causes a parsing error, so handle untrusted or potentially invalid input appropriately.

```javascript
try {
  const data = JSON.parse('{"name":}');
  console.log(data);
} catch (error) {
  console.error("Invalid JSON");
}
```

## 4. Transforming API-Style Data

Applications often receive more data than they need. Transform the response into the fields required by the UI.

```javascript
const users = [
  { id: 1, name: "Asha", email: "asha@example.com", active: true },
  { id: 2, name: "Ravi", email: "ravi@example.com", active: false },
  { id: 3, name: "Neha", email: "neha@example.com", active: true }
];

const activeUsers = users
  .filter(user => user.active)
  .map(user => ({
    id: user.id,
    displayName: user.name,
    email: user.email
  }));

console.log(activeUsers);
```

This example filters inactive users and then creates new objects containing only the required properties.

## 5. Sorting Data

The `sort()` method sorts an array in place, meaning it changes the original array.

```javascript
const prices = [500, 100, 900, 300];

prices.sort((a, b) => a - b);

console.log(prices); // [100, 300, 500, 900]
```

To preserve the original array, sort a copy:

```javascript
const original = [500, 100, 900, 300];

const sorted = [...original].sort((a, b) => a - b);

console.log(sorted);
console.log(original);
```

For numbers, always provide a comparison function when numerical ordering is intended.

## 6. Reducing Data with `reduce()`

`reduce()` combines array elements into a single result, such as a total or frequency map.

```javascript
const prices = [100, 200, 300];

const total = prices.reduce((sum, price) => {
  return sum + price;
}, 0);

console.log(total); // 600
```

Another example: count active users.

```javascript
const users = [
  { name: "Asha", active: true },
  { name: "Ravi", active: false },
  { name: "Neha", active: true }
];

const activeCount = users.reduce((count, user) => {
  return count + (user.active ? 1 : 0);
}, 0);

console.log(activeCount); // 2
```

The initial value `0` is the starting accumulator.

## Practice Tasks

### Task 1 — JSON Conversion
Create a student object, convert it into a JSON string, and parse the string back into a JavaScript object.

### Task 2 — Error Handling
Attempt to parse invalid JSON and display a friendly error message.

### Task 3 — Data Transformation
Given an array of users, create a new array containing only active users' names and emails.

### Task 4 — Sorting
Sort an array of product prices in ascending and descending order without modifying the original array.

### Task 5 — Reduce
Calculate the total price of products in an array of objects containing `name` and `price`.

### Task 6 — Data Summary
Given an array of student objects, calculate the average marks and create a separate array of students who scored at least 70.

## Review Questions

1. What is the difference between a JavaScript object and a JSON string?
2. What do `JSON.stringify()` and `JSON.parse()` do?
3. Why does `sort()` sometimes produce unexpected numeric ordering?
4. What does `reduce()` return?
5. How can you sort an array without changing the original?

## Completion Criteria

Students can convert JSON, transform arrays of objects, sort data safely, and calculate aggregate results using `reduce()`.
