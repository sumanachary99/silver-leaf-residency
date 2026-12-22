import { HOTEL, whatsappLink } from '../config/site';
import EnquiryForm from '../components/EnquiryForm';
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '../components/Icons';

export default function ContactPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Book a room</h1>
          <p>
            Tell us your dates and we will reply on WhatsApp with availability and the rate. Or call the front desk.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact-grid">
          <EnquiryForm />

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
        </div>
      </section>

      {HOTEL.mapsEmbed ? (
        <iframe
          className="contact-map"
          title={`Map showing ${HOTEL.name} in ${HOTEL.city}`}
          src={HOTEL.mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : null}
    </>
  );
}
