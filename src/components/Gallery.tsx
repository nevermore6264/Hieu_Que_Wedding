"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { gallery } from "@/lib/wedding";
import { Lightbox } from "@/components/Lightbox";
import { Ornament } from "@/components/Ornament";
import { Ribbon } from "@/components/Ribbon";

const places = [-3, -2, -1, 0, 1, 2, 3];

export function Gallery() {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const drag = useRef(0);
  const dragged = useRef(false);
  const close = useCallback(() => setOpen(null), []);
  const count = gallery.length;
  const last = count - 1;

  const go = (direction: number) => {
    setCurrent((value) => (value + direction + count) % count);
  };

  const slots = places.map((delta) => {
    const index = (current + delta + count) % count;
    return { delta, index, photo: gallery[index] };
  });

  return (
    <section id="album" className="paper-ground overflow-hidden pb-16">
      <Ribbon>Album ảnh</Ribbon>
      <div className="mx-auto max-w-[1440px] px-4 pt-8 md:px-8 lg:px-12">
        <div className="motion-item mx-auto mb-6 max-w-xl text-center">
          <p className="text-[11px] tracking-[0.38em] text-gold uppercase">{String(count).padStart(2, "0")} ảnh</p>
          <p className="mt-2 font-serif text-3xl leading-tight font-medium md:text-4xl">Chạm vào ảnh để xem lớn</p>
        </div>

        <div
          className="album-stage"
          onPointerDown={(event) => {
            drag.current = event.clientX;
          }}
          onPointerUp={(event) => {
            const delta = event.clientX - drag.current;
            dragged.current = Math.abs(delta) > 48;
            if (delta > 48) go(-1);
            if (delta < -48) go(1);
          }}
        >
          {slots.map(({ delta, index, photo }) => {
            const center = delta === 0;
            return (
              <button
                key={photo.src}
                type="button"
                data-place={delta}
                aria-label={center ? photo.alt : delta < 0 ? "Ảnh trước" : "Ảnh sau"}
                className={`album-slot border-0 bg-transparent p-0${center ? " is-center" : " is-side"}`}
                onClick={() => {
                  if (dragged.current) {
                    dragged.current = false;
                    return;
                  }
                  if (center) setOpen(index);
                  else go(delta);
                }}
              >
                <span className={center ? "album-mat" : "album-side"}>
                  <Image
                    src={photo.src}
                    alt={center ? photo.alt : ""}
                    width={photo.width}
                    height={photo.height}
                    sizes={center ? "(max-width: 900px) 78vw, 420px" : "280px"}
                    className="album-shot"
                  />
                  {center ? (
                    <>
                      <span className="album-corner is-tl" />
                      <span className="album-corner is-tr" />
                      <span className="album-corner is-bl" />
                      <span className="album-corner is-br" />
                    </>
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        <Ornament className="mt-7" />
        <p key={current} className="album-caption">
          {gallery[current].alt}
        </p>
        <div className="mt-5 flex items-center justify-center gap-5">
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-2xl text-gold transition hover:bg-gold hover:text-ivory"
            aria-label="Ảnh trước"
            onClick={() => go(-1)}
          >
            ‹
          </button>
          <p className="min-w-24 text-center text-sm tracking-[0.28em] text-ink">
            {String(current + 1).padStart(2, "0")}
            <span className="text-gold"> / </span>
            {String(last + 1).padStart(2, "0")}
          </p>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-2xl text-gold transition hover:bg-gold hover:text-ivory"
            aria-label="Ảnh sau"
            onClick={() => go(1)}
          >
            ›
          </button>
        </div>
        <div className="album-dots">
          {gallery.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              className={`album-dot${index === current ? " is-on" : ""}`}
              aria-label={`Ảnh ${index + 1}`}
              aria-current={index === current ? "true" : undefined}
              onClick={() => go(index - current)}
            />
          ))}
        </div>
      </div>
      <Lightbox photos={gallery} index={open} onClose={close} setIndex={setOpen} />
    </section>
  );
}
