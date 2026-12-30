import { FILTERS, PRIORITIES, SORT_OPTIONS } from "../../constants/todoConstants";
import { filterTodos, sortTodos } from "../todoFilters";

const sampleTodos = [
  {
    id: "1",
    text: "Buy groceries",
    completed: false,
    priority: PRIORITIES.LOW,
    category: "Shopping",
    dueDate: "2026-12-31",
    createdAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "2",
    text: "Ship release",
    completed: true,
    priority: PRIORITIES.HIGH,
    category: "Work",
    dueDate: "2026-12-28",
    createdAt: "2026-12-03T10:00:00.000Z",
  },
  {
    id: "3",
    text: "Write unit tests",
    completed: false,
    priority: PRIORITIES.HIGH,
    category: "Work",
    dueDate: "2026-12-29",
    createdAt: "2026-12-02T10:00:00.000Z",
  },
];

describe("todoFilters", () => {
  test("filters by status, category, and search query", () => {
    expect(filterTodos(sampleTodos, { status: FILTERS.ACTIVE })).toHaveLength(2);
    expect(filterTodos(sampleTodos, { status: FILTERS.COMPLETED })).toHaveLength(1);
    expect(filterTodos(sampleTodos, { category: "Work" })).toHaveLength(2);
    expect(filterTodos(sampleTodos, { query: "grocer" })).toHaveLength(1);
  });

  test("sorts by priority, due date, and alphabetically", () => {
    const byPriority = sortTodos(sampleTodos, SORT_OPTIONS.PRIORITY_DESC);
    expect(byPriority[0].id).toBe("2");

    const byDueDate = sortTodos(sampleTodos, SORT_OPTIONS.DUE_DATE_ASC);
    expect(byDueDate[0].id).toBe("2");

    const byAlpha = sortTodos(sampleTodos, SORT_OPTIONS.ALPHA_ASC);
    expect(byAlpha[0].text).toBe("Buy groceries");
  });
});
