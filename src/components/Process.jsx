import { PROCESS_STEPS } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Process.css';

function ProcessStep({ step, index }) {
  const [ref, isRevealed] = useScrollReveal({ threshold: 0.5, triggerOnce: true });

  return (
    <div 
      className={`process-step reveal-fade-up ${isRevealed ? 'is-revealed' : ''}`}
      ref={ref}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className="process-number">{step.id}</div>
      <div className="process-content">
        <h3 className="step-title">{step.title}</h3>
        <p className="step-description">{step.description}</p>
      </div>
    </div>
  );
}

export default function Process() {
  const [ref, isRevealed] = useScrollReveal({ threshold: 0.2 });

  return (
    <section id="approach" className="process section-padding">
      <div className="container" ref={ref}>
        <div className={`process-header reveal-fade-up ${isRevealed ? 'is-revealed' : ''}`}>
          <span className="section-label">OUR APPROACH</span>
          <h2 className="process-title">How we bring it to life.</h2>
        </div>

        <div className="process-timeline">
          {PROCESS_STEPS.map((step, index) => (
            <ProcessStep key={step.id} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
