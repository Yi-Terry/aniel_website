export default function Club({ club }) {
  return (
    <section id="club" className="section section--light">
      <div className="container club">
        <div className="club__text reveal">
          <p className="eyebrow eyebrow--dark">03 · NYPD Fishing Club</p>
          <h2>{club.heading}</h2>
          <p>{club.description}</p>
          <ul className="checklist">
            {club.activities.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <a href={club.url} className="btn btn--navy" target="_blank" rel="noopener noreferrer">
            {club.linkLabel}
          </a>
        </div>
        <div className="club__card reveal" aria-hidden="true">
          <div className="compass">
            <svg viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="2" opacity=".4" />
              <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" opacity=".5" />
              <path d="M100 18 L112 100 L100 182 L88 100 Z" fill="currentColor" opacity=".25" />
              <path d="M18 100 L100 88 L182 100 L100 112 Z" fill="currentColor" opacity=".25" />
              <path d="M100 18 L112 100 L88 100 Z" fill="#f5c518" />
              <text x="100" y="12" textAnchor="middle" fontSize="12" fill="currentColor">N</text>
            </svg>
          </div>
          <p className="club__motto">
            Serve. Protect.
            <br />
            <span className="accent">Fish.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
