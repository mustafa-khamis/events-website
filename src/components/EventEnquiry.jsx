import { useState } from 'react';
import { SITE_INFO } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './EventEnquiry.css';

export default function EventEnquiry() {
  const [ref, isRevealed] = useScrollReveal();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: '',
    eventDate: '',
    eventLocation: '',
    guests: '',
    services: [],
    details: ''
  });

  const [errors, setErrors] = useState({});

  const servicesList = [
    "Event planning and management",
    "Decorations",
    "Professional service and protocol",
    "Coffee catering",
    "Multiple services"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCheckboxChange = (service) => {
    setFormData(prev => {
      const currentServices = [...prev.services];
      if (currentServices.includes(service)) {
        return { ...prev, services: currentServices.filter(s => s !== service) };
      } else {
        return { ...prev, services: [...currentServices, service] };
      }
    });
    if (errors.services) {
      setErrors(prev => ({ ...prev, services: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.eventType.trim()) newErrors.eventType = 'Event type is required';
    if (!formData.eventDate.trim()) newErrors.eventDate = 'Event date is required';
    if (!formData.eventLocation.trim()) newErrors.eventLocation = 'Location is required';
    if (!formData.guests.trim()) newErrors.guests = 'Estimated guests required';
    if (formData.services.length === 0) newErrors.services = 'Please select at least one service';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const message = `Hello DNA Events Rwanda Team,

My name is ${formData.name}. I'm planning a ${formData.eventType} on ${formData.eventDate} at ${formData.eventLocation} for approximately ${formData.guests} guests.

I'm interested in:
${formData.services.map(s => `- ${s}`).join('\n')}

Additional details:
${formData.details || 'None provided.'}

Please let me know how we can discuss the event.`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/250785716740?text=${encodedMessage}`;
      
      window.open(whatsappUrl, '_blank');
    }
  };

  return (
    <section id="contact" className="enquiry section-padding">
      <div className="container" ref={ref}>
        <div className="enquiry-grid">
          
          <div className={`enquiry-info reveal-fade-up ${isRevealed ? 'is-revealed' : ''}`}>
            <h2 className="enquiry-title">Let's create an event worth remembering.</h2>
            <p className="enquiry-text">Tell the DNA Events Rwanda Team about your event and the experience you want to create.</p>
            
            <div className="enquiry-contact-details">
              <p><strong>{SITE_INFO.name}</strong></p>
              <p>KN 132, Nyarugenge</p>
              <p>Kigali, Rwanda</p>
              <p className="enquiry-phone">{SITE_INFO.phone}</p>
            </div>

            <div className="enquiry-direct-links">
              <a href={SITE_INFO.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <span>Start on WhatsApp</span>
              </a>
              <a href={SITE_INFO.phoneLink} className="btn-secondary">
                <span>Call Us</span>
              </a>
            </div>
          </div>

          <div className={`enquiry-form-wrapper reveal-fade-up ${isRevealed ? 'is-revealed' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <form onSubmit={handleSubmit} className="enquiry-form" noValidate>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} className={errors.name ? 'error' : ''} />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} className={errors.phone ? 'error' : ''} />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address (Optional)</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="eventType">Event Type *</label>
                  <input type="text" id="eventType" name="eventType" placeholder="e.g. Wedding, Corporate..." value={formData.eventType} onChange={handleInputChange} className={errors.eventType ? 'error' : ''} />
                  {errors.eventType && <span className="error-message">{errors.eventType}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="eventDate">Expected Event Date *</label>
                  <input type="text" id="eventDate" name="eventDate" placeholder="e.g. Dec 2026 or DD/MM/YYYY" value={formData.eventDate} onChange={handleInputChange} className={errors.eventDate ? 'error' : ''} />
                  {errors.eventDate && <span className="error-message">{errors.eventDate}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="eventLocation">Event Location *</label>
                  <input type="text" id="eventLocation" name="eventLocation" value={formData.eventLocation} onChange={handleInputChange} className={errors.eventLocation ? 'error' : ''} />
                  {errors.eventLocation && <span className="error-message">{errors.eventLocation}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="guests">Estimated Number of Guests *</label>
                <input type="text" id="guests" name="guests" value={formData.guests} onChange={handleInputChange} className={errors.guests ? 'error' : ''} />
                {errors.guests && <span className="error-message">{errors.guests}</span>}
              </div>

              <div className="form-group">
                <label>Services Required *</label>
                <div className="checkbox-group">
                  {servicesList.map(service => (
                    <label key={service} className="checkbox-label">
                      <input 
                        type="checkbox" 
                        checked={formData.services.includes(service)}
                        onChange={() => handleCheckboxChange(service)}
                      />
                      <span className="checkbox-custom"></span>
                      {service}
                    </label>
                  ))}
                </div>
                {errors.services && <span className="error-message">{errors.services}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="details">Additional Details</label>
                <textarea id="details" name="details" rows="4" value={formData.details} onChange={handleInputChange}></textarea>
              </div>

              <button type="submit" className="btn-primary form-submit">
                <span>Plan Your Event</span>
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
