import Image from "next/image";
import { moments } from "@/lib/wedding";
import { Ribbon } from "@/components/Ribbon";

export function Moments() {
  return (
    <section id="khoanh-khac" className="paper-ground pb-20">
      <style>{`
        .moment-grid {
          display: grid;
          gap: 2.75rem 1.75rem;
          width: min(72rem, calc(100% - 2.5rem));
          margin: 2.75rem auto 0;
        }
        .moment-photo {
          position: relative;
          aspect-ratio: 3 / 4;
          overflow: hidden;
          border-radius: 7.5rem 7.5rem 1rem 1rem;
          background: #f7f1e6;
          box-shadow:
            0 0 0 2px #b08950,
            0 0 0 5px #f3ece2,
            0 0 0 6px rgba(142, 47, 43, 0.32);
        }
        @media (min-width: 800px) {
          .moment-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            width: min(76rem, calc(100% - 4rem));
          }
        }
        @media (max-width: 799px) {
          .moment-grid {
            width: min(22rem, calc(100% - 2.5rem));
          }
        }
      `}</style>
      <Ribbon>Khoảnh khắc</Ribbon>
      <div className="moment-grid">
        {moments.map((moment) => (
          <article key={moment.index}>
            <div className="moment-photo">
              <Image
                src={moment.photo.src}
                alt={moment.photo.alt}
                fill
                sizes="(max-width: 799px) 22rem, 30vw"
                className="object-cover object-[center_18%]"
              />
            </div>
            <div className="px-3 pt-4 text-center">
              <p className="text-[11px] tracking-[0.32em] text-gold uppercase">{moment.index}</p>
              <h3 className="mt-2 font-serif text-[2rem] leading-none font-medium">{moment.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted">{moment.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
