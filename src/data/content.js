// ============================================================
//  EDIT THIS FILE FOR EACH NEW COMPANY. Nothing else needs to change.
//  Tip: any "&" in a title is drawn in the ornate brand style for you.
// ============================================================

export const BRAND = {
  name: 'Events & Weddings',
  city: 'Kigali',
  address: 'Kigali, Rwanda',
  hours: 'Monday to Saturday, 8:00 to 18:00',

  // Shown on the page.
  phone: '+250 7XX XXX XXX',
  // Digits only, with country code, e.g. '250788000000'.
  // While empty, WhatsApp still opens with the message ready and lets you pick the
  // recipient, so the demo works in front of a client. The call link stays hidden.
  phoneDigits: '',
  whatsappDigits: '',

  email: '',
  instagram: '',
  facebook: '',

  // Small line at the very bottom of the page. Set to '' for a live client site.
  footnote: 'Demo website. Photography from Unsplash.',
};

// Photos: use an Unsplash id (as below), a file in /public such as '/photos/hall.jpg', or a full URL.

export const HERO = {
  event: {
    word: 'Events',
    line: 'Conferences, galas, launches and private celebrations, run to the minute.',
    action: 'Plan an event',
    photo: '1587825140708-dfaf72ae4b04',
    alt: 'A speaker on a lit stage in front of a full auditorium',
  },
  wedding: {
    word: 'Weddings',
    line: 'Introductions, ceremonies and receptions, styled around the two of you.',
    action: 'Plan a wedding',
    photo: '1606216794074-735e91aa2c92',
    alt: 'A newly married couple laughing together under a palm tree',
  },
};

export const STATEMENT =
  'One team for the planning & the flowers, the service & the coffee, the first call & the last dance.';

export const STATEMENT_NOTE =
  'Most hosts juggle a planner, a decorator, a service crew and a caterer. Here they are one team, with one plan and one number to call.';

export const SERVICES = [
  {
    id: 'planning',
    title: 'Planning & management',
    text: 'We turn the idea into a budget, a floor plan and a schedule, then run the day so you can be a guest at your own event.',
    includes: ['Budget and supplier coordination', 'Venue search and floor plans', 'On-site management, start to finish'],
    photo: '1510076857177-7470076d4098',
    alt: 'A timber hall hung with fabric and warm lights, ready for guests',
  },
  {
    id: 'styling',
    title: 'Décor & styling',
    text: 'Flowers, linen, lighting and layout designed as one picture, from the entrance to the last table.',
    includes: ['Floral design and centrepieces', 'Stage, arch and backdrop', 'Lighting, linen and tableware'],
    photo: '1511795409834-ef04bbd61622',
    alt: 'A long table dressed with bright flowers and glassware',
  },
  {
    id: 'service',
    title: 'Service & protocol',
    text: 'Uniformed hosts who know the guest list, the seating and the order of the day, and look after every person who arrives.',
    includes: ['Guest reception and seating', 'VIP and family protocol', 'Trained table service'],
    photo: '1414235077428-338989a2e8c0',
    alt: 'A plated dish and wine being served at a restaurant table',
  },
  {
    id: 'catering',
    title: 'Coffee & catering',
    text: 'A proper barista bar and a menu that suits the room, served hot, on time and beautifully presented.',
    includes: ['Mobile coffee bar with baristas', 'Buffet, plated or cocktail menus', 'Refreshments for breaks and arrivals'],
    photo: '1509042239860-f550ce710b93',
    alt: 'Two cups of coffee with latte art on a wooden table',
  },
];

