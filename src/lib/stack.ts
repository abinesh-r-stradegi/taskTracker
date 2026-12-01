import type { Stack } from "../types";

export function createStack<T>(): Stack<T> {
  const items: T[] = [];
  return {
    push: (item) => void items.push(item),
    pop: () => items.pop(),
    isEmpty: () => items.length === 0,
  };
}
