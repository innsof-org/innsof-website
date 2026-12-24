import type { ScreenId } from '@/components/product-screens/library';
import type { Localized } from './types';

type TextItem = { title: Localized; text: Localized };

/** `title` and `text` show on Home and the Services page, the rest on the service's own page. */
export type Service = TextItem & {
  slug: string;
  headline: Localized;
  lead: Localized;
  /** Screens of Innsof's own products, as examples. Three are shown side by side at phone size. */
  screens: [ScreenId] | [ScreenId, ScreenId, ScreenId];
  work: TextItem[];
  /** Slugs from `solutions`. */
  related: string[];
};

const t = (en: string, ar: string): Localized => ({ en, ar });

/** How Innsof works with a client, from its own words and its clients' on the old site (docs/content). TO CONFIRM before launch. */
export const process: TextItem[] = [
  {
    title: t('We listen first', 'نستمع أولًا'),
    text: t(
      'We start with how your business runs today, what you want from it and what is in the way.',
      'نبدأ بطريقة عمل شركتك اليوم، وما تريده منها، وما يعيقها.',
    ),
  },
  {
    title: t('You see the plan', 'ترى الخطة'),
    text: t(
      'Before work starts, we show you how we would solve each problem.',
      'قبل بدء العمل، نعرض عليك كيف سنحل كل مشكلة.',
    ),
  },
  {
    title: t('We build and set up', 'نطوّر ونجهّز'),
    text: t(
      'We build the software or set up the ERP, and fit it to the way each department works.',
      'نطوّر البرنامج أو نجهّز نظام ERP، ونكيّفه مع طريقة عمل كل قسم.',
    ),
  },
  {
    title: t('We stay after launch', 'نبقى معك بعد التشغيل'),
    text: t(
      'Your team keeps getting support from us once the system is in use.',
      'يستمر دعمنا لفريقك بعد بدء استخدام النظام.',
    ),
  },
];

