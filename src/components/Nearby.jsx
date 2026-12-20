import { images } from '../images.js'

export default function Nearby({ t }) {
  return (
    <section id="nearby" className="section nearby">
      <div className="container">
        <div className="section-head">
          <h2>{t.title}</h2>
          <p>{t.intro}</p>
        </div>
        <div className="tiles">
          {t.items.map((item) => (
            <article
              key={item.key}
              className="tile"
              style={{ backgroundImage: `url("${images[item.key].srcSmall}")` }}
            >
              <div className="tile-body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
