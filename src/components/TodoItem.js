import React from "react";

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? "is-completed" : ""}`}>
      <label className="todo-check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Mark "${todo.text}" as ${
            todo.completed ? "incomplete" : "complete"
          }`}
        />
        <span className="todo-text">{todo.text}</span>
      </label>

      <div className="todo-actions">
        <button
          type="button"
          className="btn btn-ghost btn-sm todo-delete-btn"
          onClick={() => onDelete(todo.id)}
          aria-label={`Delete "${todo.text}"`}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
