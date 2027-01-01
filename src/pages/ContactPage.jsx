import { HOTEL } from '../config/site';
import ContactDetails from '../components/ContactDetails';
import EnquiryForm from '../components/EnquiryForm';

export default function ContactPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Book a room</h1>
          <p>
            Tell us your dates and we will reply on WhatsApp with availability and the rate. You can also call the front desk.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact-grid">
          <EnquiryForm />

          <ContactDetails />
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
