export interface OpeningHourRow {
  daysShort: string;
  daysLong: string;
  hours: string;
  isClosed?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export const BUSINESS_INFO = {
  brandName: 'IDEALISTE ATELIER',
  brandLines: ['IDEALISTE', 'ATELIER'] as const,
  businessType: 'Drabužių taisymo ir individualaus siuvimo ateljė',
  city: 'Kaunas',
  country: 'Lietuva',
  streetAddress: 'I. Kanto g. 18',
  postalCode: '44296',
  fullAddress: 'I. Kanto g. 18, Kaunas, 44296',
  shortAddress: 'I. Kanto g. 18, Kaunas',
  phoneDisplay: '+370 620 66373',
  phoneHref: 'tel:+37062066373',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=I.+Kanto+g.+18%2C+Kaunas+44296%2C+Lithuania',
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=IDEALISTE+ATELIER+I.+Kanto+g.+18+Kaunas',
  googleReviewsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=IDEALISTE+ATELIER+Kaunas',
  /**
   * Public OpenStreetMap embed centered on I. Kanto g. 18, Kaunas (no API key needed).
   * Replace with your preferred official Google Maps embed URL if desired.
   */
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=23.9035%2C54.8920%2C23.9185%2C54.9005&layer=mapnik&marker=54.8962%2C23.9110',
  openingHours: [
    {
      daysShort: 'I–IV',
      daysLong: 'Pirmadienis – Ketvirtadienis',
      hours: '09:00–13:00, 14:00–18:00',
    },
    {
      daysShort: 'V',
      daysLong: 'Penktadienis',
      hours: '09:00–13:00, 14:00–16:00',
    },
    {
      daysShort: 'VI–VII',
      daysLong: 'Šeštadienis – Sekmadienis',
      hours: 'Nedirbame',
      isClosed: true,
    },
  ] as OpeningHourRow[],
  /**
   * Social profile links remain empty until exact business profiles are verified.
   */
  socialLinks: [] as SocialLink[],
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Pradžia', href: '#pradzia' },
  { label: 'Paslaugos', href: '#paslaugos' },
  { label: 'Apie ateljė', href: '#apie' },
  { label: 'Darbų galerija', href: '#galerija' },
  { label: 'DUK', href: '#duk' },
  { label: 'Kontaktai', href: '#kontaktai' },
];
