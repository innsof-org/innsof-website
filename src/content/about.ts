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

export type Person = {
  name: string;
  role: Localized;
  photo?: string;
  /** Enlarges a small face to match the others: the scale, then the point that stays in place, in % from the left and top. */
  zoom?: [scale: number, x: number, y: number];
};
/** `text` is the short line on Home, `bio` the fuller one on About. */
type Leader = Person & { text: Localized; bio: Localized };

/** Names, roles, photos and careers of the leaders and the team are from the old site (docs/content). TO CONFIRM that the list and the years of experience are current. */
export const leaders: Leader[] = [
  {
    name: 'Anvar M K',
    photo: '/images/people/anvar-mk.png',
    role: t('Director and COO', 'المدير والرئيس التنفيذي للعمليات'),
    text: t(
      'Leads the company and its product design, with ERP projects behind him in retail, healthcare, real estate, manufacturing and hospitality.',
      'يقود الشركة وتصميم منتجاتها، وله مشاريع ERP في التجزئة والرعاية الصحية والعقارات والتصنيع والضيافة.',
    ),
    bio: t(
      'More than 24 years in software product management, business analysis and ERP design. He holds an MCA and is PMP certified. He has delivered ERP projects in retail, healthcare, real estate, manufacturing and hospitality, and now focuses on pharmacy and clinic software. Under him, Innsof has grown from its start in Qatar to the Gulf and India.',
      'أكثر من 24 عامًا في إدارة المنتجات البرمجية وتحليل الأعمال وتصميم أنظمة ERP. يحمل درجة MCA وشهادة PMP. نفّذ مشاريع ERP في التجزئة والرعاية الصحية والعقارات والتصنيع والضيافة، ويركز اليوم على برامج الصيدليات والعيادات. بقيادته نمت Innsof من بدايتها في قطر إلى دول الخليج والهند.',
    ),
  },
  {
    name: 'Shamsudheen K',
    photo: '/images/people/shamsudheen-k.png',
    zoom: [1.4, 48, 5],
    role: t('Project Manager', 'مدير المشاريع'),
    text: t(
      'Designs the databases behind Innsof’s ERP, and connects customers with the development team until a project is delivered.',
      'يصمم قواعد البيانات التي يعتمد عليها نظام Innsof، ويربط العملاء بفريق التطوير حتى تسليم المشروع.',
    ),
    bio: t(
      'More than 16 years in system analysis and software development. He designs the databases behind Innsof’s ERP, and has worked as a functional consultant, system analyst and database administrator. He leads the team and connects it with customers until a project is delivered.',
      'أكثر من 16 عامًا في تحليل الأنظمة وتطوير البرمجيات. يصمم قواعد البيانات التي يعتمد عليها نظام Innsof، وعمل مستشارًا وظيفيًا ومحلل أنظمة ومدير قواعد بيانات. يقود الفريق ويربطه بالعملاء حتى تسليم المشروع.',
    ),
  },
];

/** The Arabic names the work, not the person, so it fits everyone. */
const roles = {
  lead: t('Technical Lead', 'القيادة التقنية'),
  senior: t('Senior Software Developer', 'تطوير البرمجيات، مستوى متقدم'),
  developer: t('Software Developer', 'تطوير البرمجيات'),
  ux: t('UI/UX Designer', 'تصميم الواجهات وتجربة المستخدم'),
  graphic: t('Graphic Designer', 'التصميم الجرافيكي'),
  tester: t('Software Tester', 'اختبار البرمجيات'),
};

/** Photos are square cut-outs without a background. Without a photo, the initials show. */
export const team: Person[] = [
  { name: 'Theepak Rajan', role: roles.lead, photo: '/images/people/theepak-rajan.png', zoom: [1.2, 53, 7] },
  { name: 'Athul TP', role: roles.senior, photo: '/images/people/athul-tp.png', zoom: [1.22, 48, 5] },
  { name: 'Bibin TC', role: roles.senior, photo: '/images/people/bibin-tc.png' },
  { name: 'Anju NP', role: roles.senior, photo: '/images/people/anju-np.png' },
  { name: 'Ridhun', role: roles.ux, photo: '/images/people/ridhun.png' },
  {
    name: 'Tinoy D Ukken',
    role: roles.developer,
    photo: '/images/people/tinoy-d-ukken.png',
    zoom: [1.24, 46, 5],
  },
  {
    name: 'Muhammed Hassan Afreedi C P',
    role: roles.developer,
    photo: '/images/people/muhammed-hassan-afreedi-c-p.png',
    zoom: [1.13, 45, 10],
  },
  { name: 'Adhil Muhammed', role: roles.developer },
  {
    name: 'Muhammad Rishin K',
    role: roles.developer,
    photo: '/images/people/muhammad-rishin-k.png',
    zoom: [1.12, 45, 7],
  },
  {
    name: 'Farshad M T',
    role: roles.developer,
    photo: '/images/people/farshad-m-t.png',
    zoom: [1.12, 39, 6],
  },
  {
    name: 'Akhil Varghese',
    role: roles.developer,
    photo: '/images/people/akhil-varghese.png',
    zoom: [1.42, 52, 8],
  },
  { name: 'Priya Devi P', role: roles.developer, photo: '/images/people/priya-devi-p.png' },
  { name: 'Nihal Abdulla', role: roles.developer },
  {
    name: 'Rasmina Basheer',
    role: roles.developer,
    photo: '/images/people/rasmina-basheer.png',
    zoom: [1.12, 49, 11],
  },
  { name: 'Rekha Mariam Thomas', role: roles.developer, photo: '/images/people/rekha-mariam-thomas.png' },
  { name: 'Akshay', role: roles.graphic, photo: '/images/people/akshay.png', zoom: [1.34, 44, 11] },
  { name: 'Anagha P', role: roles.tester, photo: '/images/people/anagha-p.png' },
];
