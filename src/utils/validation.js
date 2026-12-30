import {
  MAX_TASK_LENGTH,
  PRIORITIES,
  CATEGORIES,
  DEFAULT_CATEGORY,
} from "../constants/todoConstants";

/**
 * Validates and normalizes task text input.
 * Returns { valid, value, error }.
 */
export function validateTaskText(rawText) {
  if (typeof rawText !== "string") {
    return {
      valid: false,
      value: "",
      error: "Task text must be a string.",
    };
  }

  const trimmed = rawText.trim().replace(/\s+/g, " ");

  if (trimmed.length === 0) {
    return {
      valid: false,
      value: "",
      error: "Please enter a task description.",
    };
  }

  if (trimmed.length > MAX_TASK_LENGTH) {
    return {
      valid: false,
      value: trimmed,
      error: `Task must be ${MAX_TASK_LENGTH} characters or fewer.`,
    };
  }

  return { valid: true, value: trimmed, error: null };
}

/**
 * Validates priority value and falls back to medium if invalid.
 */
export function normalizePriority(priority) {
  const validValues = Object.values(PRIORITIES);
  return validValues.includes(priority) ? priority : PRIORITIES.MEDIUM;
}

/**
 * Validates category value and falls back to default if invalid.
 */
export function normalizeCategory(category) {
  if (typeof category === "string" && CATEGORIES.includes(category)) {
    return category;
  }
  return DEFAULT_CATEGORY;
}

/**
 * Validates an ISO date string (YYYY-MM-DD).
 */
export function isValidDueDate(dateString) {
  if (!dateString) return true;
  if (typeof dateString !== "string") return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return false;

  const [year, month, day] = dateString.split("-").map(Number);
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}
