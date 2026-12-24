import type { ScreenId } from '@/components/product-screens/library';
import type { Localized } from './types';

/** Sizes in MB, checked against the files by a unit test. */
export const brochures: { file: string; title: Localized; megabytes: string }[] = [
  { file: 'innsof-profile.pdf', title: { en: 'Company profile', ar: 'ملف الشركة' }, megabytes: '1.5' },
  { file: 'innsof-pharma.pdf', title: { en: 'Pharma brochure', ar: 'كتيّب Pharma' }, megabytes: '1.3' },
  { file: 'innsof-medcare.pdf', title: { en: 'Medcare brochure', ar: 'كتيّب Medcare' }, megabytes: '1.1' },
  { file: 'innsof-hrms.pdf', title: { en: 'HRMS flyer', ar: 'نشرة HRMS' }, megabytes: '0.7' },
  { file: 'innsof-lims.pdf', title: { en: 'LIMS flyer', ar: 'نشرة LIMS' }, megabytes: '0.4' },
];

export const companyProfile = 'innsof-profile.pdf';
export const companyVideo = 'https://www.youtube.com/watch?v=8jCzuZhK4Dc';

/** The steps shown in the old site's Medcare recording, which is not published: see plan.md section 8. */
export const visitWalkthrough: { screen: ScreenId; title: Localized; text: Localized }[] = [
  {
    screen: 'portal',
    title: { en: 'Book online', ar: 'الحجز عبر الإنترنت' },
    text: {
      en: 'The patient filters doctors by specialty or language, picks a time and gets a confirmation with a token number.',
      ar: 'يختار المريض الطبيب حسب التخصص أو اللغة، ثم يحدد الموعد ويتلقى تأكيدًا برقم الدور.',
    },
  },
  {
    screen: 'token',
    title: { en: 'Check in and pay', ar: 'تسجيل الوصول والدفع' },
    text: {
      en: 'Reception opens the booking or registers a new patient, then bills the visit. The token shows on the waiting room display.',
      ar: 'يفتح موظف الاستقبال الحجز أو يسجل مريضًا جديدًا، ثم يصدر فاتورة الزيارة. ويظهر رقم الدور على شاشة غرفة الانتظار.',
    },
  },
  {
    screen: 'labOrders',
    title: { en: 'See the doctor', ar: 'مقابلة الطبيب' },
    text: {
      en: 'The doctor reads past visits, records vitals, allergies, complaints and diagnosis, then orders lab tests and X-rays.',
      ar: 'يراجع الطبيب الزيارات السابقة، ويسجل العلامات الحيوية والحساسية والشكاوى والتشخيص، ثم يطلب فحوصات المختبر والأشعة السينية.',
    },
  },
  {
    screen: 'results',
    title: { en: 'Get tested', ar: 'إجراء الفحوصات' },
    text: {
      en: 'The lab marks samples as collected, enters results beside the reference ranges and verifies them. Radiology attaches the X-ray images.',
      ar: 'يؤكد المختبر استلام العينات، ويُدخل النتائج بجانب النطاقات المرجعية ثم يتحقق منها. ويرفق قسم الأشعة الصور.',
    },
  },
  {
    screen: 'till',
    title: { en: 'Collect the medicine', ar: 'استلام الدواء' },
    text: {
      en: 'The doctor reviews the results and prescribes. The pharmacy opens the prescription at the till, and the patient can see it in the portal.',
      ar: 'يراجع الطبيب النتائج ويكتب الوصفة. تفتح الصيدلية الوصفة عند نقطة البيع، ويمكن للمريض رؤيتها في البوابة.',
    },
  },
];
