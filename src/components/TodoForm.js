import React, { useState } from "react";
import {
  CATEGORIES,
  DEFAULT_CATEGORY,
  MAX_TASK_LENGTH,
  PRIORITIES,
  PRIORITY_OPTIONS,
} from "../constants/todoConstants";

function TodoForm({ onAdd, inputRef }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState(PRIORITIES.MEDIUM);
  const [category, setCategory] = useState(DEFAULT_CATEGORY);
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const added = onAdd({ text, priority, category, dueDate });
    if (added) {
      setText("");
      setDueDate("");
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <div className="todo-form-main">
        <label htmlFor="new-todo-input" className="sr-only">
          New task
        </label>
        <input
          ref={inputRef}
          id="new-todo-input"
          type="text"
          className="text-input"
          placeholder="What needs to be done?"
          value={text}
          maxLength={MAX_TASK_LENGTH}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Add Task
        </button>
      </div>

      <div className="todo-form-meta">
        <label className="meta-field">
          <span>Priority</span>
          <select
            className="select-input"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            aria-label="Task priority"
          >
            {PRIORITY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label className="meta-field">
          <span>Category</span>
          <select
            className="select-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Task category"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="meta-field">
          <span>Due date</span>
          <input
            type="date"
            className="date-input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            aria-label="Task due date"
          />
        </label>
      </div>
    </form>
  );
}

export default TodoForm;
