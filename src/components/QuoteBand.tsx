import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { quotePhoto, wedding } from "@/lib/wedding";

export function QuoteBand() {
  return (
    <section id="loi-nhan" className="paper-ground px-4 py-14 text-white md:px-8 md:py-20">
      <div className="relative mx-auto aspect-[20/13] w-full max-w-[920px] overflow-hidden">
        <Image
          src={quotePhoto.src}
          alt={quotePhoto.alt}
          fill
          sizes="920px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/15" />
        <div className="relative flex h-full items-end px-6 pb-10 md:pb-12">
          <Reveal variant="zoom" className="mx-auto w-full">
            <blockquote className="mx-auto text-center">
              <p className="quote-line font-serif text-[clamp(1.7rem,4vw,3.2rem)] leading-snug italic text-balance">
                Chọn nhau, giữa những điều giản dị.
              </p>
              <footer className="mt-4 text-[11px] uppercase tracking-[0.35em] text-white/75">
                {wedding.groom.shortName} & {wedding.bride.shortName}
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
