export const STATUSES = [
  "Pending", "In Progress", "Awaiting Confirmation", "Awaiting Validation",
  "Deferred", "Completed", "On Hold",
] as const;

export type TaskStatus = (typeof STATUSES)[number];
export type StatusFilter = TaskStatus | "All";
export type FieldKind = "number" | "text" | "textarea" | "date" | "select";

export interface Task {
  id: string;
  sno: number;
  item: string;
  description: string;
  startDate: string; // YYYY-MM-DD or ""
  endDate: string;
  status: TaskStatus;
  devResource: string;
  testStatus: string;
}

export interface ColumnDef {
  key: Exclude<keyof Task, "id">;
  label: string;
  kind: FieldKind;
  editable: boolean;
  required?: boolean;
  options?: readonly string[];
}

export interface Filters {
  query: string;
  status: StatusFilter;
}

export interface EditorState {
  draft: Task | null; // null = closed; id "" = new task
}

export interface Stack<T> {
  push: (item: T) => void;
  pop: () => T | undefined;
  isEmpty: () => boolean;
}

export interface SummaryStat {
  label: string;
  value: number;
}
