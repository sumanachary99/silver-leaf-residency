# Silver Leaf Residency

Website for Silver Leaf Residency, a hotel in Shivamogga, Karnataka.

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
```

Every push to `main` builds and deploys to GitHub Pages (`.github/workflows`).

## What is still missing

This is a preview. The hotel has not yet given its address, phone and WhatsApp number, room types or photographs, so the site shows only the hotel's name and the places around Shivamogga. Nothing about the hotel itself has been guessed.

To finish it, fill in `src/config/site.js`:

- `HOTEL`: phone, WhatsApp number, address, check-in and check-out times, Google Maps link. The call and WhatsApp buttons, the contact page and the map appear once the phone number and map link are set.
- `ROOMS`, `IN_ROOM`, `HOTEL_SERVICES`, `STAY_FACTS`: each section appears once its list has entries.
- `src/config/googleReviews.js`: the Google rating and quoted reviews.

Then remove the `noindex` line in `index.html` so search engines can list the site.

## Add a photo

1. Save two WebP files in `src/assets/photos/` or `src/assets/places/`: `name.webp` (long edge 1600px) and `name-sm.webp` (800px).
2. Add its width and height to `src/config/photoMeta.json`.

## Photo credits

Photographs of nearby places are from Wikimedia Commons under the licences listed in `PHOTO_CREDITS` in `src/config/site.js`.
