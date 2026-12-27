import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, STATEMENT, STATEMENT_NOTE } from '../data/content';
import Amp from './Amp';
import Photo from './Photo';
import './Services.css';

export default function Services({ onAsk }) {
  const stackRef = useRef(null);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      entries.forEach(({ target }) => target.style.setProperty('--height', `${target.offsetHeight}px`));
    });
    [...stackRef.current.children].forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="statement">
        <h2 id="services-title">
          {STATEMENT.split(' ').map((word, index) => (
            <span className="statement-word" key={index}>
              <Amp>{word}</Amp>{' '}
            </span>
          ))}
        </h2>
        <p>{STATEMENT_NOTE}</p>
      </div>

      <div className="service-stack" ref={stackRef}>
        {SERVICES.map((service) => (
          <article className="service" key={service.id}>
            <div className="service-photo">
              <Photo photo={service.photo} alt={service.alt} sizes="(min-width: 900px) 50vw, 100vw" />
            </div>
            <div className="service-copy">
              <h3><Amp>{service.title}</Amp></h3>
              <p>{service.text}</p>
              <ul>
                {service.includes.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <a href="#enquire" className="service-link" onClick={() => onAsk(service.title)}>
                Ask about this service
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
