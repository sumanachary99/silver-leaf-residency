import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HOTEL } from '../config/site';

const PAGE_SEO = {
  '/': {
    title: `${HOTEL.name} | Hotel in ${HOTEL.city}`,
    description: `${HOTEL.name} is a hotel in ${HOTEL.city}, Karnataka, the gateway to Jog Falls, Agumbe and the Malnad.`,
  },
  '/explore': {
    title: `Jog Falls, Sakrebailu and places near ${HOTEL.city} | ${HOTEL.name}`,
    description: `Waterfalls, an elephant camp, a lion safari and old Keladi temples, with distances from ${HOTEL.city}.`,
  },
  '/contact': {
    title: `Book a room | ${HOTEL.name}, ${HOTEL.city}`,
    description: `Check room availability at ${HOTEL.name}, ${HOTEL.city}, on WhatsApp or by phone.`,
  },
};

function setMeta(key, attr, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

/**
 * Keeps the title, description and social card in step with the current
 * route. Without this every page reports the home page's title.
 */
export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = PAGE_SEO[pathname] || PAGE_SEO['/'];
    document.title = seo.title;
    setMeta('description', 'name', seo.description);
    setMeta('og:title', 'property', seo.title);
    setMeta('og:description', 'property', seo.description);
    setMeta('og:url', 'property', window.location.href);
  }, [pathname]);

  return null;
}
