"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import {
  CONNECT_PLATFORMS,
  NAV_LINKS,
  PLAY_MODES,
} from "@/lib/constants";
import { NavDropdown } from "@/components/navigation/NavDropdown";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { PillButton } from "@/components/ui/PillButton";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-4 z-50 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-[var(--radius-pill)] glass-surface px-4 py-2 sm:px-5 lg:py-2.5">
          <a
            href="#"
            className="font-display text-lg font-extrabold tracking-tight text-[var(--color-text)] shrink-0"
          >
            <span className="text-[var(--color-brand-blue)]">H</span>yping
          </a>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                {link.label}
              </a>
            ))}
            <NavDropdown label="Play" items={PLAY_MODES} columns={4} />
            <NavDropdown
              label="Connect"
              items={CONNECT_PLATFORMS.map((p) => ({
                title: p.title,
                href: p.href,
              }))}
              columns={3}
            />
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <PillButton href="#play" className="hidden sm:inline-flex text-sm px-5">
              Play Now
            </PillButton>
            <ThemeToggle />
            <button
              type="button"
              className="theme-hover flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-text)] lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
