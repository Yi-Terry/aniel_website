import { socialIcons } from "./Icons";

export default function Socials({ socials }) {
  return (
    <section id="socials" className="section section--deep">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">02 · Socials</p>
          <h2>Follow the journey</h2>
          <p>Trip reports, fish pics and the occasional one that got away.</p>
        </header>
        <div className="socials">
          {socials.map((s) => (
            <a key={s.name} className="social reveal" href={s.url} target="_blank" rel="noopener noreferrer">
              {socialIcons[s.icon]}
              <span className="social__name">{s.name}</span>
              <span className="social__handle">{s.handle}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
