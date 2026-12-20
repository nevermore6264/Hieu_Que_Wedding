"use client";

import { useEffect, useState } from "react";
import { mapsEmbed, mapsHref, wedding } from "@/lib/wedding";

export function HomeMaps() {
  const [openId, setOpenId] = useState<string | null>(null);
  const openHome = wedding.homes.find((home) => home.id === openId);
  const embed = openHome ? mapsEmbed(openHome.address, openHome.map) : "";

  useEffect(() => {
    if (!openId) return;
    let y = window.scrollY;
    const remember = () => {
      if (document.hasFocus()) y = window.scrollY;
    };
    const hold = () => {
      requestAnimationFrame(() => window.scrollTo(0, y));
    };
    window.addEventListener("scroll", remember, { passive: true });
    window.addEventListener("blur", hold);
    return () => {
      window.removeEventListener("scroll", remember);
      window.removeEventListener("blur", hold);
    };
  }, [openId]);

  return (
    <div className="home-maps">
      <div className={`home-grid${wedding.homes.length === 1 ? " is-single" : ""}`}>
        {wedding.homes.map((home) => {
          const map = mapsEmbed(home.address, home.map);
          const href = mapsHref(home.address, home.map);
          const open = openId === home.id;
          return (
            <div key={home.id} className="motion-item">
              <article className={`home-card${open ? " is-open" : ""}`}>
                <p className="home-kicker">{home.title}</p>
                <h3>{home.place.trim() || home.address}</h3>
                {home.place.trim() && home.address.trim() ? (
                  <p className="home-address">{home.address}</p>
                ) : null}
                {href ? (
                  <a
                    className="home-map-link"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Xem bản đồ
                  </a>
                ) : null}
                {map ? (
                  <button
                    type="button"
                    className="home-map-toggle"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? null : home.id)}
                  >
                    {open ? "Đóng bản đồ" : "Xem bản đồ"}
                  </button>
                ) : null}
              </article>
            </div>
          );
        })}
      </div>
      {openHome && embed ? (
        <div className="home-frame">
          <p>{openHome.title}</p>
          <iframe
            title={`Bản đồ ${openHome.title}`}
            src={embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          />
        </div>
      ) : null}
    </div>
  );
}
