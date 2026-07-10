"use client";

import { KineticNumeral } from "@/components/motion/kinetic-numeral";

export function Cover() {
  return (
    <section
      id="top"
      className="relative min-h-svh w-full overflow-hidden pt-28"
      style={{ background: "var(--paper)" }}
    >
      {/* Corner ticket stamp — real, verifiable facts as poster ephemera */}
      <div
        className="absolute right-4 top-24 sm:right-10 sm:top-28 z-20 rotate-[4deg] border px-4 py-3 text-right"
        style={{ borderColor: "var(--ink)", background: "var(--paper)" }}
      >
        <p className="font-mono-label text-[0.62rem] uppercase tracking-[0.2em]" style={{ color: "var(--ink-soft)" }}>
          Ul. Špire Brusine 12
        </p>
        <p className="font-mono-label text-[0.62rem] uppercase tracking-[0.2em]" style={{ color: "var(--ink-soft)" }}>
          Zadar · Centro Storico
        </p>
        <p className="font-mono-label text-[0.68rem] uppercase tracking-[0.2em] mt-1" style={{ color: "var(--accent)" }}>
          TripAdvisor 4.7 ★ — 90 rec.
        </p>
      </div>

      <div className="relative mx-auto flex max-w-[1400px] flex-col justify-center px-5 sm:px-10" style={{ minHeight: "calc(100svh - 7rem)" }}>
        <p
          className="font-mono-label text-[0.68rem] sm:text-xs uppercase tracking-[0.32em] mb-2 sm:mb-4"
          style={{ color: "var(--ink-soft)" }}
        >
          Osteria italiana — Zadar, Hrvatska
        </p>

        <div className="relative pb-4 sm:pb-8">
          {/* Giant numeral — the recurring "12" motif, overlapping the wordmark */}
          <KineticNumeral
            value="12"
            immediate
            delay={0.15}
            className="numeral absolute -left-2 -top-2 sm:top-[-1.4rem] select-none pointer-events-none"
            style={{ fontSize: "clamp(6rem, 22vw, 15rem)" }}
          />

          <h1
            className="relative z-10 font-display italic tracking-tight"
            style={{
              fontSize: "clamp(3.2rem, 13vw, 12rem)",
              lineHeight: 0.86,
              marginLeft: "clamp(4.2rem, 17vw, 12.5rem)",
            }}
          >
            L&rsquo;Osteria
          </h1>
        </div>

        <div className="relative z-10 mt-10 sm:mt-8 max-w-xl">
          <p className="font-display italic text-xl sm:text-2xl leading-snug" style={{ color: "var(--ink-soft)", background: "var(--paper)" }}>
            Skrivena iza jednog pročelja u starom Zadru. Vrata pod brojem dvanaest,
            dvorište iza njih — i talijanska kuhinja koja ne traži rezervaciju,
            samo strpljenje.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 flex items-center gap-4">
          <span className="h-px w-12" style={{ background: "var(--ink)" }} />
          <p className="font-mono-label text-[0.65rem] uppercase tracking-[0.3em]" style={{ color: "var(--ink-soft)" }}>
            Pomakni se dolje
          </p>
        </div>
      </div>
    </section>
  );
}
