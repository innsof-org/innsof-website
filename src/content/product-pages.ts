import type { ScreenId } from '@/components/product-screens/library';
import type { Localized } from './types';

/**
 * Pages built from the shared product template. Medcare has its own page.
 * English is condensed from the old site (docs/content). Claims Innsof has not confirmed, such as
 * HIPAA or GDPR compliance and "the best", are left out.
 */
export type ProductPage = {
  title: Localized;
  lead: Localized;
  heroScreen: ScreenId;
  screensTitle: Localized;
  modules: { title: Localized; text: Localized; screen: ScreenId }[];
  more: { title: Localized; text: Localized }[];
  /** Only a quote about this product. */
  quote?: { client: string; product: string; text: string };
  faqs: { question: Localized; answer: Localized }[];
};

const t = (en: string, ar: string): Localized => ({ en, ar });

export const productPages: Record<string, ProductPage> = {
  pharma: {
    title: t('Run every pharmacy branch together', 'أدر كل فروع صيدليتك معًا'),
    lead: t(
      'Pharma connects the till, stock, purchasing, staff and accounts of retail and wholesale pharmacies.',
      'يربط Pharma نقاط البيع والمخزون والمشتريات والموظفين والحسابات في صيدليات التجزئة والجملة.',
    ),
    heroScreen: 'till',
    screensTitle: t('From supplier to shelf to sale', 'من المورّد إلى الرف إلى البيع'),
    modules: [
      {
        screen: 'expiry',
        title: t('Inventory', 'المخزون'),
        text: t(
          'Set reorder levels, get low-stock alerts and see what expires next.',
          'حدد مستويات إعادة الطلب، واستلم تنبيهات انخفاض المخزون، واعرف ما تنتهي صلاحيته قريبًا.',
        ),
      },
      {
        screen: 'purchaseOrders',
        title: t('Procurement', 'المشتريات'),
        text: t(
          'Follow orders from request to delivery, and keep an eye on credit limits.',
          'تابع الطلبات من تقديمها حتى تسليمها، وراقب حدود الائتمان.',
        ),
      },
      {
        screen: 'topSold',
        title: t('Sales and distribution', 'المبيعات والتوزيع'),
        text: t(
          'Process wholesale orders and see which items sell.',
          'أنجز طلبات الجملة واعرف الأصناف الأكثر مبيعًا.',
        ),
      },
      {
        screen: 'journal',
        title: t('Finance and accounts', 'المالية والحسابات'),
        text: t(
          'Handle payments and receipts, allocate costs and track profit.',
          'أدر المدفوعات والمقبوضات ووزع التكاليف وتابع الأرباح.',
        ),
      },
    ],
    more: [
      {
        title: t('Retail POS', 'نقاط البيع'),
        text: t(
          'Scan, search and bill in more than one currency, with offers applied for you.',
          'امسح وابحث وأصدر الفواتير بأكثر من عملة، مع تطبيق العروض تلقائيًا.',
        ),
      },
      {
        title: t('Human resources', 'الموارد البشرية'),
        text: t('Hire, train and manage the people in every branch.', 'وظّف ودرّب وأدر الموظفين في كل الفروع.'),
      },
      {
        title: t('Fixed assets', 'الأصول الثابتة'),
        text: t(
          'Track equipment from purchase to disposal, with maintenance and depreciation.',
          'تابع المعدات من الشراء حتى الاستبعاد، مع الصيانة والإهلاك.',
        ),
      },
      {
        title: t('Online store and app', 'المتجر والتطبيق'),
        text: t(
          'Sell online by category, with wish lists and secure payment.',
          'بِع عبر الإنترنت حسب الفئة، مع قوائم الرغبات والدفع الآمن.',
        ),
      },
    ],
    quote: {
      client: 'Raf Healthcare',
      product: 'Pharma',
      text: 'Since we have multiple outlets and distribution channels, we were finding it a bit difficult to manage it efficiently. All this changed once we implemented Innsof Pharma.',
    },
    faqs: [
      {
        question: t('Does my pharmacy need an ERP?', 'هل تحتاج صيدليتي إلى نظام ERP؟'),
        answer: t(
          'If you deal in many medicine brands, it helps you keep track of expiry dates, discounts, stock in hand and reorder levels, so you replenish in time.',
          'إذا كنت تتعامل مع علامات دوائية كثيرة، فهو يساعدك على متابعة تواريخ الصلاحية والخصومات والمخزون المتوفر ومستويات إعادة الطلب، لتعيد التوريد في وقته.',
        ),
      },
      {
        question: t(
          'We have branches across the GCC. Can we use the same software?',
          'لدينا فروع في دول الخليج. هل يمكننا استخدام النظام نفسه؟',
        ),
        answer: t(
          'Yes. Pharma handles more than one currency, so you can use it in different countries.',
          'نعم. يدعم Pharma أكثر من عملة، لذلك يمكنك استخدامه في دول مختلفة.',
        ),
      },
      {
        question: t('How do I choose pharmacy software?', 'كيف أختار برنامج الصيدلية؟'),
        answer: t(
          'Ask others in the industry and ask for a demo. Check the features, the security measures and whether it can be customised, and see that it fits your budget.',
          'اسأل العاملين في القطاع واطلب عرضًا توضيحيًا. راجع الميزات وإجراءات الأمان وإمكانية التخصيص، وتأكد من ملاءمته لميزانيتك.',
        ),
      },
    ],
  },

  emr: {
    title: t('Patient records for single-doctor clinics', 'سجلات المرضى لعيادات الطبيب الواحد'),
    lead: t(
      'Doctor EMR keeps the queue, history, diagnosis and prescription of each patient in one place.',
      'يجمع Doctor EMR الدور والسجل والتشخيص والوصفة لكل مريض في مكان واحد.',
    ),
    heroScreen: 'emrVisits',
    screensTitle: t('One consultation, start to finish', 'استشارة واحدة من البداية إلى النهاية'),
    modules: [
      {
        screen: 'emrQueue',
        title: t('Queue', 'الدور'),
        text: t(
          'Tokens move forward on their own. Hold one when an emergency comes in.',
          'تتقدم أرقام الدور تلقائيًا، ويمكنك إيقاف أحدها عند وصول حالة طارئة.',
        ),
      },
      {
        screen: 'emrHistory',
        title: t('Medical history', 'السجل الطبي'),
        text: t(
          'See earlier visits, vitals, medicines and reports before you decide.',
          'اطلع على الزيارات والعلامات الحيوية والأدوية والتقارير السابقة قبل أن تقرر.',
        ),
      },
      {
        screen: 'emrLabOrders',
        title: t('Investigations', 'الفحوصات'),
        text: t(
          'Order lab and radiology tests, and keep the reports with the patient.',
          'اطلب فحوصات المختبر والأشعة، واحتفظ بالتقارير في ملف المريض.',
        ),
      },
      {
        screen: 'emrTreatment',
        title: t('E-prescription', 'الوصفة الإلكترونية'),
        text: t(
          'Email a prescription the patient can read and won’t lose.',
          'أرسل بالبريد الإلكتروني وصفة يستطيع المريض قراءتها ولن يفقدها.',
        ),
      },
    ],
    more: [
      {
        title: t('Diagnosis', 'التشخيص'),
        text: t(
          'Search or drill down by symptom, then choose from a list of possible conditions.',
          'ابحث أو تدرّج حسب الأعراض، ثم اختر من قائمة الحالات المحتملة.',
        ),
      },
      {
        title: t('Consultation notes', 'ملاحظات الاستشارة'),
        text: t(
          'Record vitals, symptoms and complaints as the patient speaks.',
          'سجّل العلامات الحيوية والأعراض والشكاوى أثناء حديث المريض.',
        ),
      },
      {
        title: t('Scanned reports', 'التقارير الممسوحة ضوئيًا'),
        text: t(
          'Scan reports from outside labs and add them to the record.',
          'امسح تقارير المختبرات الخارجية ضوئيًا وأضفها إلى السجل.',
        ),
      },
    ],
    faqs: [
      {
        question: t('What does EMR mean?', 'ماذا يعني EMR؟'),
        answer: t(
          'Electronic medical records: a digital version of a patient’s chart, with their history, medicines, diagnoses, allergies, test results and doctor’s notes.',
          'السجلات الطبية الإلكترونية: نسخة رقمية من ملف المريض تضم سجله وأدويته وتشخيصاته وحساسيته ونتائج فحوصاته وملاحظات الطبيب.',
        ),
      },
      {
        question: t('Can walk-in patients join the queue?', 'هل يمكن للمرضى دون موعد الانضمام إلى الدور؟'),
        answer: t(
          'Yes. Tokens usually go to patients who booked by phone or online, and walk-in patients can be given one too.',
          'نعم. تُعطى الأرقام عادةً لمن حجزوا بالهاتف أو عبر الإنترنت، ويمكن إعطاؤها للمرضى دون موعد أيضًا.',
        ),
      },
      {
        question: t('Can it grow with my clinic?', 'هل ينمو النظام مع عيادتي؟'),
        answer: t(
          'Yes. It handles more patients and records as your practice grows, and it can be adapted to how your clinic works.',
          'نعم. يستوعب مزيدًا من المرضى والسجلات مع نمو عيادتك، ويمكن تكييفه مع طريقة عملها.',
        ),
      },
    ],
  },

  lims: {
    title: t('Follow every sample to its result', 'تابع كل عينة حتى نتيجتها'),
    lead: t(
      'LIMS manages your lab from reception and sample collection to verified reports.',
      'يدير LIMS مختبرك من الاستقبال وجمع العينات حتى التقارير المعتمدة.',
    ),
    heroScreen: 'limsDashboard',
    screensTitle: t('What your lab does every day', 'ما يقوم به مختبرك كل يوم'),
    modules: [
      {
        screen: 'limsSamples',
        title: t('Samples', 'العينات'),
        text: t(
          'Know where each sample is, down to the shelf or freezer, and who handled it.',
          'اعرف مكان كل عينة حتى الرف أو المجمّد، ومن تعامل معها.',
        ),
      },
      {
        screen: 'limsResultEntry',
        title: t('Results', 'النتائج'),
        text: t(
          'Enter results step by step, have them verified and create the report.',
          'أدخل النتائج خطوة بخطوة، ثم اعتمدها وأنشئ التقرير.',
        ),
      },
      {
        screen: 'limsPackages',
        title: t('Health packages', 'الباقات الصحية'),
        text: t(
          'Group tests into packages, each with its own price list.',
          'اجمع الفحوصات في باقات لكل منها قائمة أسعار.',
        ),
      },
    ],
    more: [
      {
        title: t('Queue', 'الدور'),
        text: t(
          'Automatic tokens call patients in for collection. Hold one for an emergency.',
          'تستدعي الأرقام المرضى تلقائيًا لجمع العينات، ويمكن إيقاف أحدها لحالة طارئة.',
        ),
      },
      {
        title: t('Billing', 'الفوترة'),
        text: t(
          'Create the invoice from the doctor’s note, with insurance and several ways to pay.',
          'أنشئ الفاتورة من طلب الطبيب، مع التأمين وعدة طرق للدفع.',
        ),
      },
      {
        title: t('Lab instruments', 'أجهزة المختبر'),
        text: t(
          'Bring result files in from your instruments, with less typing.',
          'استورد ملفات النتائج من أجهزتك مع كتابة أقل.',
        ),
      },
      {
        title: t('Inventory', 'المخزون'),
        text: t(
          'Track reagents and supplies, with alerts for low stock and expiry.',
          'تابع الكواشف والمستلزمات مع تنبيهات انخفاض المخزون وانتهاء الصلاحية.',
        ),
      },
      {
        title: t('SMS and email', 'الرسائل والبريد الإلكتروني'),
        text: t(
          'Tell patients when results are ready, or when a sample must be taken again.',
          'أبلغ المرضى عند جاهزية النتائج أو عند الحاجة إلى إعادة أخذ العينة.',
        ),
      },
    ],
    faqs: [
      {
        question: t('What is a LIMS?', 'ما هو LIMS؟'),
        answer: t(
          'A laboratory information management system: software that tracks a lab’s samples, data and processes in one place.',
          'نظام إدارة معلومات المختبر: برنامج يتابع عينات المختبر وبياناته وعملياته في مكان واحد.',
        ),
      },
      {
        question: t('My lab is very small. Do I need one?', 'مختبري صغير جدًا. هل أحتاج إليه؟'),
        answer: t(
          'It helps a small lab work more accurately today, and take on more patients as it grows.',
          'يساعد المختبر الصغير على العمل بدقة أكبر اليوم، وعلى استقبال مرضى أكثر مع نموه.',
        ),
      },
      {
        question: t('How does it reduce errors?', 'كيف يقلل الأخطاء؟'),
        answer: t(
          'Staff scan barcodes to match each sample to its test. Missing data and results outside the range can be flagged straight away.',
          'يمسح الموظفون الرموز الشريطية لمطابقة كل عينة مع فحصها، ويمكن تنبيههم فورًا إلى البيانات الناقصة والنتائج خارج النطاق.',
        ),
      },
      {
        question: t('Can it connect to finance?', 'هل يمكن ربطه بالمالية؟'),
        answer: t(
          'Yes. We can connect finance and other functions to your LIMS.',
          'نعم. يمكننا ربط المالية ووظائف أخرى بنظام LIMS لديك.',
        ),
      },
    ],
  },

  ris: {
    title: t('From radiology booking to final report', 'من حجز الأشعة إلى التقرير النهائي'),
    lead: t(
      'RIS manages the patients, billing, images and reports of radiology centres with one or more locations.',
      'يدير RIS المرضى والفوترة والصور والتقارير في مراكز الأشعة ذات الموقع الواحد أو المواقع المتعددة.',
    ),
    heroScreen: 'risWorklist',
    screensTitle: t('One exam, step by step', 'فحص واحد خطوة بخطوة'),
    modules: [
      {
        screen: 'risBilling',
        title: t('Reception and billing', 'الاستقبال والفوترة'),
        text: t(
          'Register the patient, record who ordered the exam and create the invoice.',
          'سجّل المريض ومن طلب الفحص، ثم أنشئ الفاتورة.',
        ),
      },
      {
        screen: 'risReports',
        title: t('Reports', 'التقارير'),
        text: t(
          'Choose a report format once, then create reports in a few clicks.',
          'اختر شكل التقرير مرة واحدة، ثم أنشئ التقارير بنقرات قليلة.',
        ),
      },
      {
        screen: 'access',
        title: t('Access by role', 'الوصول حسب الدور'),
        text: t(
          'Radiologists, nurses and reception each see only what their work needs.',
          'يرى أطباء الأشعة والممرضون والاستقبال ما يحتاجه عملهم فقط.',
        ),
      },
    ],
    more: [
      {
        title: t('Queue', 'الدور'),
        text: t(
          'Booked and walk-in patients share one queue, moved forward by tokens.',
          'ينضم أصحاب المواعيد والمرضى دون موعد إلى دور واحد تنظمه الأرقام.',
        ),
      },
      {
        title: t('Images and PACS', 'الصور ونظام PACS'),
        text: t(
          'Store X-rays, CT and MRI images, and connect your PACS.',
          'خزّن صور الأشعة السينية والمقطعية والرنين المغناطيسي، واربط نظام PACS لديك.',
        ),
      },
      {
        title: t('Equipment alerts', 'تنبيهات الأجهزة'),
        text: t(
          'Get reminders to service and calibrate your machines.',
          'استلم تذكيرات بصيانة أجهزتك ومعايرتها.',
        ),
      },
      {
        title: t('SMS and email', 'الرسائل والبريد الإلكتروني'),
        text: t(
          'Tell patients when results are ready, or when an exam must be repeated.',
          'أبلغ المرضى عند جاهزية النتائج أو عند الحاجة إلى إعادة الفحص.',
        ),
      },
    ],
    faqs: [
      {
        question: t('What does a RIS do?', 'ماذا يفعل نظام RIS؟'),
        answer: t(
          'A radiology information system handles the queue, exams, reporting, results and billing of a radiology centre.',
          'يتولى نظام معلومات الأشعة الدور والفحوصات والتقارير والنتائج والفوترة في مركز الأشعة.',
        ),
      },
      {
        question: t('How is it different from a hospital system?', 'ما الفرق بينه وبين نظام المستشفى؟'),
        answer: t(
          'A RIS covers radiology only. A hospital management system covers everything from appointments and consultations to the lab and pharmacy.',
          'يغطي RIS الأشعة فقط، أما نظام إدارة المستشفى فيغطي كل شيء من المواعيد والاستشارات إلى المختبر والصيدلية.',
        ),
      },
      {
        question: t('Can we run it on our own servers?', 'هل يمكننا تشغيله على خوادمنا؟'),
        answer: t(
          'Yes. You can choose the cloud, your own servers or a mix of both.',
          'نعم. يمكنك اختيار السحابة أو خوادمك الخاصة أو مزيج منهما.',
        ),
      },
    ],
  },

  hrms: {
    title: t('Staff, shifts and payroll in one place', 'الموظفون والورديات والرواتب في مكان واحد'),
    lead: t(
      'HRMS handles routine HR work, from hiring and attendance to payroll and training.',
      'يتولى HRMS أعمال الموارد البشرية اليومية، من التوظيف والحضور إلى الرواتب والتدريب.',
    ),
    heroScreen: 'hrDashboard',
    screensTitle: t('What your HR team handles', 'ما يديره فريق الموارد البشرية'),
    modules: [
      {
        screen: 'hrEmployees',
        title: t('Employees', 'الموظفون'),
        text: t(
          'Keep contracts, visas, documents and pay details in one record, with renewal reminders.',
          'احتفظ بالعقود والتأشيرات والمستندات وبيانات الراتب في سجل واحد، مع تذكيرات التجديد.',
        ),
      },
      {
        screen: 'hrShifts',
        title: t('Shifts and rosters', 'الورديات والجداول'),
        text: t(
          'Plan shifts ahead and change them when someone is away.',
          'خطط للورديات مسبقًا وعدّلها عند غياب أحد الموظفين.',
        ),
      },
      {
        screen: 'hrTraining',
        title: t('Training', 'التدريب'),
        text: t(
          'Plan courses for new skills, policies and compliance.',
          'خطط لدورات المهارات الجديدة والسياسات والامتثال.',
        ),
      },
    ],
    more: [
      {
        title: t('Leave', 'الإجازات'),
        text: t(
          'Set your own leave types and rules, then approve requests quickly.',
          'حدد أنواع الإجازات وقواعدها، ثم وافق على الطلبات بسرعة.',
        ),
      },
      {
        title: t('Payroll', 'الرواتب'),
        text: t(
          'Calculate allowances, deductions, loans and gratuity automatically.',
          'احسب البدلات والاستقطاعات والقروض ومكافأة نهاية الخدمة تلقائيًا.',
        ),
      },
      {
        title: t('Recruitment', 'التوظيف'),
        text: t(
          'Post vacancies on a career portal and shortlist with filters.',
          'انشر الوظائف في بوابة التوظيف واختر المرشحين باستخدام عوامل التصفية.',
        ),
      },
      {
        title: t('Self-service', 'الخدمة الذاتية'),
        text: t(
          'Employees see payslips, loans and expense claims without asking HR.',
          'يطلع الموظفون على قسائم الرواتب والقروض والمصروفات دون الرجوع إلى الموارد البشرية.',
        ),
      },
      {
        title: t('Pay and benefits', 'الرواتب والمزايا'),
        text: t(
          'Set salary structures, incentives, insurance and other benefits.',
          'حدد هياكل الرواتب والحوافز والتأمين والمزايا الأخرى.',
        ),
      },
    ],
    faqs: [
      {
        question: t(
          'Can employees use the portal from anywhere?',
          'هل يمكن للموظفين استخدام البوابة من أي مكان؟',
        ),
        answer: t(
          'Usually through your company’s intranet or web portal, or the mobile app. Sign-in is protected because the portal holds personal and pay details.',
          'عادةً عبر الشبكة الداخلية أو بوابة الويب لشركتك أو تطبيق الجوال. والدخول محمي لأن البوابة تضم بيانات شخصية ومالية.',
        ),
      },
      {
        question: t('Is HRMS the same as HCM?', 'هل HRMS هو نفسه HCM؟'),
        answer: t(
          'Not quite. HRMS is the software that runs HR processes. HCM is broader and covers the whole employee life cycle in large enterprises.',
          'ليس تمامًا. HRMS هو البرنامج الذي يدير عمليات الموارد البشرية، أما HCM فأوسع ويشمل دورة حياة الموظف كاملة في المؤسسات الكبيرة.',
        ),
      },
      {
        question: t('Can we run it on our own servers?', 'هل يمكننا تشغيله على خوادمنا؟'),
        answer: t(
          'Yes. It can run in the cloud or on your premises, and be customised for your business.',
          'نعم. يمكن تشغيله في السحابة أو في مقر شركتك، وتخصيصه لنشاطك.',
        ),
      },
    ],
  },

  financials: {
    title: t('Know where your business stands', 'اعرف وضع شركتك المالي'),
    lead: t(
      'Financials connects purchasing, stock, sales and accounts for small and medium businesses.',
      'يربط Financials المشتريات والمخزون والمبيعات والحسابات للشركات الصغيرة والمتوسطة.',
    ),
    heroScreen: 'financeSummary',
    screensTitle: t('From purchase order to balance sheet', 'من أمر الشراء إلى الميزانية العمومية'),
    modules: [
      {
        screen: 'purchaseOrders',
        title: t('Purchasing', 'المشتريات'),
        text: t(
          'Order, reorder and compare vendors on price, quality and delivery.',
          'اطلب وأعد الطلب، وقارن المورّدين حسب السعر والجودة والتسليم.',
        ),
      },
      {
        screen: 'receivables',
        title: t('Receivables and payables', 'الذمم المدينة والدائنة'),
        text: t(
          'Get reminders before due dates, and reconcile with your bank.',
          'استلم تذكيرات قبل تواريخ الاستحقاق، وطابق حساباتك مع البنك.',
        ),
      },
      {
        screen: 'journal',
        title: t('Finance', 'المالية'),
        text: t(
          'Every journal posts to the ledger, ready for profit and loss and the balance sheet.',
          'يُرحَّل كل قيد إلى دفتر الأستاذ، جاهزًا لقائمة الأرباح والخسائر والميزانية.',
        ),
      },
      {
        screen: 'tax',
        title: t('Tax', 'الضرائب'),
        text: t(
          'Calculate GST or VAT on each transaction, with alerts before deadlines.',
          'احسب ضريبة GST أو القيمة المضافة لكل معاملة، مع تنبيهات قبل المواعيد النهائية.',
        ),
      },
    ],
    more: [
      {
        title: t('Sales', 'المبيعات'),
        text: t(
          'Take an order through to shipping, with several price lists.',
          'تابع الطلب حتى الشحن، مع قوائم أسعار متعددة.',
        ),
      },
      {
        title: t('Inventory', 'المخزون'),
        text: t(
          'See slow-moving stock, reorder in time and know where each item is stored.',
          'اكتشف المخزون البطيء، وأعد الطلب في وقته، واعرف مكان تخزين كل صنف.',
        ),
      },
      {
        title: t('Budgets', 'الميزانيات'),
        text: t(
          'Prepare budgets, compare them with actual spending and watch cash flow.',
          'أعد الميزانيات وقارنها بالإنفاق الفعلي وراقب التدفق النقدي.',
        ),
      },
    ],
    quote: {
      client: 'Oxotronix',
      product: 'ERP',
      text: 'It helps us to manage our stock better, track orders and deliveries, and helps us keep our customers happy. It has definitely helped us work faster and saved duplication of work.',
    },
    faqs: [
      {
        question: t('I have 20 employees. Is it worth it?', 'لدي 20 موظفًا. هل يستحق الأمر؟'),
        answer: t(
          'Yes. The software takes over repetitive work, so a small team can spend more time with customers.',
          'نعم. يتولى البرنامج الأعمال المتكررة، فيقضي الفريق الصغير وقتًا أطول مع العملاء.',
        ),
      },
      {
        question: t('Is this the same as a CRM?', 'هل هو نفسه نظام CRM؟'),
        answer: t(
          'No. A CRM manages customers. Financials also covers inventory, purchasing, sales and accounts.',
          'لا. يدير CRM العملاء، أما Financials فيشمل أيضًا المخزون والمشتريات والمبيعات والحسابات.',
        ),
      },
      {
        question: t('Does it run in the cloud?', 'هل يعمل في السحابة؟'),
        answer: t(
          'It can run in the cloud, on your own computers or partly in each.',
          'يمكن تشغيله في السحابة أو على أجهزتك أو بالجمع بينهما.',
        ),
      },
    ],
  },

  pos: {
    title: t('Faster checkout, fewer stock surprises', 'بيع أسرع ومخزون دون مفاجآت'),
    lead: t(
      'Retail POS brings billing, offers, stock and loyalty to one till, for one shop or many.',
      'يجمع Retail POS الفوترة والعروض والمخزون والولاء في نقطة بيع واحدة، لمتجر واحد أو أكثر.',
    ),
    heroScreen: 'posTill',
    screensTitle: t('Behind every sale', 'ما وراء كل عملية بيع'),
    modules: [
      {
        screen: 'posLoyalty',
        title: t('Payments and currencies', 'المدفوعات والعملات'),
        text: t(
          'Take cash, cards, credit, wallet and loyalty points, even on one bill.',
          'اقبل النقد والبطاقات والآجل والمحفظة ونقاط الولاء، حتى في فاتورة واحدة.',
        ),
      },
      {
        screen: 'posStock',
        title: t('Stock', 'المخزون'),
        text: t(
          'Check quantity, batch and expiry in each shop, and move stock between them.',
          'تحقق من الكمية والدفعة والصلاحية في كل متجر، وانقل المخزون بينها.',
        ),
      },
      {
        screen: 'posShifts',
        title: t('Shifts', 'الورديات'),
        text: t(
          'Open, close and return to shifts, and compare the sales of each one.',
          'افتح الورديات وأغلقها وارجع إليها، وقارن مبيعات كل منها.',
        ),
      },
    ],
    more: [
      {
        title: t('Product search', 'البحث عن المنتجات'),
        text: t(
          'Find a product by name, barcode, category or offer.',
          'ابحث عن المنتج بالاسم أو الرمز الشريطي أو الفئة أو العرض.',
        ),
      },
      {
        title: t('Offers and coupons', 'العروض والقسائم'),
        text: t(
          'The right discount, bundle or coupon is applied on each bill.',
          'يُطبَّق الخصم أو الباقة أو القسيمة المناسبة على كل فاتورة.',
        ),
      },
      {
        title: t('Shelf location', 'مكان الرف'),
        text: t(
          'The bill shows the rack, shelf and bin, so staff find items quickly.',
          'تُظهر الفاتورة الحامل والرف والصندوق، ليجد الموظفون الأصناف بسرعة.',
        ),
      },
      {
        title: t('Loyalty', 'الولاء'),
        text: t(
          'Set how points are earned and redeemed, in one shop or a whole chain.',
          'حدد كيفية كسب النقاط واستبدالها، في متجر واحد أو سلسلة كاملة.',
        ),
      },
    ],
    faqs: [
      {
        question: t('Can I use it in several shops?', 'هل يمكنني استخدامه في عدة متاجر؟'),
        answer: t(
          'Yes. It records sales in every location, for one shop or a chain.',
          'نعم. يسجل المبيعات في كل موقع، لمتجر واحد أو لسلسلة متاجر.',
        ),
      },
      {
        question: t('What do I need to run it?', 'ما الذي أحتاجه لتشغيله؟'),
        answer: t(
          'It can run in the cloud or on your premises, on a computer, tablet or phone.',
          'يمكن تشغيله في السحابة أو في مقرك، على حاسوب أو جهاز لوحي أو هاتف.',
        ),
      },
      {
        question: t('What is an e-warranty?', 'ما هو الضمان الإلكتروني؟'),
        answer: t(
          'A warranty emailed to the customer when the invoice is printed, for products such as blood pressure monitors. They don’t need to keep a paper copy.',
          'ضمان يُرسل إلى العميل بالبريد الإلكتروني عند طباعة الفاتورة، لمنتجات مثل أجهزة قياس ضغط الدم، فلا يحتاج إلى نسخة ورقية.',
        ),
      },
    ],
  },

  ecommerce: {
    title: t('Sell online, around the clock', 'بِع عبر الإنترنت على مدار الساعة'),
    lead: t(
      'E-commerce gives your business an online store and app, connected to your orders and stock.',
      'يمنح E-commerce نشاطك متجرًا إلكترونيًا وتطبيقًا متصلين بطلباتك ومخزونك.',
    ),
    heroScreen: 'shopCart',
    screensTitle: t('From browsing to paid order', 'من التصفح إلى الطلب المدفوع'),
    modules: [
      {
        screen: 'shopWishlist',
        title: t('Wish lists and favourites', 'قوائم الرغبات والمفضلة'),
        text: t(
          'Customers save products for later and get an alert when the price changes.',
          'يحفظ العملاء المنتجات لوقت لاحق ويستلمون تنبيهًا عند تغير السعر.',
        ),
      },
      {
        screen: 'shopPayment',
        title: t('Orders and payment', 'الطلبات والدفع'),
        text: t(
          'Offer cards, wallets and payment on delivery, then track delivery and returns.',
          'وفّر الدفع بالبطاقات والمحافظ وعند الاستلام، ثم تابع التوصيل والمرتجعات.',
        ),
      },
      {
        screen: 'shopAccess',
        title: t('Access by role', 'الوصول حسب الدور'),
        text: t(
          'Decide who on your team can view, change or export store data.',
          'حدد من في فريقك يمكنه عرض بيانات المتجر أو تعديلها أو تصديرها.',
        ),
      },
    ],
    more: [
      {
        title: t('Product catalogue', 'كتالوج المنتجات'),
        text: t(
          'Add descriptions, images and ingredients, and let customers filter by category, offer or brand.',
          'أضف الأوصاف والصور والمكونات، ودع العملاء يصفّون حسب الفئة أو العرض أو العلامة.',
        ),
      },
      {
        title: t('Offers and loyalty', 'العروض والولاء'),
        text: t('Create coupons, points and member levels.', 'أنشئ القسائم والنقاط ومستويات العضوية.'),
      },
      {
        title: t('Customer support', 'دعم العملاء'),
        text: t(
          'Answer in live chat, and collect reviews with photos.',
          'أجب عبر المحادثة المباشرة، واجمع التقييمات مع الصور.',
        ),
      },
      {
        title: t('Web and mobile', 'الويب والجوال'),
        text: t(
          'One shopping experience on a computer, tablet or phone.',
          'تجربة تسوق واحدة على الحاسوب والجهاز اللوحي والهاتف.',
        ),
      },
    ],
    faqs: [
      {
        question: t('Can it connect to my existing software?', 'هل يمكن ربطه ببرامجي الحالية؟'),
        answer: t(
          'Yes. Our team can connect it to your accounting and other business software.',
          'نعم. يمكن لفريقنا ربطه ببرنامج المحاسبة وبرامج الأعمال الأخرى لديك.',
        ),
      },
      {
        question: t('Will my team need training?', 'هل يحتاج فريقي إلى تدريب؟'),
        answer: t(
          'The app is made to be used without training. Our team will help if you have questions.',
          'صُمم التطبيق ليُستخدم دون تدريب، وسيساعدك فريقنا إذا كانت لديك أسئلة.',
        ),
      },
      {
        question: t('What does it do for a small business?', 'ماذا يقدم لنشاط صغير؟'),
        answer: t(
          'Customers can browse, compare and order at any time, without visiting your shop.',
          'يستطيع العملاء التصفح والمقارنة والطلب في أي وقت دون زيارة متجرك.',
        ),
      },
    ],
  },
};
