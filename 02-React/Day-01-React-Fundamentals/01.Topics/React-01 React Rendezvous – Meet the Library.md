# React-01 React Rendezvous – Meet the Library

## 1.1 What is React?

React is a JavaScript library used to build user interfaces (UIs).

A user interface is the part of an application that users see and interact with, including:

- Navigation bars
- Buttons
- Forms
- Product cards
- Dashboards
- Tables
- Search boxes
- Notifications
- User profiles

React helps developers build these interfaces using reusable components and update them efficiently when application data changes.

### Real-life example: an e-commerce website

Imagine building an online shopping website.

The website may contain:

- A header with a logo and search bar
- A navigation menu
- A list of products
- Product cards
- A shopping cart
- A footer

Instead of creating the entire page as one large block, React allows us to divide it into smaller components.

For example:

```text
E-commerce Website
├── Header
│   ├── Logo
│   ├── SearchBar
│   └── CartButton
├── Navigation
├── ProductList
│   └── ProductCard
├── CartSummary
└── Footer
```

Each component has a specific responsibility and can be reused wherever needed.

## 1.2 Why do we use React?

Consider a task management application containing 50 tasks.

When a user marks one task as completed, several things might need to change:

- The task's status
- Its appearance
- The completed-task count
- The remaining-task count

In a traditional JavaScript approach, a developer might manually find and update different DOM elements. As an application grows, managing these updates can become complicated.

React lets developers describe what the interface should look like based on the current data. When the data changes, React updates the relevant parts of the UI.

### Main benefits of React

**1. Reusability**

Create a component once and use it in multiple places.

**2. Maintainability**

A well-organized component structure makes an application easier to update.

**3. Declarative UI**

Describe the UI for the current data instead of manually specifying every DOM update.

**4. Component-based development**

Divide a large interface into smaller, understandable pieces.

**5. Ecosystem**

React can be used with libraries and tools for routing, forms, data fetching, testing, and many other application requirements.

**6. Industry adoption**

React is widely used for interactive web applications, dashboards, e-commerce websites, and admin panels.

---

# 2. Understanding Traditional JavaScript and React

Before using React, understand the difference between imperative and declarative UI updates.

## 2.1 Traditional JavaScript approach

Consider a button that changes a message.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>JavaScript Example</title>
</head>
<body>
  <p id="message">Task is pending.</p>

  <button id="completeButton">
    Complete Task
  </button>

  <script>
    const button = document.querySelector("#completeButton");
    const message = document.querySelector("#message");

    button.addEventListener("click", () => {
      message.textContent = "Task completed!";
    });
  </script>
</body>
</html>
```

### How it works

1. JavaScript finds the button using `querySelector()`.
2. It finds the paragraph.
3. It registers a click handler.
4. When the button is clicked, it manually changes the paragraph's text.

This approach is valid and useful for many situations. However, manually coordinating numerous UI updates can become harder as an application grows.

## 2.2 React approach

The same behavior can be implemented using React state.

```jsx
import { useState } from "react";

function TaskStatus() {
  const [completed, setCompleted] = useState(false);

  return (
    <section>
      <p>
        {completed ? "Task completed!" : "Task is pending."}
      </p>

      <button
        type="button"
        onClick={() => setCompleted(true)}
      >
        Complete Task
      </button>
    </section>
  );
}

export default TaskStatus;
```

### How it works

1. `completed` stores the current status.
2. Initially, its value is `false`.
3. The JSX displays the message corresponding to that value.
4. Clicking the button updates the state to `true`.
5. React renders the updated message.

We will study `useState` and event handling in detail on Day 2. For now, focus on the idea that the UI is described using data.

### Important terminology

- **Imperative:** Describe the steps required to make a change.
- **Declarative:** Describe what the UI should look like for the current data.
- **DOM:** The browser's object representation of the HTML document.
- **Component:** A reusable part of a user interface.

React does not eliminate the need to understand HTML, CSS, JavaScript, or the DOM. It provides a structured approach to building and updating interfaces.

---

# 3. Understanding Components

## 3.1 What is a component?

A React component is a reusable piece of UI.

Components are commonly written as JavaScript functions that return JSX.

```jsx
function WelcomeMessage() {
  return <h1>Welcome to React!</h1>;
}

