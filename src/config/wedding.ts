
export interface WeddingPhoto {
  id: string
  src: string
  thumb: string
  alt: string
  category?: string
}

export interface WeddingEvent {
  id: number
  name: string
  icon: string
  date: string
  time: string
  location: string
  address: string
  description: string
}

export interface WeddingConfig {
  groom: {
    name: string
    shortName: string
    father: string
    mother: string
  }
  bride: {
    name: string
    shortName: string
    father: string
    mother: string
  }
  weddingDateTime: string
  weddingDate: string
  weddingDay: string
  weddingTime: string
  receptionDateTime: string
  receptionDate: string
  receptionDay: string
  receptionTime: string
  venue: {
    name: string
    address: string
    image: string
    googleMapsUrl: string
  }
  message: string
  invitationUrl: string
  slug: string
  events: WeddingEvent[]
  gallery: WeddingPhoto[]
  photos: {
    groom: string
    bride: string
    couple: string
  }
  musicUrl: string
  musicTitle: string
  contactNumber: string
  theme: {
    primary: string
    secondary: string
    background: string
    text: string
    accent: string
  }
  seo: {
    title: string
    description: string
    ogImage: string
  }
}

export const weddingConfig: WeddingConfig = {
  groom: {
    name: 'Minhazul Amin Antor',
    shortName: 'Antor',
    father: 'Rashedul Amin',
    mother: 'Shahnaz Begum',
  },
  bride: {
    name: 'Nusrat Islam Nuri',
    shortName: 'Nuri',
    father: 'Nurul Islam',
    mother: 'Moni Islam',
  },
  weddingDateTime: '2027-01-04T13:00:00+06:00',
  weddingDate: 'Monday, 4 January 2027',
  weddingDay: 'Monday',
  weddingTime: '1:00 PM',
  receptionDateTime: '2027-01-05T13:00:00+06:00',
  receptionDate: 'Tuesday, 5 January 2027',
  receptionDay: 'Tuesday',
  receptionTime: '1:00 PM',
  venue: {
    name: 'Wedding & Reception Venues',
    address: 'Wedding: Telinagar, Brahmanbaria Sadar, Brahmanbaria. Reception: Mohonpur, Brahmanbaria Sadar, Brahmanbaria.',
    image: '',
    googleMapsUrl: '',
  },
  message: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nIn the name of Allah, the Most Gracious, the Most Merciful. With the blessings of our families and the grace of Almighty Allah, we joyfully invite you to join us as we begin this beautiful journey together. Your presence and duas will make our special occasions even more meaningful. We look forward to celebrating with you.',
  invitationUrl: '',
  slug: 'minhazul-antor-and-nusrat-nuri',
  events: [
    {
      id: 1,
      name: 'Wedding Ceremony',
      icon: '🕌',
      date: 'Monday, 4 January 2027',
      time: '1:00 PM',
      location: 'Tripara, Telinagar',
      address: 'Brahmanbaria Sadar, Brahmanbaria',
      description: 'Please join us and bless the couple with your duas.',
    },
    {
      id: 2,
      name: 'Wedding Reception',
      icon: '✨',
      date: 'Tuesday, 5 January 2027',
      time: '1:00 PM',
      location: 'Moddhopara, Mohonpur',
      address: 'Brahmanbaria Sadar, Brahmanbaria',
      description: 'We would be honoured by your presence at our reception.',
    },
  ],
  gallery: [],
  photos: {
    groom: '',
    bride: '',
    couple: '',
  },
  musicUrl: '',
  musicTitle: 'Wedding Invitation',
  contactNumber: '01402274487',
  theme: {
    primary: '#D4AF37',
    secondary: '#9A7626',
    background: '#062F26',
    text: '#F8F1DF',
    accent: '#C8A85A',
  },
  seo: {
    title: 'Antor & Nuri | Islamic Wedding Invitation',
    description: 'You are warmly invited to the wedding and reception of Minhazul Amin Antor and Nusrat Islam Nuri.',
    ogImage: '',
  },
}
