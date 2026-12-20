import { museum } from '../content.js'

export default function Visit({ t }) {
  const mapSrc = `https://www.google.com/maps?q=${museum.lat},${museum.lng}&z=16&output=embed`
  return (
    <section id="visit" className="section visit">
      <div className="container visit-grid">
        <div className="visit-info">
          <h2>{t.title}</h2>
          <div className="info-block">
            <h3>{t.hoursTitle}</h3>
            <table className="hours">
              <tbody>
                {t.hours.map((h) => (
                  <tr key={h.days}>
                    <th scope="row">{h.days}</th>
                    <td>{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="info-block">
            <h3>{t.addressTitle}</h3>
            <p>{t.address}</p>
          </div>
          <div className="info-block">
            <h3>{t.phoneTitle}</h3>
            <p><a href={museum.phoneHref}>{museum.phone}</a></p>
          </div>
          <div className="info-block">
            <h3>{t.ticketTitle}</h3>
            <p>{t.ticket}</p>
          </div>
          <p className="tip">{t.tip}</p>
          <a className="btn btn-primary" href={museum.mapsLink} target="_blank" rel="noreferrer">
            {t.directions}
          </a>
        </div>
        <div className="map-wrap">
          <iframe
            title="Map"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
