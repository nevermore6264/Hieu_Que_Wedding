"use client";

import { useEffect, useRef } from "react";

export function SiteMotion() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = bar.current;
    if (!node) return;
    let frame = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paint = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      node.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      const hero = document.getElementById("dau-trang");
      if (hero) {
        if (reduce) {
          hero.style.setProperty("--hero", "0");
        } else {
          const rect = hero.getBoundingClientRect();
          const passed = Math.min(1, Math.max(0, -rect.top / (rect.height * 0.72)));
          hero.style.setProperty("--hero", passed.toFixed(3));
        }
      }
      const spine = document.querySelector<HTMLElement>(".spine");
      if (spine) {
        if (reduce) {
          spine.style.setProperty("--line", "1");
        } else {
          const rect = spine.getBoundingClientRect();
          const passed = window.innerHeight * 0.7 - rect.top;
          const line = rect.height > 0 ? Math.min(1, Math.max(0, passed / rect.height)) : 0;
          spine.style.setProperty("--line", line.toFixed(3));
        }
      }
    };
    const markScroll = () => {
      document.documentElement.classList.toggle("is-scrolled", window.scrollY > 28);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        paint();
        markScroll();
      });
    };
    paint();
    markScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.documentElement.classList.remove("is-scrolled");
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const open = () => root.classList.add("is-opened");
    if (reduce || !document.querySelector(".cover")) open();
    window.addEventListener("hieu-que-open", open);
    return () => {
      window.removeEventListener("hieu-que-open", open);
      root.classList.remove("is-opened");
    };
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("main > section:not(#dau-trang), #chan-trang");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      nodes.forEach((node) => node.classList.add("is-seen"));
      document.querySelectorAll(".motion-item").forEach((node) => node.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-seen");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));

    const pieces = document.querySelectorAll<HTMLElement>(".motion-item");
    const pieceObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          pieceObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.01 },
    );
    pieces.forEach((node) => pieceObserver.observe(node));
    return () => {
      observer.disconnect();
      pieceObserver.disconnect();
    };
  }, []);

  return <div ref={bar} className="scroll-progress" aria-hidden />;
}
