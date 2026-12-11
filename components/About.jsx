import Image from "next/image";

export default function About({ fisherman }) {
  return (
    <section id="about" className="section section--light">
      <div className="container about">
        <figure className="about__photo reveal">
          <Image
            src={fisherman.photo}
            alt={`${fisherman.name} on a charter boat holding a large yellowfin tuna`}
            width={1381}
            height={1041}
            sizes="(max-width: 760px) 92vw, 520px"
          />
          <figcaption>{fisherman.photoCaption}</figcaption>
        </figure>
        <div className="about__text reveal">
          <p className="eyebrow eyebrow--dark">01 · About the fisherman</p>
          <h2>Hi, I&apos;m {fisherman.name}</h2>
          {fisherman.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <ul className="stats">
            {fisherman.stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