export const services: Service[] = [
  {
    slug: 'erp-consulting',
    title: t('ERP consulting', 'استشارات أنظمة ERP'),
    text: t(
      'Find the root cause of a business problem, then design and implement the software for it.',
      'نحدد أصل المشكلة، ثم نصمم البرنامج المناسب وننفذه.',
    ),
    headline: t('Start with the problem, not the software', 'ابدأ بالمشكلة لا بالبرنامج'),
    lead: t(
      'Our consultants study how your business runs, then plan and implement an ERP that fits it.',
      'يدرس مستشارونا طريقة عمل شركتك، ثم يخططون لنظام ERP يناسبها وينفذونه.',
    ),
    screens: ['financeSummary'],
    work: [
      {
        title: t('Find the cause', 'تحديد السبب'),
        text: t(
          'We look for the root cause of the problem before suggesting a system.',
          'نبحث عن أصل المشكلة قبل اقتراح أي نظام.',
        ),
      },
      {
        title: t('Design the solution', 'تصميم الحل'),
        text: t(
          'You get a clear plan for the processes, data and software you need.',
          'تحصل على خطة واضحة للعمليات والبيانات والبرامج التي تحتاجها.',
        ),
      },
      {
        title: t('Implement it', 'التنفيذ'),
        text: t(
          'We set up the software and fit it to the way each department works.',
          'نجهّز البرنامج ونكيّفه مع طريقة عمل كل قسم.',
        ),
      },
      {
        title: t('Prepare your team', 'تهيئة فريقك'),
        text: t(
          'We help your staff get ready to work with the new system.',
          'نساعد موظفيك على الاستعداد للعمل بالنظام الجديد.',
        ),
      },
    ],
    related: ['finance-management', 'inventory-management', 'procurement-management'],
  },
  {
    slug: 'web-applications',
    title: t('Web applications', 'تطبيقات الويب'),
    text: t('Web apps built around the way your business works.', 'تطبيقات ويب مبنية على طريقة عملك.'),
    headline: t('Web apps that fit your work', 'تطبيقات ويب تناسب عملك'),
    lead: t(
      'We design and build web applications for your staff, patients and customers.',
      'نصمم ونطور تطبيقات ويب لموظفيك ومرضاك وعملائك.',
    ),
    screens: ['portal'],
    work: [
      {
        title: t('Stock and ordering', 'المخزون والطلب'),
        text: t(
          'Set reorder levels and order from the vendors you trust.',
          'حدد مستويات إعادة الطلب واطلب من المورّدين الذين تثق بهم.',
        ),
      },
      {
        title: t('Patient and vendor records', 'سجلات المرضى والمورّدين'),
        text: t(
          'Keep full records and open them whenever you need them.',
          'احتفظ بسجلات كاملة وافتحها متى احتجت إليها.',
        ),
      },
      {
        title: t('Cloud access', 'الوصول السحابي'),
        text: t(
          'Work from any branch, with access to patient information kept under control.',
          'اعمل من أي فرع، مع التحكم في الوصول إلى معلومات المرضى.',
        ),
      },
      {
        title: t('Clear, quick screens', 'شاشات واضحة وسريعة'),
        text: t('Pages that load fast and are easy to learn.', 'صفحات سريعة التحميل وسهلة التعلم.'),
      },
    ],
    related: ['inventory-management', 'procurement-management'],
  },
  {
    slug: 'mobile-apps',
    title: t('Mobile apps', 'تطبيقات الجوال'),
    text: t(
      'Patient information and orders from a phone or tablet.',
      'معلومات المرضى والطلبات من الهاتف أو الجهاز اللوحي.',
    ),
    headline: t('Your business on every phone', 'عملك على كل هاتف'),
    lead: t(
      'We build mobile apps for customers who order and for staff who work away from a desk.',
      'نطور تطبيقات جوال للعملاء الذين يطلبون وللموظفين الذين يعملون بعيدًا عن المكتب.',
    ),
    screens: ['shopWishlist', 'shopCart', 'shopPayment'],
    work: [
      {
        title: t('Apps for customers', 'تطبيقات للعملاء'),
        text: t(
          'Customers can browse your store and order from their phone.',
          'يستطيع العملاء تصفح متجرك والطلب من هواتفهم.',
        ),
      },
      {
        title: t('Apps for doctors', 'تطبيقات للأطباء'),
        text: t(
          'Open patient information away from the clinic, in a few taps.',
          'افتح معلومات المرضى خارج العيادة بلمسات قليلة.',
        ),
      },
      {
        title: t('Urgent orders', 'الطلبات العاجلة'),
        text: t(
          'Order medicines at once when stock is needed quickly.',
          'اطلب الأدوية فورًا عند الحاجة السريعة إلى المخزون.',
        ),
      },
      {
        title: t('Simple or complex', 'بسيطة أو معقدة'),
        text: t(
          'From one task to a full app connected to your ERP.',
          'من مهمة واحدة إلى تطبيق كامل متصل بنظام ERP لديك.',
        ),
      },
    ],
    related: ['inventory-management', 'procurement-management'],
  },
  {
    slug: 'data-analytics',
    title: t('Data and analytics', 'البيانات والتحليلات'),
    text: t('Know what to order, when, and in what quantity.', 'اعرف ماذا تطلب ومتى وبأي كمية.'),
    headline: t('Decide with your own numbers', 'اتخذ قراراتك من أرقامك'),
    lead: t(
      'We turn your sales, stock and staff data into reports you can act on.',
      'نحوّل بيانات المبيعات والمخزون والموظفين إلى تقارير تساعدك على اتخاذ القرار.',
    ),
    screens: ['topSold'],
    work: [
      {
        title: t('Ordering', 'الطلب'),
        text: t(
          'See what to order, when and how much, from past sales.',
          'اعرف ماذا تطلب ومتى وبأي كمية من المبيعات السابقة.',
        ),
      },
      {
        title: t('Pricing', 'التسعير'),
        text: t(
          'Compare your prices and services with what the market wants.',
          'قارن أسعارك وخدماتك بما يحتاجه السوق.',
        ),
      },
      {
        title: t('Buying patterns', 'أنماط الشراء'),
        text: t(
          'See what customers buy, and predict what they’ll need next.',
          'اعرف ما يشتريه العملاء وتوقع ما سيحتاجونه لاحقًا.',
        ),
      },
      {
        title: t('Staff and costs', 'الموظفون والتكاليف'),
        text: t(
          'See where time and money go, and where you can save.',
          'اعرف أين يذهب الوقت والمال وأين يمكنك التوفير.',
        ),
      },
    ],
    related: ['inventory-management', 'finance-management'],
  },
];
