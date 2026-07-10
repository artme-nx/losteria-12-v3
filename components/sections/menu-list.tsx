import { KineticWords } from "@/components/motion/kinetic-words";
import { KineticIn } from "@/components/motion/kinetic-in";
import { assetPath } from "@/lib/asset-path";

const DISHES = [
  {
    n: "01",
    name: "Tagliatelle al tartufo, manzo",
    note: "Domaća tjestenina s tartufima i govedinom",
  },
  {
    n: "02",
    name: "Tagliatelle al tartufo, gamberi",
    note: "Ista tjestenina, s škampima umjesto mesa",
  },
  {
    n: "03",
    name: "Pasta al salmone",
    note: "Losos, vrhnje, domaći rezanci",
  },
  {
    n: "04",
    name: "Orata alla griglia",
    note: "Cijela riba s tržnice, na žaru",
  },
  {
    n: "05",
    name: "Cozze in brodo leggero",
    note: "Dagnje u lakom brodetu",
  },
  {
    n: "06",
    name: "Calamari fritti",
    note: "Pohane lignje, pomfrit",
  },
  {
    n: "07",
    name: "Risotto alla dalmata",
    note: "Rižoto po dalmatinsku, plodovi mora",
  },
];

export function MenuList() {
  return (
    <section id="cucina" className="relative py-24 sm:py-36" style={{ background: "var(--paper)" }}>
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="flex items-end justify-between gap-6 mb-10 sm:mb-16 flex-wrap">
          <div>
            <p className="font-mono-label text-[0.68rem] uppercase tracking-[0.32em] mb-3" style={{ color: "var(--accent)" }}>
              — La Cucina
            </p>
            <KineticWords
              as="h2"
              text="Ono što stigne s tržnice."
              accentWords={["tržnice."]}
              className="font-display italic tracking-tight"
              style={{ fontSize: "clamp(2rem, 5.6vw, 4.2rem)", lineHeight: 0.95 }}
            />
          </div>
          <p className="font-mono-label text-[0.62rem] uppercase tracking-[0.16em] max-w-xs text-right" style={{ color: "var(--ink-soft)" }}>
            Jelovnik prati ulov i sezonu — pojedina jela nisu uvijek dostupna
          </p>
        </div>

        <div className="border-t" style={{ borderColor: "var(--rule)" }}>
          {DISHES.map((d, i) => (
            <div key={d.n}>
              <div
                className="group flex items-baseline gap-4 sm:gap-8 py-5 sm:py-7 border-b transition-colors"
                style={{ borderColor: "var(--rule)" }}
              >
                <span
                  className="font-mono-label text-xs sm:text-sm shrink-0 w-8"
                  style={{ color: "var(--accent)" }}
                >
                  {d.n}
                </span>
                <span
                  className="font-display italic tracking-tight flex-1"
                  style={{ fontSize: "clamp(1.3rem, 3.6vw, 2.6rem)", lineHeight: 1.05 }}
                >
                  {d.name}
                </span>
                <span
                  className="hidden sm:block font-mono-label text-[0.66rem] uppercase tracking-[0.1em] text-right max-w-[220px]"
                  style={{ color: "var(--ink-soft)" }}
                >
                  {d.note}
                </span>
              </div>
              <p
                className="sm:hidden font-mono-label text-[0.62rem] uppercase tracking-[0.1em] pt-2 pb-1"
                style={{ color: "var(--ink-soft)" }}
              >
                {d.note}
              </p>

              {i === 2 && (
                <div className="my-8 sm:my-12 flex justify-center">
                  <KineticIn rotate={2} y={40} className="w-[220px] sm:w-[280px]">
                    <div
                      className="relative aspect-[3/4] w-full overflow-hidden border"
                      style={{ borderColor: "var(--ink)" }}
                    >
                      <img
                        src={assetPath("/images/wine.jpg")}
                        alt="Vino u L'Osteria 12"
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                    <p
                      className="font-mono-label text-[0.6rem] uppercase tracking-[0.2em] mt-2 text-center"
                      style={{ color: "var(--ink-soft)" }}
                    >
                      Karta vina — birana, ne beskrajna
                    </p>
                  </KineticIn>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
