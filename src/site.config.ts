/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS: the one file to edit for business details.
 *  Details below come from the shop's Google Business listing
 *  and Facebook page (Dec 2026). Anything marked TODO needs a
 *  real value from the shop.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: "Clifford's Automotive Repair",
  legalName: "Clifford's Automotive Repair Inc.",
  /** TODO: swap for the real domain once one is chosen. */
  url: 'https://cliffords-automotive.vercel.app',
  owner: 'Forrest Sirovina',
  tagline: 'Honest auto repair in Muskego, Wisconsin',
  defaultDescription:
    "Clifford's Automotive Repair is a locally owned auto repair shop in Muskego, WI. Brakes, diagnostics, engine and transmission work, alignments, A/C, electrical and routine maintenance for domestic and foreign vehicles.",

  phone: '(262) 679-3456',
  phoneHref: 'tel:+12626793456',
  email: 'cliffordsmuskego@gmail.com',

  address: {
    street: 'S83W18576 Saturn Dr',
    city: 'Muskego',
    region: 'WI',
    postalCode: '53150',
  },
  geo: { lat: 42.8935456, lng: -88.1469092 },
  mapsUrl: 'https://maps.google.com/?cid=10772628476958767498',
  mapsEmbed:
    'https://maps.google.com/maps?q=Clifford%27s+Automotive+Repair+Inc,+S83W18576+Saturn+Dr,+Muskego,+WI+53150&z=15&output=embed',

  /** From Google: Mon–Fri 8 AM – 5:30 PM, closed weekends. */
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 5:30 PM' },
    { days: 'Saturday – Sunday', time: 'Closed' },
  ],
  hoursSchema: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:30' }],

  rating: { value: 4.8, count: 60, source: 'Google' },

  serviceArea: ['Muskego', 'New Berlin', 'Franklin', 'Hales Corners', 'Big Bend', 'Waukesha County'],

  social: {
    facebook: 'https://www.facebook.com/p/Cliffords-Automotive-Repair-Inc-100090603710997/',
    google: 'https://maps.google.com/?cid=10772628476958767498',
  },

  /**
   * CONTACT FORM. Works with Web3Forms (free; emails each request to the shop).
   * 1. Go to web3forms.com, enter the shop's email, copy the access key.
   * 2. Paste it below as accessKey.
   */
  contactForm: {
    action: 'https://api.web3forms.com/submit',
    accessKey: '', // TODO: Web3Forms access key
  },
};

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/contact', label: 'Contact' },
];

/**
 * Real Google reviews (Dec 2026), quoted word for word.
 * "…" marks where text was left out. Keep them exact when editing.
 */
export const reviews = [
  {
    quote:
      "I come here for nearly all maintenance and they've been wonderful. There were times when my car broke down and they got it up and running again very quickly with short notice. Great people and great prices.",
    name: 'Ezra B.',
  },
  {
    quote:
      "Top notch! These guys were awesome to work with - they had my car fixed and back to me incredibly fast! Trustworthy, friendly, accommodating, fair. I know where I'll be headed the next time I need work done on my car! Thank you, Cliffords!!",
    name: 'Collin S.',
  },
  {
    quote:
      'Great work at fair prices. I’ve been coming to Clifford’s for 10 years and never had any issues, definitely a great local shop I’d recommend to anyone.',
    name: 'Zach L.',
  },
  {
    quote:
      'Snuck me in last minute with a tire issue. Very friendly staff. Pricing was very reasonable. Would use again and highly recommend. Back on the road in my service truck in no time.',
    name: 'Jeff B.',
  },
  {
    quote:
      'Forrest is the BEST!! Him and his guys do a great job. … always go above and beyond to take care of their customers.',
    name: 'Kelly T.',
  },
  {
    quote:
      "It is great to find an honest mechanic who does great work at fair prices. … It is currently under new ownership and am happy to say it is the same great service I have always gotten. … My car is running like new again and couldn't be happier.",
    name: 'John S.',
  },
];

/** Short highlights Google pulls from the reviews. */
export const reviewHighlights = [
  'Great service, honest prices I can trust',
  'High quality of work for much less than the dealer',
  'Clifford’s gained lifelong customers in my family',
];
