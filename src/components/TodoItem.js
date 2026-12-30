import React, { useState } from "react";
import { MAX_TASK_LENGTH } from "../constants/todoConstants";

function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const startEditing = () => {
    setDraft(todo.text);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraft(todo.text);
    setIsEditing(false);
  };

  const saveEdit = () => {
    const saved = onUpdate(todo.id, { text: draft });
    if (saved) {
      setIsEditing(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      saveEdit();
    } else if (event.key === "Escape") {
      cancelEditing();
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? "is-completed" : ""}`}>
      {isEditing ? (
        <div className="todo-edit-row">
          <input
            type="text"
            className="text-input"
            value={draft}
            maxLength={MAX_TASK_LENGTH}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Edit task text"
            autoFocus
          />
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={saveEdit}
          >
            Save
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={cancelEditing}
          >
            Cancel
          </button>
        </div>
      ) : (
        <>
          <div className="todo-main">
            <label className="todo-check">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
                aria-label={`Mark "${todo.text}" as ${
                  todo.completed ? "incomplete" : "complete"
                }`}
              />
              <span className="todo-text" onDoubleClick={startEditing}>
                {todo.text}
              </span>
            </label>
          </div>

          <div className="todo-actions">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={startEditing}
              aria-label={`Edit "${todo.text}"`}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm todo-delete-btn"
              onClick={() => onDelete(todo.id)}
              aria-label={`Delete "${todo.text}"`}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
