import { SITE_INFO, INSTAGRAM_URL } from '../data/content';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo">{SITE_INFO.name}</span>
            <p className="footer-description">
              Creating beautiful, coordinated events in Kigali through planning, decoration, professional service and coffee catering.
            </p>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-heading">Services</h4>
              <ul>
                <li><a href="#services">Event Planning</a></li>
                <li><a href="#services">Decorations</a></li>
                <li><a href="#services">Protocol Service</a></li>
                <li><a href="#services">Coffee Catering</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4 className="footer-heading">Explore</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#gallery">Portfolio</a></li>
                <li><a href="#approach">Our Approach</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4 className="footer-heading">Contact</h4>
              <ul>
                <li>{SITE_INFO.address}</li>
                <li><a href={SITE_INFO.phoneLink}>{SITE_INFO.phone}</a></li>
                <li><a href={SITE_INFO.whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                {INSTAGRAM_URL !== "#" && (
                  <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a></li>
                )}
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} {SITE_INFO.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
