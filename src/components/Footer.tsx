import { Ornament } from "@/components/Ornament";
import { Reveal } from "@/components/Reveal";
import { wedding } from "@/lib/wedding";

const links = [
  { href: "#dau-trang", label: "Đầu trang" },
  { href: "#loi-moi", label: "Lời mời" },
  { href: "#album", label: "Album" },
  { href: "#lich-trinh", label: "Lịch trình" },
  { href: "#mung-cuoi", label: "Mừng cưới" },
  { href: "#tham-du", label: "Tham dự" },
];

export function Footer() {
  return (
    <footer id="chan-trang" className="relative overflow-hidden bg-night text-ivory">
      <style>{`
        .thanks {
          position: relative;
          display: inline-block;
        }
        .thanks-word {
          font-family: var(--font-serif);
          font-size: clamp(2.6rem, 6vw, 4rem);
          font-style: italic;
          line-height: 1;
          color: #c6aa74;
        }
        .thanks-hearts svg {
          position: absolute;
          bottom: 0.2rem;
          width: 0.85rem;
          height: 0.85rem;
          color: #c6aa74;
          opacity: 0;
        }
        .thanks-hearts svg.is-soft { color: #e7b2ac; }
        .thanks-hearts svg:nth-child(1) { left: 4%; }
        .thanks-hearts svg:nth-child(2) { left: 26%; }
        .thanks-hearts svg:nth-child(3) { left: 48%; }
        .thanks-hearts svg:nth-child(4) { left: 68%; }
        .thanks-hearts svg:nth-child(5) { left: 88%; }
        @media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
          #chan-trang.is-seen .thanks-word {
            animation: thanks-in 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
          }
          #chan-trang.is-seen .thanks-hearts svg {
            animation: thanks-float 1.7s ease-out both;
          }
          #chan-trang.is-seen .thanks-hearts svg:nth-child(2) { animation-delay: 0.15s; }
          #chan-trang.is-seen .thanks-hearts svg:nth-child(3) { animation-delay: 0.28s; }
          #chan-trang.is-seen .thanks-hearts svg:nth-child(4) { animation-delay: 0.12s; }
          #chan-trang.is-seen .thanks-hearts svg:nth-child(5) { animation-delay: 0.34s; }
        }
        @keyframes thanks-in {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: none; }
        }
        @keyframes thanks-float {
          0% { opacity: 0; transform: translateY(8px) scale(0.4); }
          25% { opacity: 1; }
          100% { opacity: 0; transform: translateY(-46px) scale(1); }
        }
        .footer-names {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-top: 1.6rem;
          font-family: var(--font-serif);
          font-size: clamp(2.7rem, 7vw, 4.4rem);
          line-height: 0.95;
        }
        .footer-seal {
          display: grid;
          width: 2.5rem;
          height: 2.5rem;
          place-items: center;
          margin: 0.7rem 0;
          border: 1px solid rgba(198, 170, 116, 0.75);
          color: #e7b2ac;
          font-size: 1.15rem;
          line-height: 1;
          box-shadow: inset 0 0 0 3px #14110e, inset 0 0 0 4px rgba(142, 47, 43, 0.55);
        }
      `}</style>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c6aa74] to-transparent" />
      <Reveal variant="zoom">
        <div className="relative mx-auto max-w-4xl px-5 py-16 text-center md:px-10 md:py-20">
          <p className="thanks">
            <span className="thanks-word">Cảm ơn</span>
            <span className="thanks-hearts" aria-hidden>
              {["", "is-soft", "", "is-soft", ""].map((tone, index) => (
                <svg key={index} className={tone} viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M12 20.2s-6.6-4.1-6.6-8.6C5.4 8.6 7.1 7 9.2 7c1.2 0 2.2.6 2.8 1.5.6-.9 1.6-1.5 2.8-1.5 2.1 0 3.8 1.6 3.8 4.6 0 4.5-6.6 8.6-6.6 8.6z"
                  />
                </svg>
              ))}
            </span>
          </p>
          <p className="footer-names">
            <span>{wedding.groom.shortName}</span>
            <span className="footer-seal" aria-hidden>
              囍
            </span>
            <span>{wedding.bride.shortName}</span>
          </p>
          <Ornament className="mt-6" />

          <nav className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3" aria-label="Cuối trang">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] tracking-[0.22em] text-white/55 uppercase transition hover:text-gold-2"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="mt-12 text-[11px] tracking-[0.32em] text-gold-2 uppercase">Với tất cả yêu thương</p>
        </div>
      </Reveal>
    </footer>
  );
}
