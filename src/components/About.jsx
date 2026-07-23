import { useScrollReveal } from '../hooks/useScrollReveal';
import './About.css';

export default function About() {
  const [ref, isRevealed] = useScrollReveal();

  return (
    <section id="about" className="about section-padding">
      <div className="container" ref={ref}>
        <div className="about-grid">
          
          <div className={`about-content reveal-fade-up ${isRevealed ? 'is-revealed' : ''}`}>
            <span className="section-label">ABOUT DNA EVENTS</span>
            <h2 className="about-title">
              Beautiful events begin with thoughtful coordination.
            </h2>
            <p className="about-text">
              DNA Events Rwanda brings planning, styling, hospitality and service together under one coordinated team. From the first idea to the final guest experience, every detail is approached with care, creativity and professional attention.
            </p>
            <div className="about-statement">
              <span className="quote-mark">"</span>
              <p>Planning every detail so you can be present for every moment.</p>
            </div>
          </div>

          <div className={`about-image-wrapper reveal-fade-up ${isRevealed ? 'is-revealed' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <div className="about-image-decorative-bg" aria-hidden="true">DNA</div>
            <img 
              src="2.jpg" 
              alt="Event coordination and preparation" 
              className="about-image"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
