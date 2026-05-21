export function HeroBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen hero-gradient voxel-pattern overflow-hidden">
      <div
        className="pointer-events-none absolute -right-20 top-20 h-48 w-48 rotate-12 rounded-lg bg-white/5 sm:h-64 sm:w-64"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-32 left-8 h-24 w-24 -rotate-6 rounded-md bg-white/5 sm:h-32 sm:w-32"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-1/4 top-1/3 h-16 w-16 rounded-md bg-[var(--color-cta-lime)]/10"
        aria-hidden
      />
      {children}
    </div>
  );
}
