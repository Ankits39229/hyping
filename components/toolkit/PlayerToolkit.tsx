import { TOOLKIT_ITEMS } from "@/lib/constants";
import { GlassCard } from "@/components/ui/GlassCard";
import { ToolkitCard } from "@/components/toolkit/ToolkitCard";

export function PlayerToolkit() {
  return (
    <section id="toolkit" className="mt-10 lg:mt-14" aria-label="Player toolkit">
      <GlassCard className="p-4 sm:p-5 lg:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[var(--color-text)] sm:text-xl">
            Player toolkit
          </h2>
          <span className="text-xs font-medium text-[var(--color-muted)]">
            Quick actions
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {TOOLKIT_ITEMS.map((item) => (
            <ToolkitCard
              key={item.id}
              title={item.title}
              meta={item.meta}
              href={item.href}
              icon={item.icon}
              emphasized={item.emphasized}
            />
          ))}
        </div>
      </GlassCard>
    </section>
  );
}
