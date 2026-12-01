import seed from "./data/seed.json";
import { STATUSES, type ColumnDef, type EditorState, type Filters, type Task, type TaskStatus } from "./types";

export const ASSIGNEE = "Abinesh";

export const STORAGE_KEYS = {
  tasks: "tracker:tasks", // localStorage: survives restarts
  filters: "tracker:filters", // sessionStorage: lasts for the tab
  editor: "tracker:editor", // sessionStorage: keeps an open form across refresh
} as const;

// Dark row tints for the black and red theme.
export const STATUS_COLORS: Record<TaskStatus, string> = {
  Pending: "#232323",
  "In Progress": "#3d1519",
  "Awaiting Confirmation": "#3f3212",
  "Awaiting Validation": "#3f3212",
  Deferred: "#2b2240",
  Completed: "#123222",
  "On Hold": "#5a1119",
};

export const COLUMNS: ColumnDef[] = [
  { key: "sno", label: "SNO", kind: "number", editable: false },
  { key: "item", label: "Action Item", kind: "text", editable: true, required: true },
  { key: "description", label: "Description", kind: "textarea", editable: true },
  { key: "startDate", label: "Start Date", kind: "date", editable: true },
  { key: "endDate", label: "End Date", kind: "date", editable: true },
  { key: "status", label: "Status", kind: "select", editable: true, options: STATUSES },
  { key: "devResource", label: "Dev Resource", kind: "text", editable: true },
  { key: "testStatus", label: "Test Status", kind: "text", editable: true },
];

export const SEED_TASKS = seed as Task[];
export const DEFAULT_FILTERS: Filters = { query: "", status: "All" };
export const CLOSED_EDITOR: EditorState = { draft: null };
