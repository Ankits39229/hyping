import { FLOATING_BADGES } from "@/lib/constants";
import { FloatingBadge } from "@/components/ui/FloatingBadge";

export function FloatingBadges() {
  return (
    <div className="mt-4 flex flex-wrap gap-2 lg:absolute lg:-bottom-2 lg:left-4 lg:mt-0">
      {FLOATING_BADGES.map((badge, i) => (
        <FloatingBadge
          key={badge.label}
          label={badge.label}
          icon={badge.icon}
          animate={i === 1}
          className={i === 2 ? "hidden sm:inline-flex" : undefined}
        />
      ))}
    </div>
  );
}
