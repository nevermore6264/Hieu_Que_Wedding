"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { moments } from "@/lib/wedding";
import { Ribbon } from "@/components/Ribbon";

export function Moments() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const onScroll = () => {
      const frames = [...node.querySelectorAll<HTMLElement>(".story-frame")];
      const center = node.scrollLeft + node.clientWidth / 2;
      let nearest = 0;
      let distance = Number.POSITIVE_INFINITY;
      frames.forEach((frame, frameIndex) => {
        const middle = frame.offsetLeft + frame.offsetWidth / 2;
        const gap = Math.abs(middle - center);
        if (gap < distance) {
          distance = gap;
          nearest = frameIndex;
        }
      });
      setIndex(nearest);
    };
    node.addEventListener("scroll", onScroll, { passive: true });
    return () => node.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const onWheel = (event: WheelEvent) => {
      const max = node.scrollWidth - node.clientWidth;
      if (max <= 8) return;
      const goingNext = event.deltaY > 0;
      const atStart = node.scrollLeft <= 4;
      const atEnd = node.scrollLeft >= max - 4;
      if ((goingNext && atEnd) || (!goingNext && atStart)) return;
      event.preventDefault();
      node.scrollLeft += event.deltaY;
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, []);

  const go = (direction: number) => {
    const node = track.current;
    if (!node) return;
    const frame = node.querySelector<HTMLElement>(".story-frame");
    const width = frame ? frame.offsetWidth + 20 : node.clientWidth * 0.8;
    node.scrollBy({ left: direction * width, behavior: "smooth" });
  };

  return (
    <section id="khoanh-khac" className="story-section paper-ground pb-16">
      <Ribbon>Khoảnh khắc</Ribbon>
      <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-4 px-5 pt-8 md:px-8">
        <p className="font-serif text-3xl leading-tight md:text-5xl">
          Ba khung hình của một ngày.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className="story-nav"
            aria-label="Khoảnh khắc trước"
            onClick={() => go(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="story-nav"
            aria-label="Khoảnh khắc sau"
            onClick={() => go(1)}
          >
            ›
          </button>
        </div>
      </div>
      <div ref={track} className="story-track">
        {moments.map((moment) => (
          <article key={moment.index} className="story-frame">
            <div className="story-photo">
              <Image
                src={moment.photo.src}
                alt={moment.photo.alt}
                width={moment.photo.width}
                height={moment.photo.height}
                sizes="(max-width: 800px) 86vw, 640px"
                className="h-full w-full object-cover object-[center_16%]"
              />
            </div>
            <div className="story-copy">
              <p className="text-[11px] tracking-[0.38em] text-gold-2 uppercase">
                {moment.index}
              </p>
              <h3 className="mt-3 font-serif text-5xl leading-none font-medium md:text-7xl">
                {moment.title}
              </h3>
              <p className="mt-5 max-w-sm text-[15px] leading-7 text-white/75">
                {moment.text}
              </p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2" aria-hidden>
        {moments.map((moment, dot) => (
          <span
            key={moment.index}
            className={`story-dot${dot === index ? " is-on" : ""}`}
          />
        ))}
      </div>
    </section>
  );
}
