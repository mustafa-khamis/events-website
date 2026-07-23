import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Services.css';

function ServiceItem({ service, index }) {
  const [ref, isRevealed] = useScrollReveal({ threshold: 0.2, triggerOnce: true });
  
  return (
    <div 
      className={`service-item reveal-fade-up ${isRevealed ? 'is-revealed' : ''}`}
      ref={ref}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="service-content">
        <span className="service-number">{service.id}</span>
        <div className="service-text">
          <h3 className="service-title">{service.title}</h3>
          <p className="service-description">{service.description}</p>
        </div>
        <a href="#contact" className="service-link" aria-label={`Enquire about ${service.title}`}>
          <ArrowRight className="service-arrow" size={24} />
        </a>
      </div>
      
      <div className="service-image-container">
        <div className="service-image-overlay"></div>
        <img src={service.image} alt={service.title} className="service-image" />
      </div>
    </div>
  );
}

export default function Services() {
  const [ref, isRevealed] = useScrollReveal();

  return (
    <section id="services" className="services section-padding">
      <div className="container" ref={ref}>
        <div className={`services-header reveal-fade-up ${isRevealed ? 'is-revealed' : ''}`}>
          <span className="section-label">OUR EXPERTISE</span>
          <h2 className="services-main-title">Crafting exceptional moments.</h2>
        </div>

        <div className="services-list">
          {SERVICES.map((service, index) => (
            <ServiceItem key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
