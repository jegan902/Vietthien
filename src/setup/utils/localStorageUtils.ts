function isValidJsonString(jsonString: string | null): boolean {
  if (!jsonString || typeof jsonString !== "string") {
    return false;
  }

  try {
    JSON.parse(jsonString);
    return true;
  } catch (error) {
    return false;
  }
}

export const getFromStorage = (key: string): unknown | null => {
  if (typeof window !== "undefined") {
    const data = localStorage.getItem(key);
    return isValidJsonString(data) ? JSON.parse(data as string) : data;
  }
  return null;
};

export const setToStorage = (key: string, value: unknown): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

export const removeStorage = (key: string): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(key);
  }
};
