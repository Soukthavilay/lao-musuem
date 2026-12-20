import { images } from '../images.js'
import { content } from '../content.js'

export default function Footer({ t }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-title">
          {content.lo.hero.title} · {content.en.hero.title}
        </p>
        <p className="footer-note">{t.note}</p>
        <details className="credits">
          <summary>{t.credits}</summary>
          <ul>
            {Object.entries(images).map(([key, img]) => (
              <li key={key}>
                <a href={img.page} target="_blank" rel="noreferrer">{img.author}</a>, {img.license}
              </li>
            ))}
          </ul>
        </details>
        <p className="copyright">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
