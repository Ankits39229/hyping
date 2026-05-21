"use client";

import { useCallback, useState } from "react";

export function useCopyToClipboard(resetMs = 2000) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setError(false);
        window.setTimeout(() => setCopied(false), resetMs);
      } catch {
        setError(true);
        window.setTimeout(() => setError(false), resetMs);
      }
    },
    [resetMs],
  );

  return { copy, copied, error };
}