export default WelcomeMessage;
```

The component can be used inside another component:

```jsx
import WelcomeMessage from "./WelcomeMessage.jsx";

function App() {
  return (
    <main>
      <WelcomeMessage />
      <p>Start learning React today.</p>
    </main>
  );
}

export default App;
```

Here, `WelcomeMessage` is a component used inside `App`.

## 3.2 Real-life analogy: building a car

A car is made from smaller systems:

- Engine
- Wheels
- Seats
- Lights
- Dashboard

Each system has its own responsibility, and the systems are assembled into the final product.

React components follow a similar principle. A complete page can be assembled from smaller, reusable UI elements.

## 3.3 Examples of reusable components

| Component | Possible use |
|---|---|
| `Header` | Top section of a website |
| `Button` | Reusable action button |
| `ProductCard` | Product information |
| `StudentCard` | Student information |
| `TaskItem` | Individual task |
| `NavigationBar` | Application navigation |
| `Footer` | Bottom section of a page |

On Day 1.3, we will explore component creation, props, and composition in greater depth.

---

# 4. Understanding the React Ecosystem

React projects use several tools that serve different purposes.

## 4.1 What is JavaScript?

JavaScript is a programming language used to add logic and interactivity to web applications.

It can handle:

- Calculations
- Conditions
- Loops
- Event handling
- API requests
- Data transformations
- UI behavior

React is a JavaScript library, so students need a foundation in JavaScript before learning React.

## 4.2 What is Node.js?

Node.js is a JavaScript runtime that allows JavaScript to execute outside the browser.

In this internship, we use Node.js to run tools such as npm and Vite.

Node.js is not the same as React.

## 4.3 What is npm?

npm is the package manager commonly used with Node.js.

It helps developers:

- Install dependencies
- Manage project packages
- Run project scripts
- Track package versions

For example:

```bash
npm install
```

This command installs the dependencies defined in the project's package configuration.

## 4.4 What is Vite?

Vite is a frontend development and build tool.

It helps us:

- Create a starter project
- Run a local development server
- See code changes during development
- Build optimized files for deployment

Vite is not React itself. It is one of the tools that can be used to develop React applications.

## 4.5 How do these technologies work together?

```text
Developer
   |
   v
Writes React components and JSX
   |
   v
Vite processes the application during development
   |
   v
Browser displays the React UI
```

Node.js runs the development tooling, and npm manages the packages.

### Quick comparison

| Technology | Main purpose |
|---|---|
| JavaScript | Programming language |
| React | Building user interfaces |
| Node.js | Running JavaScript outside the browser |
| npm | Installing packages and running scripts |
| Vite | Development server and build tooling |

---

# 5. Setting Up Your Development Environment

Before creating a React project, make sure Node.js and npm are available.

## 5.1 Check Node.js

Open a terminal or command prompt and run:

```bash
node --version
```

Example output:

```text
v22.x.x
```

The exact version will depend on your installation.

## 5.2 Check npm

Run:

```bash
npm --version
```

Example output:

```text
10.x.x
```

Your actual version may differ.

## 5.3 What if the commands fail?

If the terminal says `node` or `npm` is not recognized:

1. Install a supported Node.js LTS version from the official Node.js website.
2. Complete the installation.
3. Close and reopen the terminal.
4. Run both version commands again.

Official resource:

https://nodejs.org/

**Instructor note:** Check the current Vite requirements before selecting a Node.js version for the entire internship batch.

---

# 6. Creating a React Project with Vite

We will create a project named `task-manager`. This will become the starting point for our React exercises.

## Step 1 — Open the terminal

Navigate to the folder where you want to keep your internship projects.

For example:

```bash
cd Desktop
```

Use the appropriate directory for your own system.

## Step 2 — Create the project

Run:

```bash
npm create vite@latest task-manager -- --template react
```

### Explanation

- `npm create` runs a project scaffolding tool.
- `vite@latest` requests the latest Vite scaffolding package.
- `task-manager` is the project directory name.
- `--template react` selects the React JavaScript template.

Vite may ask for confirmation or display additional prompts depending on its version.

## Step 3 — Enter the project directory

```bash
cd task-manager
```

You must run the following commands from the project directory.

## Step 4 — Install dependencies

```bash
npm install
```

This installs the packages required by the starter project.

The installation creates or updates `node_modules` and the package lock file.

## Step 5 — Start the development server

```bash
npm run dev
```

The terminal should display a local URL, often similar to:

```text
http://localhost:5173/
```

Open the exact URL shown in your terminal.

You should see the starter React application.

### What is localhost?

`localhost` refers to your own computer.

The development server lets you preview your application locally while you write code.

The port number, such as `5173`, identifies the local network port used by the server. If that port is already occupied, Vite may choose another one.

## Step 6 — Stop the development server

When you want to stop the server, return to the terminal and press:

```text
Ctrl + C
```

To start it again, run:

```bash
npm run dev
```

---

# 7. Understanding the Project Structure

A newly generated Vite React project may have a structure similar to this:

```text
task-manager/
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

