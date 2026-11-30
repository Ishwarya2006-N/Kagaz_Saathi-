import type { SupportedLanguageCode } from '../types/language';

export interface StateGeographyEntry {
  code: string;
  jurisdiction: 'central' | 'state';
  names: Record<SupportedLanguageCode, string>;
  districts: string[];
}

/** Extensible regional registry — add additional Indian states cleanly here */
export const INDIA_GEOGRAPHY_REGISTRY: StateGeographyEntry[] = [
  {
    code: 'CENTRAL',
    jurisdiction: 'central',
    names: {
      'en-IN': 'Central Government (All India)',
      'ta-IN': 'மத்திய அரசு (இந்தியா முழுவதும்)',
      'kn-IN': 'ಕೇಂದ್ರ ಸರ್ಕಾರ (ಅಖಿಲ ಭಾರತ)',
      'hi-IN': 'केंद्र सरकार (संपूर्ण भारत)',
    },
    districts: [],
  },
  {
    code: 'TN',
    jurisdiction: 'state',
    names: {
      'en-IN': 'Tamil Nadu',
      'ta-IN': 'தமிழ்நாடு',
      'kn-IN': 'ತಮಿಳುನಾಡು',
      'hi-IN': 'तमिलनाडु',
    },
    districts: [
      'Ariyalur',
      'Chengalpattu',
      'Chennai',
      'Coimbatore',
      'Cuddalore',
      'Dharmapuri',
      'Dindigul',
      'Erode',
      'Kallakurichi',
      'Kancheepuram',
      'Kanniyakumari',
      'Karur',
      'Krishnagiri',
      'Madurai',
      'Mayiladuthurai',
      'Nagapattinam',
      'Namakkal',
      'Nilgiris',
      'Perambalur',
      'Pudukkottai',
      'Ramanathapuram',
      'Ranipet',
      'Salem',
      'Sivaganga',
      'Tenkasi',
      'Thanjavur',
      'Theni',
      'Thoothukudi',
      'Tiruchirappalli',
      'Tirunelveli',
      'Tirupathur',
      'Tiruppur',
      'Tiruvallur',
      'Tiruvannamalai',
      'Tiruvarur',
      'Vellore',
      'Viluppuram',
      'Virudhunagar',
    ],
  },
];

export function getStateByCode(stateCode: string): StateGeographyEntry | undefined {
  return INDIA_GEOGRAPHY_REGISTRY.find((entry) => entry.code === stateCode);
}
