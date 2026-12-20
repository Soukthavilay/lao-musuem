import { images } from '../images.js'

export default function Collection({ t }) {
  return (
    <section id="collection" className="section collection">
      <div className="container">
        <div className="section-head">
          <h2>{t.title}</h2>
          <p>{t.intro}</p>
        </div>
        <div className="cards">
          {t.items.map((item) => (
            <article key={item.key} className="card">
              <div className="card-img">
                <img src={images[item.key].srcSmall} alt={item.title} loading="lazy" />
              </div>
              <div className="card-body">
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
