"use client";

import { useEffect, useState } from "react";

const chapters = [
  { id: "dau-trang", label: "Mở đầu" },
  { id: "loi-moi", label: "Lời mời" },
  { id: "doi-uyen-uong", label: "Uyên ương" },
  { id: "khoanh-khac", label: "Khoảnh khắc" },
  { id: "album", label: "Album" },
  { id: "lich-trinh", label: "Lịch trình" },
  { id: "mung-cuoi", label: "Mừng cưới" },
  { id: "tham-du", label: "Tham dự" },
];

export function Chapters() {
  const [current, setCurrent] = useState(chapters[0].id);

  useEffect(() => {
    const nodes = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setCurrent(visible.target.id);
      },
      { threshold: [0.25, 0.5], rootMargin: "-20% 0px -35% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="chapter-rail" aria-label="Chương thiệp">
      {chapters.map((chapter, index) => {
        const active = chapter.id === current;
        return (
          <a key={chapter.id} href={`#${chapter.id}`} className={active ? "is-current" : ""} aria-current={active ? "true" : undefined}>
            <span className="chapter-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="chapter-label">{chapter.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
