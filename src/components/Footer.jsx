import { BRAND, SERVICES } from '../data/content';
import { HELLO_URL, NAV_LINKS } from '../lib/site';
import Amp from './Amp';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-name"><Amp>{BRAND.name}</Amp></p>

      <div className="footer-columns">
        <div>
          <h2>Contact</h2>
          <ul>
            <li className="footer-phone">
              {BRAND.phoneDigits ? <a href={`tel:+${BRAND.phoneDigits}`}>{BRAND.phone}</a> : BRAND.phone}
            </li>
            <li><a href={HELLO_URL} target="_blank" rel="noreferrer">WhatsApp</a></li>
            {BRAND.email && <li><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>}
            {BRAND.instagram && <li><a href={BRAND.instagram} target="_blank" rel="noreferrer">Instagram</a></li>}
            {BRAND.facebook && <li><a href={BRAND.facebook} target="_blank" rel="noreferrer">Facebook</a></li>}
          </ul>
        </div>
        <div>
          <h2>Visit</h2>
          <ul>
            <li>{BRAND.address}</li>
            <li>{BRAND.hours}</li>
          </ul>
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            {SERVICES.map((service) => (
              <li key={service.id}><a href="#services">{service.title}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-end">
        <p>© {new Date().getFullYear()} {BRAND.name}</p>
        {BRAND.footnote && <p>{BRAND.footnote}</p>}
      </div>
    </footer>
  );
}
