"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ensureGsap, gsap, prefersReducedMotion } from "./gsap-config";

interface KineticWordsProps {
  text: string;
  accentWords?: string[];
  className?: string;
  style?: React.CSSProperties;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  start?: string;
}

/**
 * Splits a headline into words, each masked in its own overflow-hidden box,
 * and lets them slide/rotate/scale into place with GSAP as the section
 * scrolls into view — kinetic typography instead of a photo fade.
 *
 * Content is fully visible in the DOM by default; gsap.from() is the ONLY
 * thing that ever hides it, and only once this component has mounted on
 * the client. If JS never runs, the words sit in their natural flow.
 */
export function KineticWords({
  text,
  accentWords = [],
  className = "",
  style,
  as: Tag = "h2",
  start = "top 88%",
}: KineticWordsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      ensureGsap();
      if (prefersReducedMotion()) return;
      const targets = containerRef.current?.querySelectorAll<HTMLElement>("[data-word]");
      if (!targets || targets.length === 0) return;

      gsap.from(targets, {
        yPercent: 115,
        rotate: () => gsap.utils.random(-6, 6),
        scale: 0.92,
        duration: 0.95,
        stagger: 0.045,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: containerRef.current,
          start,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <Tag className={className} style={style}>
      <div ref={containerRef} className="flex flex-wrap gap-x-[0.28em]">
        {words.map((word, i) => {
          const isAccent = accentWords.includes(word.replace(/[.,!?]/g, ""));
          return (
            <span key={i} className="inline-block overflow-hidden py-[0.08em]">
              <span
                data-word
                className={`inline-block will-change-transform ${
                  isAccent ? "italic" : ""
                }`}
                style={isAccent ? { color: "var(--accent)" } : undefined}
              >
                {word}
              </span>
            </span>
          );
        })}
      </div>
    </Tag>
  );
}
