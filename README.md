# React Todo App

A modern, responsive task management application built with **React 19** and zero extra UI dependencies. Tasks are stored locally in the browser with full support for priorities, categories, due dates, search, filtering, sorting, dark mode, undo delete, and JSON backup/restore.

## Features

- **Task CRUD & Inline Editing** — Add tasks with validation, double-click or click **Edit** to update inline, toggle completion, and delete with **Undo** toast support.
- **Priorities, Categories & Due Dates** — Assign `Low`, `Medium`, or `High` priority, categorize tasks (`Work`, `Personal`, `Shopping`, `Health`, `Learning`, `General`), and track overdue or due-today indicators.
- **Search, Filter & Sort** — Filter by status (`All`, `Active`, `Completed`), filter by category, search live by text or category, and sort by newest, oldest, priority, due date, or alphabetical order.
- **Stats & Progress Bar** — Live counters for Total, Active, Done, and Overdue tasks with a completion progress bar.
- **Bulk Actions & Safety** — Toggle all tasks, clear completed tasks, or clear all tasks with a confirmation dialog.
- **Local Persistence & JSON Backup** — Automatically saves to `localStorage` (including migration from legacy string tasks) and supports JSON export/import.
- **Light / Dark Theme** — Respects system preference on first visit and persists your toggle.
- **Accessible & Responsive** — Semantic HTML, ARIA labels, `focus-visible` outlines, keyboard shortcut (`Ctrl+K` / `Cmd+K` to focus input), reduced-motion support, and mobile-friendly layout.

## Project Structure

```text
src/
├── components/
│   ├── ConfirmDialog.js
│   ├── EmptyState.js
│   ├── ErrorBoundary.js
│   ├── FilterBar.js
│   ├── Footer.js
│   ├── Header.js
│   ├── ImportExportBar.js
│   ├── SearchBar.js
│   ├── ThemeToggle.js
│   ├── Toast.js
│   ├── Todo.js
│   ├── TodoForm.js
│   ├── TodoItem.js
│   └── TodoStats.js
├── constants/
│   └── todoConstants.js
├── hooks/
│   ├── useLocalStorage.js
│   ├── useTheme.js
│   └── useTodos.js
├── utils/
│   ├── __tests__/
│   │   ├── dateUtils.test.js
│   │   ├── storage.test.js
│   │   ├── todoFilters.test.js
│   │   ├── todoStats.test.js
│   │   └── validation.test.js
│   ├── dateUtils.js
│   ├── idGenerator.js
│   ├── storage.js
│   ├── todoFilters.js
│   ├── todoStats.js
│   └── validation.js
├── App.css
├── App.js
├── App.test.js
├── index.css
└── index.js
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run test suite
npm test

# Create production build
npm run build
```

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl+K` / `Cmd+K` | Focus the new task input |
| `Enter` | Submit new task or save inline edit |
| `Escape` | Cancel inline edit or close confirm dialog |

## License

MIT
