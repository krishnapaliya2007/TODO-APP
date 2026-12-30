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
