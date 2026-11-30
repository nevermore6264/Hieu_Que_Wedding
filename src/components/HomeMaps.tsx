"use client";

import { useState } from "react";
import { mapsEmbed, wedding } from "@/lib/wedding";

export function HomeMaps() {
  const [openId, setOpenId] = useState<string | null>(null);
  const openHome = wedding.homes.find((home) => home.id === openId);
  const embed = openHome ? mapsEmbed(openHome.address, openHome.map) : "";

  return (
    <div className="home-maps">
      <div className="home-grid">
        {wedding.homes.map((home) => {
          const map = mapsEmbed(home.address, home.map);
          const open = openId === home.id;
          return (
            <article
              key={home.id}
              className={`home-card motion-item${open ? " is-open" : ""}`}
            >
              <p className="home-kicker">{home.title}</p>
              <h3>{home.place.trim() || home.address}</h3>
              {home.place.trim() && home.address.trim() ? (
                <p className="home-address">{home.address}</p>
              ) : null}
              {map ? (
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : home.id)}
                >
                  {open ? "Đóng bản đồ" : "Xem bản đồ"}
                </button>
              ) : null}
            </article>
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
          />
        </div>
      ) : null}
    </div>
  );
}
