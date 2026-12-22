import type { Localized } from './types';

/** Phone numbers and addresses are copied from the current site. TO CONFIRM before launch. */
export const offices: { country: Localized; address: string; phone: string }[] = [
  {
    country: { en: 'India', ar: 'الهند' },
    address: '2420, Hilite Business Park, Fourth Floor, Tower 2, Calicut, Kerala 673014',
    phone: '+91 773 644 3777',
  },
  {
    country: { en: 'Qatar', ar: 'قطر' },
    address: 'PO Box 30442, Office 2, Building 28, Street 840, Zone 24, Rawdhat Al Khail, Doha',
    phone: '+974 3332 4468',
  },
  { country: { en: 'UAE', ar: 'الإمارات' }, address: 'PO Box 331131, Sharjah', phone: '+971 50972 7479' },
  {
    country: { en: 'Kuwait', ar: 'الكويت' },
    address: 'Office 6, Nader Al Dabbous Building, next to Center Point, Fahaheel',
    phone: '+965 5025 2575',
  },
  { country: { en: 'Saudi Arabia', ar: 'السعودية' }, address: 'Jeddah', phone: '+966 5908 84490' },
];

export const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/innsof/' },
  { name: 'Facebook', href: 'https://www.facebook.com/innsof' },
  { name: 'Instagram', href: 'https://www.instagram.com/innsofsoftware/' },
  { name: 'YouTube', href: 'https://www.youtube.com/@Innsof' },
];
