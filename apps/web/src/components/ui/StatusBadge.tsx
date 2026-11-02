
type Status =
  | "operational"
  | "in-progress"
  | "completed"
  | "locked"
  | "coming-soon"
  | "maintenance";

type StatusBadgeProps = {
  status: Status;
  label?: string;
  className?: string;
};

const statusStyles: Record<Status, string> = {
  operational: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "in-progress": "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  completed: "bg-green-500/10 text-green-400 border-green-500/20",
  locked: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  "coming-soon": "bg-violet-500/10 text-violet-400 border-violet-500/20",
  maintenance: "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

const statusLabels: Record<Status, string> = {
  operational: "Operational",
  "in-progress": "In Progress",
  completed: "Completed",
  locked: "Locked",
  "coming-soon": "Coming Soon",
  maintenance: "Under Maintenance",
};

export default function StatusBadge({
  status,
  label,
  className = "",
}: StatusBadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-2
        rounded-full border px-3 py-1
        text-xs font-semibold tracking-wide
        ${statusStyles[status]}
        ${className}
      `}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label || statusLabels[status]}
    </span>
  );
}
