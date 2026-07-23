import './ServiceTicker.css';

export default function ServiceTicker() {
  const tickerItems = [
    "Event Planning",
    "•",
    "Decorations",
    "•",
    "Professional Protocol",
    "•",
    "Coffee Catering",
    "•",
    "Memorable Experiences",
    "•"
  ];

  // Duplicate items to ensure smooth infinite scroll
  const duplicatedItems = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div className="ticker-wrapper">
      <div className="ticker-container">
        <div className="ticker-track">
          {duplicatedItems.map((item, index) => (
            <span key={index} className={`ticker-item ${item === '•' ? 'ticker-separator' : ''}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
