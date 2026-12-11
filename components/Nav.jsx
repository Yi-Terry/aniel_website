"use client";

import { useState } from "react";
import { FishIcon } from "./Icons";

const links = [
  { href: "#about", label: "About" },
  { href: "#socials", label: "Socials" },
  { href: "#club", label: "NYPD Fishing Club" },
  { href: "#gear", label: "Gear" },
  { href: "#catches", label: "Catches" },
];

export default function Nav({ name }) {
  const [open, setOpen] = useState(false);

  return (
    <header className={`nav${open ? " is-open" : ""}`} id="top">
      <a href="#top" className="nav__logo" aria-label="Back to top">
        <FishIcon withEye />
        <span>
          {name}
          <span className="accent">.</span>
        </span>
      </a>
      <button
        className="nav__toggle"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((o) => !o)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav id="nav-links" className="nav__links">
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
