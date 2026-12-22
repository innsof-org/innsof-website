/** Sample data for the product screens. Labels and columns are the real product's; values are invented. */
export type Medicine = {
  name: string;
  dosage: string;
  intake: string;
  duration: string;
  unit: string;
  batch: string;
  expiry: string;
  price: number;
};

export const firstMedicine: Medicine = {
  name: 'Paracetamol 500 mg tab 24’s',
  dosage: '1 tab, 3 times a day',
  intake: 'After food',
  duration: '5 days',
  unit: 'PKT24',
  batch: 'BT1',
  expiry: '31/10/2027',
  price: 5.85,
};

export const favouriteMedicines: Medicine[] = [
  {
    name: 'Vitamin C 1 g tab 10’s',
    dosage: '1 tab, once a day',
    intake: 'After food',
    duration: '10 days',
    unit: 'PKT10',
    batch: 'VC118',
    expiry: '31/08/2027',
    price: 12,
  },
  {
    name: 'Saline nasal spray 30 ml',
    dosage: '2 sprays, 3 times a day',
    intake: 'Any time',
    duration: '7 days',
    unit: 'EACH',
    batch: 'SN402',
    expiry: '30/11/2027',
    price: 18.5,
  },
  {
    name: 'Cough syrup 100 ml',
    dosage: '5 ml, 3 times a day',
    intake: 'After food',
    duration: '5 days',
    unit: 'EACH',
    batch: 'CS077',
    expiry: '31/01/2028',
    price: 14.25,
  },
];

/** Adds prices in whole dirhams so totals never pick up rounding errors. */
export const billTotal = (items: Medicine[]) =>
  (items.reduce((sum, item) => sum + Math.round(item.price * 100), 0) / 100).toFixed(2);
