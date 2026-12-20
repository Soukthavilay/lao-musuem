import { images } from '../images.js'
import { museum } from '../content.js'

export default function Hero({ t }) {
  return (
    <section id="top" className="hero" style={{ backgroundImage: `url("${images.hero.src}")` }}>
      <div className="hero-overlay" />
      <div className="container hero-content">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p className="tagline">{t.tagline}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#visit">{t.ctaVisit}</a>
          <a className="btn btn-ghost" href={museum.mapsLink} target="_blank" rel="noreferrer">
            {t.ctaMap}
          </a>
        </div>
      </div>
      <p className="hero-caption">{t.caption}</p>
    </section>
  )
}
