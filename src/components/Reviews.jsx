import { REVIEWS } from '../data/content';
import './Reviews.css';

export default function Reviews() {
  if (!REVIEWS.length) return null;
  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <h2 id="reviews-title">In our clients’ words</h2>
      <div className="reviews-list">
        {REVIEWS.map((review) => (
          <figure key={review.name}>
            <blockquote>{review.quote}</blockquote>
            <figcaption>
              {review.name}
              {review.detail && <span>{review.detail}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
