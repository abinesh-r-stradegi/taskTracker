import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

type StoreGetter = () => Storage;

function read<T>(getStore: StoreGetter, key: string, fallback: T): T {
  try {
    const raw = getStore().getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function useStorageState<T>(
  getStore: StoreGetter,
  key: string,
  initial: T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => read(getStore, key, initial));

  useEffect(() => {
    try {
      getStore().setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, [getStore, key, value]);

  return [value, setValue];
}

const local: StoreGetter = () => window.localStorage;
const session: StoreGetter = () => window.sessionStorage;

export const useLocalStorage = <T>(key: string, initial: T) => useStorageState(local, key, initial);
export const useSessionStorage = <T>(key: string, initial: T) => useStorageState(session, key, initial);
