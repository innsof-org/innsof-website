import type { Localized } from './types';

export type Job = {
  slug: string;
  title: Localized;
  location: Localized;
  type: Localized;
  experience: Localized;
  /** Innsof has not supplied descriptions yet. The page leaves the space out until it does. */
  description?: Localized;
  isOpen: boolean;
};

const t = (en: string, ar: string): Localized => ({ en, ar });

/** The current site gives the same facts for every role. */
const facts = {
  location: t('Calicut, Kerala', 'كاليكوت، كيرلا'),
  type: t('Full time', 'دوام كامل'),
  experience: t('0 to 1 year of experience', 'خبرة من 0 إلى 1 سنة'),
  isOpen: true,
};

export const jobs: Job[] = [
  {
    slug: 'business-development-executive',
    title: t('Business Development Executive', 'مسؤول تطوير أعمال'),
    ...facts,
  },
  {
    slug: 'software-support-engineer',
    title: t('Software Support Engineer', 'مهندس دعم برمجيات'),
    ...facts,
  },
  { slug: 'sql-developer', title: t('SQL Developer', 'مطوّر SQL'), ...facts },
  { slug: 'flutter-developer', title: t('Flutter Developer', 'مطوّر Flutter'), ...facts },
];
