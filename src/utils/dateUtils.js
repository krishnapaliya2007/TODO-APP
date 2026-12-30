/**
 * Returns today's date as YYYY-MM-DD in local time.
 */
export function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Parses a YYYY-MM-DD string into a local Date at midnight.
 */
export function parseISODate(dateString) {
  if (!dateString || typeof dateString !== "string") return null;
  const parts = dateString.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

/**
 * Returns true if the due date is before today and task is incomplete.
 */
export function isOverdue(dueDate, completed = false, todayISO = getTodayISO()) {
  if (completed || !dueDate) return false;
  return dueDate < todayISO;
}

/**
 * Returns true if the due date matches today.
 */
export function isDueToday(dueDate, todayISO = getTodayISO()) {
  if (!dueDate) return false;
  return dueDate === todayISO;
}

/**
 * Formats a YYYY-MM-DD date string for concise UI display.
 */
export function formatDueDate(dueDate, todayISO = getTodayISO()) {
  if (!dueDate) return "";
  if (dueDate === todayISO) return "Today";

  const today = parseISODate(todayISO);
  const target = parseISODate(dueDate);
  if (!today || !target) return dueDate;

  const diffDays = Math.round((target - today) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) return "Tomorrow";
  if (diffDays === -1) return "Yesterday";

  return target.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: target.getFullYear() !== today.getFullYear() ? "numeric" : undefined,
  });
}
