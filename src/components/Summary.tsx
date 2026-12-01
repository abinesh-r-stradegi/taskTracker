import type { SummaryStat } from "../types";

export const Summary = ({ stats }: { stats: SummaryStat[] }) => (
  <dl className="summary">
    {stats.map(({ label, value }) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);
