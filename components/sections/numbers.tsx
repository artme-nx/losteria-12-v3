import { KineticNumeral } from "@/components/motion/kinetic-numeral";
import { KineticWords } from "@/components/motion/kinetic-words";

const STATS = [
  { value: "4.7", label: "TripAdvisor — prosjek ocjena" },
  { value: "90", label: "Recenzija na TripAdvisoru" },
  { value: "10", label: "Stolova u dvorištu, otprilike" },
  { value: "0", label: "Rezervacija koje primaju" },
];

export function Numbers() {
  return (
    <section id="numeri" className="invert-panel relative py-24 sm:py-36 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <p className="font-mono-label text-[0.68rem] uppercase tracking-[0.32em] mb-10 sm:mb-16" style={{ color: "var(--accent)" }}>
          — U brojkama
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14 sm:gap-y-20">
          {STATS.map((s) => (
            <div key={s.label}>
              <KineticNumeral
                value={s.value}
                className="numeral"
                style={{
                  fontSize: "var(--numeral-size-md)",
                  color: "var(--accent)",
                }}
              />
              <p
                className="text-muted-invert font-mono-label text-[0.6rem] sm:text-[0.66rem] uppercase tracking-[0.14em] mt-3 max-w-[14ch]"
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 sm:mt-24 max-w-2xl">
          <KineticWords
            as="h3"
            text="Otvoreno svaki dan, 17 do 23:45."
            accentWords={["17"]}
            className="font-display italic tracking-tight"
            style={{ fontSize: "clamp(1.6rem, 4.4vw, 3.2rem)", lineHeight: 1.05, color: "var(--invert-foreground)" }}
          />
        </div>
      </div>
    </section>
  );
}
