import Image from "next/image";

const bubbles = [
  { x: "8%", d: "9s", s: "10px" },
  { x: "22%", d: "12s", s: "6px" },
  { x: "41%", d: "10s", s: "14px" },
  { x: "63%", d: "14s", s: "8px" },
  { x: "78%", d: "11s", s: "12px" },
  { x: "91%", d: "13s", s: "7px" },
];

export default function Hero({ fisherman }) {
  return (
    <section className="hero">
      <Image src={fisherman.photo} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="hero__img" />
      <div className="hero__bg" aria-hidden="true">
        {bubbles.map((b, i) => (
          <span key={i} className="bubble" style={{ "--x": b.x, "--d": b.d, "--s": b.s }} />
        ))}
      </div>
      <div className="hero__inner">
        <p className="eyebrow">{fisherman.location}</p>
        <h1>
          Meet the
          <br />
          <span className="accent">Fisherman</span>
        </h1>
        <p className="hero__lead">{fisherman.tagline}</p>
        <div className="hero__cta">
          <a href="#catches" className="btn btn--gold">See the catches</a>
          <a href="#about" className="btn btn--ghost">About me</a>
        </div>
      </div>
      <svg className="waves" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
        <path className="wave wave--back" d="M0 80 C 240 140 480 20 720 80 S 1200 140 1440 80 V160 H0 Z" />
        <path className="wave wave--mid" d="M0 100 C 240 50 480 150 720 100 S 1200 50 1440 100 V160 H0 Z" />
        <path className="wave wave--front" d="M0 120 C 240 90 480 150 720 120 S 1200 90 1440 120 V160 H0 Z" />
      </svg>
    </section>
  );
}
