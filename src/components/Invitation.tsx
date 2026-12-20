import { wedding } from "@/lib/wedding";
import { Ornament } from "@/components/Ornament";

export function Invitation() {
  return (
    <section id="loi-moi" className="paper-ground px-5 py-20 md:py-28">
      <div className="letter-sheet motion-item mx-auto max-w-2xl">
        <div className="letter-panel px-4 py-12 text-center md:px-16 md:py-16">
          <div className="family-grid">
            {wedding.families.map((family) => (
              <div key={family.title} className="family-side">
                <p className="family-kicker">{family.title}</p>
                <p className="family-name">{family.father}</p>
                <p className="family-name">{family.mother}</p>
              </div>
            ))}
          </div>
          <p className="seal-chop" aria-hidden>
            囍
          </p>
          <p className="mt-6 text-[11px] tracking-[0.38em] text-gold uppercase">Trân trọng kính mời</p>
          <p className="mt-7 font-serif text-[clamp(2.5rem,5vw,3.4rem)] leading-none">
            <span className="block">{wedding.groom.shortName}</span>
            <span className="my-2 block text-[0.55em] text-gold italic">&</span>
            <span className="block">{wedding.bride.shortName}</span>
          </p>
          {wedding.groom.parents ? <p className="mt-3 text-sm leading-6 text-muted">{wedding.groom.parents}</p> : null}
          {wedding.bride.parents ? <p className="mt-1 text-sm leading-6 text-muted">{wedding.bride.parents}</p> : null}
          <Ornament className="mt-7" />
          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-8">
            Hai gia đình chúng tôi mong được đón quý khách đến dự lễ cưới.
          </p>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-8">
            Sự hiện diện của quý khách là niềm vui và là lời chúc phúc quý giá nhất mà chúng tôi mong được đón nhận.
          </p>
        </div>
      </div>
    </section>
  );
}
