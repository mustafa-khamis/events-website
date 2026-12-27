import { useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { BRAND, OCCASIONS, SERVICES } from '../data/content';
import { composeBrief, todayISO, whatsappUrl } from '../lib/site';
import Amp from './Amp';
import KindSwitch from './KindSwitch';
import './Enquiry.css';

const EMPTY = { occasion: '', date: '', guests: 150, place: '', name: '', phone: '', notes: '' };
const MIN_GUESTS = 20;
const MAX_GUESTS = 1000;

export default function Enquiry({ kind, onKind, wanted, onWanted }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  // An occasion only counts while it belongs to the chosen kind.
  const occasion = OCCASIONS[kind].includes(form.occasion) ? form.occasion : '';
  const brief = composeBrief({ ...form, kind, occasion, services: wanted });

  const set = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus('');
  };

  function toggleService(title) {
    onWanted(wanted.includes(title) ? wanted.filter((item) => item !== title) : [...wanted, title]);
    setStatus('');
  }

  function buildMessage() {
    const lines = [`Hello ${BRAND.name},`, '', brief];
    if (form.notes.trim()) lines.push('', form.notes.trim());
    if (form.name.trim()) lines.push('', form.name.trim());
    if (form.phone.trim()) lines.push(form.phone.trim());
    return lines.join('\n');
  }

  function submit(event) {
    event.preventDefault();
    const found = {};
    if (form.date && form.date < todayISO()) found.date = 'Choose a date that is still to come.';
    if (!form.name.trim()) found.name = 'Add your name so we know who to ask for.';
    if (form.phone.replace(/\D/g, '').length < 9) found.phone = 'Add a phone number with at least 9 digits.';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`enquiry-${first}`).focus();
      return;
    }
    window.open(whatsappUrl(buildMessage()), '_blank', 'noopener,noreferrer');
    setStatus('WhatsApp is open with your message ready. Press send and we will reply there.');
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(buildMessage());
      setStatus('Message copied. Paste it into any chat or email.');
    } catch {
      setStatus('Your browser blocked copying. Use Send on WhatsApp instead.');
    }
  }

  return (
    <section className="enquiry" id="enquire" aria-labelledby="enquiry-title">
      <div className="enquiry-side">
        <h2 id="enquiry-title">Tell us the date <span className="amp">&amp;</span> the dream</h2>
        <p className="enquiry-lead">
          Fill in what you know. Your answers turn into a short message you send us on WhatsApp.
        </p>
        <figure className="brief">
          <figcaption>Your message so far</figcaption>
          <blockquote><Amp>{brief}</Amp></blockquote>
          <button type="button" onClick={copyBrief}>
            <Copy size={16} aria-hidden="true" /> Copy message
          </button>
        </figure>
      </div>

      <form className="enquiry-form" onSubmit={submit} noValidate>
        <KindSwitch name="enquiry-kind" legend="What are you planning?" value={kind} onChange={onKind} />

        <Chips legend="Which occasion?">
          {OCCASIONS[kind].map((option) => (
            <label className="chip" key={option}>
              <input
                type="radio"
                name="occasion"
                checked={occasion === option}
                onChange={() => set('occasion', option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </Chips>

        <div className="field">
          <div className="field-top">
            <label htmlFor="enquiry-guests">Guests, roughly</label>
            <output htmlFor="enquiry-guests">{form.guests === MAX_GUESTS ? '1,000+' : form.guests}</output>
          </div>
          <input
            id="enquiry-guests"
            type="range"
            min={MIN_GUESTS}
            max={MAX_GUESTS}
            step="10"
            value={form.guests}
            style={{ '--fill': `${((form.guests - MIN_GUESTS) / (MAX_GUESTS - MIN_GUESTS)) * 100}%` }}
            onChange={(event) => set('guests', Number(event.target.value))}
          />
        </div>

        <div className="field-pair">
          <Field id="date" label="Date" hint="Leave empty if undecided" error={errors.date}>
            <input
              type="date"
              min={todayISO()}
              value={form.date}
              onChange={(event) => set('date', event.target.value)}
            />
          </Field>
          <Field id="place" label="Venue or area" hint="If you have one in mind">
            <input type="text" value={form.place} onChange={(event) => set('place', event.target.value)} />
          </Field>
        </div>

        <Chips legend="What can we take care of?">
          {SERVICES.map((service) => (
            <label className="chip" key={service.id}>
              <input
                type="checkbox"
                checked={wanted.includes(service.title)}
                onChange={() => toggleService(service.title)}
              />
              <span><Check size={16} aria-hidden="true" />{service.title}</span>
            </label>
          ))}
        </Chips>

        <div className="field-pair">
          <Field id="name" label="Your name" error={errors.name}>
            <input
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(event) => set('name', event.target.value)}
            />
          </Field>
          <Field id="phone" label="Phone number" error={errors.phone}>
            <input
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(event) => set('phone', event.target.value)}
            />
          </Field>
        </div>

        <Field id="notes" label="Anything else?" hint="Colours, traditions, must-haves">
          <textarea rows={3} value={form.notes} onChange={(event) => set('notes', event.target.value)} />
        </Field>

        <button className="button enquiry-submit" type="submit">
          <MessageCircle size={20} aria-hidden="true" /> Send on WhatsApp
        </button>
        <p className="enquiry-status" role="status">{status}</p>
      </form>
    </section>
  );
}

function Chips({ legend, children }) {
  return (
    <fieldset className="chips">
      <legend>{legend}</legend>
      <div>{children}</div>
    </fieldset>
  );
}

// Wires the label, hint and error to the single input passed as children.
function Field({ id, label, hint, error, children: input }) {
  const Input = input.type;
  const note = error || hint;
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={`enquiry-${id}`}>{label}</label>
      <Input
        {...input.props}
        id={`enquiry-${id}`}
        aria-invalid={Boolean(error)}
        aria-describedby={note ? `enquiry-${id}-note` : undefined}
      />
      {note && <p id={`enquiry-${id}-note`}>{note}</p>}
    </div>
  );
}
