import { loadFromStorage, normalizeTodoList, saveToStorage } from "../storage";

function createMemoryStorage() {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
  };
}

describe("storage utilities", () => {
  test("saves and loads JSON values safely", () => {
    const storage = createMemoryStorage();
    expect(saveToStorage("k", { count: 2 }, storage)).toBe(true);
    expect(loadFromStorage("k", null, storage)).toEqual({ count: 2 });
    expect(loadFromStorage("missing", [], storage)).toEqual([]);
  });

  test("migrates legacy string tasks into full todo objects", () => {
    const normalized = normalizeTodoList(["Legacy task", "", null, { text: "  Modern task " }]);
    expect(normalized).toHaveLength(2);
    expect(normalized[0].text).toBe("Legacy task");
    expect(normalized[0].completed).toBe(false);
    expect(normalized[1].text).toBe("Modern task");
    expect(typeof normalized[0].id).toBe("string");
  });
});
