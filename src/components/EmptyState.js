import React from "react";

function EmptyState({ hasTodos, onResetFilters }) {
  return (
    <div className="empty-state" role="status">
      <p className="empty-title">
        {hasTodos ? "No matching tasks found" : "Your task list is empty"}
      </p>
      <p className="empty-subtitle">
        {hasTodos
          ? "Try changing your search query or filter options."
          : "Add a task above to start organizing your day."}
      </p>
      {hasTodos && onResetFilters && (
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onResetFilters}
        >
          Reset filters
        </button>
      )}
    </div>
  );
}

export default EmptyState;