The exact files can vary depending on the Vite template version.

## 7.1 The `src` folder

The `src` directory contains the main application source code.

You will usually write React components, JavaScript logic, and application styles here.

## 7.2 The `App.jsx` file

`App.jsx` commonly contains the main application component in the Vite React starter project.

Example:

```jsx
function App() {
  return (
    <main>
      <h1>My React Application</h1>
      <p>Welcome to the internship.</p>
    </main>
  );
}

export default App;
```

We will modify this file frequently during the internship.

## 7.3 The `main.jsx` file

This file connects the React application to the browser's HTML document.

A typical version looks like this:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

### Explanation

**`import { StrictMode } from "react"`**

Imports a development helper that can reveal certain problems.

**`import { createRoot } from "react-dom/client"`**

Imports the API used to mount the React application.

**`import "./index.css"`**

Loads global styles.

**`import App from "./App.jsx"`**

Imports the main application component.

**`document.getElementById("root")`**

Finds the HTML element where React will render the application.

**`createRoot(...).render(...)`**

Mounts the React component tree into that element.

In development, `StrictMode` may intentionally repeat certain checks or executions to help reveal bugs. This is expected behavior in supported cases and does not necessarily indicate a production issue.

## 7.4 The `index.html` file

The HTML file contains the document that the browser initially loads.

A simplified version looks like this:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Task Manager</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

The `root` element is where React mounts the UI.

## 7.5 The `index.css` file

This file usually contains global styles that apply across the application.

Example:

```css
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
```

## 7.6 The `App.css` file

This file commonly contains styles associated with the starter `App` component.

You can keep using it, organize styles differently, or remove unused starter styles as the project develops.

## 7.7 The `public` folder

This folder is used for static assets that should be served directly, such as certain images, icons, or files.

## 7.8 The `package.json` file

This file contains project metadata, scripts, and dependency declarations.

A simplified example:

```json
{
  "name": "task-manager",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "...",
    "react-dom": "..."
  },
  "devDependencies": {
    "vite": "..."
  }
}
```

The actual versions and dependencies depend on the generated project. Do not replace your generated `package.json` with this illustrative example.

### Important scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the production application |
| `npm run preview` | Previews the production build locally |

## 7.9 The `node_modules` folder

This folder contains installed packages.

It can become large and is normally excluded from version control because dependencies can be installed again from the package configuration.

## 7.10 The `package-lock.json` file

This file records the resolved dependency tree so installations can be more consistent across machines.

When using npm, normally keep the lock file in version control.

---

# 8. Your First React Application

Now replace the contents of `src/App.jsx` with the following code.

```jsx
function App() {
  return (
    <main>
      <h1>My First React App</h1>

      <p>I am learning React with Vite.</p>

      <button type="button">
        Start Learning
      </button>
    </main>
  );
}

export default App;
```

Save the file.

Return to the browser and check the page.

Vite normally updates the page automatically when you change source files.

### What did you just build?

- A React component named `App`
- A heading
- A paragraph
- A button
- A JSX structure describing the UI

At this stage, the button does not perform an action. We will make interfaces interactive in later sessions.

---

# 9. Adding Basic CSS

Open `src/index.css`.

