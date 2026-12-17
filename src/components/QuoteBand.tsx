import { ParallaxPhoto } from "@/components/ParallaxPhoto";
import { Reveal } from "@/components/Reveal";
import { quotePhoto, wedding } from "@/lib/wedding";

export function QuoteBand() {
  return (
    <section id="loi-nhan" className="relative aspect-[20/13] overflow-hidden bg-night text-white">
      <ParallaxPhoto
        src={quotePhoto.src}
        alt={quotePhoto.alt}
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
      <div className="relative flex h-full items-end px-6 pb-14">
        <Reveal variant="zoom" className="mx-auto w-full">
        <blockquote className="mx-auto text-center">
          <p className="quote-line font-serif text-[clamp(2rem,5vw,4rem)] leading-snug italic text-balance">
            Chọn nhau, giữa những điều giản dị.
          </p>
          <footer className="mt-5 text-[11px] uppercase tracking-[0.35em] text-white/75">
            {wedding.groom.shortName} & {wedding.bride.shortName}
          </footer>
        </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
