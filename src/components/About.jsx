import { images } from '../images.js'

export default function About({ t }) {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <div>
          <h2>{t.title}</h2>
          {t.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <dl className="facts">
            {t.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="about-figure">
          <img src={images.drum.srcSmall} alt="" loading="lazy" />
        </figure>
      </div>
    </section>
  )
}