You can replace the starter global styles with:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 32px;
  font-family: Arial, sans-serif;
  background: #f4f6f8;
  color: #17202a;
}

main {
  max-width: 720px;
  margin: 0 auto;
  padding: 24px;
  background: white;
  border-radius: 12px;
}

h1 {
  margin-top: 0;
}

button {
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
```

### Explanation

**`box-sizing: border-box`**

Makes width calculations more predictable by including padding and borders in the specified dimensions.

**`margin: 0`**

Removes the browser's default body margin.

**`max-width: 720px`**

Prevents the content from becoming excessively wide.

**`margin: 0 auto`**

Centers the content horizontally when there is available space.

**`border-radius: 12px`**

Rounds the corners of the content container.

**`cursor: pointer`**

Displays a pointer cursor when hovering over the button.

### Experiment

Try changing:

- Background color
- Font family
- Content width
- Padding
- Button shape
- Border radius

Observe how CSS changes the appearance without changing the React component structure.

---

# 10. Understanding the Development Workflow

A typical React development workflow is:

1. Open the project in your editor.
2. Start the development server.
3. Edit a React component.
4. Save the file.
5. Check the browser.
6. Read any terminal or browser errors.
7. Fix the problem.
8. Repeat.

### Example workflow

Suppose you want to change the page heading.

Before:

```jsx
<h1>My First React App</h1>
```

After:

```jsx
<h1>My Internship Dashboard</h1>
```

Save the file and inspect the browser.

You should see the updated heading without manually refreshing in the usual Vite development setup.

---

# 11. Common Setup Problems and Solutions

## Problem 1 — `node` or `npm` is not recognized

**Possible cause:** Node.js is not installed or the terminal cannot find it.

**Solution:**

1. Install a supported Node.js LTS release.
2. Reopen the terminal.
3. Run `node --version`.
4. Run `npm --version`.

## Problem 2 — `npm install` fails

Possible causes include:

- Network connectivity issues
- Unsupported Node.js version
- Incorrect project directory
- Package registry problems

Try:

```bash
npm install
```

from the folder containing `package.json`.

Read the error message before attempting more complex fixes.

## Problem 3 — The browser cannot open the application

Check that the development server is running.

```bash
npm run dev
```

Use the exact local URL shown in the terminal.

## Problem 4 — Port already in use

If the default port is occupied, Vite may choose another port.

Open the URL displayed in the terminal instead of assuming the application always uses port `5173`.

## Problem 5 — Blank page

Check:

- The terminal output
- The browser console
- JSX syntax
- Import paths
- Component exports
- Whether `App` is imported and rendered correctly

## Problem 6 — Component is not found

Check that:

- The file exists.
- The import path is correct.
- The filename capitalization matches.
- The component is exported.
- The import style matches the export style.

## Problem 7 — Changes do not appear

Try:

1. Saving the file.
2. Checking for syntax errors.
3. Confirming that the correct project is running.
4. Checking the terminal for compilation errors.
5. Refreshing the browser if necessary.

---

# 12. Mini Tutorial — Build a Learning Dashboard

Now combine the ideas from this session into a small project.

## Step 1 — Update `src/App.jsx`

```jsx
function Header() {
  return (
    <header>
      <h1>MERN Stack Internship</h1>
      <p>Frontend Learning Dashboard</p>
    </header>
  );
}

function WelcomeSection() {
  return (
    <section>
      <h2>Welcome, Student!</h2>
      <p>Your React learning journey starts here.</p>
    </section>
  );
}

function LearningSection() {
  return (
    <section>
      <h2>Today's Learning Goals</h2>

      <ul>
        <li>Understand React</li>
        <li>Set up a Vite project</li>
        <li>Explore the project structure</li>
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <p> — React Fundamentals</p>
    </footer>
  );
}

function App() {
  return (
    <main className="dashboard">
      <Header />
      <WelcomeSection />
      <LearningSection />
      <Footer />
    </main>
  );
}

export default App;
```

## Step 2 — Update `src/index.css`

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 24px;
  font-family: Arial, sans-serif;
  background: #f3f5f7;
  color: #202124;
}

.dashboard {
  max-width: 800px;
  margin: 0 auto;
}

header,
section,
footer {
  margin-bottom: 16px;
  padding: 20px;
  border-radius: 10px;
  background: white;
}

header {
  background: #202124;
  color: white;
}

footer {
  text-align: center;
  color: #555;
}

@media (max-width: 600px) {
  body {
    padding: 12px;
  }

  header,
  section,
  footer {
    padding: 16px;
  }
}
```

## Step 3 — Test your dashboard

Verify that:

- The header appears.
- The welcome section appears.
- The learning goals are displayed as a list.
- The footer appears.
- CSS styles are applied.
- The layout remains usable on a smaller screen.

## Step 4 — Experiment

Make these changes:

1. Change the dashboard title.
2. Add two additional learning goals.
3. Change the welcome message.
4. Change the background color.
5. Add another section describing the internship.
6. Create a new component named `Announcement`.
7. Render the `Announcement` component inside `App`.

This prepares you for Session 1.3, where we will study reusable components and props more deeply.

---

# 13. Individual Practice Tasks

Complete these tasks in your own Vite React project.

## Task 1 — Project Setup

1. Create a Vite React project.
2. Install dependencies.
3. Run the development server.
4. Open the application in your browser.
5. Identify the important files in the project.

## Task 2 — Personal Learning Page

Create a page displaying:

- A heading
- Your name
- Your internship role
- Your current learning goal
- A list of three technologies you want to learn

Use JSX to structure the page.

## Task 3 — CSS Customization

Style your page using CSS.

Requirements:

- Set a background color.
- Choose a font.
- Center the main content.
- Add padding and spacing.
- Style a button.
- Make the page usable on mobile screens.

## Task 4 — Component Practice

Create these components:

- `Header`
- `WelcomeSection`
- `LearningGoals`
- `Footer`

Render them inside `App`.

## Task 5 — Debugging Practice

Intentionally introduce one small JSX syntax error.

Observe the error, identify its cause, and correct it.

Write down:

- What error occurred?
- Which file contained it?
- How did you find the issue?
- How did you fix it?

---

# 14. Group Activities

Work in groups of 3–4 students.

## Group Task 1 — Learning Portal UI

Build a basic learning portal with:

- Header
- Navigation section
- Welcome message
- Learning goals
- Footer

Each group member should implement at least one part of the interface.

## Group Task 2 — Component Identification

Choose a real application, such as:

- Amazon
- Swiggy
- YouTube
- LinkedIn
- An employee management dashboard

Identify at least eight possible components.

For each component, discuss:

1. What is its responsibility?
2. Where can it be reused?
3. What information might it need?
4. Which components might contain it?

## Group Task 3 — Environment Setup Challenge

Each student should independently:

1. Open the terminal.
2. Check Node.js and npm versions.
3. Create a Vite React project.
4. Run the development server.
5. Modify `App.jsx`.
6. Explain the role of `main.jsx`.

Group members can review each other's setup.

## Group Task 4 — Error Diagnosis

The instructor will introduce common errors such as:

- Missing dependencies
- Incorrect import paths
- Missing closing JSX tags
- Incorrect component exports
- Wrong development server URL

Students must identify the error, explain the cause, and demonstrate the correction.

---

# 15. MCQs — React Introduction and Setup

**Each question carries 1 mark.**

### Question 1

What is React primarily used for?

A. Building user interfaces  
B. Managing operating systems  
C. Replacing databases  
D. Installing packages

### Question 2

Which technology is the JavaScript library in our stack?

A. Vite  
B. React  
C. npm  
D. Node.js

### Question 3

What is Node.js?

A. A CSS framework  
B. A JavaScript runtime  
C. A database  
D. A React component

### Question 4

What is npm commonly used for?

A. Styling components  
B. Managing packages and project scripts  
C. Designing images  
D. Writing HTML only

### Question 5

What is Vite?

A. A frontend development and build tool  
B. A database server  
C. A replacement for JavaScript  
D. A CSS property

### Question 6

Which command creates a React project using the Vite template?

A. `npm run react`  
B. `npm create vite@latest task-manager -- --template react`  
C. `node create-react`  
D. `npm install react-project`

### Question 7

Which command starts the development server in the standard Vite template?

A. `npm run dev`  
B. `npm run database`  
C. `node install`  
D. `npm create server`

### Question 8

Which file commonly contains the main application component?

A. `package-lock.json`  
B. `App.jsx`  
C. `node_modules`  
D. `vite.config.js`

### Question 9

What is the purpose of `main.jsx`?

A. It commonly mounts the React application into the root HTML element.  
B. It stores all database records.  
C. It installs npm.  
D. It replaces the browser.

### Question 10

Where are installed project packages normally stored?

A. `public`  
B. `node_modules`  
C. `index.html`  
D. `App.jsx`

### Question 11

What is the purpose of `package.json`?

A. To define project metadata, scripts, and dependencies  
B. To store all React components  
C. To store CSS styles only  
D. To replace the HTML document

### Question 12

What does `npm run build` normally do in a Vite project?

A. Creates a production build  
B. Opens the browser console  
C. Deletes the source code  
D. Installs an operating system

### Question 13

What does `localhost` usually refer to?

A. A remote production server  
B. Your own computer  
C. A public database  
D. A browser extension

### Question 14

Why are components useful?

A. They remove the need for JavaScript  
B. They make reusable UI pieces easier to organize  
C. They automatically create databases  
D. They replace CSS entirely

### Question 15

What should you do if the browser displays a blank React page?

A. Immediately delete the entire project  
B. Ignore all errors  
C. Check the terminal, browser console, JSX, and imports  
D. Reinstall the operating system

---

# 16. Short-Answer and Viva Questions

Answer in your own words.

1. What is React?
2. Why do developers use React?
3. What is a user interface?
4. Explain component-based development.
5. What is the difference between React and Vite?
6. What is Node.js?
7. What does npm do?
8. Why do we use `npm install`?
9. What happens when `npm run dev` is executed?
10. What is `localhost`?
11. What is the role of `App.jsx`?
12. What is the role of `main.jsx`?
13. What is the purpose of `index.html`?
14. Why does the React application need a root element?
15. What is the purpose of `package.json`?
16. What is the difference between `src` and `public`?
17. Why is `node_modules` usually excluded from Git?
18. How does React differ from manually updating DOM elements?
19. What is a component tree?
20. How would you debug a React application that fails to start?

---

# 17. Answer Key

## MCQ Answers

| Question | Correct Answer | Explanation |
|---|---|---|
| 1 | A | React is used to build user interfaces. |
| 2 | B | React is the UI library. |
| 3 | B | Node.js runs JavaScript outside the browser. |
| 4 | B | npm manages packages and project scripts. |
| 5 | A | Vite provides development and build tooling. |
| 6 | B | This command scaffolds a Vite React project. |
| 7 | A | `npm run dev` starts the development server. |
| 8 | B | `App.jsx` commonly contains the main application component. |
| 9 | A | `main.jsx` commonly mounts the React application. |
| 10 | B | Installed dependencies are stored in `node_modules`. |
| 11 | A | `package.json` defines metadata, scripts, and dependencies. |
| 12 | A | The build command creates production-ready assets. |
| 13 | B | `localhost` refers to the local machine. |
| 14 | B | Components help organize and reuse UI. |
| 15 | C | Logs and source code are the right places to begin debugging. |

## Practical Assessment Checklist

A successful submission should:

- Run locally through Vite.
- Use a valid React component.
- Include meaningful JSX.
- Include multiple sections or components.
- Use basic CSS.
- Have no unresolved syntax errors.
- Demonstrate a working development workflow.
- Be explainable by the student.

---

# 18. Day 1.1 Completion Checklist

- [ ] I understand what React is.
- [ ] I can explain the purpose of components.
- [ ] I understand the difference between React, Node.js, npm, and Vite.
- [ ] I can check Node.js and npm versions.
- [ ] I can create a Vite React project.
- [ ] I can start and stop the development server.
- [ ] I understand `App.jsx` and `main.jsx`.
- [ ] I understand the purpose of `index.html`.
- [ ] I can edit JSX and CSS.
- [ ] I can identify basic setup errors.
- [ ] I have built the Learning Dashboard.
- [ ] I can explain my project structure to the instructor.

---

