import type { Localized } from './types';

/** The live site's "Our Specialties", in plain words. TO CONFIRM before launch. */
export const specialties: { title: Localized; text: Localized }[] = [
  {
    title: { en: 'Business domain expertise', ar: 'خبرة في قطاع الرعاية الصحية' },
    text: {
      en: 'We know how pharmacies and clinics work, so the software fits your day.',
      ar: 'نعرف كيف تعمل الصيدليات والعيادات، فنقدم برامج تناسب عملك اليومي.',
    },
  },
  {
    title: { en: 'Technical expertise', ar: 'خبرة تقنية' },
    text: {
      en: 'We build reliable, secure software and adapt it to your goals.',
      ar: 'نطوّر برامج موثوقة وآمنة ونكيّفها مع أهدافك.',
    },
  },
  {
    title: { en: 'Customer experience', ar: 'تجربة العملاء' },
    text: {
      en: 'We start with your needs, and help you put your own customers first.',
      ar: 'نبدأ باحتياجاتك، ونساعدك على وضع عملائك في المقام الأول.',
    },
  },
  {
    title: { en: 'Business ethics', ar: 'أخلاقيات العمل' },
    text: {
      en: 'We keep our promises, work openly and answer for what we do.',
      ar: 'نفي بوعودنا، ونعمل بشفافية، ونتحمل مسؤولية ما نقوم به.',
    },
  },
];
