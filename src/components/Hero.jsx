import { useEffect, useState } from 'react';
import { SITE_INFO } from '../data/content';
import './Hero.css';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section id="home" className="hero">
      <div className={`hero-image-container ${isLoaded ? 'revealed' : ''}`}>
        <img 
          src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2000&auto=format&fit=crop" 
          alt="Elegant event setup by DNA Events Rwanda" 
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>

      <div className={`hero-background-text ${isLoaded ? 'revealed' : ''}`} aria-hidden="true">
        DNA
      </div>

      <div className="hero-content container">
        <div className="hero-text-wrapper">
          <span className={`hero-label ${isLoaded ? 'revealed' : ''}`}>
            EVENTS • DECOR • PROTOCOL • COFFEE CATERING
          </span>
          
          <h1 className={`hero-title ${isLoaded ? 'revealed' : ''}`}>
            Every detail.<br />
            <span className="italic-accent">Beautifully orchestrated.</span>
          </h1>
          
          <p className={`hero-description ${isLoaded ? 'revealed' : ''}`}>
            {SITE_INFO.name} brings planning, decoration, professional service and coffee catering together to create polished and memorable events in Kigali.
          </p>
          
          <div className={`hero-ctas ${isLoaded ? 'revealed' : ''}`}>
            <a href="#contact" className="btn-primary"><span>Plan Your Event</span></a>
            <a href="#services" className="btn-secondary"><span>Explore Our Services</span></a>
          </div>
          
          <div className={`hero-trust ${isLoaded ? 'revealed' : ''}`}>
            <span className="trust-rating">{SITE_INFO.googleRating} Google Rating • {SITE_INFO.googleReviewsCount} Reviews</span>
            <span className="trust-location">Nyarugenge, Kigali, Rwanda</span>
          </div>
        </div>

        <div className="hero-decorative">
          <div className={`gold-line ${isLoaded ? 'revealed' : ''}`}></div>
          <div className={`scroll-indicator ${isLoaded ? 'revealed' : ''}`}>
            <div className="mouse">
              <div className="wheel"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
