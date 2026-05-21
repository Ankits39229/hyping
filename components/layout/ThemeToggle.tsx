"use client";

import { Check, Palette } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAppTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/cn";
import { applyThemeToDocument } from "@/lib/applyTheme";
import { THEME_GROUPS, THEMES, type ThemeGroup, type ThemeId } from "@/lib/themes";

const GROUP_ORDER: ThemeGroup[] = ["brand", "biomes", "variations"];

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, ready } = useAppTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function pickTheme(id: ThemeId) {
    applyThemeToDocument(id);
    setTheme(id);
    setOpen(false);
  }

  if (!ready) {
    return (
      <button
        type="button"
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full",
          className,
        )}
        aria-label="Theme switcher"
        disabled
      />
    );
  }

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="theme-hover flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-text)] transition-colors duration-[var(--motion-fast)]"
        aria-label="Switch theme"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <Palette className="h-5 w-5" aria-hidden />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Theme options"
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute right-0 top-12 z-[60] w-72 max-h-[min(70vh,28rem)] overflow-y-auto rounded-[var(--radius-toolkit)] glass-surface p-2 shadow-xl"
        >
          <p className="sticky top-0 z-10 bg-[var(--glass-bg)] px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-[var(--color-muted)] backdrop-blur-md">
            Themes
          </p>
          {GROUP_ORDER.map((groupId) => {
            const items = THEMES.filter((t) => t.group === groupId);
            if (items.length === 0) return null;
            const label =
              THEME_GROUPS.find((g) => g.id === groupId)?.label ?? groupId;
            return (
              <div key={groupId} className="mb-1">
                <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--color-muted)]/80">
                  {label}
                </p>
                <ul className="flex flex-col gap-0.5">
                  {items.map((opt) => {
                    const active = theme === opt.value;
                    return (
                      <li key={opt.value}>
                        <button
                          type="button"
                          role="menuitemradio"
                          aria-checked={active}
                          onPointerDown={(e) => {
                            e.preventDefault();
                            pickTheme(opt.value as ThemeId);
                          }}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition-colors duration-[var(--motion-fast)]",
                            active ? "theme-hover-active" : "theme-hover",
                          )}
                        >
                          <span
                            aria-hidden
                            className="flex h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[var(--glass-border)]"
                          >
                            {opt.swatch.map((c, i) => (
                              <span
                                key={i}
                                className="block h-full flex-1"
                                style={{ background: c }}
                              />
                            ))}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold text-[var(--color-text)]">
                              {opt.label}
                            </span>
                            <span className="block truncate text-xs text-[var(--color-muted)]">
                              {opt.description}
                            </span>
                          </span>
                          {active && (
                            <Check
                              className="h-4 w-4 shrink-0 text-[var(--color-brand-blue)]"
                              aria-hidden
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
