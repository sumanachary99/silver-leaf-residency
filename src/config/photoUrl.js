// Every image exists three times: `name.webp` (long edge up to 1600px),
// `name-sm.webp` (800px) and `name-xs.webp` (480px). The two hero photos come
// in one size each. Vite fingerprints them all and hands back their URLs.
const URLS = import.meta.glob('../assets/{photos,places}/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function photoUrl(name, size = '') {
  return URLS[`../assets/${name}${size && `-${size}`}.webp`];
}
