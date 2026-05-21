import { Play } from "lucide-react";
import { SERVER_IP } from "@/lib/constants";
import { CopyButton } from "@/components/ui/CopyButton";
import { GlassButton } from "@/components/ui/GlassButton";
import { PillButton } from "@/components/ui/PillButton";

export function HeroContent() {
  return (
    <div className="flex flex-col">
      <p className="animate-hero-in mb-4 inline-flex w-fit items-center gap-2 rounded-[var(--radius-pill)] bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/90">
        Premium Minecraft server
      </p>

      <h1 className="animate-hero-in-delay-1 font-display text-[clamp(2.625rem,5vw,5.5rem)] font-extrabold leading-[1.05] tracking-tight text-white">
        The premium Minecraft server experience
      </h1>

      <p className="animate-hero-in-delay-2 mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg sm:leading-relaxed">
        Join thousands of players across Java and Bedrock. Rank up, explore
        game modes, and play on a polished server built for fun — not
        pay-to-win.
      </p>

      <div className="animate-hero-in-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <PillButton href="#play" className="w-full sm:w-auto">
          <Play className="h-4 w-4" aria-hidden />
          Play on Hyping
        </PillButton>
        <GlassButton href="#connect" className="w-full sm:w-auto !text-white border-white/30 !bg-white/15">
          How to connect
        </GlassButton>
        <CopyButton
          value={SERVER_IP}
          className="w-full sm:w-auto !text-white !border-white/30 !bg-white/15"
        />
      </div>
    </div>
  );
}
