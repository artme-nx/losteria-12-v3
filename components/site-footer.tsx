import { KineticNumeral } from "@/components/motion/kinetic-numeral";

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="invert-panel relative overflow-hidden pt-20 sm:pt-28 pb-10">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="flex justify-center">
          <KineticNumeral
            value="12"
            className="numeral"
            style={{ fontSize: "var(--numeral-size-lg)" }}
          />
        </div>

        <p
          className="text-center font-display italic mt-4 mb-16 sm:mb-20"
          style={{ fontSize: "clamp(1.2rem, 3vw, 2rem)", color: "var(--invert-foreground)" }}
        >
          L&rsquo;Osteria — Ulica Špire Brusine 12, Zadar
        </p>

        <div className="grid gap-8 sm:grid-cols-3 border-t pt-8" style={{ borderColor: "var(--invert-rule)" }}>
          <div>
            <p className="font-mono-label text-[0.62rem] uppercase tracking-[0.24em] text-muted-invert mb-2">
              Adresa
            </p>
            <p className="font-sans text-sm" style={{ color: "var(--invert-foreground)" }}>
              Ulica Špire Brusine 12
              <br />
              23000 Zadar, Hrvatska
            </p>
          </div>
          <div>
            <p className="font-mono-label text-[0.62rem] uppercase tracking-[0.24em] text-muted-invert mb-2">
              Kontakt
            </p>
            <a href="tel:+385958268194" className="font-sans text-sm block hover:text-[var(--accent)]" style={{ color: "var(--invert-foreground)" }}>
              +385 95 826 8194
            </a>
            <a
              href="https://www.instagram.com/losteria12restaurant/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm block hover:text-[var(--accent)] mt-1"
              style={{ color: "var(--invert-foreground)" }}
            >
              @losteria12restaurant
            </a>
          </div>
          <div>
            <p className="font-mono-label text-[0.62rem] uppercase tracking-[0.24em] text-muted-invert mb-2">
              Radno vrijeme
            </p>
            <p className="font-sans text-sm" style={{ color: "var(--invert-foreground)" }}>
              Svaki dan, 17:00 — 23:45
              <br />
              Bez rezervacija
            </p>
          </div>
        </div>

        <p className="mt-10 text-center font-mono-label text-[0.6rem] uppercase tracking-[0.2em] text-muted-invert">
          © {year}{" "}L&rsquo;Osteria 12, Zadar — Talijanska osteria u starom gradu
        </p>
      </div>
    </footer>
  );
}
