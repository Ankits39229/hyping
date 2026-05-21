"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export function GameplayVideoCard() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const handler = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-[var(--radius-video)] glass-surface p-1.5",
        "shadow-[0_20px_60px_rgba(6,27,79,0.35)]",
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--radius-video)-6px)] bg-[var(--color-brand-deep)]">
        <Image
          src="/images/hero-poster.svg"
          alt="Hyping gameplay preview"
          fill
          className={cn(
            "object-cover transition-opacity duration-300",
            videoReady && !reduceMotion ? "opacity-0" : "opacity-100",
          )}
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
        />

        {!reduceMotion && (
          <video
            ref={videoRef}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-300",
              videoReady ? "opacity-100" : "opacity-0",
            )}
            muted
            loop
            playsInline
            preload="none"
            poster="/images/hero-poster.svg"
            aria-hidden
            onCanPlay={() => setVideoReady(true)}
          >
            <source src="/video/gameplay-loop.mp4" type="video/mp4" />
          </video>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-deep)]/50 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
