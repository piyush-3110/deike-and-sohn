"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  pauseOnHover?: boolean;
  reverse?: boolean;
}

export function Marquee({
  children,
  className,
  pauseOnHover = true,
  reverse = false,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden [--gap:2.5rem] gap-[var(--gap)] select-none",
        className
      )}
    >
      {[0, 1].map((idx) => (
        <div
          key={idx}
          aria-hidden={idx === 1}
          className={cn(
            "flex shrink-0 items-center justify-around gap-[var(--gap)] animate-[marquee_38s_linear_infinite]",
            reverse && "[animation-direction:reverse]",
            pauseOnHover && "group-hover:[animation-play-state:paused]"
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
