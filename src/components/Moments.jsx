import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MOMENTS } from '../data/content';
import Photo from './Photo';
import './Moments.css';

const FILTERS = [
  ['all', 'All'],
  ['wedding', 'Weddings'],
  ['event', 'Events'],
];

export default function Moments() {
  const [filter, setFilter] = useState('all');
  const [viewing, setViewing] = useState(null);
  const railRef = useRef(null);
  const shown = filter === 'all' ? MOMENTS : MOMENTS.filter((moment) => moment.kind === filter);

  function choose(next) {
    const apply = () => {
      flushSync(() => setFilter(next));
      railRef.current.scrollLeft = 0;
    };
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !calm) document.startViewTransition(apply);
    else apply();
  }

  return (
    <section className="moments" id="moments" aria-labelledby="moments-title">
      <div className="moments-head">
        <h2 id="moments-title">Moments worth the planning</h2>
        <div className="moments-filters" role="group" aria-label="Filter photos">
          {FILTERS.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => choose(value)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <ul className="moments-grid" ref={railRef}>
        {shown.map((moment, index) => (
          <li key={moment.id} className={moment.shape} style={{ viewTransitionName: `moment-${moment.id}` }}>
            <button type="button" onClick={() => setViewing(index)} aria-label={`Open photo: ${moment.caption}`}>
              <Photo
                photo={moment.photo}
                alt={moment.alt}
                sizes={moment.shape === 'wide' ? '(min-width: 1000px) 50vw, 80vw' : '(min-width: 1000px) 25vw, 80vw'}
              />
              <span>{moment.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      {viewing !== null && <Viewer moments={shown} start={viewing} onClose={() => setViewing(null)} />}
    </section>
  );
}

// Full-screen viewer built on native scroll snapping, so swiping feels like the phone's own gallery.
function Viewer({ moments, start, onClose }) {
  const dialogRef = useRef(null);
  const trackRef = useRef(null);
  const closeRef = useRef(null);
  const [current, setCurrent] = useState(start);

  useEffect(() => {
    const dialog = dialogRef.current;
    const track = trackRef.current;
    if (!dialog.open) dialog.showModal();
    closeRef.current.focus();
    track.scrollTo({ left: start * track.clientWidth, behavior: 'instant' });
    return () => dialog.close();
  }, [start]);

  function go(step) {
    const track = trackRef.current;
    const next = (current + step + moments.length) % moments.length;
    track.scrollTo({ left: next * track.clientWidth });
  }

  return (
    <dialog
      ref={dialogRef}
      className="viewer"
      aria-label="Photo viewer"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') { event.preventDefault(); go(1); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
      }}
    >
      <div
        className="viewer-track"
        ref={trackRef}
        tabIndex={-1}
        onScroll={(event) => setCurrent(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
      >
        {moments.map((moment) => (
          <figure key={moment.id} onClick={(event) => event.target === event.currentTarget && onClose()}>
            <Photo photo={moment.photo} alt={moment.alt} sizes="100vw" />
          </figure>
        ))}
      </div>
      <div className="viewer-bar">
        <p aria-live="polite">
          {moments[current]?.caption}
          <span>{current + 1} of {moments.length}</span>
        </p>
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft size={22} /></button>
        <button type="button" onClick={() => go(1)} aria-label="Next photo"><ChevronRight size={22} /></button>
      </div>
      <button ref={closeRef} type="button" className="viewer-close" onClick={onClose} aria-label="Close photo viewer">
        <X size={22} />
      </button>
    </dialog>
  );
}
