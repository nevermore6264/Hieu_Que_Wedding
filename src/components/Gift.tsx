"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Ribbon } from "@/components/Ribbon";
import { wedding, type GiftSide } from "@/lib/wedding";

export function Gift() {
  const [copied, setCopied] = useState("");
  const [open, setOpen] = useState(false);
  const [opening, setOpening] = useState(false);
  const openTimer = useRef<number | null>(null);

  const openBox = () => {
    if (opening || open) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setOpen(true);
      return;
    }
    setOpening(true);
    openTimer.current = window.setTimeout(() => {
      setOpening(false);
      setOpen(true);
    }, 720);
  };

  useEffect(() => {
    return () => {
      if (openTimer.current) window.clearTimeout(openTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!wedding.gift.enabled) return null;

  const copyAccount = async (side: GiftSide) => {
    if (!side.account.trim()) return;
    await navigator.clipboard.writeText(side.account.trim());
    setCopied(side.id);
  };

  const accountLabel = (account: string) => account.replace(/\s/g, "").replace(/(\d{4})(?=\d)/g, "$1 ");

  const dialog = (
    <div className="gift-backdrop" role="presentation" onClick={() => setOpen(false)}>
      <style>{`
        @media (max-width: 700px) {
          .gift-backdrop {
            align-items: stretch !important;
            padding: 0 !important;
            background: #faf7f2 !important;
          }
          .gift-panel {
            width: 100% !important;
            height: 100svh !important;
            max-height: 100svh !important;
            border: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
          }
          .gift-panel-head {
            padding: calc(0.9rem + env(safe-area-inset-top)) 3rem 0.75rem !important;
          }
          .gift-panel-rule { display: none !important; }
          .gift-panel-head h3 {
            font-size: 1.45rem !important;
            letter-spacing: 0.08em !important;
            white-space: nowrap;
          }
          .gift-sides {
            padding: 0.35rem 1rem calc(1.5rem + env(safe-area-inset-bottom)) !important;
          }
          .gift-actions { flex-wrap: nowrap !important; }
          .gift-save { flex: 1 1 0; }
        }
      `}</style>
      <div
        className="gift-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hop-qua-mung"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="gift-panel-head">
          <span className="gift-panel-rule" aria-hidden />
          <h3 id="hop-qua-mung">Hộp quà mừng</h3>
          <span className="gift-panel-rule is-flip" aria-hidden />
          <button type="button" className="gift-close" aria-label="Đóng" onClick={() => setOpen(false)}>
            ×
          </button>
        </header>
        <div className="gift-sides">
          {wedding.gift.sides.map((side) => (
            <article key={side.id} className="gift-side">
              <p className="gift-kicker">{side.title}</p>
              {side.owner.trim() ? <h4>{side.owner}</h4> : null}
              {side.qr.trim() ? (
                <div className="gift-qr">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={side.qr} alt={`Mã QR ${side.title}`} />
                </div>
              ) : (
                <div className="gift-qr grid h-44 w-44 place-items-center px-4 text-sm leading-6 text-muted">
                  Mã QR sẽ được cập nhật
                </div>
              )}
              {side.bank.trim() ? <p className="gift-bank">{side.bank}</p> : null}
              {side.account.trim() ? <p className="gift-account">{accountLabel(side.account)}</p> : null}
              <div className="gift-actions">
                {side.qr.trim() ? (
                  <a className="gift-save" href={side.qr} download={`qr-${side.id}.png`}>
                    Lưu QR
                  </a>
                ) : null}
                {side.account.trim() ? (
                  <button type="button" className="gift-save is-copy" onClick={() => copyAccount(side)}>
                    {copied === side.id ? "Đã sao chép" : "Sao chép số"}
                  </button>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section id="mung-cuoi" className="paper-ground pb-16">
      <Ribbon>Mừng cưới</Ribbon>
      <div className="motion-item mx-auto max-w-3xl px-5 pb-4 text-center">
        <button type="button" className="gift-open" aria-label="Mở hộp mừng cưới" aria-haspopup="dialog" aria-expanded={open} onClick={openBox}>
          <GiftBox opening={opening} />
          <span className="gift-hint">Nhấn để mở</span>
        </button>
        <p className="mx-auto mt-6 max-w-xl text-[15px] leading-7 text-muted">{wedding.gift.note}</p>
      </div>
      {open ? createPortal(dialog, document.body) : null}
    </section>
  );
}

function GiftBox({ opening }: { opening: boolean }) {
  return (
    <svg className={`gift-art${opening ? " is-opening" : ""}`} viewBox="0 0 360 390" aria-hidden="true">
      <ellipse className="gift-shadow" cx="180" cy="352" rx="108" ry="14" fill="#8e2f2b" />
      <MiniGift x={78} y={78} delay="0s" face="#f7f1e6" ribbon="#8e2f2b" />
      <Sparkle x={118} y={68} delay="0.2s" />
      <MiniGift x={236} y={62} delay="0.8s" face="#e7efe4" ribbon="#6e8f62" />
      <Sparkle x={292} y={92} delay="1.1s" />
      <MiniGift x={42} y={168} delay="0.4s" face="#8e2f2b" ribbon="#f3eee6" />
      <MiniGift x={286} y={176} delay="1.4s" face="#f7f1e6" ribbon="#c6aa74" />
      <MiniGift x={70} y={250} delay="0.6s" face="#f4efe4" ribbon="#8f7044" />
      <MiniGift x={96} y={278} delay="1.6s" face="#e7efe4" ribbon="#6e8f62" />
      <MiniGift x={262} y={268} delay="1s" face="#f6e4e2" ribbon="#8e2f2b" />

      <g className="gift-stage">
        <g className="gift-body" filter="url(#gift-shade)">
          <polygon points="236,188 278,164 278,292 236,316" fill="#eadcc8" />
          <polygon points="92,188 236,188 236,316 92,316" fill="#f8f3ea" />
          <polygon points="152,188 176,188 176,316 152,316" fill="#8e2f2b" />
          <polygon points="92,236 236,236 236,258 92,258" fill="#8e2f2b" />
          <polygon points="236,236 278,212 278,234 236,258" fill="#6d2420" />
        </g>

        <ellipse className="gift-glow" cx="184" cy="184" rx="72" ry="14" fill="#e7c98a" />

        <g className="gift-lid">
          <polygon points="92,168 236,168 278,144 134,144" fill="#fbf7f1" />
          <polygon points="92,168 236,168 236,188 92,188" fill="#f0e4d4" />
          <polygon points="152,168 176,168 192,144 168,144" fill="#8e2f2b" />
          <polygon points="134,156 278,156 278,168 236,180 92,180 92,168" fill="#a34742" opacity="0.95" />
          <g className="gift-bow">
            <path d="M164 146C146 146 112 124 124 104c10-16 34-8 40 22" fill="#8e2f2b" />
            <path d="M164 142C150 138 128 124 136 112c6-8 20-2 28 16" fill="#a85a54" />
            <path d="M164 146C182 146 216 124 204 104c-10-16-34-8-40 22" fill="#8e2f2b" />
            <path d="M164 142C178 138 200 124 192 112c-6-8-20-2-28 16" fill="#a85a54" />
            <path d="M154 152c-6 28-16 48-28 58" fill="none" stroke="#8e2f2b" strokeWidth="11" strokeLinecap="round" />
            <path d="M174 152c6 28 18 46 32 54" fill="none" stroke="#8e2f2b" strokeWidth="11" strokeLinecap="round" />
            <circle cx="164" cy="148" r="11" fill="#6d2420" />
            <circle cx="164" cy="148" r="4.5" fill="#c6aa74" />
          </g>
        </g>

        <g className="gift-seal">
          <circle cx="164" cy="286" r="22" fill="#f8f3ea" stroke="#b08950" strokeWidth="2" />
          <circle cx="164" cy="286" r="17" fill="none" stroke="#8e2f2b" strokeWidth="1" />
          <text x="164" y="293" textAnchor="middle" fill="#8e2f2b" fontSize="16" fontFamily="serif">
            囍
          </text>
        </g>
      </g>

      <Sparkle x={214} y={118} delay="0.5s" />
      <Burst x={168} y={108} dx={-18} dy={-56} delay="0s" />
      <Burst x={214} y={124} dx={46} dy={-36} delay="0.05s" />
      <Burst x={132} y={156} dx={-52} dy={-8} delay="0.08s" />
      <Burst x={248} y={168} dx={40} dy={6} delay="0.04s" />
      <Burst x={186} y={96} dx={8} dy={-62} delay="0.1s" />
      <defs>
        <filter id="gift-shade" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="0" dy="12" stdDeviation="6" floodColor="#3a2416" floodOpacity="0.16" />
        </filter>
      </defs>
    </svg>
  );
}

function MiniGift({
  x,
  y,
  delay,
  face,
  ribbon,
}: {
  x: number;
  y: number;
  delay: string;
  face: string;
  ribbon: string;
}) {
  return (
    <g className="gift-float" style={{ animationDelay: delay }}>
      <g transform={`translate(${x} ${y}) scale(0.72)`}>
        <rect x="0" y="16" width="52" height="36" rx="3" fill={face} stroke="#e4d3bc" strokeWidth="1" />
        <rect x="0" y="6" width="52" height="14" rx="2" fill="#fbf7f1" stroke="#e4d3bc" strokeWidth="1" />
        <rect x="22" y="6" width="8" height="46" fill={ribbon} />
        <rect x="0" y="28" width="52" height="7" fill={ribbon} />
        <circle cx="26" cy="7" r="5" fill={ribbon} />
      </g>
    </g>
  );
}

function Sparkle({ x, y, delay }: { x: number; y: number; delay: string }) {
  return (
    <text className="gift-spark" x={x} y={y} fill="#c6aa74" fontSize="16" style={{ animationDelay: delay }}>
      ✦
    </text>
  );
}

function Burst({ x, y, dx, dy, delay }: { x: number; y: number; dx: number; dy: number; delay: string }) {
  return (
    <text
      className="gift-burst"
      x={x}
      y={y}
      fill="#c6aa74"
      fontSize="18"
      style={{ animationDelay: delay, ["--bx" as string]: `${dx}px`, ["--by" as string]: `${dy}px` }}
    >
      ✦
    </text>
  );
}
