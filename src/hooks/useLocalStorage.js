import { useEffect, useState } from "react";
import { loadFromStorage, saveToStorage } from "../utils/storage";

/**
 * React state hook synchronized with window.localStorage.
 */
export function useLocalStorage(key, initialValue, deserialize) {
  const [value, setValue] = useState(() => {
    const stored = loadFromStorage(key, undefined);
    if (stored === undefined) {
      return typeof initialValue === "function" ? initialValue() : initialValue;
    }
    return deserialize ? deserialize(stored) : stored;
  });

  useEffect(() => {
    saveToStorage(key, value);
  }, [key, value]);

  return [value, setValue];
}
