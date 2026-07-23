import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_IMAGES } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Gallery.css';

function GalleryItem({ image, index, openLightbox }) {
  const [ref, isRevealed] = useScrollReveal({ threshold: 0.1, triggerOnce: true });
  
  return (
    <div 
      ref={ref}
      className={`gallery-item reveal-fade-up ${isRevealed ? 'is-revealed' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 0.1}s` }}
      onClick={() => openLightbox(index)}
      tabIndex="0"
      role="button"
      onKeyDown={(e) => e.key === 'Enter' && openLightbox(index)}
      aria-label={`View ${image.alt}`}
    >
      <img src={image.url} alt={image.alt} loading="lazy" />
      <div className="gallery-item-overlay">
        <span>{image.category}</span>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [ref, isRevealed] = useScrollReveal();
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredImages = activeCategory === 'All' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  
  const nextImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };
  
  const prevImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  return (
    <section id="gallery" className="gallery section-padding">
      <div className="container" ref={ref}>
        <div className={`gallery-header reveal-fade-up ${isRevealed ? 'is-revealed' : ''}`}>
          <span className="section-label">PORTFOLIO</span>
          <h2 className="gallery-title">Curated moments.</h2>
        </div>

        <div className={`gallery-filters reveal-fade-up ${isRevealed ? 'is-revealed' : ''}`}>
          {GALLERY_CATEGORIES.map(category => (
            <button 
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredImages.map((image, index) => (
            <GalleryItem 
              key={image.id} 
              image={image} 
              index={index} 
              openLightbox={openLightbox} 
            />
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <div className="lightbox" onClick={closeLightbox} role="dialog" aria-modal="true" aria-label="Image gallery lightbox">
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close lightbox">
            <X size={32} />
          </button>
          
          <button className="lightbox-nav prev" onClick={prevImage} aria-label="Previous image">
            <ChevronLeft size={36} />
          </button>
          
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <img 
              src={filteredImages[lightboxIndex].url} 
              alt={filteredImages[lightboxIndex].alt} 
              className="lightbox-image"
            />
            <p className="lightbox-caption">{filteredImages[lightboxIndex].alt}</p>
          </div>

          <button className="lightbox-nav next" onClick={nextImage} aria-label="Next image">
            <ChevronRight size={36} />
          </button>
        </div>
      )}
    </section>
  );
}
