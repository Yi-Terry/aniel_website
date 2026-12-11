export default function Gear({ gear }) {
  return (
    <section id="gear" className="section section--deep">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">04 · My gear / setup</p>
          <h2>What&apos;s in the rod holders</h2>
          <p>The setups I bring offshore for tuna.</p>
        </header>
        <div className="gear">
          {gear.map((g) => (
            <article key={g.title} className="gear__card reveal">
              <div className="gear__icon">{g.icon}</div>
              <h3>{g.title}</h3>
              {g.specs && (
                <dl>
                  {g.specs.map(([label, value]) => (
                    <div key={label} style={{ display: "contents" }}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {g.items && (
                <ul>
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
