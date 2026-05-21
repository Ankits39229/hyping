"use client";

import { Check, Copy } from "lucide-react";
import { useCopyToClipboard } from "@/lib/useCopyToClipboard";
import { cn } from "@/lib/cn";

type CopyButtonProps = {
  value: string;
  label?: string;
  className?: string;
};

export function CopyButton({
  value,
  label = "Copy IP",
  className,
}: CopyButtonProps) {
  const { copy, copied, error } = useCopyToClipboard();

  return (
    <button
      type="button"
      onClick={() => copy(value)}
      className={cn(
        "glass-surface inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-pill)] px-4 py-2 text-sm font-semibold text-[var(--color-text)] transition-all duration-[var(--motion-fast)] hover:brightness-105",
        className,
      )}
      aria-label={copied ? "Copied server IP" : `Copy server IP: ${value}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-green-600" aria-hidden />
          <span>Copied!</span>
        </>
      ) : error ? (
        <span>Copy failed</span>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">{label}</span>
          <span className="font-mono text-xs sm:text-sm">{value}</span>
        </>
      )}
    </button>
  );
}
