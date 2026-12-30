import React, { useState } from "react";
import { MAX_TASK_LENGTH } from "../constants/todoConstants";

function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const added = onAdd({ text });
    if (added) {
      setText("");
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <div className="todo-form-main">
        <label htmlFor="new-todo-input" className="sr-only">
          New task
        </label>
        <input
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
    </form>
  );
}

export default TodoForm;
