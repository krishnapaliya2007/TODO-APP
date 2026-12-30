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
 * Manages todo state, persistence, and task CRUD operations.
 */
export function useTodos() {
  const [todos, setTodos] = useLocalStorage(STORAGE_KEY, [], normalizeTodoList);
  const [error, setError] = useState("");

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
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    },
    [setTodos]
  );

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, [setTodos]);

  const clearAll = useCallback(() => {
    setTodos([]);
  }, [setTodos]);

  const clearError = useCallback(() => setError(""), []);

  return {
    todos,
    error,
    clearError,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    clearCompleted,
    clearAll,
  };
}
