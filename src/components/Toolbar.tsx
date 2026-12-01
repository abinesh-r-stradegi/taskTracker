import { STATUSES, type Filters, type StatusFilter } from "../types";

interface ToolbarProps {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  onAdd: () => void;
  onReset: () => void;
  onExport: () => void;
}

export const Toolbar = ({ filters, onChange, onAdd, onReset, onExport }: ToolbarProps) => (
  <div className="toolbar">
    <input
      type="search"
      placeholder="Search action items"
      aria-label="Search action items"
      value={filters.query}
      onChange={(e) => onChange({ query: e.target.value })}
    />
    <select
      aria-label="Filter by status"
      value={filters.status}
      onChange={(e) => onChange({ status: e.target.value as StatusFilter })}
    >
      <option value="All">All statuses</option>
      {STATUSES.map((s) => <option key={s}>{s}</option>)}
    </select>
    <span className="spacer" />
    <button className="ghost" onClick={onReset}>Restore sheet data</button>
    <button className="outline" onClick={onExport}>Download Excel</button>
    <button className="primary" onClick={onAdd}>Add task</button>
  </div>
);
