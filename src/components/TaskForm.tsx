import { useMemo, type FormEvent } from "react";
import { COLUMNS } from "../constants";
import type { ColumnDef, Task } from "../types";

interface TaskFormProps {
  draft: Task;
  onChange: (patch: Partial<Task>) => void;
  onSave: (task: Task) => void;
  onCancel: () => void;
}

const FIELDS = COLUMNS.filter((c) => c.editable);

export function TaskForm({ draft, onChange, onSave, onCancel }: TaskFormProps) {
  const error = useMemo(() => {
    if (!draft.item.trim()) return "Action item is required.";
    if (draft.startDate && draft.endDate && draft.endDate < draft.startDate)
      return "End date cannot be before the start date.";
    return "";
  }, [draft]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!error) onSave({ ...draft, item: draft.item.trim() });
  };

  const renderInput = (col: ColumnDef) => {
    const common = {
      id: col.key,
      value: String(draft[col.key]),
      onChange: (e: { target: { value: string } }) => onChange({ [col.key]: e.target.value }),
    };
    if (col.kind === "textarea") return <textarea rows={4} {...common} />;
    if (col.kind === "select")
      return <select {...common}>{col.options?.map((o) => <option key={o}>{o}</option>)}</select>;
    return <input type={col.kind} {...common} />;
  };

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Task form">
      <form className="form" onSubmit={submit}>
        <h2>{draft.id ? `Edit task ${draft.sno}` : "Add task"}</h2>
        {FIELDS.map((col) => (
          <label key={col.key} htmlFor={col.key}>
            {col.label}{col.required && " *"}
            {renderInput(col)}
          </label>
        ))}
        {error && <p className="error">{error}</p>}
        <div className="form-actions">
          <button type="button" className="ghost" onClick={onCancel}>Cancel</button>
          <button type="submit" className="primary" disabled={!!error}>Save task</button>
        </div>
      </form>
    </div>
  );
}
