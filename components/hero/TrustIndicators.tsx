import { Shield } from "lucide-react";
import { TRUST_STATS } from "@/lib/constants";
import { StatPill } from "@/components/ui/StatPill";

export function TrustIndicators() {
  return (
    <div className="mt-8 lg:mt-10">
      <div className="mb-3 flex items-center gap-2 text-sm font-medium text-white/80 lg:text-[var(--color-muted)]">
        <Shield className="h-4 w-4 text-[var(--color-cta-lime)]" aria-hidden />
        <span>Trusted by the community</span>
      </div>
      <div className="flex flex-wrap gap-3">
        {TRUST_STATS.map((stat) => (
          <StatPill
            key={stat.label}
            label={stat.label}
            value={stat.value}
            className="lg:min-w-[120px]"
          />
        ))}
      </div>
    </div>
  );
}
