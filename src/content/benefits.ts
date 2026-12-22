import type { Localized } from './types';

const t = (en: string, ar: string): Localized => ({ en, ar });

/** The six ERP benefits from the old home page, without its promises about results. */
export const benefits: { title: Localized; text: Localized }[] = [
  {
    title: t('One set of data', 'بيانات واحدة'),
    text: t(
      'Information is entered once and kept in one place, and only the people you allow can open it.',
      'تُدخل المعلومات مرة واحدة وتُحفظ في مكان واحد، ولا يفتحها إلا من تسمح لهم.',
    ),
  },
  {
    title: t('Faster orders', 'طلبات أسرع'),
    text: t(
      'The pharmacy sees each prescription and its stock together, so patients wait less.',
      'ترى الصيدلية كل وصفة ومخزونها معًا، فينتظر المرضى وقتًا أقل.',
    ),
  },
  {
    title: t('Less money tied up in stock', 'أموال أقل مجمدة في المخزون'),
    text: t(
      'Set reorder levels for medicines, consumables and equipment to avoid running out or buying too much.',
      'حدد مستويات إعادة الطلب للأدوية والمستهلكات والمعدات، لتتجنب النفاد أو الشراء الزائد.',
    ),
  },
  {
    title: t('Work that moves between teams', 'عمل ينتقل بين الفرق'),
    text: t(
      'Each team picks up where the last one finished, without typing the same details again.',
      'يكمل كل فريق من حيث انتهى الفريق السابق، دون إعادة كتابة البيانات نفسها.',
    ),
  },
  {
    title: t('Fewer repeated tasks', 'مهام متكررة أقل'),
    text: t(
      'The system handles routine steps, which saves time and leaves less room for mistakes.',
      'يتولى النظام الخطوات الروتينية، فيوفر الوقت ويقلل فرص الخطأ.',
    ),
  },
  {
    title: t('Better service at the counter', 'خدمة أفضل عند الاستقبال'),
    text: t(
      'Staff can find a patient or an order quickly and answer questions on the spot.',
      'يجد الموظفون المريض أو الطلب بسرعة، ويجيبون عن الأسئلة في الحال.',
    ),
  },
];
