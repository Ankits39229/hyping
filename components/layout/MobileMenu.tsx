"use client";

import { X } from "lucide-react";
import { useEffect } from "react";
import {
  CONNECT_PLATFORMS,
  NAV_LINKS,
  PLAY_MODES,
} from "@/lib/constants";
import { cn } from "@/lib/cn";
import { PillButton } from "@/components/ui/PillButton";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <button
        type="button"
        className="absolute inset-0 bg-[var(--color-brand-deep)]/60 backdrop-blur-sm"
        aria-label="Close menu"
        onClick={onClose}
      />

      <div className="absolute inset-x-4 top-4 bottom-4 flex flex-col overflow-y-auto rounded-[var(--radius-panel)] glass-surface p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <span className="font-display text-xl font-bold text-[var(--color-text)]">
            Hyping
          </span>
          <button
            type="button"
            onClick={onClose}
            className="theme-hover flex h-11 w-11 items-center justify-center rounded-full"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="theme-hover rounded-xl px-4 py-3 text-base font-semibold text-[var(--color-text)]"
              onClick={onClose}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--color-muted)]">
            Play
          </p>
          <div className="grid grid-cols-2 gap-2">
            {PLAY_MODES.map((mode) => (
              <a
                key={mode.title}
                href={mode.href}
                className="rounded-xl border border-[var(--glass-border)] p-3 text-sm font-semibold"
                onClick={onClose}
              >
                {mode.title}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--color-muted)]">
            Connect
          </p>
          <div className="grid grid-cols-2 gap-2">
            {CONNECT_PLATFORMS.map((p) => (
              <a
                key={p.title}
                href={p.href}
                className="rounded-xl border border-[var(--glass-border)] p-3 text-sm font-semibold"
                onClick={onClose}
              >
                {p.title}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-auto pt-8">
          <PillButton href="#play" className="w-full">
            Play Now
          </PillButton>
        </div>
      </div>
    </div>
  );
}
