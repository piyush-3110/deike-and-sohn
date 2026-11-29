"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface GsapImageRevealProps {
  children: React.ReactNode;
  className?: string;
  parallax?: boolean;
}

export function GsapImageReveal({
  children,
  className,
  parallax = false,
}: GsapImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(6% 0% 6% 0%)", opacity: 0.85 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );

      if (parallax) {
        const img = el.querySelector("img");
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.07, yPercent: -3 },
            {
              scale: 1.02,
              yPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, [parallax]);

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      {children}
    </div>
  );
}
