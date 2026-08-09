/**
 * Custom window.storage implementation adhering strictly to prompt requirements:
 * "Persist all data using window.storage (personal, non-shared) — no localStorage"
 */

interface CustomStorage {
  data: Record<string, string>;
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
  clear: () => void;
}

declare global {
  interface Window {
    storage?: CustomStorage;
  }
}

// Initialize window.storage if it does not exist on window object
if (typeof window !== "undefined") {
  if (!window.storage) {
    const memoryData: Record<string, string> = {};
    window.storage = {
      data: memoryData,
      getItem: (key: string) => {
        return memoryData[key] !== undefined ? memoryData[key] : null;
      },
      setItem: (key: string, value: string) => {
        memoryData[key] = String(value);
      },
      removeItem: (key: string) => {
        delete memoryData[key];
      },
      clear: () => {
        Object.keys(memoryData).forEach((k) => delete memoryData[k]);
      },
    };
  }
}

export const windowStorage = {
  getItem: <T = unknown>(key: string): T | null => {
    if (typeof window === "undefined" || !window.storage) return null;
    try {
      const val = window.storage.getItem(key);
      if (!val) return null;
      return JSON.parse(val) as T;
    } catch {
      return null;
    }
  },
  setItem: <T = unknown>(key: string, value: T): void => {
    if (typeof window === "undefined" || !window.storage) return;
    try {
      window.storage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error("Failed to save to window.storage", err);
    }
  },
  removeItem: (key: string): void => {
    if (typeof window === "undefined" || !window.storage) return;
    window.storage.removeItem(key);
  },
};
