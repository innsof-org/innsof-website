import type { ScreenId } from '@/components/product-screens/library';
import type { Localized } from './types';

type TextItem = { title: Localized; text: Localized };

export const pharmaModules: (TextItem & { screen: ScreenId })[] = [
  {
    screen: 'till',
    title: { en: 'Retail POS', ar: 'نقاط البيع' },
    text: {
      en: 'Scan, search and bill in more than one currency, with offers applied for you.',
      ar: 'امسح وابحث وأصدر الفواتير بأكثر من عملة، مع تطبيق العروض تلقائيًا.',
    },
  },
  // The product has no low-stock screen to show yet, so this one shows expiry dates. See DESIGN.md section 12.
  {
    screen: 'expiry',
    title: { en: 'Inventory', ar: 'المخزون' },
    text: {
      en: 'Set reorder levels and get low-stock alerts.',
      ar: 'حدد مستويات إعادة الطلب واستلم تنبيهات انخفاض المخزون.',
    },
  },
  {
    screen: 'purchaseOrders',
    title: { en: 'Procurement', ar: 'المشتريات' },
    text: { en: 'Follow every order from request to delivery.', ar: 'تابع كل طلب من تقديمه حتى تسليمه.' },
  },
  {
    screen: 'journal',
    title: { en: 'Finance and accounts', ar: 'المالية والحسابات' },
    text: {
      en: 'Handle payments and receipts, allocate costs and track profit.',
      ar: 'أدر المدفوعات والمقبوضات ووزع التكاليف وتابع الأرباح.',
    },
  },
];

export const pharmaQuote = {
  client: 'Raf Healthcare',
  product: 'Pharma',
  text: 'Since we have multiple outlets and distribution channels, we were finding it a bit difficult to manage it efficiently. All this changed once we implemented Innsof Pharma.',
};
