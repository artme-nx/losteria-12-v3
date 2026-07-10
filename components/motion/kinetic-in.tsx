"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { ensureGsap, gsap, prefersReducedMotion } from "./gsap-config";

interface KineticInProps {
  children: ReactNode;
  className?: string;
  rotate?: number;
  y?: number;
  scale?: number;
  start?: string;
  duration?: number;
}

/**
 * Generic scroll-triggered entrance for non-text elements (photo frames,
 * stamps, rules) — a small rotate + scale + slide, kept in the same
 * kinetic-poster vocabulary as the type animations rather than a plain fade.
 */
export function KineticIn({
  children,
  className = "",
  rotate = -4,
  y = 60,
  scale = 0.94,
  start = "top 85%",
  duration = 1,
}: KineticInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsap();
      if (prefersReducedMotion() || !ref.current) return;
      gsap.from(ref.current, {
        y,
        rotate,
        scale,
        opacity: 0,
        duration,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start,
        },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
