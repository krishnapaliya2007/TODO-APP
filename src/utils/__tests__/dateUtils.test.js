import { formatDueDate, isDueToday, isOverdue } from "../dateUtils";

describe("dateUtils", () => {
  const today = "2026-12-30";

  test("detects overdue dates for incomplete tasks only", () => {
    expect(isOverdue("2026-12-29", false, today)).toBe(true);
    expect(isOverdue("2026-12-29", true, today)).toBe(false);
    expect(isOverdue("2026-12-30", false, today)).toBe(false);
  });

  test("detects tasks due today", () => {
    expect(isDueToday("2026-12-30", today)).toBe(true);
    expect(isDueToday("2026-12-31", today)).toBe(false);
  });

  test("formats relative labels for today, tomorrow, and yesterday", () => {
    expect(formatDueDate("2026-12-30", today)).toBe("Today");
    expect(formatDueDate("2026-12-31", today)).toBe("Tomorrow");
    expect(formatDueDate("2026-12-29", today)).toBe("Yesterday");
  });
});
