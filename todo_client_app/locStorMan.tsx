import { useState } from "react";

//A short and easy helper func made to bind local storage
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(
    () => JSON.parse(localStorage.getItem(key) || "null") ?? initial,
  );
  const set = (v: T) => {
    localStorage.setItem(key, JSON.stringify(v));
    setValue(v);
  };
  return [value, set] as const;
}
