import { jobs } from './jobs';
import { products } from './products';
import type { Localized } from './types';

export type Option = { id: string; label: Localized };

const option = (id: string, en: string, ar: string): Option => ({ id, label: { en, ar } });

/** Choices in the forms. The email Innsof receives uses the English labels. */
export const choices = {
  business: [
    option('pharmacy', 'Pharmacy', 'صيدلية'),
    option('clinic', 'Clinic or medical centre', 'عيادة أو مركز طبي'),
    option('laboratory', 'Laboratory', 'مختبر'),
    option('radiology', 'Radiology centre', 'مركز أشعة'),
    option('retail', 'Shop or trading business', 'متجر أو شركة تجارية'),
    option('other', 'Other', 'أخرى'),
  ],
  products: products.map(({ slug, name }) => option(slug, name, name)),
  branches: [
    option('1', '1', '1'),
    option('2-5', '2 to 5', 'من 2 إلى 5'),
    option('6-20', '6 to 20', 'من 6 إلى 20'),
    option('21+', 'More than 20', 'أكثر من 20'),
  ],
  country: [
    option('qatar', 'Qatar', 'قطر'),
    option('india', 'India', 'الهند'),
    option('uae', 'UAE', 'الإمارات'),
    option('kuwait', 'Kuwait', 'الكويت'),
    option('saudi-arabia', 'Saudi Arabia', 'السعودية'),
    option('bahrain', 'Bahrain', 'البحرين'),
    option('oman', 'Oman', 'عُمان'),
    option('other', 'Another country', 'دولة أخرى'),
  ],
  role: [
    ...jobs.filter(({ isOpen }) => isOpen).map(({ slug, title }) => ({ id: slug, label: title })),
    option('general', 'No listed role', 'دون وظيفة محددة'),
  ],
  subject: [
    option('enquiry', 'General enquiry', 'استفسار عام'),
    option('product', 'Question about a product', 'سؤال عن منتج'),
    option('suggestion', 'Suggestion', 'اقتراح'),
    option('concern', 'Concern', 'ملاحظة أو شكوى'),
    option('other', 'Other', 'أخرى'),
  ],
};
