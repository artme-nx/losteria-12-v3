import { KineticWords } from "@/components/motion/kinetic-words";
import { KineticIn } from "@/components/motion/kinetic-in";
import { assetPath } from "@/lib/asset-path";

export function Manifesto() {
  return (
    <section id="manifesto" className="relative py-24 sm:py-36" style={{ background: "var(--paper)" }}>
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <p
          className="font-mono-label text-[0.68rem] uppercase tracking-[0.32em] mb-10 sm:mb-16"
          style={{ color: "var(--accent)" }}
        >
          — Manifest
        </p>

        <KineticWords
          as="h2"
          text="Deset stolova."
          accentWords={["Deset"]}
          className="font-display italic tracking-tight"
          style={{ fontSize: "clamp(2.6rem, 8vw, 7rem)", lineHeight: 0.9 }}
        />

        <KineticWords
          as="h2"
          text="Nijedna rezervacija."
          accentWords={["Nijedna"]}
          className="font-display italic tracking-tight mt-1 sm:-mt-2"
          style={{ fontSize: "clamp(2rem, 6.2vw, 5.4rem)", lineHeight: 0.92, marginLeft: "clamp(1rem, 6vw, 5rem)" }}
        />

        <div className="my-14 sm:my-20 flex flex-col sm:flex-row items-center sm:items-end gap-6 sm:gap-10">
          <KineticIn className="relative w-full sm:w-[340px] shrink-0" rotate={-3} y={50}>
            <div
              className="relative aspect-[4/5] w-full overflow-hidden border"
              style={{ borderColor: "var(--ink)" }}
            >
              <img
                src={assetPath("/images/pasta.jpg")}
                alt="Domaća tjestenina u L'Osteria 12"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover grayscale-[15%]"
              />
            </div>
            <p
              className="font-mono-label text-[0.6rem] uppercase tracking-[0.2em] mt-2"
              style={{ color: "var(--ink-soft)" }}
            >
              Tjestenina — rađena ručno, svaki dan
            </p>
          </KineticIn>

          <p
            className="font-display text-xl sm:text-2xl leading-relaxed max-w-md"
            style={{ color: "var(--ink-soft)" }}
          >
            Nema unaprijed pripremljenih porcija ni jelovnika za deset različitih
            ukusa. Tartufi, losos, škampi, list domaće tjestenine — onoliko koliko
            kuhinja tog dana stigne napraviti dobro.
          </p>
        </div>

        <KineticWords
          as="h2"
          text="Jedno dvorište, daleko od gužve na šetnici."
          accentWords={["dvorište,"]}
          className="font-display italic tracking-tight"
          style={{ fontSize: "clamp(2.2rem, 6.6vw, 5.6rem)", lineHeight: 0.95 }}
        />

        <KineticWords
          as="h3"
          text="Red se stvara na vratima — ne za stolom."
          accentWords={["vratima"]}
          className="font-display italic tracking-tight mt-2 sm:mt-4"
          style={{
            fontSize: "clamp(1.5rem, 4vw, 3rem)",
            lineHeight: 1,
            marginLeft: "clamp(0rem, 10vw, 8rem)",
          }}
        />
      </div>
    </section>
  );
}
