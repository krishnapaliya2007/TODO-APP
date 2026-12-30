import {
  FILTERS,
  PRIORITY_RANK,
  SORT_OPTIONS,
} from "../constants/todoConstants";

/**
 * Filters todos by completion status.
 */
export function filterByStatus(todos, status) {
  if (!Array.isArray(todos)) return [];
  if (status === FILTERS.ACTIVE) {
    return todos.filter((todo) => !todo.completed);
  }
  if (status === FILTERS.COMPLETED) {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
}

/**
 * Filters todos by category name ("All" disables filtering).
 */
export function filterByCategory(todos, category) {
  if (!Array.isArray(todos)) return [];
  if (!category || category === "All") return todos;
  return todos.filter((todo) => todo.category === category);
}

/**
 * Filters todos by a case-insensitive search query against text or category.
 */
export function filterBySearch(todos, query) {
  if (!Array.isArray(todos)) return [];
  const normalized = (query || "").trim().toLowerCase();
  if (!normalized) return todos;

  return todos.filter(
    (todo) =>
      todo.text.toLowerCase().includes(normalized) ||
      (todo.category && todo.category.toLowerCase().includes(normalized))
  );
}

/**
 * Applies status, category, and search filters in sequence.
 */
export function filterTodos(todos, { status = FILTERS.ALL, category = "All", query = "" } = {}) {
  const byStatus = filterByStatus(todos, status);
  const byCategory = filterByCategory(byStatus, category);
  return filterBySearch(byCategory, query);
}

/**
 * Returns a new sorted array of todos based on the selected sort mode.
 */
export function sortTodos(todos, sortBy = SORT_OPTIONS.CREATED_DESC) {
  if (!Array.isArray(todos)) return [];
  const copy = [...todos];

  switch (sortBy) {
    case SORT_OPTIONS.CREATED_ASC:
      return copy.sort((a, b) =>
        (a.createdAt || "").localeCompare(b.createdAt || "")
      );

    case SORT_OPTIONS.PRIORITY_DESC:
      return copy.sort((a, b) => {
        const diff = (PRIORITY_RANK[b.priority] || 0) - (PRIORITY_RANK[a.priority] || 0);
        if (diff !== 0) return diff;
        return (b.createdAt || "").localeCompare(a.createdAt || "");
      });

    case SORT_OPTIONS.DUE_DATE_ASC:
      return copy.sort((a, b) => {
        if (a.dueDate && !b.dueDate) return -1;
        if (!a.dueDate && b.dueDate) return 1;
        if (a.dueDate && b.dueDate && a.dueDate !== b.dueDate) {
          return a.dueDate.localeCompare(b.dueDate);
        }
        return (PRIORITY_RANK[b.priority] || 0) - (PRIORITY_RANK[a.priority] || 0);
      });

    case SORT_OPTIONS.ALPHA_ASC:
      return copy.sort((a, b) =>
        a.text.toLowerCase().localeCompare(b.text.toLowerCase())
      );

    case SORT_OPTIONS.CREATED_DESC:
    default:
      return copy.sort((a, b) =>
        (b.createdAt || "").localeCompare(a.createdAt || "")
      );
  }
}

/**
 * Convenience helper that filters and sorts todos in one call.
 */
export function getVisibleTodos(todos, options = {}) {
  const { status, category, query, sortBy } = options;
  return sortTodos(filterTodos(todos, { status, category, query }), sortBy);
}
