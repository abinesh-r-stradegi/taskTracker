import { useMemo } from "react";
import { Summary } from "./components/Summary";
import { TaskForm } from "./components/TaskForm";
import { TaskTable } from "./components/TaskTable";
import { Toolbar } from "./components/Toolbar";
import { ASSIGNEE, CLOSED_EDITOR, DEFAULT_FILTERS, SEED_TASKS, STORAGE_KEYS } from "./constants";
import { useLocalStorage, useSessionStorage } from "./hooks/useStorageState";
import { formatLongDate, todayISO } from "./lib/date";
import { exportTasksToExcel } from "./lib/exportExcel";
import type { EditorState, Filters, SummaryStat, Task, TaskStatus } from "./types";

const newTask = (tasks: Task[]): Task => ({
  id: "",
  sno: Math.max(0, ...tasks.map((t) => t.sno)) + 1,
  item: "",
  description: "",
  startDate: todayISO(),
  endDate: "",
  status: "Pending",
  devResource: ASSIGNEE,
  testStatus: "",
});

const matches = (t: Task, { query, status }: Filters): boolean =>
  (status === "All" || t.status === status) &&
  `${t.item} ${t.description} ${t.testStatus}`.toLowerCase().includes(query.trim().toLowerCase());

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEYS.tasks, SEED_TASKS);
  const [filters, setFilters] = useSessionStorage<Filters>(STORAGE_KEYS.filters, DEFAULT_FILTERS);
  const [editor, setEditor] = useSessionStorage<EditorState>(STORAGE_KEYS.editor, CLOSED_EDITOR);

  const visible = useMemo(() => tasks.filter((t) => matches(t, filters)), [tasks, filters]);

  const stats: SummaryStat[] = useMemo(() => {
    const completed = tasks.filter((t) => t.status === "Completed").length;
    return [
      { label: "Total items", value: tasks.length },
      { label: "Completed", value: completed },
      { label: "Open", value: tasks.length - completed },
    ];
  }, [tasks]);

  const patchTask = (id: string, patch: Partial<Task>) =>
    setTasks((all) => all.map((t) => (t.id === id ? { ...t, ...patch } : t)));

  const saveTask = (task: Task) => {
    if (task.id) patchTask(task.id, task);
    else setTasks((all) => [...all, { ...task, id: crypto.randomUUID() }]);
    setEditor(CLOSED_EDITOR);
  };

  const deleteTask = (task: Task) => {
    if (window.confirm(`Delete "${task.item}"?`)) setTasks((all) => all.filter((t) => t.id !== task.id));
  };

  const resetData = () => {
    if (window.confirm("Replace all tasks with the original sheet data?")) setTasks(SEED_TASKS);
  };

  const exportData = () => exportTasksToExcel(tasks, `${ASSIGNEE}_Action_Tracker_${todayISO()}.xlsx`);

  return (
    <main>
      <header>
        <h1>Action Item Tracker</h1>
        <p>{ASSIGNEE} · SCMS Team Portal · {formatLongDate(todayISO())}</p>
      </header>
      <Summary stats={stats} />
      <Toolbar
        filters={filters}
        onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))}
        onAdd={() => setEditor({ draft: newTask(tasks) })}
        onReset={resetData}
        onExport={exportData}
      />
      <TaskTable
        tasks={visible}
        onStatusChange={(id, status: TaskStatus) => patchTask(id, { status })}
        onEdit={(draft) => setEditor({ draft })}
        onDelete={deleteTask}
      />
      {editor.draft && (
        <TaskForm
          draft={editor.draft}
          onChange={(patch) => setEditor((e) => (e.draft ? { draft: { ...e.draft, ...patch } } : e))}
          onSave={saveTask}
          onCancel={() => setEditor(CLOSED_EDITOR)}
        />
      )}
    </main>
  );
}
