import { useCallback, useState } from "react";
import {
  DEFAULT_CATEGORY,
  PRIORITIES,
  STORAGE_KEY,
} from "../constants/todoConstants";
import { useLocalStorage } from "./useLocalStorage";
import { generateId } from "../utils/idGenerator";
import { normalizeTodoList } from "../utils/storage";
import {
  isValidDueDate,
  normalizeCategory,
  normalizePriority,
  validateTaskText,
} from "../utils/validation";

/**
 * Manages todo state, persistence, undo support, and CRUD operations.
 */
export function useTodos() {
  const [todos, setTodos] = useLocalStorage(STORAGE_KEY, [], normalizeTodoList);
  const [error, setError] = useState("");
  const [lastDeleted, setLastDeleted] = useState(null);

  const addTodo = useCallback(
    ({
      text,
      priority = PRIORITIES.MEDIUM,
      category = DEFAULT_CATEGORY,
      dueDate = "",
    }) => {
      const check = validateTaskText(text);
      if (!check.valid) {
        setError(check.error);
        return false;
      }

      if (!isValidDueDate(dueDate)) {
        setError("Please select a valid due date.");
        return false;
      }

      const newTodo = {
        id: generateId(),
        text: check.value,
        completed: false,
        priority: normalizePriority(priority),
        category: normalizeCategory(category),
        dueDate: dueDate || "",
        createdAt: new Date().toISOString(),
      };

      setTodos((prev) => [newTodo, ...prev]);
      setError("");
      return true;
    },
    [setTodos]
  );

  const toggleTodo = useCallback(
    (id) => {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    },
    [setTodos]
  );

  const toggleAll = useCallback(() => {
    setTodos((prev) => {
      if (prev.length === 0) return prev;
      const shouldComplete = prev.some((todo) => !todo.completed);
      return prev.map((todo) => ({ ...todo, completed: shouldComplete }));
    });
  }, [setTodos]);

  const updateTodo = useCallback(
    (id, updates) => {
      if (updates.text !== undefined) {
        const check = validateTaskText(updates.text);
        if (!check.valid) {
          setError(check.error);
          return false;
        }
        updates = { ...updates, text: check.value };
      }

      if (updates.dueDate !== undefined && !isValidDueDate(updates.dueDate)) {
        setError("Please select a valid due date.");
        return false;
      }

      setTodos((prev) =>
        prev.map((todo) => {
          if (todo.id !== id) return todo;
          return {
            ...todo,
            ...updates,
            priority:
              updates.priority !== undefined
                ? normalizePriority(updates.priority)
                : todo.priority,
            category:
              updates.category !== undefined
                ? normalizeCategory(updates.category)
                : todo.category,
          };
        })
      );
      setError("");
      return true;
    },
    [setTodos]
  );

  const deleteTodo = useCallback(
    (id) => {
      setTodos((prev) => {
        const index = prev.findIndex((todo) => todo.id === id);
        if (index === -1) return prev;
        setLastDeleted({ todo: prev[index], index });
        return prev.filter((todo) => todo.id !== id);
      });
    },
    [setTodos]
  );

  const undoDelete = useCallback(() => {
    if (!lastDeleted) return false;
    setTodos((prev) => {
      if (prev.some((item) => item.id === lastDeleted.todo.id)) return prev;
      const copy = [...prev];
      const targetIndex = Math.min(lastDeleted.index, copy.length);
      copy.splice(targetIndex, 0, lastDeleted.todo);
      return copy;
    });
    setLastDeleted(null);
    return true;
  }, [lastDeleted, setTodos]);

  const dismissUndo = useCallback(() => setLastDeleted(null), []);

  const importTodos = useCallback(
    (rawList) => {
      const normalized = normalizeTodoList(rawList);
      if (normalized.length === 0) {
        setError("No valid tasks found in the imported file.");
        return 0;
      }
      let addedCount = 0;
      setTodos((prev) => {
        const existingIds = new Set(prev.map((item) => item.id));
        const unique = normalized.filter((item) => !existingIds.has(item.id));
        addedCount = unique.length;
        return [...unique, ...prev];
      });
      setError("");
      return addedCount;
    },
    [setTodos]
  );

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, [setTodos]);

  const clearAll = useCallback(() => {
    setTodos([]);
    setLastDeleted(null);
  }, [setTodos]);

  const clearError = useCallback(() => setError(""), []);

  return {
    todos,
    error,
    lastDeleted,
    clearError,
    addTodo,
    toggleTodo,
    toggleAll,
    updateTodo,
    deleteTodo,
    undoDelete,
    dismissUndo,
    importTodos,
    clearCompleted,
    clearAll,
  };
}