// kind: 'wedding' or 'event'. shape: 'tall' or 'wide' for a larger tile (optional).
export const MOMENTS = [
  { id: 'exit', kind: 'wedding', shape: 'tall', caption: 'Petals for the newlyweds', photo: '1583939003579-730e3918a45a', alt: 'Guests throw petals over a couple kissing outdoors' },
  { id: 'stage', kind: 'event', shape: 'wide', caption: 'Main stage, full house', photo: '1551818255-e6e10975bc17', alt: 'A large seated audience facing a blue-lit stage' },
  { id: 'aisle', kind: 'wedding', caption: 'Garden aisle', photo: '1469371670807-013ccf25f16a', alt: 'An outdoor aisle lined with flowers leading to a draped arch' },
  { id: 'closing', kind: 'event', caption: 'Closing night confetti', photo: '1492684223066-81342ee5ff30', alt: 'Confetti falling over a crowd at night' },
  { id: 'lakeside', kind: 'event', shape: 'tall', caption: 'Lakeside dinner', photo: '1530023367847-a683933f4172', alt: 'A long dinner table with red napkins beside the water' },
  { id: 'bouquet', kind: 'wedding', caption: 'Bouquet in low sun', photo: '1519741497674-611481863552', alt: 'A bride holding a loose bouquet, lit from behind' },
  { id: 'veil', kind: 'wedding', shape: 'tall', caption: 'After the ceremony', photo: '1537633552985-df8429e8048b', alt: 'A couple standing together with a long veil spread out' },
  { id: 'toast', kind: 'event', caption: 'The first toast', photo: '1527529482837-4698179dc6ce', alt: 'Guests raising glasses under string lights' },
  { id: 'hands', kind: 'wedding', caption: 'Blush roses, ivory silk', photo: '1550005809-91ad75fb315f', alt: 'A bride and groom holding a bouquet of pale roses' },
  { id: 'cheers', kind: 'event', caption: 'Friends and good wine', photo: '1519671482749-fd09be7ccebf', alt: 'Friends bringing wine glasses together' },
  { id: 'reception', kind: 'wedding', caption: 'Reception table', photo: '1519225421980-715cb0215aed', alt: 'A white reception table with flowers and folded napkins' },
  { id: 'gala', kind: 'event', caption: 'Birthday gala', photo: '1556125574-d7f27ec36a06', alt: 'A candlelit table at a birthday dinner with gold balloons' },
];

export const BEFORE = [
  { title: 'Discover', text: 'We listen first: the people, the place, the budget and the feeling you want guests to leave with.' },
  { title: 'Design', text: 'You see the look, the layout and the full cost on paper, and change anything before we begin.' },
  { title: 'Coordinate', text: 'We book, confirm and chase every supplier, and keep you posted at each milestone.' },
  { title: 'Deliver', text: 'Our team arrives first and leaves last. You arrive on time and enjoy it.' },
];

export const RUN_OF_DAY = {
  wedding: [
    { time: '06:00', title: 'Venue opens', text: 'Floor plan checked, power and sound tested.', team: 'Planning' },
    { time: '07:30', title: 'Flowers & tables', text: 'The arch, linen and centrepieces go in.', team: 'Styling' },
    { time: '10:30', title: 'Team briefing', text: 'Every host learns the seating plan, the families and the cues.', team: 'Service' },
    { time: '12:00', title: 'Guests arrive', text: 'Greeted at the gate and walked to their seats.', team: 'Service' },
    { time: '13:00', title: 'The ceremony', text: 'Music, readings and rings, cued quietly from the side.', team: 'Planning' },
    { time: '15:00', title: 'Coffee & photographs', text: 'The barista bar opens while the couple are with the photographer.', team: 'Catering' },
    { time: '17:30', title: 'Dinner & first dance', text: 'Speeches, dinner and dancing, in that order and on time.', team: 'Everyone' },
    { time: '22:00', title: 'Last guest home', text: 'Gifts handed to the family, venue returned as we found it.', team: 'Planning' },
  ],
  event: [
    { time: '05:30', title: 'Room build', text: 'Stage, screens and seating set to the agreed plan.', team: 'Planning' },
    { time: '07:00', title: 'Sound & stage check', text: 'Every microphone, slide and lighting cue rehearsed.', team: 'Planning' },
    { time: '07:45', title: 'Registration opens', text: 'Badges, greetings and VIP arrivals handled at the door.', team: 'Service' },
    { time: '08:15', title: 'Coffee & pastries', text: 'Two baristas, short queues and a reason to be early.', team: 'Catering' },
    { time: '09:00', title: 'Opening keynote', text: 'Doors closed, lights down, speaker on time.', team: 'Planning' },
    { time: '12:30', title: 'Lunch service', text: 'The whole room served inside the break.', team: 'Catering' },
    { time: '17:00', title: 'Awards & dinner', text: 'The hall is re-dressed for the evening while guests network.', team: 'Styling' },
    { time: '21:30', title: 'Strike', text: 'Everything down, packed and signed off the same night.', team: 'Everyone' },
  ],
};

// Real client reviews only. The section stays hidden while this list is empty.
// Example: { quote: '...', name: 'Client name', detail: 'Wedding, June 2026' }
export const REVIEWS = [];

export const OCCASIONS = {
  wedding: ['Full wedding day', 'Introduction ceremony', 'Civil ceremony', 'Religious ceremony', 'Reception'],
  event: ['Conference', 'Gala dinner', 'Product launch', 'Birthday', 'Graduation', 'Private party'],
};
