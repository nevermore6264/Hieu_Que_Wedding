"use client";

import { useEffect, useState, type CSSProperties } from "react";

const marks = [
  { top: "10%", left: "8%", size: "2.2rem", delay: "0s", duration: "16s", dx: "18px", dy: "-32px", spin: "8deg" },
  { top: "18%", left: "82%", size: "2.6rem", delay: "-4s", duration: "18s", dx: "-20px", dy: "-28px", spin: "-7deg" },
  { top: "72%", left: "10%", size: "2.4rem", delay: "-9s", duration: "19s", dx: "16px", dy: "-26px", spin: "-8deg" },
  { top: "78%", left: "78%", size: "2rem", delay: "-3s", duration: "17s", dx: "-16px", dy: "-30px", spin: "9deg" },
];

export function InvitationCover() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  useEffect(() => {
    if (opened) return;
    const root = document.documentElement;
    const previousHtml = root.style.overflow;
    const previousBody = document.body.style.overflow;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousHtml;
      document.body.style.overflow = previousBody;
    };
  }, [opened]);

  useEffect(() => {
    if (!opening) return;
    const timer = window.setTimeout(() => setOpened(true), 800);
    return () => window.clearTimeout(timer);
  }, [opening]);

  if (opened) return null;

  const open = () => {
    if (opening) return;
    window.dispatchEvent(new Event("hieu-que-open"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpened(true);
      return;
    }
    setOpening(true);
  };

  return (
    <div
      className={`cover ${opening ? "is-opening" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Thiệp mời"
      onAnimationEnd={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.animationName === "cover-fade") setOpened(true);
      }}
    >
      <style>{`
        .cover.is-opening {
          animation: cover-fade 0.72s ease forwards !important;
        }
        .cover.is-opening .cover-veil,
        .cover.is-opening .cover-face,
        .cover.is-opening .cover-card,
        .cover.is-opening .cover-mark,
        .cover.is-opening .cover-watermark-float,
        .cover.is-opening .cover-wing {
          animation: none !important;
        }
        @keyframes cover-fade {
          from { opacity: 1; }
          to { opacity: 0; }
        }
      `}</style>
      {marks.map((mark) => (
        <span
          key={`${mark.top}-${mark.left}`}
          className="cover-mark"
          style={
            {
              top: mark.top,
              left: mark.left,
              fontSize: mark.size,
              animationDelay: mark.delay,
              animationDuration: mark.duration,
              "--dx": mark.dx,
              "--dy": mark.dy,
              "--spin": mark.spin,
            } as CSSProperties
          }
          aria-hidden
        >
          囍
        </span>
      ))}

      <div className="cover-veil" aria-hidden />

      <div className="cover-card">
        <div className="cover-face">
        <span className="cover-watermark-float is-left" aria-hidden>
          <span className="cover-watermark">囍</span>
        </span>
        <span className="cover-watermark-float is-right" aria-hidden>
          <span className="cover-watermark">囍</span>
        </span>

        <div className="relative z-10 text-center text-ivory">
          <div className="cover-seal mx-auto flex h-14 w-14 items-center justify-center font-serif text-2xl">
            囍
          </div>
          <p className="mt-8 font-serif text-[clamp(2.35rem,5.4vw,3.15rem)] leading-tight">Trung Hiếu</p>
          <p className="my-3 font-serif text-3xl text-gold-2 italic">&</p>
          <p className="font-serif text-[clamp(2.35rem,5.4vw,3.15rem)] leading-tight">Nguyệt Quế</p>
          <p className="cover-date">26.12.2026</p>
          <span className="cover-rule" aria-hidden />
          <button type="button" onClick={open} className="cover-open">
            <span className="cover-open-ring" aria-hidden />
            <span className="cover-open-ring is-late" aria-hidden />
            <span className="cover-open-sheen" aria-hidden />
            <span className="cover-open-gem" aria-hidden />
            <span className="cover-open-label">Mở thiệp</span>
            <span className="cover-open-gem" aria-hidden />
          </button>
        </div>
        </div>
      </div>
    </div>
  );
}
