import { Link } from 'react-router-dom';
import { HOTEL, NAV, PHOTO_CREDITS, whatsappLink } from '../config/site';
import Brand from './Brand';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Brand className="is-footer" />
          <p className="kannada" lang="kn">
            {HOTEL.nameKannada}
          </p>
          <p className="footer-tag">{HOTEL.tagline}</p>
        </div>

        <div>
          <h2>Find us</h2>
          <address>
            {HOTEL.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          {HOTEL.mapsUrl ? (
            <a href={HOTEL.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          ) : null}
        </div>

        <div>
          <h2>Talk to us</h2>
          {HOTEL.phoneHref ? (
            <>
              <a href={HOTEL.phoneHref}>{HOTEL.phoneDisplay}</a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </>
          ) : (
            <p>Phone and WhatsApp details will be added here shortly.</p>
          )}
          {HOTEL.email ? <a href={`mailto:${HOTEL.email}`}>{HOTEL.email}</a> : null}
          {HOTEL.instagram ? (
            <a href={HOTEL.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          ) : null}
        </div>

        <nav aria-label="Footer">
          <h2>Pages</h2>
          {NAV.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="wrap footer-base">
        <p>
          © {new Date().getFullYear()} {HOTEL.name}, {HOTEL.city}.
        </p>
        <details>
          <summary>Photo credits</summary>
          <p>
            Photographs of nearby places are from Wikimedia Commons:{' '}
            {PHOTO_CREDITS.map((c, i) => (
              <span key={c.subject}>
                {c.subject} by {c.author} ({c.licence}){i < PHOTO_CREDITS.length - 1 ? '; ' : '.'}
              </span>
            ))}
          </p>
        </details>
      </div>
    </footer>
  );
}
