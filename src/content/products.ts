import type { Localized } from './types';

export type Product = { slug: string; name: string; group: 'healthcare' | 'business'; summary: Localized };

export const products: Product[] = [
  {
    slug: 'pharma',
    name: 'Pharma',
    group: 'healthcare',
    summary: { en: 'ERP for retail and wholesale pharmacies.', ar: 'نظام إدارة لصيدليات التجزئة والجملة.' },
  },
  {
    slug: 'medcare',
    name: 'Medcare',
    group: 'healthcare',
    summary: { en: 'ERP for clinics and medical centres.', ar: 'نظام إدارة للعيادات والمراكز الطبية.' },
  },
  {
    slug: 'emr',
    name: 'Doctor EMR',
    group: 'healthcare',
    summary: { en: 'Patient records for doctors.', ar: 'سجلات المرضى للأطباء.' },
  },
  {
    slug: 'lims',
    name: 'LIMS',
    group: 'healthcare',
    summary: { en: 'Laboratory information system.', ar: 'نظام معلومات المختبر.' },
  },
  {
    slug: 'ris',
    name: 'RIS',
    group: 'healthcare',
    summary: { en: 'Radiology information system.', ar: 'نظام معلومات الأشعة.' },
  },
  {
    slug: 'hrms',
    name: 'HRMS',
    group: 'business',
    summary: { en: 'Staff, attendance and payroll.', ar: 'الموظفون والحضور والرواتب.' },
  },
  {
    slug: 'financials',
    name: 'Financials',
    group: 'business',
    summary: { en: 'Accounts and financial reports.', ar: 'الحسابات والتقارير المالية.' },
  },
  {
    slug: 'pos',
    name: 'Retail POS',
    group: 'business',
    summary: { en: 'Point of sale and billing.', ar: 'نقاط البيع والفوترة.' },
  },
  {
    slug: 'ecommerce',
    name: 'E-commerce',
    group: 'business',
    summary: { en: 'Online store for your business.', ar: 'متجر إلكتروني لنشاطك.' },
  },
];

export const productGroups = (['healthcare', 'business'] as const).map((id) => ({
  id,
  items: products.filter((p) => p.group === id),
}));

export const solutions: { slug: string; name: Localized }[] = [
  { slug: 'asset-management', name: { en: 'Asset management', ar: 'إدارة الأصول' } },
  { slug: 'finance-management', name: { en: 'Finance management', ar: 'الإدارة المالية' } },
  { slug: 'inventory-management', name: { en: 'Inventory management', ar: 'إدارة المخزون' } },
  { slug: 'procurement-management', name: { en: 'Procurement management', ar: 'إدارة المشتريات' } },
];
