// src/config/site.ts — one source of truth for brand, contact, and disclosures.
// Swap [TRACKING-NUMBER] / [TEXT-NUMBER] the day the Twilio/CallRail line is live.

export const SITE = {
  brand: 'LOZ Electrical',
  url: 'https://lozelectrical.com',
  tagline:
    'A free local service that connects Lake of the Ozarks homeowners with independent, licensed electrical contractors.',
  // TODO(launch-gate): replace with the real tracking number before going live.
  trackingTel: '+15735550100', // [TRACKING-NUMBER]
  trackingTelDisplay: '(573) 555-0100', // [TRACKING-NUMBER]
  textTel: '+15735550100', // [TEXT-NUMBER]
  disclosure:
    'LOZ Electrical is a free local referral service. Electrical work is performed by independent, licensed electrical contractors. LOZ Electrical does not perform electrical work.',
  disclosureShort:
    'Free referral service — work performed by independent, licensed electrical contractors.',
  // Rendered as the Organization schema type. Flip to 'Electrician' only when a
  // real entity with a real address and GBP exists.
  schemaType: 'Organization' as const,
  areaServed: [
    'Osage Beach', 'Lake Ozark', 'Camdenton', 'Sunrise Beach', 'Four Seasons',
    'Laurie', 'Linn Creek', 'Eldon', 'Gravois Mills', 'Rocky Mount', 'Kaiser',
    'Roach', 'Climax Springs', 'Greenview', 'Brumley',
  ],
} as const;
