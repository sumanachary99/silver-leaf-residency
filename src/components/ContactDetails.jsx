import { HOTEL, whatsappLink } from '../config/site';
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons';

/** Phone, WhatsApp, email and address, shown beside the enquiry form. */
export default function ContactDetails() {
  return (
    <div className="contact-info">
      <h2>Reach the front desk</h2>
      <ul className="contact-list">
        <li>
          <PhoneIcon />
          <span>
            <a href={HOTEL.phoneHref}>{HOTEL.phoneDisplay}</a>
          </span>
        </li>
        <li>
          <WhatsAppIcon />
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            Message us on WhatsApp
          </a>
        </li>
        {HOTEL.email ? (
          <li>
            <MailIcon />
            <a href={`mailto:${HOTEL.email}`}>{HOTEL.email}</a>
          </li>
        ) : null}
        <li>
          <PinIcon />
          <address>
            {HOTEL.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            {HOTEL.mapsUrl ? (
              <a href={HOTEL.mapsUrl} target="_blank" rel="noopener noreferrer">
                Get directions
              </a>
            ) : null}
          </address>
        </li>
      </ul>
      {HOTEL.checkIn && HOTEL.checkOut ? (
        <dl className="contact-times">
          <div>
            <dt>Check-in</dt>
            <dd>from {HOTEL.checkIn}</dd>
          </div>
          <div>
            <dt>Check-out</dt>
            <dd>by {HOTEL.checkOut}</dd>
          </div>
        </dl>
      ) : null}
    </div>
  );
}
