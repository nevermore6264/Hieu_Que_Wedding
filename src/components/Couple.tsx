import Image from "next/image";
import { wedding } from "@/lib/wedding";

function Person({
  person,
  from,
}: {
  person: typeof wedding.groom;
  from: "left" | "right";
}) {
  return (
    <div className="motion-item" data-from={from}>
      <article className="name-plaque">
        <p className="plaque-mark" aria-hidden>
          {person.shortName}
        </p>
        <div className="couple-portrait">
          <Image
            src={person.portrait}
            alt={person.name}
            fill
            sizes="(max-width: 768px) 70vw, 280px"
            className="object-cover object-[center_18%]"
          />
        </div>
        <p className="text-[11px] tracking-[0.32em] text-gold uppercase">{person.role}</p>
        <h3 className="mt-2 font-serif text-4xl leading-tight font-medium">{person.name}</h3>
        {person.parents ? <p className="mt-2 text-sm leading-6 text-muted">{person.parents}</p> : null}
        <p className="mx-auto mt-3 max-w-xs text-[15px] leading-7 text-muted">{person.note}</p>
      </article>
    </div>
  );
}

export function Couple() {
  return (
    <section id="doi-uyen-uong" className="paper-ground px-6 py-16 text-center md:py-24">
      <style>{`
        @media (min-width: 768px) {
          #doi-uyen-uong .couple-seal {
            align-self: center !important;
            height: auto !important;
            justify-content: center !important;
            margin-top: 0 !important;
          }
        }
      `}</style>
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] tracking-[0.38em] text-gold uppercase">Đôi uyên ương</p>
        <p className="mt-4 font-serif text-3xl leading-snug italic">Một chuyện tình giản dị.</p>
        <div
          className="stagger mt-12 grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-6"
          style={{ alignItems: "center" }}
        >
          <Person person={wedding.groom} from="left" />
          <div className="couple-seal">
            <span className="couple-rule" aria-hidden />
            <p className="seal-chop is-small" aria-hidden>
              囍
            </p>
            <span className="couple-rule" aria-hidden />
          </div>
          <Person person={wedding.bride} from="right" />
        </div>
      </div>
    </section>
  );
}
