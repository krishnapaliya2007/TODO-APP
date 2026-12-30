import { PRIORITIES } from "../constants/todoConstants";
import { getTodayISO, isDueToday, isOverdue } from "./dateUtils";

/**
 * Computes summary metrics for a list of todos.
 */
export function computeTodoStats(todos, todayISO = getTodayISO()) {
  if (!Array.isArray(todos) || todos.length === 0) {
    return {
      total: 0,
      completed: 0,
      active: 0,
      overdue: 0,
      dueToday: 0,
      highPriorityActive: 0,
      completionRate: 0,
    };
  }

  let completed = 0;
  let overdue = 0;
  let dueToday = 0;
  let highPriorityActive = 0;

  for (const todo of todos) {
    if (todo.completed) {
      completed += 1;
    } else {
      if (isOverdue(todo.dueDate, false, todayISO)) overdue += 1;
      if (isDueToday(todo.dueDate, todayISO)) dueToday += 1;
      if (todo.priority === PRIORITIES.HIGH) highPriorityActive += 1;
    }
  }

  const total = todos.length;
  const active = total - completed;
  const completionRate = Math.round((completed / total) * 100);

  return {
    total,
    completed,
    active,
    overdue,
    dueToday,
    highPriorityActive,
    completionRate,
  };
}
