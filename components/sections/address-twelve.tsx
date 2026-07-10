import { KineticNumeral } from "@/components/motion/kinetic-numeral";
import { KineticWords } from "@/components/motion/kinetic-words";
import { KineticIn } from "@/components/motion/kinetic-in";

export function AddressTwelve() {
  return (
    <section id="portone" className="invert-panel relative py-24 sm:py-36 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <p className="font-mono-label text-[0.68rem] uppercase tracking-[0.32em] mb-10 sm:mb-16" style={{ color: "var(--accent)" }}>
          — Otkuda ime
        </p>

        <div className="grid gap-12 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div>
            <KineticWords
              as="h2"
              text="Nema tajne."
              className="font-display italic tracking-tight"
              style={{ fontSize: "clamp(2.4rem, 6.6vw, 5.4rem)", lineHeight: 0.94 }}
            />
            <KineticWords
              as="h2"
              text="Dvanaest je broj vrata."
              accentWords={["Dvanaest"]}
              className="font-display italic tracking-tight mt-2"
              style={{ fontSize: "clamp(2.4rem, 6.6vw, 5.4rem)", lineHeight: 0.94 }}
            />

            <p
              className="text-muted-invert mt-8 sm:mt-10 max-w-lg font-sans text-base sm:text-lg leading-relaxed"
            >
              Restoran nema legendu o dvanaest stolova ili dvanaest godina priče —
              istina je jednostavnija i, čini nam se, ljepša. Ime je preuzelo adresu:
              <span style={{ color: "var(--invert-foreground)", fontWeight: 600 }}> Ulica Špire Brusine 12</span>,
              usku uličicu u srcu starog Zadra, iza koje se krije dvorište za
              svega desetak stolova. Vrata pod brojem 12 — to je cijela priča.
            </p>
          </div>

          <KineticIn rotate={4} y={70} className="justify-self-center">
            {/* Targa — street-plaque styled card, poster-red on ink */}
            <div
              className="relative w-[240px] sm:w-[300px] border-2 px-6 py-8 text-center rotate-[3deg]"
              style={{ borderColor: "var(--accent)", background: "var(--invert-background)" }}
            >
              <p
                className="font-mono-label text-[0.62rem] sm:text-[0.68rem] uppercase tracking-[0.24em] mb-3"
                style={{ color: "var(--invert-muted-foreground)" }}
              >
                Zadar · Centro Storico
              </p>
              <p
                className="font-display italic mb-4"
                style={{ fontSize: "clamp(1.1rem, 2.4vw, 1.5rem)", color: "var(--invert-foreground)" }}
              >
                Špire Brusine
              </p>
              <KineticNumeral
                value="12"
                className="numeral justify-center"
                style={{ fontSize: "clamp(4.5rem, 12vw, 7rem)", color: "var(--accent)" }}
              />
            </div>
          </KineticIn>
        </div>
      </div>
    </section>
  );
}
