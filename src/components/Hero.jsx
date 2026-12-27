import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND, HERO } from '../data/content';
import Photo from './Photo';
import './Hero.css';

const SIDES = ['event', 'wedding'];

export default function Hero({ onChoose }) {
  // The side being hovered or focused; the seam leans to give it more room.
  const [lean, setLean] = useState(null);

  return (
    <section className="hero" id="home" data-lean={lean} onPointerLeave={() => setLean(null)}>
      <h1 className="sr-only">
        {BRAND.name}: event and wedding planning, décor, service and catering in {BRAND.city}
      </h1>

      {SIDES.map((side) => {
        const content = HERO[side];
        return (
          <a
            key={side}
            className={`hero-side hero-${side}`}
            href="#enquire"
            onClick={() => onChoose(side)}
            onPointerEnter={(event) => event.pointerType === 'mouse' && setLean(side)}
            onFocus={(event) => event.currentTarget.matches(':focus-visible') && setLean(side)}
            onBlur={() => setLean(null)}
          >
            <Photo photo={content.photo} alt={content.alt} sizes="(min-width: 900px) 64vw, 100vw" priority />
            <span className="hero-copy">
              <span className="hero-word">{content.word}</span>
              <span className="hero-line">{content.line}</span>
              <span className="hero-action">
                {content.action}
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </span>
          </a>
        );
      })}

      <span className="amp hero-amp" aria-hidden="true">&amp;</span>
    </section>
  );
}
