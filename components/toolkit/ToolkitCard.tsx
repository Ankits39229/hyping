import Link from "next/link";
import {
  Gamepad2,
  MessageCircle,
  ShoppingBag,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

const icons: Record<string, LucideIcon> = {
  "shopping-bag": ShoppingBag,
  "gamepad-2": Gamepad2,
  "thumbs-up": ThumbsUp,
  "message-circle": MessageCircle,
};

type ToolkitCardProps = {
  title: string;
  meta: string;
  href: string;
  icon: keyof typeof icons;
  emphasized?: boolean;
};

export function ToolkitCard({
  title,
  meta,
  href,
  icon,
  emphasized,
}: ToolkitCardProps) {
  const Icon = icons[icon] ?? Gamepad2;

  return (
    <Link
      href={href}
      className={cn(
        "group flex min-h-[88px] flex-col justify-between rounded-[var(--radius-toolkit)] border border-[var(--glass-border)] bg-[var(--glass-bg)] p-4 transition-all duration-[var(--motion-base)]",
        "hover:-translate-y-1 hover:border-[var(--color-brand-blue)]/30 hover:shadow-md theme-hover",
        emphasized &&
          "ring-2 ring-[var(--color-cta-lime)]/50 ring-offset-2 ring-offset-transparent",
      )}
    >
      <Icon
        className="h-6 w-6 text-[var(--color-brand-blue)] transition-transform duration-[var(--motion-base)] group-hover:scale-110"
        aria-hidden
      />
      <div>
        <span className="block font-display text-base font-bold text-[var(--color-text)]">
          {title}
        </span>
        <span className="mt-0.5 block text-xs text-[var(--color-muted)]">
          {meta}
        </span>
      </div>
    </Link>
  );
}
