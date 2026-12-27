import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { HOTEL, NAV, whatsappLink } from '../config/site';
import Brand from './Brand';
import { HomeIcon, MenuIcon } from './Icons';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link to="/" className="brand" aria-label={`${HOTEL.name}, home`}>
          <Brand />
        </Link>

        <nav className={`site-nav${open ? ' is-open' : ''}`} id="site-nav" aria-label="Main">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end onClick={() => setOpen(false)}>
              {item.to === '/' ? <HomeIcon /> : null}
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          {HOTEL.phoneHref ? (
            <>
              <a className="header-phone" href={HOTEL.phoneHref}>
                {HOTEL.phoneDisplay}
              </a>
              <a className="btn btn-dark" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                Book a room
              </a>
            </>
          ) : null}
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>
    </header>
  );
}
