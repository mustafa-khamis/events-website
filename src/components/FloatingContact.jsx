import { MessageCircle } from 'lucide-react';
import { SITE_INFO } from '../data/content';
import './FloatingContact.css';

export default function FloatingContact() {
  return (
    <a 
      href={SITE_INFO.whatsappLink} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="floating-contact"
      aria-label="Chat with us on WhatsApp"
    >
      <div className="floating-contact-icon">
        <MessageCircle size={28} />
      </div>
    </a>
  );
}
