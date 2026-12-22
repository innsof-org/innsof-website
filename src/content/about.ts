import type { Localized } from './types';

const t = (en: string, ar: string): Localized => ({ en, ar });

/** Innsof's own statements from the current site. The mission is its first sentence. */
export const vision = t(
  'To be the global leader in healthcare technology solutions through innovation, and to advance health equitably.',
  'أن نكون الرواد عالميًا في حلول تقنيات الرعاية الصحية من خلال الابتكار، وأن نعزز الصحة بشكل عادل.',
);
export const mission = t(
  'To improve healthcare for patients, insurers and professionals by connecting separate systems, simplifying complex work and collecting data securely.',
  'تحسين الرعاية الصحية للمرضى وشركات التأمين والمختصين من خلال ربط الأنظمة المنفصلة وتبسيط الأعمال المعقدة وجمع البيانات بأمان.',
);

export const values = [
  {
    title: t('Innovation', 'الابتكار'),
    text: t(
      'We keep improving our tools to make the patient’s experience better.',
      'نطور أدواتنا باستمرار لتحسين تجربة المريض.',
    ),
  },
  {
    title: t('Excellence', 'التميز'),
    text: t('We hold every part of our work to a high standard.', 'نلتزم بمعايير عالية في كل جوانب عملنا.'),
  },
  {
    title: t('Expertise', 'الخبرة'),
    text: t(
      'We know healthcare well enough to see what you’ll need next.',
      'معرفتنا بقطاع الرعاية الصحية تساعدنا على توقع احتياجاتك.',
    ),
  },
  {
    title: t('Personal', 'الاهتمام الشخصي'),
    text: t('We fit the solution to your business and its problems.', 'نكيّف الحل مع عملك وتحدياته.'),
  },
  {
    title: t('Ethics', 'الأخلاقيات'),
    text: t(
      'We work ethically, and build software that helps you do the same.',
      'نعمل بأخلاقيات، ونبني برامج تساعدك على ذلك أيضًا.',
    ),
  },
];

/** Names, roles and photos from the current site. Whether others return is an open question in plan.md. */
export const leaders = [
  {
    name: 'Anvar M K',
    photo: '/images/people/anvar-mk.png',
    role: t('Director and COO', 'المدير والرئيس التنفيذي للعمليات'),
    text: t(
      'Leads the company and its product design, with ERP projects behind him in retail, healthcare, real estate, manufacturing and hospitality.',
      'يقود الشركة وتصميم منتجاتها، وله مشاريع ERP في التجزئة والرعاية الصحية والعقارات والتصنيع والضيافة.',
    ),
  },
  {
    name: 'Shamsudheen K',
    photo: '/images/people/shamsudheen-k.png',
    role: t('Project Manager', 'مدير المشاريع'),
    text: t(
      'Designs the databases behind Innsof’s ERP, and connects customers with the development team until a project is delivered.',
      'يصمم قواعد البيانات التي يعتمد عليها نظام Innsof، ويربط العملاء بفريق التطوير حتى تسليم المشروع.',
    ),
  },
];
