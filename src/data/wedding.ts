export interface WeddingEvent {
  id: string;
  order: string;
  title: string;
  subtitle: string;
  dayLabel: string;
  dateDisplay: string;
  timeDisplay: string;
  dressCode: string;
  dressCodeSwatch: string;
  dressCodeTextColor: string;
  description: string;
  venueName: string;
  venueAddress: string;
  startIso: string;
  endIso: string;
}

export const ASSETS = {
  templeGateBackdrop: '/src/assets/images/temple_gate_backdrop_1798312984544.jpg',
  templeGateDoors: '/src/assets/images/temple_gate_doors_1798312986440.jpg',
  shivParvatiKashi: '/src/assets/images/shiv_parvati_kashi_1798312985826.jpg',
  ganeshLotusEmblem: '/src/assets/images/ganesh_lotus_emblem_1798312985947.jpg',
  weddingPalaceCourtyard: '/src/assets/images/wedding_palace_courtyard_1798312986757.jpg',
} as const;

export const WEDDING_DATA = {
  invocation: '|| Shri Ganeshaya Namah ||',
  occasionTitle: 'Shubh Vivah',
  weddingDateIso: '2027-02-02T17:00:00+05:30',
  weddingDateDisplay: '2 February 2027',
  weddingDayDisplay: 'Tuesday',
  weddingTimeDisplay: '5:00 PM onwards',
  music: {
    url: 'https://www.youtube.com/watch?v=M-dsSdYJ-cw',
    videoId: 'M-dsSdYJ-cw',
    startSeconds: 62,
    label: 'Wedding Theme',
  },
  bride: {
    firstName: 'Shrestha',
    fullName: 'Shrestha Gangwar',
    role: 'The Bride',
    relation: 'Daughter of',
    father: 'Mr. Sanjeet Kumar Gangwar',
    mother: 'Mrs. Beena Gangwar',
    familyName: 'Gangwar Family',
  },
  groom: {
    firstName: 'Harsh',
    fullName: 'Harsh Gangwar',
    role: 'The Groom',
    relation: 'Son of',
    father: 'Mr. Sanjeev Kumar Gangwar',
    mother: 'Mrs. Babita Gangwar',
    familyName: 'Gangwar Family',
  },
  venue: {
    name: 'Mangalam Palace',
    addressLine1: 'Farrukhabad Bye Pass Rd, near HP Petrol pump',
    addressLine2: 'Kaimganj, Uttar Pradesh 209502',
    fullAddress:
      'Mangalam Palace, Farrukhabad Bye Pass Rd, near HP Petrol pump, Kaimganj, Uttar Pradesh 209502',
    mapsUrl: 'https://maps.app.goo.gl/s3yE1dXjViCB7tzN7',
    landmark: 'Near HP Petrol pump, Farrukhabad Bye Pass Rd',
  },
  events: [
    {
      id: 'haldi',
      order: '01',
      title: 'Haldi Ceremony',
      subtitle: 'Auspicious Morning Celebration',
      dayLabel: 'Monday',
      dateDisplay: '1 February 2027',
      timeDisplay: '11:00 AM onwards',
      dressCode: 'Pink',
      dressCodeSwatch: '#C95B7B',
      dressCodeTextColor: '#8F2D4B',
      description:
        'A joyful morning of marigold petals, turmeric blessings, laughter, and traditional music as the celebrations begin.',
      venueName: 'Mangalam Palace',
      venueAddress: 'Farrukhabad Bye Pass Rd, near HP Petrol pump, Kaimganj, Uttar Pradesh 209502',
      startIso: '2027-02-01T11:00:00+05:30',
      endIso: '2027-02-01T15:00:00+05:30',
    },
    {
      id: 'wedding',
      order: '02',
      title: 'Wedding Ceremony',
      subtitle: 'Shubh Vivah & Pheras',
      dayLabel: 'Tuesday',
      dateDisplay: '2 February 2027',
      timeDisplay: '5:00 PM onwards',
      dressCode: 'Ethnic Traditional',
      dressCodeSwatch: '#7A1B26',
      dressCodeTextColor: '#6E1822',
      description:
        'Join us at dusk under the blessings of Lord Shiva and Goddess Parvati to witness the sacred union of Shrestha and Harsh.',
      venueName: 'Mangalam Palace',
      venueAddress: 'Farrukhabad Bye Pass Rd, near HP Petrol pump, Kaimganj, Uttar Pradesh 209502',
      startIso: '2027-02-02T17:00:00+05:30',
      endIso: '2027-02-02T23:00:00+05:30',
    },
  ] satisfies WeddingEvent[],
  shloka: {
    lines: [
      'Mangalam Bhagawan Vishnu, Mangalam Garunadhwaja.',
      'Mangalam Pundarikaksha, Mangalaya Tano Harih.',
    ],
    meaning:
      'May the Almighty bestow auspiciousness, harmony, joy, and eternal grace upon Shrestha and Harsh as they begin their sacred journey together.',
  },
} as const;
