import { KineticWords } from "@/components/motion/kinetic-words";
import { KineticIn } from "@/components/motion/kinetic-in";
import { Phone, MapPin } from "lucide-react";
import { InstagramGlyph } from "@/components/icons/instagram-glyph";
import { assetPath } from "@/lib/asset-path";

export function Location() {
  return (
    <section id="dove" className="relative py-24 sm:py-36" style={{ background: "var(--paper)" }}>
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <p className="font-mono-label text-[0.68rem] uppercase tracking-[0.32em] mb-10 sm:mb-16" style={{ color: "var(--accent)" }}>
          — Dove / Gdje
        </p>

        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] items-start">
          <div>
            <KineticWords
              as="h2"
              text="Lako se izgubiti. Lako se pronaći."
              accentWords={["pronaći."]}
              className="font-display italic tracking-tight"
              style={{ fontSize: "clamp(2rem, 5.6vw, 4rem)", lineHeight: 0.98 }}
            />

            <p className="mt-8 max-w-md font-sans text-base sm:text-lg leading-relaxed" style={{ color: "var(--ink-soft)" }}>
              Kamene uličice starog Zadra ne slušaju GPS. Krenite prema šetnici,
              skrenite prema unutra kod broja 12 na Ulici Špire Brusine — dvorište
              je odmah iza pročelja, tiho i odmaknuto od gužve.
            </p>

            <dl className="mt-10 space-y-5">
              <div className="flex items-center gap-3">
                <MapPin size={16} style={{ color: "var(--accent)" }} />
                <dd className="font-mono-label text-sm uppercase tracking-[0.08em]">
                  Ulica Špire Brusine 12, 23000 Zadar
                </dd>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} style={{ color: "var(--accent)" }} />
                <a href="tel:+385958268194" className="font-mono-label text-sm uppercase tracking-[0.08em] hover:text-[var(--accent)]">
                  +385 95 826 8194
                </a>
              </div>
              <div className="flex items-center gap-3">
                <InstagramGlyph size={16} className="text-[var(--accent)]" />
                <a
                  href="https://www.instagram.com/losteria12restaurant/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-label text-sm uppercase tracking-[0.08em] hover:text-[var(--accent)]"
                >
                  @losteria12restaurant
                </a>
              </div>
            </dl>

            <div className="mt-10 border-l-2 pl-5 max-w-md" style={{ borderColor: "var(--accent)" }}>
              <p className="font-mono-label text-[0.68rem] uppercase tracking-[0.16em]" style={{ color: "var(--ink-soft)" }}>
                Rezervacije se ne primaju. Poslije 19:30 očekujte kratki red na
                vratima — pridošlicama u starom gradu to je i dio iskustva.
              </p>
            </div>
          </div>

          <KineticIn rotate={-2} y={60} className="relative">
            <div
              className="relative aspect-[4/5] w-full overflow-hidden border"
              style={{ borderColor: "var(--ink)" }}
            >
              <img
                src={assetPath("/images/alley.jpg")}
                alt="Uska uličica starog Zadra"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <p className="font-mono-label text-[0.6rem] uppercase tracking-[0.2em] mt-2" style={{ color: "var(--ink-soft)" }}>
              Ulice starog grada — Zadar, centro storico
            </p>
          </KineticIn>
        </div>
      </div>
    </section>
  );
}
