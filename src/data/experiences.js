import dinner from '../assets/images/founders-dinner.webp';
import lunch from '../assets/images/executive-lunch.webp';
import roundtable from '../assets/images/roundtable.webp';
import gala from '../assets/images/annual-gala.webp';

export const experiences = [
  {
    id: 'dinner',
    title: "The Founders' Dinner",
    image: dinner,
    alt: "Intimate candlelit Founders' Dinner salon",
    summary: 'Intimate, invitation-only dinners bringing together founders and business leaders for meaningful conversations.',
    detail: 'Hosted in private dining rooms with curated seating and unhurried dialogue.',
    tag: 'Private Salon • 12–16 Seats',
    short: { label: '12–16 Seats', text: 'Intimate candlelit salons for founders and CEOs.' },
    format: 'Seated Private Dinner',
    attire: 'Tailored Evening',
    protocol: 'Chatham House Rule',
    flow: [
      ['19:00', 'Champagne Reception', 'Private salon arrivals and introductions.'],
      ['19:45', 'Seated Table', 'Three-course tasting menu and guided dialogue.'],
      ['21:45', 'Digestif & Lounge', 'Unstructured conversation in the library lounge.'],
    ],
  },
  {
    id: 'lunch',
    title: 'Executive Lunches',
    image: lunch,
    alt: 'Sunlit private dining room for Executive Lunches',
    summary: 'Exclusive lunch gatherings designed for relationship-building, discussions and business introductions.',
    detail: 'Structured for busy chief executives seeking high-trust peer exchange.',
    tag: 'Midday Forum • Curated Introductions',
    short: { label: 'Midday Forum', text: 'Focused daytime gatherings for business introductions.' },
    format: 'Private Dining Salon',
    attire: 'Business Tailored',
    protocol: 'By Invitation',
  },
  {
    id: 'roundtable',
    title: 'Leadership Roundtables',
    image: roundtable,
    alt: 'Private library lounge for Leadership Roundtables',
    summary: 'Small-group conversations where distinguished leaders exchange perspectives on business, innovation and leadership.',
    detail: 'Held off the record in a library setting.',
    tag: 'Chatham House Rule • Peer Exchange',
    short: { label: 'Peer Exchange', text: 'Small-group discussions on governance and innovation.' },
    format: 'Moderated Roundtable',
    attire: 'Smart Tailored',
    protocol: 'Strictly Confidential',
  },
  {
    id: 'gala',
    title: "Annual Founders' Gala",
    image: gala,
    alt: "Black-tie Annual Founders' Gala evening celebration",
    summary: 'A signature annual gathering celebrating entrepreneurship, leadership and business excellence.',
    detail: 'Bringing together members from across our international chapters.',
    tag: 'Black Tie • Signature Evening',
    short: { label: 'Black Tie', text: 'Signature annual celebration of leadership excellence.' },
    format: 'Black-Tie Reception & Dinner',
    attire: 'Black Tie',
    protocol: 'Members & Guests',
  },
];

export const salons = [
  'London — Mayfair Private Salon (Conceptual)',
  'Zurich — Lakefront Suite (Conceptual)',
  'New York — Midtown Library (Conceptual)',
  'Geneva — Old Town Residence (Conceptual)',
];
