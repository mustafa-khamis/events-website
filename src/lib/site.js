import { BRAND } from '../data/content';

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Moments', href: '#moments' },
  { label: 'How it works', href: '#how' },
  { label: 'Contact', href: '#enquire' },
];

export function whatsappUrl(message) {
  return `https://wa.me/${BRAND.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const HELLO_URL = whatsappUrl(`Hello ${BRAND.name}, I would like to talk about an upcoming event.`);

// Today in the visitor's own time zone, as YYYY-MM-DD.
export function todayISO() {
  const now = new Date();
  const two = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

export function formatDate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function joinList(items) {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

// The enquiry as one readable paragraph: shown live on the page and sent on WhatsApp.
export function composeBrief({ kind, occasion, date, guests, place, services }) {
  const what = occasion
    ? occasion.toLowerCase()
    : kind === 'wedding' ? 'wedding' : 'event';
  const article = /^[aeiou]/.test(what) ? 'an' : 'a';
  let text = `We are planning ${article} ${what} for around ${guests} guests`;
  text += date ? ` on ${formatDate(date)}` : ', date still open';
  if (place.trim()) text += date ? ` at ${place.trim()}` : `, at ${place.trim()}`;
  text += '.';
  if (services.length) text += ` We would like help with ${joinList(services.map((s) => s.toLowerCase()))}.`;
  return text;
}
