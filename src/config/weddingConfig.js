/**
 * Saniya & Sufiyan — Central Wedding Configuration
 * -------------------------------------------------
 * Edit ALL names, dates, timings, venues, photos, WhatsApp number,
 * background nasheed audio, travel notes, and FAQs from this single file.
 *
 * Leave any optional photo `src` as "" (empty string) to display the
 * royal gold-bordered placeholder frame until your real photo is ready.
 *
 * Tip: Place your real images inside `public/photos/` and set `src` to
 * "./photos/bride.jpg", "./photos/groom.jpg", etc.
 * Place your optional nasheed audio inside `public/audio/nasheed.mp3`.
 */

export const weddingConfig = {
  couple: {
    bride: {
      firstName: 'Saniya',
      fullName: 'Saniya',
      role: 'The Bride',
      parentLine: 'Daughter of Mrs. & Mr. Saleem Khan',
      bio: 'With the blessings of Allah and the warmth of our loved ones, we joyfully welcome you to celebrate the beginning of a blessed new chapter.',
      photo: {
        src: './photos/saniya.jpg',
        alt: 'Bride Saniya',
        label: 'Bride Portrait — Saniya',
        hint: 'Add your photo at public/photos/saniya.jpg',
      },
    },
    groom: {
      firstName: 'Sufiyan',
      fullName: 'Sufiyan',
      role: 'The Groom',
      parentLine: 'Son of Mrs. & Mrs. Mohammad Toufiq',
      bio: 'Guided by faith, gratitude, and love, we humbly request your duas and presence as two hearts unite in Nikah.',
      photo: {
        src: './photos/sufiyan.jpg',
        alt: 'Groom Sufiyan',
        label: 'Groom Portrait — Sufiyan',
        hint: 'Add your photo at public/photos/sufiyan.jpg',
      },
    },
    togetherPhoto: {
      src: './photos/couple.jpg',
      alt: 'Saniya and Sufiyan together',
      label: 'Couple Portrait — Saniya & Sufiyan',
      hint: 'Add your photo at public/photos/couple.jpg',
    },
    monogram: 'S & S',
    sealInitials: 'SS',
    hashtag: '#SaniyaWedsSufiyan',
    displayDateRange: '16 – 17 January 2027',
    locationTag: 'Davangere',
  },

  family: {
    title: 'With Love From',
    name: 'MK Family',
    message:
      'With hearts full of gratitude to Almighty Allah (SWT), the MK Family cordially invites you and your loved ones to grace the auspicious wedding celebrations of Saniya & Sufiyan with your presence, blessings, and prayers.',
    photo: {
      src: './photos/mk-family.jpg',
      alt: 'MK Family portrait',
      label: 'Family Photograph — MK Family',
      hint: 'Add your photo at public/photos/mk-family.jpg',
    },
  },

  quranVerse: {
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    bismillahTranslation: 'In the name of Allah, the Most Gracious, the Most Merciful',
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنْفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    english: '“And He placed between you affection and mercy.”',
    reference: 'Surah Ar-Rum (30:21)',
  },

  // Countdown targets the Nikah date (midnight IST unless you set an exact time below)
  countdown: {
    targetIso: '2027-01-16T00:00:00+05:30',
    label: 'Counting down to the Nikah',
    dateHeadline: {
      dayName: 'SATURDAY',
      dayNumber: '16',
      month: 'January',
      year: '2027',
      subline: 'Nikah Ceremony · Raziya Shaadi Mahal, Kerebilchi',
    },
  },

  events: [
    {
      id: 'nikah',
      dayLabel: 'DAY 1',
      title: 'Nikah Ceremony',
      arabicTag: 'النكاح',
      dateDisplay: '16 January 2027',
      weekday: 'Saturday',
      shortDate: 'Sat · 16 Jan 2027',
      time: '12:00 PM',
      venueName: 'Raziya Shaadi Mahal',
      venueArea: 'Kerebilchi, Davangere',
      fullAddress: 'Raziya Shaadi Mahal, Kerebilchi, Davangere, Karnataka',
      note: 'Join us for the sacred Nikah ceremony and offer your heartfelt duas for Saniya & Sufiyan.',
      attireLabel: 'Modest / Traditional Festive',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Raziya+Shaadi+Mahal+Kerebilchi+Davangere',
      calendarStart: '20270116',
      calendarEnd: '20270117',
      routeOriginLabel: 'Davangere Town',
    },
    {
      id: 'walima',
      dayLabel: 'DAY 2',
      title: 'Grand Reception / Walima',
      arabicTag: 'الوليمة',
      dateDisplay: '17 January 2027',
      weekday: 'Sunday',
      shortDate: 'Sun · 17 Jan 2027',
      time: '7:00 PM',
      venueName: 'Near Petrol Bunk, Hosur',
      venueArea: 'Davangere',
      fullAddress: 'Near Petrol Bunk, Hosur, Davangere, Karnataka',
      note: 'An evening of warmth, celebration, and togetherness as we host the Grand Reception & Walima.',
      attireLabel: 'Festive / Formal Attire',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Petrol+Bunk+Hosur+Davangere',
      calendarStart: '20270117',
      calendarEnd: '20270118',
      routeOriginLabel: 'Davangere Town',
    },
  ],

  // Add or reorder photo placeholders / real photos for the gallery & 3D arch carousel
  gallery: [
    {
      id: 'bride-main',
      category: 'Bride',
      title: 'Saniya',
      caption: 'The Bride',
      src: './photos/saniya.jpg',
      placeholderLabel: 'Bride — Saniya',
      placeholderHint: 'public/photos/saniya.jpg',
    },
    {
      id: 'couple-main',
      category: 'Couple',
      title: 'Saniya & Sufiyan',
      caption: 'Written in destiny',
      src: './photos/couple.jpg',
      placeholderLabel: 'Couple Together',
      placeholderHint: 'public/photos/couple.jpg',
    },
    {
      id: 'groom-main',
      category: 'Groom',
      title: 'Sufiyan',
      caption: 'The Groom',
      src: './photos/sufiyan.jpg',
      placeholderLabel: 'Groom — Sufiyan',
      placeholderHint: 'public/photos/sufiyan.jpg',
    },
    {
      id: 'couple-portrait-2',
      category: 'Couple',
      title: 'Together Forever',
      caption: 'Blessed by Allah',
      src: './photos/couple-2.jpg',
      placeholderLabel: 'Couple Moment',
      placeholderHint: 'public/photos/couple-2.jpg',
    },
    {
      id: 'family-main',
      category: 'Family',
      title: 'MK Family',
      caption: 'With love and duas',
      src: './photos/mk-family.jpg',
      placeholderLabel: 'Family Photograph — MK Family',
      placeholderHint: 'public/photos/mk-family.jpg',
    },
    {
      id: 'family-2',
      category: 'Family',
      title: 'Cherished Moments',
      caption: 'Our loved ones',
      src: './photos/family-2.jpg',
      placeholderLabel: 'Family Celebration Photo',
      placeholderHint: 'public/photos/family-2.jpg',
    },
  ],

  travelInfo: [
    {
      icon: 'car',
      title: 'Getting There',
      text: 'Both venues are located in the Davangere district (Kerebilchi for Nikah and Hosur for Walima). Exact landmark & route notes can be updated here.',
    },
    {
      icon: 'home',
      title: 'Accommodation',
      text: 'Guest stay and hotel details for outstation relatives and friends will be shared soon. Placeholder — update with preferred stays near Davangere.',
    },
    {
      icon: 'clock',
      title: 'On the Day',
      text: 'Exact ceremony and dinner timings will be updated shortly. Kindly check back or contact the MK Family for assistance.',
    },
  ],

  faqs: [
    {
      question: 'When will the exact timings be announced?',
      answer:
        'Exact timings for the Nikah on 16 January 2027 and the Grand Reception / Walima on 17 January 2027 will be updated here once finalized by the MK Family.',
    },
    {
      question: 'Is parking available at the venues?',
      answer:
        'Parking details for Raziya Shaadi Mahal (Kerebilchi) and the Hosur Walima venue will be updated soon. Please reach out to the family contact for guidance.',
    },
    {
      question: 'How should I confirm my attendance?',
      answer:
        'You can confirm using the RSVP form below, which prepares a ready-to-send WhatsApp message directly to the configured family contact number.',
    },
    {
      question: 'Where can I send wishes and prayers?',
      answer:
        'Your sincere duas for Saniya & Sufiyan are the most precious gift. You may also include a personal blessing note inside the WhatsApp RSVP message.',
    },
  ],

  contact: {
    // Enter digits only with country code, e.g. "9198XXXXXXXX"
    // Leave empty until ready — the UI will cleanly notify guests and let them copy or share their RSVP message.
    whatsappNumber: '',
    contactDisplayLabel: 'Contact number to be added in weddingConfig.js',
    rsvpDeadline: 'Kindly respond at your earliest convenience',
  },

  audio: {
    // Drop your own nasheed or soft instrumental MP3 into `public/audio/nasheed.mp3`
    // and set `src: './audio/nasheed.mp3'`
    src: './audio/nasheed.mp3',
    title: 'Wedding Nasheed',
    hint: 'Add your audio file at public/audio/nasheed.mp3 and set audio.src in src/config/weddingConfig.js',
  },

  closing: {
    eyebrow: 'DUA & GRATITUDE',
    heading: 'Barakallahu Lakuma',
    subText:
      'May Allah bless Saniya & Sufiyan, shower His blessings upon them, and unite them in goodness, affection, and mercy.',
    signOff: 'With love from MK Family',
    credit: 'Created with love by Noor Fathima ♡',
  },
};