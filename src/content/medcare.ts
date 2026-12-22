import type { Localized } from './types';

export type VisitScreen = 'portal' | 'token' | 'labOrders' | 'results' | 'till';

export const visitSteps: { title: Localized; text: Localized; screen: VisitScreen }[] = [
  {
    screen: 'portal',
    title: { en: 'Patient portal', ar: 'بوابة المرضى' },
    text: {
      en: 'Patients find a doctor and book an open slot.',
      ar: 'يبحث المريض عن طبيب ويحجز موعدًا متاحًا.',
    },
  },
  {
    screen: 'token',
    title: { en: 'Reception and billing', ar: 'الاستقبال والفوترة' },
    text: {
      en: 'Reception confirms the visit, bills it and issues a token.',
      ar: 'يؤكد الاستقبال الزيارة ويصدر الفاتورة ورقم الدور.',
    },
  },
  {
    screen: 'labOrders',
    title: { en: 'OP consultation', ar: 'استشارة العيادة الخارجية' },
    text: {
      en: 'The doctor sees visit history, records vitals and orders tests.',
      ar: 'يطلع الطبيب على سجل الزيارات ويسجل العلامات الحيوية ويطلب الفحوصات.',
    },
  },
  {
    screen: 'results',
    title: { en: 'Lab and radiology', ar: 'المختبر والأشعة' },
    text: {
      en: 'Samples are labelled, results recorded and verified.',
      ar: 'تُوسَم العينات وتُسجَّل النتائج ويُتحقَّق منها.',
    },
  },
  {
    screen: 'till',
    title: { en: 'Pharmacy', ar: 'الصيدلية' },
    text: {
      en: 'The prescription arrives from the doctor, ready to dispense.',
      ar: 'تصل الوصفة من الطبيب جاهزة للصرف.',
    },
  },
];

export const financeModule = {
  title: { en: 'HR and finance', ar: 'الموارد البشرية والمالية' },
  text: {
    en: 'Track attendance, days off and performance. Run payroll, and see statements and reports whenever you need them.',
    ar: 'تابع الحضور والإجازات والأداء، وأدر الرواتب، واطلع على الكشوف والتقارير متى احتجت إليها.',
  },
};

export const privacyModule = {
  title: { en: 'Patient data privacy', ar: 'خصوصية بيانات المرضى' },
  text: {
    en: 'Each employee reaches only the part of the system their work requires.',
    ar: 'يصل كل موظف إلى الجزء الذي يتطلبه عمله فقط من النظام.',
  },
  roles: [
    {
      name: { en: 'Reception', ar: 'الاستقبال' },
      access: { en: 'Appointments, billing, tokens', ar: 'المواعيد والفوترة وأرقام الدور' },
    },
    {
      name: { en: 'Doctor', ar: 'الطبيب' },
      access: { en: 'History, orders, prescriptions', ar: 'السجل والطلبات والوصفات' },
    },
    {
      name: { en: 'Laboratory', ar: 'المختبر' },
      access: { en: 'Samples, results, verification', ar: 'العينات والنتائج والتحقق' },
    },
    {
      name: { en: 'Pharmacy', ar: 'الصيدلية' },
      access: { en: 'Prescriptions, stock, billing', ar: 'الوصفات والمخزون والفوترة' },
    },
  ],
};

export const medcareQuote = {
  client: 'Allevia Clinic',
  product: 'Medcare',
  text: 'It has helped us in reducing the wait time for patients and advance the queue smoothly, both for doctor consultations, and for sample collection.',
};

export const medcareFaqs: { question: Localized; answer: Localized }[] = [
  {
    question: { en: 'What is ERP in healthcare?', ar: 'ما هو نظام ERP في الرعاية الصحية؟' },
    answer: {
      en: 'Healthcare ERP is comprehensive software that simplifies management of the various processes and resources of a healthcare organization. It centralizes information, manages inventory efficiently, helps schedule patient appointments, simplifies procurement and keeps cash flow steady.',
      ar: 'هو برنامج شامل يسهّل إدارة عمليات مؤسسة الرعاية الصحية ومواردها. فهو يجمع المعلومات في مكان واحد، ويدير المخزون بكفاءة، ويساعد في جدولة مواعيد المرضى، ويسهّل المشتريات، ويحافظ على انتظام التدفق النقدي.',
    },
  },
  {
    question: {
      en: 'I have my own clinic and no other doctors come here for consultation. Why should I implement this?',
      ar: 'لدي عيادتي الخاصة ولا يعمل فيها أطباء آخرون. لماذا أحتاج إلى هذا النظام؟',
    },
    answer: {
      en: 'Innsof Medcare is designed to help even a single doctor clinic run smoothly.',
      ar: 'صُمم Innsof Medcare ليساعد حتى العيادة ذات الطبيب الواحد على العمل بسلاسة.',
    },
  },
  {
    question: {
      en: 'How do I know which clinic software to choose?',
      ar: 'كيف أختار برنامج العيادة المناسب؟',
    },
    answer: {
      en: 'Check the features and modules provided in the software. You can also ask the vendor to give you a demo.',
      ar: 'راجع الميزات والوحدات التي يقدمها البرنامج. ويمكنك أيضًا أن تطلب من الشركة عرضًا توضيحيًا.',
    },
  },
];
