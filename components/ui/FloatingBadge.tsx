import {
  Layers,
  Shield,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

const iconMap: Record<string, LucideIcon> = {
  layers: Layers,
  users: Users,
  shield: Shield,
};

type FloatingBadgeProps = {
  label: string;
  icon?: keyof typeof iconMap;
  className?: string;
  animate?: boolean;
};

export function FloatingBadge({
  label,
  icon = "layers",
  className,
  animate = true,
}: FloatingBadgeProps) {
  const Icon = iconMap[icon] ?? Layers;

  return (
    <span
      className={cn(
        "glass-surface inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text)] shadow-md",
        animate && "animate-float-badge",
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5 text-[var(--color-brand-blue)]" aria-hidden />
      {label}
    </span>
  );
}
