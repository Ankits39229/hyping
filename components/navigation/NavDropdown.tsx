"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { GlassCard } from "@/components/ui/GlassCard";

type NavDropdownItem = {
  title: string;
  description?: string;
  href: string;
};

type NavDropdownProps = {
  label: string;
  items: readonly NavDropdownItem[];
  columns?: 2 | 3 | 4;
};

export function NavDropdown({
  label,
  items,
  columns = 2,
}: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const panelId = `${id}-panel`;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const gridCols =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 3
        ? "sm:grid-cols-3"
        : "sm:grid-cols-2";

  return (
    <div ref={ref} className="relative hidden lg:block">
      <button
        type="button"
        className="theme-hover inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <ChevronDown
          className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>

      {open && (
        <div
          id={panelId}
          role="menu"
          className="absolute left-0 top-full z-50 mt-3 w-[min(90vw,520px)]"
        >
          <GlassCard className="p-4 dark:bg-[var(--glass-bg)]">
            <div className={cn("grid gap-2", gridCols)}>
              {items.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  role="menuitem"
                  className="rounded-[var(--radius-toolkit)] border border-transparent p-3 transition-all duration-[var(--motion-base)] hover:-translate-y-0.5 hover:border-[var(--glass-border)] hover:bg-white/40 dark:hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  <span className="block text-sm font-bold text-[var(--color-text)]">
                    {item.title}
                  </span>
                  {item.description && (
                    <span className="mt-1 block text-xs text-[var(--color-muted)]">
                      {item.description}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
