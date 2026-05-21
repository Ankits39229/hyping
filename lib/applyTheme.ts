import { THEME_IDS } from "@/lib/themes";

/** Apply theme tokens to <html> (used with globals.css [data-theme] selectors). */
export function applyThemeToDocument(theme: string) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  for (const id of THEME_IDS) {
    root.classList.remove(id);
  }
}
