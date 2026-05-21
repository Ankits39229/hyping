import { cn } from "@/lib/cn";

type StatPillProps = {
  label: string;
  value: string;
  className?: string;
};

export function StatPill({ label, value, className }: StatPillProps) {
  return (
    <div
      className={cn(
        "glass-surface flex flex-col gap-0.5 rounded-[var(--radius-badge)] px-4 py-3 min-w-[100px]",
        className,
      )}
    >
      <span className="text-xs font-medium text-[var(--color-muted)]">
        {label}
      </span>
      <span className="font-display text-lg font-bold text-[var(--color-text)]">
        {value}
      </span>
    </div>
  );
}
