import { COLUMNS, STATUS_COLORS } from "../constants";
import { formatDate } from "../lib/date";
import { STATUSES, type ColumnDef, type Task, type TaskStatus } from "../types";

interface TaskTableProps {
  tasks: Task[];
  onStatusChange: (id: string, status: TaskStatus) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskTable({ tasks, onStatusChange, onEdit, onDelete }: TaskTableProps) {
  const renderCell = (task: Task, col: ColumnDef) => {
    if (col.kind === "select") {
      return (
        <select
          aria-label={`Status for ${task.item}`}
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
        >
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      );
    }
    const value = task[col.key];
    return col.kind === "date" ? formatDate(String(value)) : value || "—";
  };

  if (!tasks.length) return <p className="empty">No tasks match. Clear the filters or add a task.</p>;

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {COLUMNS.map((c) => <th key={c.key}>{c.label}</th>)}
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} style={{ background: STATUS_COLORS[task.status] }}>
              {COLUMNS.map((c) => <td key={c.key} data-kind={c.kind}>{renderCell(task, c)}</td>)}
              <td className="row-actions">
                <button className="ghost" onClick={() => onEdit(task)}>Edit</button>
                <button className="ghost danger" onClick={() => onDelete(task)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
