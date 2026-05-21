import Link from "next/link";
import { cn } from "@/lib/cn";

type PillButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  "aria-label"?: string;
};

export function PillButton({
  children,
  href,
  onClick,
  className,
  type = "button",
  disabled,
  "aria-label": ariaLabel,
}: PillButtonProps) {
  const styles = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-2.5 text-[15px] font-bold text-[var(--color-cta-ink)] transition-all duration-[var(--motion-fast)]",
    "bg-[var(--color-cta-lime)] hover:bg-[var(--color-cta-lime-hover)] hover:shadow-[0_0_24px_rgba(183,255,60,0.45)]",
    "disabled:cursor-not-allowed disabled:opacity-50",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={styles} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={styles}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
