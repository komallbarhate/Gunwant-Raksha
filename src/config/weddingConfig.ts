/**
 * ============================================================================
 * CENTRAL WEDDING CONFIGURATION — GUNWANT & RAKSHA
 * ============================================================================
 * Edit ONLY this file to customize names, elders' blessings, dates, photos,
 * event details, dress codes, and venue.
 * ============================================================================
 */

export type EventPaletteKey = 'haldi' | 'mehendi' | 'sangeet' | 'ceremony';

export interface WeddingEvent {
  id: string;
  name: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  venueAddress: string;
  dressCode: string;
  description: string;
  palette: EventPaletteKey;
}

export interface DressCodeItem {
  id: string;
  eventName: string;
  attireTitle: string;
  note: string;
  swatches: string[];
  palette: EventPaletteKey;
}

export const weddingConfig = {
  /* --------------------------------------------------------------------------
   * 1. COUPLE & FAMILY DETAILS
   * ------------------------------------------------------------------------ */
  couple: {
    partnerOne: {
      firstName: 'Gunwant',
      fullName: 'Gunwant Narkhede',
      initial: 'G',
      relationLine: 'beloved son of',
      parentsLine: 'Shri Mahesh Narkhede',
      roleLabel: 'THE GROOM',
      portraitSrc: 'images/partner-1.svg',
      portraitAlt: 'Portrait of Gunwant Narkhede',
      bio: 'Warm-hearted, grounded, and ready to begin a lifelong journey of love and togetherness.',
    },
    partnerTwo: {
      firstName: 'Raksha',
      fullName: 'Raksha Barhate',
      initial: 'R',
      relationLine: 'beloved daughter of',
      parentsLine: 'Shri Pankaj Barhate',
      roleLabel: 'THE BRIDE',
      portraitSrc: 'images/partner-2.svg',
      portraitAlt: 'Portrait of Raksha Barhate',
      bio: 'Graceful, radiant, and bringing joy and warmth to every moment.',
    },
    monogram: 'GR',
    tagline: 'we invite you to celebrate our wedding',
    headerEyebrow: 'TOGETHER WITH OUR FAMILIES',
  },

  /* --------------------------------------------------------------------------
   * 2. WITH THE BLESSINGS OF (2–3 Elders / Late Loved Ones)
   * ------------------------------------------------------------------------ */
  blessings: {
    heading: 'with the blessings of',
    subHeading: 'cordially invite you to the wedding of',
    elders: [
      '[Late Elder / Grandparent Name 1]',
      '[Late Elder / Grandparent Name 2]',
      '[Late Elder / Grandparent Name 3 — Optional]',
    ],
  },

  /* --------------------------------------------------------------------------
   * 3. DATES & COUNTDOWN (Revealed ONLY after scratching the Scratch Pad!)
   * ------------------------------------------------------------------------ */
  dates: {
    dayOfWeekRange: 'THURSDAY – SATURDAY',
    revealedDateDisplay: '1 – 3 APR 2027',
    revealedVenueLine: 'Hotel Crazy Home, Jalgaon',
    celebrationRange: '1–3 April 2027',
    countdownLabel: 'Counting down to',
    countdownHeading: 'OUR SPECIAL DAY',
    countdownTarget: '2027-04-03T11:00:00+05:30',
  },

  /* --------------------------------------------------------------------------
   * 4. OPENING ENVELOPE WAX SEAL
   * ------------------------------------------------------------------------ */
  opening: {
    tapHint: 'Tap the wax seal to open',
  },

  /* --------------------------------------------------------------------------
   * 5. CELEBRATIONS (4 Events)
   * ------------------------------------------------------------------------ */
  events: [
    {
      id: 'mehendi',
      name: 'MEHENDI',
      subtitle: 'Botanical Courtyard & Henna',
      date: 'Thursday, 1 April 2027',
      time: 'Time to be announced',
      venue: 'Home Residence',
      venueAddress: '44 AMRUT, Ravindra Nagar, near Swami Samarth Kendra, Jalgaon',
      dressCode: 'Shades of sage green, pistachio & floral pastels',
      description:
        'An afternoon amidst lush greens, intricate henna artistry, folk melodies, and joyful conversations.',
      palette: 'mehendi',
    },
    {
      id: 'haldi',
      name: 'HALDI',
      subtitle: 'Sunlit Blessings & Marigolds',
      date: 'Friday, 2 April 2027',
      time: 'Time to be announced',
      venue: 'Hotel Crazy Home',
      venueAddress: 'Ganpati Nagar, near Akashwani Chowk, N.H. No. 6, Jalgaon - 425001',
      dressCode: 'Shades of turmeric yellow, ivory & floral prints',
      description:
        'A joyful morning ritual of sacred turmeric, rose petals, and warm laughter as family and friends bless the couple.',
      palette: 'haldi',
    },
    {
      id: 'sangeet',
      name: 'SANGEET',
      subtitle: 'An Evening of Music & Dance',
      date: 'Friday, 2 April 2027',
      time: 'Time to be announced',
      venue: 'Hotel Crazy Home',
      venueAddress: 'Ganpati Nagar, near Akashwani Chowk, N.H. No. 6, Jalgaon - 425001',
      dressCode: 'Champagne gold, crimson & festive Indian couture',
      description:
        'Under a canopy of warm lights—family performances, dhol beats, and celebration long into the night.',
      palette: 'sangeet',
    },
    {
      id: 'wedding-ceremony',
      name: 'PHERE',
      subtitle: 'The Sacred Vows & Wedding',
      date: 'Saturday, 3 April 2027',
      time: 'Time to be announced',
      venue: 'Hotel Crazy Home',
      venueAddress: 'Ganpati Nagar, near Akashwani Chowk, N.H. No. 6, Jalgaon - 425001',
      dressCode: 'Traditional Indian formal in crimson, ivory & gold',
      description:
        'Beneath a floral mandap, surrounded by loved ones, we take the seven sacred vows to begin our forever.',
      palette: 'ceremony',
    },
  ] as WeddingEvent[],

  /* --------------------------------------------------------------------------
   * 6. VENUE & GOOGLE MAPS
   * ------------------------------------------------------------------------ */
  venue: {
    eyebrow: 'find your way to',
    heading: 'THE VENUE',
    name: 'Hotel Crazy Home',
    addressLine1: 'Ganpati Nagar, near Akashwani Chowk',
    addressLine2: 'N.H. No. 6, Jalgaon - 425001',
    mehendiNote:
      'Mehendi (1 April) will be hosted at: 44 AMRUT, Ravindra Nagar, near Swami Samarth Kendra, Jalgaon',
    mapEmbedUrl: 'https://maps.google.com/maps?q=20.9963617,75.5640059&z=16&output=embed',
    directionsUrl:
      'https://www.google.com/maps/place/Hotel+Crazy+home+And+Resort/@20.9963617,75.5640059,649m/data=!3m2!1e3!4b1!4m9!3m8!1s0x3bd90fad4e940a6f:0x6326c8da813bdc9d!5m2!4m1!1i2!8m2!3d20.9963617!4d75.5640059!16s%2Fg%2F11cn94pnl_!5m1!1e1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  },

  /* --------------------------------------------------------------------------
   * 7. DRESS CODE CAROUSEL (Matches the interactive outfit rack section)
   * ------------------------------------------------------------------------ */
  dressCodes: [
    {
      id: 'dc-mehendi',
      eventName: 'MEHENDI',
      attireTitle: 'Breezy botanicals in sage, blush & ivory',
      note: 'Light lehengas, anarkalis & pastel kurtas',
      swatches: ['#8FA584', '#F3D6D0', '#FAF6F5'],
      palette: 'mehendi',
    },
    {
      id: 'dc-haldi',
      eventName: 'HALDI',
      attireTitle: 'Sun-kissed yellows, marigold & white',
      note: 'Comfortable cottons, floral sarees & yellow kurtas',
      swatches: ['#F2C14E', '#E89B2D', '#FFFFFF'],
      palette: 'haldi',
    },
    {
      id: 'dc-sangeet',
      eventName: 'SANGEET',
      attireTitle: 'Festive glamour with a touch of gold',
      note: 'Cocktail lehengas, Indo-western & embroidered sherwanis',
      swatches: ['#1F2A44', '#D4AF63', '#9A1B3A'],
      palette: 'sangeet',
    },
    {
      id: 'dc-phere',
      eventName: 'PHERE & WEDDING',
      attireTitle: 'Royal crimson, ivory & heritage gold',
      note: 'Traditional silk sarees, banarasi & classic bandhgalas',
      swatches: ['#9A1B3A', '#D4AF63', '#FAF6F5'],
      palette: 'ceremony',
    },
  ] as DressCodeItem[],

  /* --------------------------------------------------------------------------
   * 8. CLOSING MESSAGE
   * ------------------------------------------------------------------------ */
  closing: {
    message:
      'With hearts full of love and joy, we cannot wait to celebrate this beautiful beginning with you.',
    signOff: 'Warmly,',
  },
} as const;
