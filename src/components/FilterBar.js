import React from "react";
import {
  CATEGORIES,
  FILTER_OPTIONS,
  SORT_OPTION_LIST,
} from "../constants/todoConstants";

function FilterBar({
  status,
  onStatusChange,
  category,
  onCategoryChange,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-pills" role="group" aria-label="Filter tasks by status">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`filter-pill ${status === option.value ? "is-active" : ""}`}
            onClick={() => onStatusChange(option.value)}
            aria-pressed={status === option.value}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="filter-selects">
        <select
          className="select-input"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          className="select-input"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort tasks"
        >
          {SORT_OPTION_LIST.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default FilterBar;
