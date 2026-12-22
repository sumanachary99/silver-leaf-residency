import { HOTEL, whatsappLink } from '../config/site';

/** Call and book, pinned to the bottom of the screen on phones. */
export default function MobileBar() {
  if (!HOTEL.phoneHref) return null;
  return (
    <div className="mobile-bar">
      <a className="btn btn-outline" href={HOTEL.phoneHref}>
        Call
      </a>
      <a className="btn btn-dark" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
        Book a room
      </a>
    </div>
  );
}
