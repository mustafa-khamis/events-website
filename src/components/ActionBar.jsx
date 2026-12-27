import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { HELLO_URL } from '../lib/site';
import './ActionBar.css';

// Always within thumb reach, but out of the way of the hero, the form and the footer.
export default function ActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = [document.getElementById('home'), document.getElementById('enquire'), document.querySelector('.footer')];
    const onScreen = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      });
      setVisible(onScreen.size === 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`action-bar ${visible ? 'is-visible' : ''}`} inert={!visible}>
      <a className="action-chat" href={HELLO_URL} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <MessageCircle size={22} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a className="button button-blush" href="#enquire">Plan yours</a>
    </div>
  );
}
