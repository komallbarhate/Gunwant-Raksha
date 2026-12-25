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
      firstName: 'Gunwant',
      fullName: 'Gunwant Narkhede',
      parentsLine: 'Son of Shri Mahesh Narkhede',
      roleLabel: 'Groom',
      portraitSrc: 'images/partner-1.svg',
      portraitAlt: 'Portrait of Gunwant Narkhede',
    },
    partnerTwo: {
      firstName: 'Raksha',
      fullName: 'Raksha Barhate',
      parentsLine: 'Daughter of Shri Pankaj Barhate',
      roleLabel: 'Bride',
      portraitSrc: 'images/partner-2.svg',
      portraitAlt: 'Portrait of Raksha Barhate',
    },
    monogram: 'G & R',
    tagline: 'Together with our families, we joyfully invite you to celebrate our union.',
    introMessage:
      'With the blessings of our families, we warmly invite you to join us in Jalgaon as we celebrate our love, laughter, and the beginning of forever.',
  },

  /* --------------------------------------------------------------------------
   * 2. DATES & COUNTDOWN TARGET
   * ------------------------------------------------------------------------ */
  dates: {
    celebrationRange: '1–3 April 2027',
    countdownLabel: 'Counting Down To 3 April 2027',
    /**
     * ISO-8601 date string for the live countdown timer.
     * Set to 3 April 2027 at 11:00 AM IST (+05:30).
     */
    countdownTarget: '2027-04-03T11:00:00+05:30',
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
        date: '3 April 2027',
        description:
          'Placeholder milestone: A few words about stepping into this new life together surrounded by the love and blessings of everyone dear to you.',
      },
    ] as StoryMilestone[],
  },

  /* --------------------------------------------------------------------------
   * 5. CELEBRATIONS (4 Events)
   * ------------------------------------------------------------------------ */
  events: [
    {
      id: 'mehendi',
      name: 'Mehendi',
      subtitle: 'Botanical Courtyard & Henna',
      date: '1 April 2027',
      time: 'To be announced',
      venue: 'Home Residence',
      venueAddress: '44 AMRUT, Ravindra Nagar, near Swami Samarth Kendra, Jalgaon',
      dressCode: 'Sage green, pistachio, or pastel botanicals',
      description:
        'An afternoon amidst lush greens, intricate henna artistry, folk melodies, and unhurried conversations.',
      palette: 'mehendi',
    },
    {
      id: 'haldi',
      name: 'Haldi',
      subtitle: 'Sunlit Blessings & Marigolds',
      date: '2 April 2027',
      time: 'To be announced',
      venue: 'Hotel Crazy Home',
      venueAddress: 'Ganpati Nagar, near Akashwani Chowk, N.H. No. 6, Jalgaon - 425001',
      dressCode: 'Shades of turmeric yellow, ivory & floral prints',
      description:
        'A joyful morning ritual of sacred turmeric, rose petals, and warm laughter as family and friends bless the couple.',
      palette: 'haldi',
    },
    {
      id: 'sangeet',
      name: 'Sangeet',
      subtitle: 'An Evening of Music & Dance',
      date: '2 April 2027',
      time: 'To be announced',
      venue: 'Hotel Crazy Home',
      venueAddress: 'Ganpati Nagar, near Akashwani Chowk, N.H. No. 6, Jalgaon - 425001',
      dressCode: 'Champagne gold, muted blush & festive Indian couture',
      description:
        'Under a canopy of warm lights—choreographed family performances, dhol beats, and celebration long into the night.',
      palette: 'sangeet',
    },
    {
      id: 'wedding-ceremony',
      name: 'Wedding Ceremony',
      subtitle: 'The Sacred Vows & Pheras',
      date: '3 April 2027',
      time: 'To be announced',
      venue: 'Hotel Crazy Home',
      venueAddress: 'Ganpati Nagar, near Akashwani Chowk, N.H. No. 6, Jalgaon - 425001',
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
      src: 'images/gallery-01.svg',
      alt: 'Couple portrait placeholder 1',
      aspect: 'portrait',
      caption: 'Portrait Moment 01 — Replace with your photo',
    },
    {
      id: 'gal-2',
      src: 'images/gallery-02.svg',
      alt: 'Couple landscape placeholder 2',
      aspect: 'landscape',
      caption: 'Editorial Frame 02 — Replace with your photo',
    },
    {
      id: 'gal-3',
      src: 'images/gallery-03.svg',
      alt: 'Couple portrait placeholder 3',
      aspect: 'portrait',
      caption: 'Portrait Moment 03 — Replace with your photo',
    },
    {
      id: 'gal-4',
      src: 'images/gallery-04.svg',
      alt: 'Couple landscape placeholder 4',
      aspect: 'landscape',
      caption: 'Editorial Frame 04 — Replace with your photo',
    },
    {
      id: 'gal-5',
      src: 'images/gallery-05.svg',
      alt: 'Couple portrait placeholder 5',
      aspect: 'portrait',
      caption: 'Portrait Moment 05 — Replace with your photo',
    },
    {
      id: 'gal-6',
      src: 'images/gallery-06.svg',
      alt: 'Couple portrait placeholder 6',
      aspect: 'portrait',
      caption: 'Portrait Moment 06 — Replace with your photo',
    },
    {
      id: 'gal-7',
      src: 'images/gallery-07.svg',
      alt: 'Couple landscape placeholder 7',
      aspect: 'landscape',
      caption: 'Editorial Frame 07 — Replace with your photo',
    },
    {
      id: 'gal-8',
      src: 'images/gallery-08.svg',
      alt: 'Couple portrait placeholder 8',
      aspect: 'portrait',
      caption: 'Portrait Moment 08 — Replace with your photo',
    },
    {
      id: 'gal-9',
      src: 'images/gallery-09.svg',
      alt: 'Couple landscape placeholder 9',
      aspect: 'landscape',
      caption: 'Editorial Frame 09 — Replace with your photo',
    },
    {
      id: 'gal-10',
      src: 'images/gallery-10.svg',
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
    name: 'Hotel Crazy Home',
    addressLine1: 'Ganpati Nagar, near Akashwani Chowk',
    addressLine2: 'N.H. No. 6, Jalgaon - 425001',
    arrivalNote:
      'Venue for Haldi, Sangeet & Wedding Ceremony. Mehendi will be hosted at 44 AMRUT, Ravindra Nagar, near Swami Samarth Kendra, Jalgaon.',
    mapEmbedUrl: 'https://maps.google.com/maps?q=20.9963617,75.5640059&z=16&output=embed',
    directionsUrl:
      'https://www.google.com/maps/place/Hotel+Crazy+home+And+Resort/@20.9963617,75.5640059,649m/data=!3m2!1e3!4b1!4m9!3m8!1s0x3bd90fad4e940a6f:0x6326c8da813bdc9d!5m2!4m1!1i2!8m2!3d20.9963617!4d75.5640059!16s%2Fg%2F11cn94pnl_!5m1!1e1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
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
      'You are warmly invited to the wedding celebrations of Gunwant & Raksha on 1–3 April 2027! View our invitation:',
  },
} as const;
