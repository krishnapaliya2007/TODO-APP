import { PRIORITIES } from "../../constants/todoConstants";
import { computeTodoStats } from "../todoStats";

describe("computeTodoStats", () => {
  test("returns zeroes for empty list", () => {
    expect(computeTodoStats([])).toEqual({
      total: 0,
      completed: 0,
      active: 0,
      overdue: 0,
      dueToday: 0,
      highPriorityActive: 0,
      completionRate: 0,
    });
  });

  test("calculates counts and completion percentage accurately", () => {
    const stats = computeTodoStats(
      [
        { completed: true, priority: PRIORITIES.LOW, dueDate: "2026-12-01" },
        { completed: false, priority: PRIORITIES.HIGH, dueDate: "2026-12-20" },
        { completed: false, priority: PRIORITIES.MEDIUM, dueDate: "2026-12-30" },
        { completed: false, priority: PRIORITIES.LOW, dueDate: "" },
      ],
      "2026-12-30"
    );

    expect(stats.total).toBe(4);
    expect(stats.completed).toBe(1);
    expect(stats.active).toBe(3);
    expect(stats.overdue).toBe(1);
    expect(stats.dueToday).toBe(1);
    expect(stats.highPriorityActive).toBe(1);
    expect(stats.completionRate).toBe(25);
  });
});
