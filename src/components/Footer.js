import React from "react";

function Footer({
  totalCount,
  activeCount,
  completedCount,
  onToggleAll,
  onClearCompleted,
  onRequestClearAll,
}) {
  if (totalCount === 0) return null;

  const allCompleted = activeCount === 0;

  return (
    <footer className="todo-footer">
      <span className="footer-count">
        <strong>{activeCount}</strong> {activeCount === 1 ? "task" : "tasks"} left
      </span>

      <div className="footer-actions">
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onToggleAll}
        >
          {allCompleted ? "Mark all active" : "Complete all"}
        </button>

        {completedCount > 0 && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClearCompleted}
          >
            Clear completed ({completedCount})
          </button>
        )}

        <button
          type="button"
          className="btn btn-ghost btn-sm todo-delete-btn"
          onClick={onRequestClearAll}
        >
          Clear all
        </button>
      </div>
    </footer>
  );
}

export default Footer;
