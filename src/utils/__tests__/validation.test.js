import {
  isValidDueDate,
  normalizeCategory,
  normalizePriority,
  validateTaskText,
} from "../validation";
import { DEFAULT_CATEGORY, PRIORITIES } from "../../constants/todoConstants";

describe("validation utilities", () => {
  test("rejects empty or whitespace-only task text", () => {
    expect(validateTaskText("   ").valid).toBe(false);
    expect(validateTaskText("").valid).toBe(false);
  });

  test("trims and collapses whitespace in valid task text", () => {
    const result = validateTaskText("  Buy   milk  ");
    expect(result.valid).toBe(true);
    expect(result.value).toBe("Buy milk");
  });

  test("rejects overly long task text", () => {
    const result = validateTaskText("a".repeat(250));
    expect(result.valid).toBe(false);
  });

  test("normalizes priority and category values safely", () => {
    expect(normalizePriority("high")).toBe(PRIORITIES.HIGH);
    expect(normalizePriority("urgent")).toBe(PRIORITIES.MEDIUM);
    expect(normalizeCategory("Work")).toBe("Work");
    expect(normalizeCategory("Unknown")).toBe(DEFAULT_CATEGORY);
  });

  test("validates ISO due date format", () => {
    expect(isValidDueDate("")).toBe(true);
    expect(isValidDueDate("2026-12-31")).toBe(true);
    expect(isValidDueDate("2026-02-30")).toBe(false);
    expect(isValidDueDate("31-12-2026")).toBe(false);
  });
});
