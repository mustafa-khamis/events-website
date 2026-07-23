import { Star } from 'lucide-react';
import { SITE_INFO } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Reputation.css';

export default function Reputation() {
  const [ref, isRevealed] = useScrollReveal();

  return (
    <section className="reputation section-padding">
      <div className="container" ref={ref}>
        <div className={`reputation-content reveal-fade-up ${isRevealed ? 'is-revealed' : ''}`}>
          <div className="reputation-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={24} className="star-icon" fill="currentColor" />
            ))}
          </div>
          
          <h2 className="reputation-rating">{SITE_INFO.googleRating} Google Rating</h2>
          <span className="reputation-reviews-count">Based on {SITE_INFO.googleReviewsCount} reviews</span>
          
          <div className="reputation-review">
            <span className="quote-mark-small">"</span>
            <p className="review-text">{SITE_INFO.featuredReview}</p>
            <span className="quote-mark-small">"</span>
          </div>
          
          <span className="reputation-label">Google Review</span>
        </div>
      </div>
    </section>
  );
}
