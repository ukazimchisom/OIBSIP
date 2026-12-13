# ✅ Todo App

A clean, dependency-free to-do list application built with **HTML5, CSS3, and Vanilla JavaScript**. Manage your daily tasks with add, complete, edit, and delete functionality — all organised into **Pending** and **Completed** lists, with **localStorage persistence**, **timestamps**, **live counts**, and **friendly empty states**.

> No frameworks. No build step. No dependencies. Just open `index.html` and go.

---

## 📖 Table of Contents

- [Features](#-features)
- [Demo](#-demo)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running Locally](#running-locally)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [Data Model](#-data-model)
- [Browser Support](#-browser-support)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [Commit Convention](#-commit-convention)
- [License](#-license)
- [Acknowledgements](#-acknowledgements)
- [Contact](#-contact)

---

## ✨ Features

| Feature                          | Description                                                                                    |
| -------------------------------- | ---------------------------------------------------------------------------------------------- |
| ➕ **Add tasks**                 | Type in the input and press **Add Task** (or hit **Enter**) to create a new task.              |
| ⏳ **Pending & Completed lists** | Tasks are automatically sorted into two columns based on their status.                         |
| ☑️ **Toggle complete**           | Check the checkbox to move a task between Pending and Completed.                               |
| ✏️ **Inline editing**            | Click **Edit** to modify a task's text in place. Press **Enter** to save or **Esc** to cancel. |
| 🗑️ **Delete tasks**              | Permanently remove a task from either list with one click.                                     |
| 🔢 **Live counts**               | See `(X pending)` and `(Y completed)` above each list, updated in real time.                   |
| 🕒 **Timestamps**                | Every task shows when it was added — and when it was completed.                                |
| 💾 **Persistence**               | Tasks are saved to `localStorage` and survive page refreshes and browser restarts.             |
| 🪣 **Empty states**              | Friendly messages appear when a list has no items.                                             |
| 📱 **Responsive**                | Single column on mobile, two columns on desktop.                                               |
| ♿ **Accessible**                | Semantic HTML, keyboard-friendly controls, focusable actions.                                  |

---

## 🎬 Demo

[Watch Todo App Demo](https://github.com/ukazimchisom/OIBSIP/releases/download/v1.0.0/Todo.mp4)

## Screenshot

![Todo App screenshot](/webDev-L2-Todo-App/images/todo-screenshot.png)

> Replace with a screenshot or animated GIF once available.

```
┌───────────────────────────────────────────────┐
│  My Todo List                                 │
│  ┌─────────────────────────┐  ┌────────────┐  │
│  │ What needs to be done?  │  │ Add Task   │  │
│  └─────────────────────────┘  └────────────┘  │
│                                               │
│  Pending (2 pending)   │   Completed (1 completed)
│  ──────────────────────┼──────────────────────
│  ☐ Buy groceries       │   ☑ Ship v1.0
│    Added 12/06/2026    │     Added 12/06/2026
│    [Edit] [Delete]     │     • Completed 12/06/2026
│                        │     [Edit] [Delete]
│  ☐ Write README        │
│    Added 12/06/2026    │
│    [Edit] [Delete]     │
└───────────────────────────────────────────────┘
```

---

## 🧰 Tech Stack

- **HTML5** — semantic structure
- **CSS3** — Flexbox layout, responsive design, custom properties ready
- **JavaScript (ES6+)** — DOM manipulation, event delegation-free simplicity, `localStorage` API
- **No build tools, no bundlers, no npm dependencies**

> Optional alternative: the app is small enough to be re-implemented in **Alpine.js** if you prefer declarative reactivity — see the Roadmap.

---

## 🚀 Getting Started

### Prerequisites

A modern browser. That's it. No Node.js, no package manager required.

If you'd like a local dev server (recommended to avoid `file://` quirks with `localStorage` in some browsers), you'll need **Node.js 18+** _or_ **Python 3**.

### Installation

Clone the repository:

```bash
git clone https://github.com/your-username/todo-app.git
cd todo-app
```

No dependencies to install.

### Running Locally

**Option 1 — Open the file directly**

```bash
open index.html        # macOS
xdg-open index.html    # Linux
start index.html       # Windows
```

**Option 2 — Serve with Python**

```bash
python3 -m http.server 8080
# Visit http://localhost:8080
```

**Option 3 — Serve with Node**

```bash
npx serve .
# Visit the URL it prints (usually http://localhost:3000)
```

**Option 4 — VS Code Live Server**

Install the _Live Server_ extension, right-click `index.html` → **Open with Live Server**.

---

## 🖱️ Usage

1. **Add a task** — Type into the input field and click **Add Task** or press **Enter**.
2. **Complete a task** — Tick the checkbox next to a task. It moves to the **Completed** list and is timestamped.
3. **Un-complete a task** — Untick the checkbox in the Completed list to send it back to Pending.
4. **Edit a task** — Click **Edit**, change the text, and press **Enter** to save or **Esc** to cancel.
5. **Delete a task** — Click **Delete**; the task is removed permanently (from both lists, depending on where it lives).
6. **Refresh the page** — Your tasks are still there, thanks to `localStorage`.

### Keyboard shortcuts

| Key                     | Action      |
| ----------------------- | ----------- |
| `Enter` (in input)      | Add task    |
| `Enter` (while editing) | Save edit   |
| `Esc` (while editing)   | Cancel edit |

---

## 📁 Project Structure

```
todo-app/
├── index.html      # Markup: input, lists, counts
├── style.css       # Layout, theme, responsive rules
├── script.js       # App logic: state, rendering, persistence
└── README.md       # You are here
```

---

## ⚙️ How It Works

The app follows a simple **unidirectional state → render** flow:

```
       ┌──────────────┐
       │  tasks[]     │  ← in-memory array (source of truth)
       └──────┬───────┘
              │
     mutate  │  (add / toggle / edit / delete)
              ▼
       ┌──────────────┐
       │   render()   │  ← rebuilds both <ul>s from state
       └──────┬───────┘
              │
              ▼
       ┌──────────────┐
       │ saveTasks()  │  ← writes to localStorage
       └──────────────┘
```

- **Single source of truth:** the `tasks` array. The DOM is always derived from it.
- **`render()`** clears and rebuilds both lists, updates counts, applies empty states, and calls `saveTasks()`.
- **`loadTasks()`** reads from `localStorage` _before_ the first render, so saved tasks survive reloads.
- **`localStorage` key:** `todo-app-tasks` (JSON-encoded array).

---

## 🗃️ Data Model

Each task is a plain object:

```js
{
  id:          Number,   // Date.now() at creation — unique enough for a single user
  text:        String,   // the task description
  completed:   Boolean,  // false = pending, true = completed
  createdAt:   Number,   // epoch ms
  completedAt: Number | null  // epoch ms when completed, null if pending
}
```

Example:

```json
[
  {
    "id": 1764950400000,
    "text": "Buy groceries",
    "completed": false,
    "createdAt": 1764950400000,
    "completedAt": null
  },
  {
    "id": 1764950500000,
    "text": "Ship v1.0",
    "completed": true,
    "createdAt": 1764950500000,
    "completedAt": 1764950550000
  }
]
```

---

## 🌐 Browser Support

| Browser                         | Status           |
| ------------------------------- | ---------------- |
| Chrome / Edge (last 2 versions) | ✅ Supported     |
| Firefox (last 2 versions)       | ✅ Supported     |
| Safari (last 2 versions)        | ✅ Supported     |
| Mobile Safari / Chrome Android  | ✅ Supported     |
| Internet Explorer               | ❌ Not supported |

> `localStorage` is available in all supported browsers. In private/incognito modes it may be cleared when the tab closes — that's expected browser behaviour.

---

## 🗺️ Roadmap

Planned and considered enhancements — contributions welcome:

- [ ] **Filters / search** — filter by text or status
- [ ] **Drag-and-drop reordering** — reorder tasks within a list
- [ ] **Due dates & reminders** — optional due date per task
- [ ] **Categories / tags** — colour-coded labels
- [ ] **Dark mode** — auto-detected via `prefers-color-scheme` + manual toggle
- [ ] **Undo delete** — soft-delete with a temporary "Undo" toast
- [ ] **Export / import** — JSON file backup & restore
- [ ] **Alpine.js refactor** — a declarative-reactive variant of the same app
- [ ] **Unit tests** — Vitest or Jest for state logic
- [ ] **PWA support** — installable + offline via service worker

---

## 🤝 Contributing

Contributions are welcome! To get started:

1. **Fork** the repository.
2. **Create a branch** for your feature or fix:
   ```bash
   git checkout -b feat/your-feature
   ```
3. **Make your changes** following the existing code style (2-space indent, double quotes, semicolons).
4. **Test manually** in at least two browsers.
5. **Commit** using the [commit convention](#-commit-convention) below.
6. **Open a Pull Request** with a clear description and, if UI-related, a screenshot or short screen recording.

### Guidelines

- Keep the app **dependency-free** unless there's a strong reason otherwise.
- Prefer **small, focused PRs** over large multi-feature changes.
- Update this README if you add a feature or change behaviour.
- Be kind. Follow the [Contributor Covenant](https://www.contributor-covenant.org/).

---

## 📝 Commit Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>
```

Common types used here:

| Type       | When to use                                             |
| ---------- | ------------------------------------------------------- |
| `feat`     | A new user-facing feature                               |
| `fix`      | A bug fix                                               |
| `style`    | CSS or formatting-only changes                          |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `docs`     | README or comments only                                 |
| `chore`    | Tooling, config, or scaffolding                         |
| `test`     | Adding or updating tests                                |

**Examples from this project's history:**

```
chore: scaffold project with HTML, CSS, and JS entry files
feat: add task input field and submit handler
feat: render pending tasks list from in-memory state
feat: toggle tasks complete and move between pending/completed lists
feat: enable inline editing of task text with Enter/Escape support
feat: add delete button to permanently remove tasks
feat: display pending and completed task count indicators
feat: show created and completed timestamps on each task
feat: persist tasks across page refreshes using localStorage
feat: display friendly empty-state messages for each list
style: add responsive two-column layout for pending/completed lists
docs: add README with project overview and run instructions
fix: repair broken task rendering, remove duplicate render/state, and preserve localStorage on load
```

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for details.

```
MIT License

Copyright (c) 2026 Your Name

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

> If you use MIT, create a `LICENSE` file at the repo root containing the text above.

---

## 🙏 Acknowledgements

- Inspired by every to-do list ever written — this one is deliberately small and readable.
- Layout and interactions follow common patterns from [TodoMVC](https://todomvc.com/).
- Built as a learning / portfolio project to demonstrate **clean state management without a framework**.

---

## 📬 Contact

**Your Name**

- GitHub: [@your-username](https://github.com/ukazimchisom)
- Email: chisomukazim@gmail.com

---

<p align="center">
  Made with ❤️ and vanilla JavaScript.
</p>
