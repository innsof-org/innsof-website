import type { ScreenId } from '@/components/product-screens/library';
import type { Localized } from './types';

type TextItem = { title: Localized; text: Localized };

/** One page per entry in `solutions` (content/products.ts). Condensed from docs/content/03. */
export type SolutionPage = {
  title: Localized;
  lead: Localized;
  heroScreen: ScreenId;
  screensTitle: Localized;
  modules: (TextItem & { screen: ScreenId })[];
  features: TextItem[];
  /** Slugs of the products that include this solution. */
  products: string[];
};

const t = (en: string, ar: string): Localized => ({ en, ar });

export const solutionPages: Record<string, SolutionPage> = {
  'asset-management': {
    title: t('Know where every asset is', 'اعرف مكان كل أصل'),
    lead: t(
      'Track equipment, furniture and other assets from purchase to disposal, across every branch.',
      'تابع المعدات والأثاث والأصول الأخرى من الشراء حتى الاستبعاد في كل الفروع.',
    ),
    heroScreen: 'assetTransfers',
    screensTitle: t('From purchase to disposal', 'من الشراء إلى الاستبعاد'),
    modules: [
      {
        screen: 'assetPurchase',
        title: t('Purchase', 'الشراء'),
        text: t(
          'Record what you bought, from whom and for how much, linked to your accounts.',
          'سجّل ما اشتريته ومن أي مورّد وبأي سعر، مع ربطه بحساباتك.',
        ),
      },
      {
        screen: 'assetSales',
        title: t('Sale', 'البيع'),
        text: t(
          'Know the book value before you sell, and record the sale correctly.',
          'اعرف القيمة الدفترية قبل البيع، وسجّل العملية بشكل صحيح.',
        ),
      },
      {
        screen: 'assetDisposal',
        title: t('Disposal', 'الاستبعاد'),
        text: t(
          'Write off assets with the right approvals and a full record of each step.',
          'اشطب الأصول بالموافقات المطلوبة وبسجل كامل لكل خطوة.',
        ),
      },
    ],
    features: [
      {
        title: t('Location and condition', 'الموقع والحالة'),
        text: t(
          'See where each asset is, who uses it and what state it is in, even after a transfer.',
          'اعرف مكان كل أصل ومن يستخدمه وحالته، حتى بعد نقله.',
        ),
      },
      {
        title: t('Depreciation', 'الإهلاك'),
        text: t(
          'Set the rules once. Yearly depreciation and current value are worked out for you.',
          'حدد القواعد مرة واحدة، ليُحسب الإهلاك السنوي والقيمة الحالية تلقائيًا.',
        ),
      },
      {
        title: t('Barcodes', 'الرموز الشريطية'),
        text: t(
          'Tag assets and scan them to identify, find and value them.',
          'ضع الرموز على الأصول وامسحها لتحديدها وإيجادها وتقييمها.',
        ),
      },
      {
        title: t('Branches and departments', 'الفروع والأقسام'),
        text: t(
          'Manage all locations centrally, with access set by role.',
          'أدر كل المواقع مركزيًا، مع صلاحيات وصول حسب الدور.',
        ),
      },
      {
        title: t('Accounts', 'الحسابات'),
        text: t(
          'Each asset entry reaches the right account, so nothing is typed twice.',
          'يصل كل قيد للأصول إلى الحساب الصحيح، فلا يُكتب شيء مرتين.',
        ),
      },
      {
        title: t('Reports', 'التقارير'),
        text: t(
          'Check use and total cost of ownership, down to a single asset.',
          'راجع الاستخدام والتكلفة الإجمالية للملكية حتى مستوى الأصل الواحد.',
        ),
      },
    ],
    products: ['pharma'],
  },

  'finance-management': {
    title: t('Every branch in one set of accounts', 'حسابات موحدة لكل الفروع'),
    lead: t(
      'Run ledgers, payments, tax and budgets for shops, trading businesses and chains.',
      'أدر دفاتر الأستاذ والمدفوعات والضرائب والميزانيات للمتاجر والشركات التجارية وسلاسل المتاجر.',
    ),
    heroScreen: 'chartOfAccounts',
    screensTitle: t('What your finance team records', 'ما يسجله فريقك المالي'),
    modules: [
      {
        screen: 'journal',
        title: t('Journal vouchers', 'قيود اليومية'),
        text: t(
          'Record adjustments and internal transfers, with approval before they post.',
          'سجّل التسويات والتحويلات الداخلية، مع الموافقة قبل الترحيل.',
        ),
      },
      {
        screen: 'paymentVoucher',
        title: t('Payments and receipts', 'المدفوعات والمقبوضات'),
        text: t(
          'Pay and collect by cash, cheque or bank, with a record of each one.',
          'ادفع وحصّل نقدًا أو بشيك أو عبر البنك، مع سجل لكل عملية.',
        ),
      },
      {
        screen: 'cheques',
        title: t('Cheques', 'الشيكات'),
        text: t(
          'Follow post-dated, cleared and bounced cheques, both issued and received.',
          'تابع الشيكات المؤجلة والمحصّلة والمرتجعة، الصادرة منها والواردة.',
        ),
      },
    ],
    features: [
      {
        title: t('Receivables and payables', 'الذمم المدينة والدائنة'),
        text: t(
          'See what is overdue, apply payments to invoices and pay suppliers on time.',
          'اعرف المبالغ المتأخرة، وطابق الدفعات مع الفواتير، وادفع للمورّدين في الموعد.',
        ),
      },
      {
        title: t('Bank reconciliation', 'التسوية البنكية'),
        text: t(
          'Match bank and system entries automatically, then settle the differences.',
          'طابق قيود البنك والنظام تلقائيًا، ثم عالج الفروقات.',
        ),
      },
      {
        title: t('Recurring entries', 'القيود المتكررة'),
        text: t(
          'Rent, salaries and subscriptions post themselves on schedule.',
          'تُرحَّل الإيجارات والرواتب والاشتراكات تلقائيًا في موعدها.',
        ),
      },
      {
        title: t('Currencies and companies', 'العملات والشركات'),
        text: t(
          'Work in several currencies, and record deals between your own companies.',
          'اعمل بعدة عملات، وسجّل المعاملات بين شركاتك.',
        ),
      },
      {
        title: t('Budgets', 'الميزانيات'),
        text: t(
          'Set limits, compare them with actual spending and get an alert before you go over.',
          'ضع الحدود وقارنها بالإنفاق الفعلي، واستلم تنبيهًا قبل تجاوزها.',
        ),
      },
      {
        title: t('Tax and statements', 'الضرائب والقوائم المالية'),
        text: t(
          'Track tax due dates, and produce profit and loss, balance sheet and cash flow.',
          'تابع مواعيد الضرائب، وأصدر قوائم الأرباح والخسائر والميزانية والتدفق النقدي.',
        ),
      },
    ],
    products: ['financials', 'pharma', 'medcare'],
  },

  'inventory-management': {
    title: t('The right stock in every branch', 'المخزون المناسب في كل فرع'),
    lead: t(
      'Follow each item by batch, expiry and shelf, and move it to where it is needed.',
      'تابع كل صنف حسب الدفعة والصلاحية والرف، وانقله إلى حيث تحتاجه.',
    ),
    heroScreen: 'stockTransfers',
    screensTitle: t('Keep stock moving', 'حافظ على حركة المخزون'),
    modules: [
      {
        screen: 'stockRequest',
        title: t('Stock requests', 'طلبات المخزون'),
        text: t(
          'A branch that runs short can ask another for stock and see what is available.',
          'يمكن للفرع الذي ينقصه صنف أن يطلبه من فرع آخر ويرى الكمية المتوفرة.',
        ),
      },
      {
        screen: 'stockCount',
        title: t('Physical counts', 'الجرد الفعلي'),
        text: t(
          'Compare the shelf with the system, and find loss or errors early.',
          'قارن الرف بالنظام، واكتشف الفاقد أو الأخطاء مبكرًا.',
        ),
      },
      {
        screen: 'expiry',
        title: t('Expiry', 'الصلاحية'),
        text: t(
          'See what expires soon, while there is still time to sell or move it.',
          'اعرف ما تنتهي صلاحيته قريبًا وما زال هناك وقت لبيعه أو نقله.',
        ),
      },
    ],
    features: [
      {
        title: t('Item master', 'سجل الأصناف'),
        text: t(
          'One record per product: category, maker, price, unit and drug codes.',
          'سجل واحد لكل منتج: الفئة والشركة المصنّعة والسعر والوحدة ورموز الدواء.',
        ),
      },
      {
        title: t('Reorder levels', 'مستويات إعادة الطلب'),
        text: t(
          'Set them yourself, or let the system reorder from stock movement.',
          'حددها بنفسك، أو دع النظام يعيد الطلب حسب حركة المخزون.',
        ),
      },
      {
        title: t('Batch tracking', 'تتبع الدفعات'),
        text: t(
          'Find every unit of a batch quickly when there is a recall.',
          'اعثر على كل وحدات الدفعة بسرعة عند سحبها من السوق.',
        ),
      },
      {
        title: t('Shelf, rack and bin', 'الرف والحامل والصندوق'),
        text: t(
          'Staff can see exactly where a product is stored.',
          'يعرف الموظفون مكان تخزين المنتج بالضبط.',
        ),
      },
      {
        title: t('Barcodes and QR codes', 'الرموز الشريطية ورموز QR'),
        text: t(
          'Scan items in and out, with less typing and fewer mistakes.',
          'امسح الأصناف عند الدخول والخروج، بكتابة أقل وأخطاء أقل.',
        ),
      },
      {
        title: t('Mobile access', 'الوصول من الجوال'),
        text: t(
          'Check stock in any warehouse or branch from the mobile app.',
          'تحقق من المخزون في أي مستودع أو فرع من تطبيق الجوال.',
        ),
      },
    ],
    products: ['pharma', 'pos', 'lims', 'financials'],
  },

  'procurement-management': {
    title: t('Buy on time, at the right price', 'اشترِ في الوقت المناسب وبالسعر المناسب'),
    lead: t(
      'Manage requests, quotations, orders, deliveries and returns with all your vendors.',
      'أدر الطلبات وعروض الأسعار وأوامر الشراء والتسليم والمرتجعات مع كل المورّدين.',
    ),
    heroScreen: 'purchaseOrders',
    screensTitle: t('From request to receipt', 'من الطلب إلى الاستلام'),
    modules: [
      {
        screen: 'purchaseRequest',
        title: t('Purchase requests', 'طلبات الشراء'),
        text: t(
          'Branches ask for what they need, based on their stock.',
          'تطلب الفروع ما تحتاجه بناءً على مخزونها.',
        ),
      },
      {
        screen: 'quotation',
        title: t('Quotations', 'عروض الأسعار'),
        text: t(
          'Send one request to several vendors, then compare prices and lead times.',
          'أرسل طلبًا واحدًا إلى عدة مورّدين، ثم قارن الأسعار ومدد التسليم.',
        ),
      },
      {
        screen: 'purchaseReceipt',
        title: t('Purchase receipts', 'إيصالات الاستلام'),
        text: t(
          'Check deliveries against the order. Stock and amounts due update together.',
          'طابق التسليم مع أمر الشراء، ليُحدَّث المخزون والمبالغ المستحقة معًا.',
        ),
      },
    ],
    features: [
      {
        title: t('Vendor records', 'سجلات المورّدين'),
        text: t(
          'Products, past orders, discounts, ratings and delivery performance in one place.',
          'المنتجات والطلبات السابقة والخصومات والتقييمات وأداء التسليم في مكان واحد.',
        ),
      },
      {
        title: t('Vendor portal', 'بوابة المورّدين'),
        text: t(
          'Vendors send quotations, confirm orders and invoice you online.',
          'يرسل المورّدون عروض الأسعار ويؤكدون الطلبات ويصدرون الفواتير عبر الإنترنت.',
        ),
      },
      {
        title: t('Automatic reordering', 'إعادة الطلب التلقائية'),
        text: t(
          'Reorder from stock levels, sales trends or expected demand.',
          'أعد الطلب حسب مستويات المخزون أو اتجاهات المبيعات أو الطلب المتوقع.',
        ),
      },
      {
        title: t('Consignment', 'بضاعة الأمانة'),
        text: t(
          'Receive goods now, and be invoiced only when they sell.',
          'استلم البضاعة الآن، ولا تصدر فاتورتها إلا عند بيعها.',
        ),
      },
      {
        title: t('Returns', 'المرتجعات'),
        text: t(
          'Record damaged or wrong goods, so you pay only what you owe.',
          'سجّل البضاعة التالفة أو الخاطئة، لتدفع المستحق عليك فقط.',
        ),
      },
      {
        title: t('Reports', 'التقارير'),
        text: t(
          'Follow purchase trends, order cycles and vendor performance.',
          'تابع اتجاهات الشراء ودورات الطلب وأداء المورّدين.',
        ),
      },
    ],
    products: ['pharma', 'financials'],
  },
};
