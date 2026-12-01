# Abinesh – Action Item Tracker
React + TypeScript + Vite. Seeded from `SCMS_Action_Item_Tracker.xlsx` (rows where Dev Resource = Abinesh).

    npm install
    npm run dev

- **localStorage** (`tracker:tasks`): the task list, kept across restarts.
- **sessionStorage** (`tracker:filters`, `tracker:editor`): search/status filter and any open form, kept for the tab.
- **Download Excel** exports all tasks in descending SNO order (built with a LIFO stack).
- "Restore sheet data" resets the list to the original 15 rows.
