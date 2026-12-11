export default function Footer({ name }) {
  return (
    <footer className="footer">
      <svg className="waves waves--footer" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60 C 240 110 480 10 720 60 S 1200 110 1440 60 V0 H0 Z" />
      </svg>
      <div className="container footer__inner">
        <p className="footer__sign">
          Tight lines<span className="accent">.</span>
        </p>
        <p>
          © {new Date().getFullYear()} {name} · Made on dry land, dreaming of the canyon.
        </p>
        <a href="#top" className="footer__top">Back to top ↑</a>
      </div>
    </footer>
  );
}
