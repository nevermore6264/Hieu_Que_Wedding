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
          <p className="font-serif text-3xl leading-tight font-medium md:text-4xl">Chạm vào ảnh để xem lớn</p>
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
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-2xl text-gold transition hover:bg-gold hover:text-ivory"
            aria-label="Ảnh trước"
            onClick={() => go(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-2xl text-gold transition hover:bg-gold hover:text-ivory"
            aria-label="Ảnh sau"
            onClick={() => go(1)}
          >
            ›
          </button>
        </div>
      </div>
      <Lightbox photos={gallery} index={open} onClose={close} setIndex={setOpen} />
    </section>
  );
}
