import Image from "next/image";
import { Ornament } from "@/components/Ornament";
import { quotePhoto, wedding } from "@/lib/wedding";

export function Hero() {
  const weddingDay = wedding.events.find((event) => event.id === "le-cuoi");
  const meal = wedding.events.find((event) => event.id === "bua-an");

  return (
    <section
      id="dau-trang"
      className="hero-ground relative grid min-h-[100svh] items-center gap-10 px-5 pt-24 pb-12 text-ink md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-8 md:px-10 lg:px-16"
    >
      <div className="hero-glow hero-glow-photo" aria-hidden />
      <div className="hero-glow hero-glow-names" aria-hidden />
      <style>{`
        #dau-trang .hero-when {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
          align-items: start;
          gap: 1.15rem;
          max-width: 34rem;
          margin: 1.85rem auto 0;
        }
        #dau-trang .hero-when-rule {
          width: 1px;
          height: 4.6rem;
          margin-top: 0.15rem;
          background: linear-gradient(180deg, transparent, #c6aa74 18%, #c6aa74 82%, transparent);
        }
        @media (max-width: 700px) {
          #dau-trang .hero-when {
            grid-template-columns: minmax(0, 18rem) !important;
            justify-content: center;
            gap: 0.9rem !important;
          }
          #dau-trang .hero-when-rule {
            width: 6.5rem !important;
            height: 1px !important;
            margin: 0.1rem auto 0 !important;
            background: linear-gradient(90deg, transparent, #c6aa74, transparent) !important;
          }
          #dau-trang .hero-when-day {
            letter-spacing: 0.16em !important;
          }
          #dau-trang .hero-when-note {
            font-size: 0.95rem;
            line-height: 1.45;
          }
          #dau-trang .hero-corner,
          #dau-trang.hero-ground::before,
          #dau-trang.hero-ground::after {
            width: 2.6rem;
            height: 2.6rem;
          }
        }
      `}</style>
      <span className="hero-corner is-tr" aria-hidden />
      <span className="hero-corner is-bl" aria-hidden />
      <div className="hero-stage relative z-10">
        <div className="hero-frame hero-in mx-auto">
          <Image
            src={quotePhoto.src}
            alt={quotePhoto.alt}
            fill
            priority
            sizes="(max-width: 768px) 92vw, 42vw"
            className="hero-photo object-cover object-[center_68%]"
          />
        </div>
      </div>
      <div className="hero-copy relative z-10 flex flex-col items-center justify-center text-center">
        <span
          aria-hidden
          className="hero-mark pointer-events-none absolute font-serif text-[clamp(10rem,22vw,18rem)] leading-none text-cinnabar/15"
        >
          囍
        </span>
        <div className="relative w-full max-w-xl">
          <p
            className="hero-in text-[11px] tracking-[0.42em] text-gold uppercase"
            style={{ animationDelay: "0.2s" }}
          >
            Thiệp mời
          </p>
          <h1 className="hero-names mt-4 font-serif text-[clamp(3.2rem,6.4vw,6.4rem)] leading-[0.95] font-medium">
            <span className="hero-in block" style={{ animationDelay: "0.28s" }}>
              {wedding.groom.shortName}
            </span>
            <span
              className="hero-in my-1 block font-serif text-[clamp(2.4rem,4vw,3.6rem)] leading-none text-gold italic"
              style={{ animationDelay: "0.48s" }}
            >
              &
            </span>
            <span className="hero-in block" style={{ animationDelay: "0.68s" }}>
              {wedding.bride.shortName}
            </span>
          </h1>
          <div className="hero-in mt-6" style={{ animationDelay: "0.86s" }}>
            <Ornament />
          </div>
          <p className="hero-date hero-in" style={{ animationDelay: "0.94s" }}>
            25 · 26 tháng 12, 2026
          </p>
          <p className="hero-lunar hero-in" style={{ animationDelay: "0.98s" }}>
            {wedding.lunarLabel}
          </p>
          {meal || weddingDay?.hour ? (
            <div className="hero-when hero-in" style={{ animationDelay: "1.05s" }}>
              {meal ? (
                <article>
                  <p className="hero-when-time font-serif text-5xl leading-none">{meal.hour}</p>
                  <p className="hero-when-day mt-3 text-[11px] tracking-[0.28em] text-gold uppercase">
                    Chiều thứ Sáu
                  </p>
                  <p className="hero-when-note mt-2 text-sm leading-6 text-muted">
                    Bữa ăn thân mật cùng gia đình
                  </p>
                </article>
              ) : null}
              {meal && weddingDay?.hour ? (
                <span className="hero-when-rule" aria-hidden />
              ) : null}
              {weddingDay?.hour ? (
                <article>
                  <p className="hero-when-time font-serif text-5xl leading-none">{weddingDay.hour}</p>
                  <p className="hero-when-day mt-3 text-[11px] tracking-[0.28em] text-gold uppercase">
                    Chiều thứ Bảy
                  </p>
                  <p className="hero-when-note mt-2 text-sm leading-6 text-muted">
                    {`Lễ cưới tại ${weddingDay.venue.toLowerCase()}`}
                  </p>
                </article>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
      <p className="scroll-cue" aria-hidden>
        <span />
      </p>
    </section>
  );
}
