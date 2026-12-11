"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FishIcon } from "./Icons";

export default function Catches({ catches }) {
  const [active, setActive] = useState(null);
  const lastFocus = useRef(null);
  const closeBtn = useRef(null);

  const open = (c, e) => {
    lastFocus.current = e.currentTarget;
    setActive(c);
  };
  const close = () => {
    setActive(null);
    lastFocus.current?.focus();
  };

  useEffect(() => {
    if (!active) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="catches" className="section section--light">
      <div className="container">
        <header className="section__head section__head--dark reveal">
          <p className="eyebrow eyebrow--dark">05 · My catches</p>
          <h2>The fish board</h2>
          <p>Click a photo to see it full size.</p>
        </header>
        <div className="catches">
          {catches.map((c, i) => {
            const featured = i === 0 && c.image;
            if (!c.image) {
              return (
                <figure key={c.species + i} className="catch catch--empty reveal">
                  <div className="catch__placeholder">
                    <FishIcon />
                  </div>
                  <figcaption>
                    <strong>{c.species}</strong>
                    <span>Photo coming soon</span>
                  </figcaption>
                </figure>
              );
            }
            return (
              <figure key={c.species + i} className={`catch reveal${featured ? " catch--featured" : ""}`}>
                <button className="catch__open" aria-label={`Open ${c.species} photo`} onClick={(e) => open(c, e)}>
                  <Image
                    src={c.image}
                    alt={c.alt || c.species}
                    fill
                    style={c.position ? { objectPosition: c.position } : undefined}
                    sizes={featured ? "(max-width: 520px) 92vw, 560px" : "(max-width: 520px) 92vw, 280px"}
                  />
                </button>
                <figcaption>
                  {c.tag && <span className="tag">{c.tag}</span>}
                  <strong>{c.species}</strong>
                  {c.location && <span>{c.location}</span>}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {active && (
        <div className="lightbox" onClick={(e) => e.target === e.currentTarget && close()}>
          <button ref={closeBtn} className="lightbox__close" aria-label="Close" onClick={close}>
            ×
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={active.image} alt={active.alt || active.species} />
          <p className="lightbox__caption">
            {[active.species, active.location].filter(Boolean).join(" · ")}
          </p>
        </div>
      )}
    </section>
  );
}
