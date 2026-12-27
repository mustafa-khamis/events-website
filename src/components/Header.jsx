import { useEffect, useRef, useState } from 'react';
import { BRAND } from '../data/content';
import { HELLO_URL, NAV_LINKS } from '../lib/site';
import Amp from './Amp';
import './Header.css';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  // Transparent over the hero photographs, solid everywhere else.
  useEffect(() => {
    const hero = document.getElementById('home');
    const observer = new IntersectionObserver(([entry]) => setSolid(!entry.isIntersecting), {
      rootMargin: '-72px 0px 0px',
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    // Close if the window grows past the point where the menu button exists.
    const wide = window.matchMedia('(min-width: 900px)');
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`header ${solid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header-bar">
        <a className="wordmark" href="#home" onClick={close}>
          <Amp>{BRAND.name}</Amp>
        </a>

        <nav className="header-nav" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <a className="button header-cta" href="#enquire">Plan yours</a>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" inert={!open}>
        <nav aria-label="Mobile">
          {NAV_LINKS.map((link, index) => (
            <a key={link.href} href={link.href} onClick={close} style={{ '--i': index }}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a className="button button-blush" href={HELLO_URL} target="_blank" rel="noreferrer" onClick={close}>
            Chat on WhatsApp
          </a>
          <p>{BRAND.address}<br />{BRAND.hours}</p>
        </div>
        <span className="amp mobile-menu-amp" aria-hidden="true">&amp;</span>
      </div>
    </header>
  );
}
