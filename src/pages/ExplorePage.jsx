import { PLACES, mapsLink } from '../config/site';
import Photo from '../components/Photo';

function PlaceSection({ kind, title, intro, firstPhotoEager = false }) {
  return (
    <section className={`section places-${kind}`} aria-labelledby={`${kind}-title`}>
      <div className="wrap">
        <div className="section-head">
          <h2 id={`${kind}-title`}>{title}</h2>
          <p>{intro}</p>
        </div>
        <div className="place-list">
          {PLACES.filter((place) => place.kind === kind).map((place, i) => (
            <article key={place.id} id={place.id} className="place">
              <a
                href={mapsLink(place.map)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${place.name} on Google Maps`}
              >
                <Photo
                  name={place.photo}
                  alt={place.alt}
                  sizes="(max-width: 900px) 92vw, 416px"
                  eager={firstPhotoEager && i === 0}
                />
              </a>
              <div>
                <h3>{place.name}</h3>
                <p className="place-km">
                  {place.distance}, {place.drive}
                </p>
                <p>{place.body}</p>
                <div className="place-links">
                  <a href={mapsLink(place.map)} target="_blank" rel="noopener noreferrer">
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ExplorePage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Around Shivamogga</h1>
          <p>
            Waterfalls, rainforest, elephants and old Keladi temples. Distances are by road from Shivamogga town and are
            approximate.
          </p>
        </div>
      </section>
      <PlaceSection
        kind="near"
        title="Within the hour"
        intro="Short drives you can fit into a morning or an afternoon."
        firstPhotoEager
      />
      <PlaceSection
        kind="far"
        title="Full-day outings"
        intro="Longer drives into the Western Ghats. Start early and plan to be back before dark."
      />
    </>
  );
}
