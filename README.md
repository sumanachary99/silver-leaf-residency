# Silver Leaf Residency

Website for Silver Leaf Residency, a hotel in Shivamogga, Karnataka.

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
```

Every push to `main` builds and deploys to GitHub Pages (`.github/workflows`).

The site is served at https://silverleafresidency.in. The domain is registered at GoDaddy, where four A records point to GitHub Pages; the domain itself is set in the repository's Pages settings.

## What is still missing

This is a preview. The hotel has given its photographs, booking number and email, but not yet its address, room types or check-in times. Nothing about the hotel itself has been guessed: the lists of comforts hold only what its photographs show.

To finish it, fill in `src/config/site.js`:

- `HOTEL`: address, check-in and check-out times, Google Maps link. The map and the times appear once they are set.
- `ROOMS`, `STAY_FACTS`: each section appears once its list has entries.
- `src/config/googleReviews.js`: the Google rating and quoted reviews.

Then remove the `noindex` line in `index.html` so search engines can list the site.

## Add a photo

1. Save three WebP files in `src/assets/photos/` or `src/assets/places/`: `name.webp` (long edge 1600px), `name-sm.webp` (800px) and `name-xs.webp` (480px).
2. Add its width and height to `src/config/photoMeta.json`.
3. To show a hotel photo in the moving row on the home page, list it in `HOME_STRIP` in `src/config/site.js`.

## Originals

`originals/` holds the full-size photographs the hotel supplied, untouched. The site serves the WebP copies in `src/assets/photos/`, which are made from these.

## Fonts

The fonts in `src/assets/fonts/` are Cormorant Garamond, Figtree and Noto Serif Kannada, all under the SIL Open Font License. The Kannada file holds only the letters of the hotel's name; any other Kannada text needs a new file.

## Photo credits

Hotel photographs belong to Silver Leaf Residency. Photographs of nearby places are from Wikimedia Commons under the licences listed in `PHOTO_CREDITS` in `src/config/site.js`.
