import { Link } from 'react-router-dom';
import {
  COMFORT_PHOTOS,
  HERO,
  HOME_STRIP,
  HOTEL,
  HOTEL_SERVICES,
  IN_ROOM,
  PLACES,
  ROOMS,
  STAY_FACTS,
  whatsappLink,
} from '../config/site';
import { GOOGLE_RATING } from '../config/googleReviews';
import photoMeta from '../config/photoMeta.json';
import Marquee from '../components/Marquee';
import Photo from '../components/Photo';
import Reviews from '../components/Reviews';
import { photoUrl } from '../config/photoUrl';
import { Stars } from '../components/Icons';

function TripList({ kind, children }) {
  return (
    <ol className="trip-list">
      {PLACES.filter((place) => place.kind === kind).map((place) => (
        <li key={place.id}>
          <Link to={`/explore#${place.id}`}>
            <Photo name={place.photo} alt={place.alt} sizes="(max-width: 1100px) 260px, 380px" />
            <strong>{place.name}</strong>
            <span>{place.what}</span>
            <span className="trip-km">{place.distance}</span>
          </Link>
        </li>
      ))}
      {children}
    </ol>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <picture className="hero-photo">
          <source media="(max-width: 720px)" srcSet={photoUrl(HERO.tall)} />
          <img
            src={photoUrl(HERO.wide)}
            alt={HERO.alt}
            width={photoMeta[HERO.wide].w}
            height={photoMeta[HERO.wide].h}
            fetchPriority="high"
          />
        </picture>
        <div className="wrap hero-copy">
          <p className="kannada" lang="kn">
            {HOTEL.nameKannada}
          </p>
          <h1>{HOTEL.tagline}</h1>
          <p className="hero-lede">{HOTEL.lede}</p>
          <div className="hero-actions">
            {HOTEL.phoneHref ? (
              <>
                <a className="btn btn-light" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  Book a room
                </a>
                <a className="text-link" href={HOTEL.phoneHref}>
                  Call {HOTEL.phoneDisplay}
                </a>
              </>
            ) : (
              <Link className="btn btn-light" to="/explore">
                See what is nearby
              </Link>
            )}
          </div>
          {GOOGLE_RATING ? (
            <a className="hero-rating" href={GOOGLE_RATING.profileUrl} target="_blank" rel="noopener noreferrer">
              <Stars count={5} label={`Rated ${GOOGLE_RATING.score} out of 5`} />
              <span>
                {GOOGLE_RATING.score} from {GOOGLE_RATING.total} Google reviews
              </span>
            </a>
          ) : null}
        </div>
      </section>

      {STAY_FACTS.length ? (
        <dl className="wrap stay-facts">
          {STAY_FACTS.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {ROOMS.length ? (
        <section className="section" aria-labelledby="rooms-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="rooms-title">Rooms</h2>
              <p>Pick the room that fits who you are travelling with, then message us for today’s rate.</p>
            </div>
            <ul className="room-list">
              {ROOMS.map((room) => (
                <li key={room.id}>
                  <h3>{room.name}</h3>
                  <p>{room.summary}</p>
                  <a
                    href={whatsappLink(`Hello ${HOTEL.name}, I would like to check availability for a ${room.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask for the rate
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="strip" aria-labelledby="strip-title">
        <div className="wrap strip-head">
          <h2 id="strip-title">Inside the hotel</h2>
        </div>
        <Marquee
          className="photo-marquee"
          label="Photos of the hotel"
          items={HOME_STRIP}
          itemKey={(item) => item.photo}
          renderItem={(item) => <Photo name={item.photo} alt={item.alt} sizes="(max-width: 720px) 280px, 450px" />}
        />
      </section>

      <section className="section" aria-labelledby="near-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="near-title">Within the hour</h2>
            <p>Short drives from Shivamogga, easy to fit into a morning or an evening.</p>
          </div>
          <TripList kind="near" />
        </div>
      </section>

      <section className="section hills" aria-labelledby="far-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="far-title">Full-day outings</h2>
            <p>
              Longer drives, some of them on winding Ghat roads. Leave early, and go between July and January when the
              falls are running and the hills are green.
            </p>
          </div>
          <TripList kind="far">
            {HOTEL.phoneHref ? (
              <li className="trip-ask">
                <a
                  href={whatsappLink(`Hello ${HOTEL.name}, I would like help planning a day trip from Shivamogga.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <strong>Planning a day out?</strong>
                  <span>Ask the front desk which roads are open and how long each drive is taking this week.</span>
                  <span className="trip-ask-cta">Ask on WhatsApp</span>
                </a>
              </li>
            ) : null}
          </TripList>
        </div>
      </section>

      {IN_ROOM.length || HOTEL_SERVICES.length ? (
        <section className="section comforts" aria-labelledby="comforts-title">
          <div className="wrap comforts-grid">
            <div className="comforts-photos">
              {COMFORT_PHOTOS.map((item) => (
                <Photo key={item.photo} name={item.photo} alt={item.alt} sizes="(max-width: 900px) 45vw, 240px" />
              ))}
            </div>
            <div>
              <h2 id="comforts-title">Amenities</h2>
              <div className="list-pair">
                {IN_ROOM.length ? (
                  <div>
                    <h3>In the room</h3>
                    <ul className="tick-list">
                      {IN_ROOM.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {HOTEL_SERVICES.length ? (
                  <div>
                    <h3>Around the hotel</h3>
                    <ul className="tick-list">
                      {HOTEL_SERVICES.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <Reviews />

      {HOTEL.mapsEmbed ? (
        <section className="section location" aria-labelledby="location-title">
          <div className="wrap location-grid">
            <div>
              <h2 id="location-title">Find us in {HOTEL.city}</h2>
              <p>{HOTEL.locationNote}</p>
              <address>
                {HOTEL.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <div className="hero-actions">
                <a className="btn btn-dark" href={HOTEL.mapsUrl} target="_blank" rel="noopener noreferrer">
                  Get directions
                </a>
                <Link className="btn btn-outline" to="/contact">
                  Send an enquiry
                </Link>
              </div>
            </div>
            <div className="location-visual">
              <iframe
                title={`Map showing ${HOTEL.name} in ${HOTEL.city}`}
                src={HOTEL.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
