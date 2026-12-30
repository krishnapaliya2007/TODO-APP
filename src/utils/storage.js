import {
  DEFAULT_CATEGORY,
  PRIORITIES,
} from "../constants/todoConstants";
import { generateId } from "./idGenerator";

/**
 * Safely reads and parses JSON from a storage object (defaults to localStorage).
 */
export function loadFromStorage(key, fallbackValue, storage = getDefaultStorage()) {
  if (!storage) return fallbackValue;

  try {
    const raw = storage.getItem(key);
    if (raw === null) return fallbackValue;
    return JSON.parse(raw);
  } catch {
    return fallbackValue;
  }
}

/**
 * Safely serializes and saves a value to storage.
 * Returns true if saved successfully, false otherwise.
 */
export function saveToStorage(key, value, storage = getDefaultStorage()) {
  if (!storage) return false;

  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/**
 * Normalizes legacy string tasks or partial objects into full todo records.
 */
export function normalizeTodoList(rawList) {
  if (!Array.isArray(rawList)) return [];

  return rawList
    .map((item) => {
      if (typeof item === "string") {
        const text = item.trim();
        if (!text) return null;
        return {
          id: generateId(),
          text,
          completed: false,
          priority: PRIORITIES.MEDIUM,
          category: DEFAULT_CATEGORY,
          dueDate: "",
          createdAt: new Date().toISOString(),
        };
      }

      if (!item || typeof item !== "object" || typeof item.text !== "string") {
        return null;
      }

      const text = item.text.trim();
      if (!text) return null;

      return {
        id: typeof item.id === "string" && item.id ? item.id : generateId(),
        text,
        completed: Boolean(item.completed),
        priority: Object.values(PRIORITIES).includes(item.priority)
          ? item.priority
          : PRIORITIES.MEDIUM,
        category:
          typeof item.category === "string" && item.category.trim()
            ? item.category.trim()
            : DEFAULT_CATEGORY,
        dueDate: typeof item.dueDate === "string" ? item.dueDate : "",
        createdAt:
          typeof item.createdAt === "string"
            ? item.createdAt
            : new Date().toISOString(),
      };
    })
    .filter(Boolean);
}

function getDefaultStorage() {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}
