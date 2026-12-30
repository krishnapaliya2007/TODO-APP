let fallbackCounter = 0;

/**
 * Generates a unique string identifier for a todo item.
 * Uses crypto.randomUUID when available with a safe fallback.
 */
export function generateId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  fallbackCounter += 1;
  return `task_${Date.now()}_${fallbackCounter}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}
