import * as XLSX from "xlsx";
import { COLUMNS } from "../constants";
import type { Task } from "../types";
import { formatDate } from "./date";
import { createStack } from "./stack";

type ExcelRow = Record<string, string | number>;

const toRow = (task: Task): ExcelRow =>
  Object.fromEntries(
    COLUMNS.map((c) => {
      const value = task[c.key];
      return [c.label, c.kind === "date" ? (value ? formatDate(String(value)) : "") : value];
    }),
  );

// LIFO: push oldest to newest, pop newest first, so the sheet is in descending SNO order.
function toDescendingRows(tasks: Task[]): ExcelRow[] {
  const stack = createStack<Task>();
  [...tasks].sort((a, b) => a.sno - b.sno).forEach((t) => stack.push(t));

  const rows: ExcelRow[] = [];
  while (!stack.isEmpty()) rows.push(toRow(stack.pop() as Task));
  return rows;
}

export function exportTasksToExcel(tasks: Task[], fileName: string): void {
  const sheet = XLSX.utils.json_to_sheet(toDescendingRows(tasks), { header: COLUMNS.map((c) => c.label) });
  sheet["!cols"] = COLUMNS.map((c) => ({ wch: c.kind === "textarea" ? 80 : c.kind === "number" ? 8 : 22 }));

  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, "Action Tracker");
  XLSX.writeFile(book, fileName);
}
