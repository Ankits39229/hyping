import Link from "next/link";
import { cn } from "@/lib/cn";

type GlassButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
};

export function GlassButton({
  children,
  href,
  onClick,
  className,
  type = "button",
}: GlassButtonProps) {
  const styles = cn(
    "glass-surface inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-2.5 text-[15px] font-bold text-[var(--color-text)] transition-all duration-[var(--motion-fast)]",
    "hover:brightness-105 dark:hover:brightness-110",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={styles}>
      {children}
    </button>
  );
}
