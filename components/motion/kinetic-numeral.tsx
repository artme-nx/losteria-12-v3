"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ensureGsap, gsap, prefersReducedMotion } from "./gsap-config";

interface KineticNumeralProps {
  value: string;
  className?: string;
  style?: React.CSSProperties;
  start?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Renders a numeral/short glyph string as individually animated characters
 * — each one scales, rotates and slides in from an alternating direction.
 * This is the recurring kinetic-poster motif used for "12" and for every
 * big stat elsewhere on the page.
 *
 * Visible by default; gsap.from() supplies the only hidden state, applied
 * client-side after mount.
 */
export function KineticNumeral({
  value,
  className = "",
  style,
  start = "top 85%",
  delay = 0,
  immediate = false,
}: KineticNumeralProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const chars = value.split("");

  useGSAP(
    () => {
      ensureGsap();
      if (prefersReducedMotion()) return;
      const targets = containerRef.current?.querySelectorAll<HTMLElement>("[data-char]");
      if (!targets || targets.length === 0) return;

      gsap.from(targets, {
        yPercent: (i) => (i % 2 === 0 ? 130 : -130),
        rotate: (i) => (i % 2 === 0 ? -22 : 22),
        scale: 0.4,
        opacity: 0,
        duration: 1.1,
        delay,
        stagger: 0.08,
        ease: "power4.out",
        scrollTrigger: immediate
          ? undefined
          : {
              trigger: containerRef.current,
              start,
            },
      });
    },
    { scope: containerRef }
  );

  return (
    <span ref={containerRef} className={`inline-flex ${className}`} style={style}>
      {chars.map((c, i) => (
        <span key={i} data-char className="inline-block will-change-transform">
          {c}
        </span>
      ))}
    </span>
  );
}
