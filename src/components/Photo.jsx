const WIDTHS = [480, 800, 1200, 1600, 2200];

const isUnsplashId = (photo) => /^\d+-[a-z0-9]+$/i.test(photo);
const unsplash = (id, width) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=72&w=${width}`;

// Serves the right size for each screen. Accepts an Unsplash id, a local path or a full URL.
export default function Photo({ photo, alt, sizes = '100vw', priority = false, className }) {
  const remote = isUnsplashId(photo);
  return (
    <img
      className={className}
      src={remote ? unsplash(photo, 1200) : photo}
      srcSet={remote ? WIDTHS.map((w) => `${unsplash(photo, w)} ${w}w`).join(', ') : undefined}
      sizes={remote ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
