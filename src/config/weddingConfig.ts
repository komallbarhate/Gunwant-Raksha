/**
 * ============================================================================
 * CENTRAL WEDDING CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to customize names, dates, photos, story milestones,
 * event details, venue, gallery images, RSVP backend, and WhatsApp sharing.
 * No section components need to be modified.
 *
 * PHOTO GUIDE:
 * Place your photos in `/public/images/` and update the paths below.
 * Current `.svg` files in `/public/images/` are bespoke editorial placeholders.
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

export interface StoryMilestone {
  id: string;
  heading: string;
  date?: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  aspect: 'portrait' | 'landscape';
  caption: string;
}

export type RsvpProvider = 'none' | 'webhook' | 'google-sheets' | 'firebase';

export const weddingConfig = {
  /* --------------------------------------------------------------------------
   * 1. COUPLE DETAILS (Edit names, monogram, intro & portrait photo paths)
   * ------------------------------------------------------------------------ */
  couple: {
    partnerOne: {
      firstName: '[Partner One]',
      fullName: '[Partner One Full Name]',
      parentsLine: '[Parents / Family Details — Optional]',
      roleLabel: 'Bride / Groom',
      portraitSrc: '/images/partner-1.svg',
      portraitAlt: 'Portrait placeholder for Partner One',
    },
    partnerTwo: {
      firstName: '[Partner Two]',
      fullName: '[Partner Two Full Name]',
      parentsLine: '[Parents / Family Details — Optional]',
      roleLabel: 'Groom / Bride',
      portraitSrc: '/images/partner-2.svg',
      portraitAlt: 'Portrait placeholder for Partner Two',
    },
    monogram: 'A & B', // Update with your initials, e.g. "R & A"
    tagline: 'Together with our families, we joyfully invite you to celebrate our union.',
    introMessage:
      'Placeholder introduction message: Replace this note with a warm welcome to your family and friends—sharing your gratitude as two families come together in celebration.',
  },

  /* --------------------------------------------------------------------------
   * 2. DATES & COUNTDOWN TARGET
   * ------------------------------------------------------------------------ */
  dates: {
    celebrationRange: '26–27 March 2027',
    /**
     * ISO-8601 date string for the live countdown timer.
     * Currently set to 27 March 2027 at 11:00 AM IST (+05:30).
     */
    countdownTarget: '2027-03-27T11:00:00+05:30',
    countdownLine: 'Every moment brings us closer to forever.',
    rsvpDeadline: 'To be announced',
  },

  /* --------------------------------------------------------------------------
   * 3. OPENING INVITATION SCREEN
   * ------------------------------------------------------------------------ */
  opening: {
    shubhHeader: 'With the blessings of our families',
    invitationTitle: 'Wedding Invitation',
    openButtonLabel: 'Open Invitation',
    tapHint: 'Tap to unveil the celebration',
  },

  /* --------------------------------------------------------------------------
   * 4. OUR STORY (3 Editable Milestones — Placeholder Text Only)
   * ------------------------------------------------------------------------ */
  story: {
    eyebrow: 'Our Story',
    heading: 'Three chapters, one journey',
    milestones: [
      {
        id: 'the-beginning',
        heading: 'The Beginning',
        date: 'Date to be added',
        description:
          'Placeholder milestone: Share how your paths first crossed—a quiet coffee, an introduction through family, or a serendipitous conversation.',
      },
      {
        id: 'a-special-moment',
        heading: 'A Special Moment',
        date: 'Date to be added',
        description:
          'Placeholder milestone: Add a cherished memory, a shared adventure, or the moment you knew this chapter was meant to last.',
      },
      {
        id: 'forever-starts-here',
        heading: 'Forever Starts Here',
        date: '26–27 March 2027',
        description:
          'Placeholder milestone: A few words about stepping into this new life together surrounded by the love and blessings of everyone dear to you.',
      },
    ] as StoryMilestone[],
  },

  /* --------------------------------------------------------------------------
   * 5. CELEBRATIONS (4 Events — Per-event dates remain "To be announced")
   * ------------------------------------------------------------------------ */
  events: [
    {
      id: 'haldi',
      name: 'Haldi',
      subtitle: 'Sunlit Blessings & Marigolds',
      date: 'To be announced',
      time: 'To be announced',
      venue: 'Venue to be announced',
      venueAddress: 'Address to be announced',
      dressCode: 'Shades of turmeric yellow, ivory & floral prints',
      description:
        'A joyful morning ritual of sacred turmeric, rose petals, and warm laughter as family and friends bless the couple.',
      palette: 'haldi',
    },
    {
      id: 'mehendi',
      name: 'Mehendi',
      subtitle: 'Botanical Courtyard & Henna',
      date: 'To be announced',
      time: 'To be announced',
      venue: 'Venue to be announced',
      venueAddress: 'Address to be announced',
      dressCode: 'Sage green, pistachio, or pastel botanicals',
      description:
        'An afternoon amidst lush greens, intricate henna artistry, folk melodies, and unhurried conversations.',
      palette: 'mehendi',
    },
    {
      id: 'sangeet',
      name: 'Sangeet',
      subtitle: 'An Evening of Music & Dance',
      date: 'To be announced',
      time: 'To be announced',
      venue: 'Venue to be announced',
      venueAddress: 'Address to be announced',
      dressCode: 'Champagne gold, muted blush & festive Indian couture',
      description:
        'Under a canopy of warm lights—choreographed family performances, dhol beats, and celebration long into the night.',
      palette: 'sangeet',
    },
    {
      id: 'wedding-ceremony',
      name: 'Wedding Ceremony',
      subtitle: 'The Sacred Vows & Pheras',
      date: 'To be announced',
      time: 'To be announced',
      venue: 'Venue to be announced',
      venueAddress: 'Address to be announced',
      dressCode: 'Traditional Indian formal in ivory, gold & heritage hues',
      description:
        'Beneath a floral mandap, surrounded by loved ones, we take the seven sacred vows to begin our forever.',
      palette: 'ceremony',
    },
  ] as WeddingEvent[],

  /* --------------------------------------------------------------------------
   * 6. GALLERY (8–12 Placeholders in /public/images/ — Trivial to swap)
   * ------------------------------------------------------------------------ */
  gallery: [
    {
      id: 'gal-1',
      src: '/images/gallery-01.svg',
      alt: 'Couple portrait placeholder 1',
      aspect: 'portrait',
      caption: 'Portrait Moment 01 — Replace with your photo',
    },
    {
      id: 'gal-2',
      src: '/images/gallery-02.svg',
      alt: 'Couple landscape placeholder 2',
      aspect: 'landscape',
      caption: 'Editorial Frame 02 — Replace with your photo',
    },
    {
      id: 'gal-3',
      src: '/images/gallery-03.svg',
      alt: 'Couple portrait placeholder 3',
      aspect: 'portrait',
      caption: 'Portrait Moment 03 — Replace with your photo',
    },
    {
      id: 'gal-4',
      src: '/images/gallery-04.svg',
      alt: 'Couple landscape placeholder 4',
      aspect: 'landscape',
      caption: 'Editorial Frame 04 — Replace with your photo',
    },
    {
      id: 'gal-5',
      src: '/images/gallery-05.svg',
      alt: 'Couple portrait placeholder 5',
      aspect: 'portrait',
      caption: 'Portrait Moment 05 — Replace with your photo',
    },
    {
      id: 'gal-6',
      src: '/images/gallery-06.svg',
      alt: 'Couple portrait placeholder 6',
      aspect: 'portrait',
      caption: 'Portrait Moment 06 — Replace with your photo',
    },
    {
      id: 'gal-7',
      src: '/images/gallery-07.svg',
      alt: 'Couple landscape placeholder 7',
      aspect: 'landscape',
      caption: 'Editorial Frame 07 — Replace with your photo',
    },
    {
      id: 'gal-8',
      src: '/images/gallery-08.svg',
      alt: 'Couple portrait placeholder 8',
      aspect: 'portrait',
      caption: 'Portrait Moment 08 — Replace with your photo',
    },
    {
      id: 'gal-9',
      src: '/images/gallery-09.svg',
      alt: 'Couple landscape placeholder 9',
      aspect: 'landscape',
      caption: 'Editorial Frame 09 — Replace with your photo',
    },
    {
      id: 'gal-10',
      src: '/images/gallery-10.svg',
      alt: 'Couple portrait placeholder 10',
      aspect: 'portrait',
      caption: 'Portrait Moment 10 — Replace with your photo',
    },
  ] as GalleryItem[],

  /* --------------------------------------------------------------------------
   * 7. VENUE (No invented venue — clearly marked placeholders)
   * ------------------------------------------------------------------------ */
  venue: {
    eyebrow: 'The Venue',
    name: 'Venue Name to be Announced',
    addressLine1: 'Street & Estate Address to be Announced',
    addressLine2: 'City, State, PIN Code to be Announced',
    arrivalNote: 'Hospitality, check-in, and shuttle details will be updated here once finalized.',
    /**
     * Optional Google Maps Embed URL (e.g. "https://www.google.com/maps/embed?pb=...")
     * Leave empty ("") to display the bespoke venue map placeholder frame.
     */
    mapEmbedUrl: '',
    /**
     * Google Maps Directions link (e.g. "https://maps.google.com/?q=...")
     * Leave empty ("") while venue is TBD.
     */
    directionsUrl: '',
  },

  /* --------------------------------------------------------------------------
   * 8. RSVP SERVICE SETTINGS
   * ------------------------------------------------------------------------ */
  rsvp: {
    /**
     * Set provider to:
     * - 'none'          -> Honest "not yet configured" notice (no fake saves)
     * - 'google-sheets' -> POST JSON to a Google Apps Script Web App URL
     * - 'firebase'      -> POST JSON to Firebase Realtime DB / Cloud Function URL
     * - 'webhook'       -> POST JSON to Formspree / Make / custom REST endpoint
     */
    provider: 'none' as RsvpProvider,
    endpointUrl: '',
    maxGuests: 6,
    note: 'Kindly confirm your presence once dates and venue details are shared.',
  },

  /* --------------------------------------------------------------------------
   * 9. CLOSING & WHATSAPP SHARE
   * ------------------------------------------------------------------------ */
  closing: {
    message:
      'With hearts full of love and joy, we cannot wait to celebrate this beautiful beginning with you.',
    signOff: 'Warmly,',
  },

  share: {
    whatsappText:
      'You are warmly invited to our wedding celebrations on 26–27 March 2027! View our invitation:',
  },
} as const;
