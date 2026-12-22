import type { ReactNode } from 'react';
import { LabOrdersScreen, PortalScreen, ResultsScreen, TokenScreen } from './medcare';
import type { Column } from './parts';
import { ExpiryScreen, JournalScreen, PurchaseOrdersScreen } from './pharma';
import { TableScreen } from './table-screen';
import { CartScreen, TillScreen } from './till';

/**
 * Every product screen by name, for content files to refer to.
 * Labels and columns come from the captures on the old site. Rows are invented, with no real people,
 * clients or suppliers. Innsof still has to check each screen against the current product.
 */
const check = (on: boolean) => <i className={on ? 'screen-check is-on' : 'screen-check'} />;
const active = { tone: 'done', text: 'Active' } as const;

const assetMenu = ['Purchase', 'Asset Transfer', 'Asset Sales', 'Asset Disposal'];
const stockMenu = ['Stock Request', 'Stock Transfer', 'Stock Receipt', 'Stock PhysicalCount'];
const financeMenu = ['Journal Voucher', 'Payment', 'Receipt', 'Cheque Handling'];
const buyingMenu = ['Dashboard', 'Transaction', 'Reports'];

const assetColumns: Column[] = [
  { label: 'Asset ID' },
  { label: 'Trans Date', from: 'sm' },
  { label: 'Busunit', from: 'md' },
  { label: 'Site', from: 'lg' },
  { label: 'Status' },
];

const accessColumns: Column[] = [
  { label: 'Role Name' },
  { label: 'View' },
  { label: 'Create' },
  { label: 'Edit' },
  { label: 'Import', from: 'sm' },
  { label: 'Export', from: 'sm' },
  { label: 'Cancel', from: 'md' },
];

export const screens = {
  // Medcare and Pharma
  portal: () => <PortalScreen />,
  token: () => <TokenScreen />,
  labOrders: () => <LabOrdersScreen />,
  results: () => <ResultsScreen />,
  till: () => <TillScreen />,
  expiry: () => <ExpiryScreen />,
  purchaseOrders: () => <PurchaseOrdersScreen />,
  journal: () => <JournalScreen />,
  topSold: () => (
    <TableScreen
      name="Sales"
      menu={['Sales Target', 'Sales Summary', 'Sales Detailed']}
      active="Sales Summary"
      label="Innsof sales summary"
      title="Top Sold Items"
      columns={[
        { label: 'Item', wrap: true },
        { label: 'Sales (QAR)', numeric: true },
        { label: 'Item Sold', numeric: true, from: 'sm' },
      ]}
      rows={[
        ['Vitamin C 1 g tab 10’s', '3,120.00', 260],
        ['Saline nasal spray 30 ml', '2,590.00', 140],
        ['Cough syrup 100 ml', '1,710.00', 120],
        ['Paracetamol 500 mg tab 24’s', '1,228.50', 210],
        ['Famotidine 20 mg tab 30’s', '990.00', 55],
      ]}
    />
  ),

  // Solutions
  assetTransfers: () => (
    <TableScreen
      name="Asset"
      menu={assetMenu}
      active="Asset Transfer"
      label="Innsof asset transfers"
      title="Asset Transfer"
      action="Create New"
      stats={[
        ['Total', 13],
        ['New', 1, 'new'],
        ['Completed', 11, 'done'],
        ['Cancelled', 1],
      ]}
      columns={[
        { label: 'Asset ID' },
        { label: 'Trans Date', from: 'sm' },
        { label: 'From Busunit', from: 'md' },
        { label: 'From Site', from: 'lg' },
        { label: 'Status' },
      ]}
      rows={[
        ['AT-01012', '02/03/2027', 'Branch 1', 'Branch 1', { tone: 'new', text: 'new' }],
        ['AT-01011', '01/03/2027', 'Branch 2', 'Branch 2', { tone: 'cancelled', text: 'cancelled' }],
        ['AT-01010', '27/02/2027', 'Main store', 'Main store', { tone: 'done', text: 'done' }],
        ['AT-01009', '24/02/2027', 'Branch 1', 'Branch 1', { tone: 'done', text: 'done' }],
        ['AT-01008', '20/02/2027', 'Main store', 'Main store', { tone: 'done', text: 'done' }],
      ]}
    />
  ),
  assetPurchase: () => (
    <TableScreen
      name="Asset"
      menu={assetMenu}
      active="Purchase"
      label="Innsof asset purchase"
      title="Purchase"
      action="Create New"
      fields={[
        ['Busunit', 'Main store'],
        ['Site', 'Main store'],
        ['Date', '02/03/2027'],
        ['Supplier Inv Amt', '13,440'],
      ]}
      columns={[
        { label: 'Asset Class', from: 'md' },
        { label: 'Description', wrap: true },
        { label: 'Qty', numeric: true },
        { label: 'Price', numeric: true, from: 'sm' },
        { label: 'Total', numeric: true },
      ]}
      rows={[
        ['COMP', 'Desktop computer', 4, '2,000', '8,000'],
        ['COMP', 'Barcode scanner', 5, '560', '2,800'],
        ['COMP', 'Label printer', 2, '680', '1,360'],
        ['COMP', 'UPS 1 kVA', 1, '1,280', '1,280'],
      ]}
    />
  ),
  assetSales: () => (
    <TableScreen
      name="Asset"
      menu={assetMenu}
      active="Asset Sales"
      label="Innsof asset sales"
      title="Asset Sales"
      action="Create New"
      stats={[
        ['Total', 8],
        ['New', 2, 'new'],
        ['Completed', 6, 'done'],
        ['Cancelled', 0],
      ]}
      columns={assetColumns}
      rows={[
        ['00001008', '26/02/2027', 'Main store', 'Main store', { tone: 'new', text: 'new' }],
        ['00001007', '19/02/2027', 'Main store', 'Main store', { tone: 'done', text: 'done' }],
        ['00001006', '08/02/2027', 'Branch 2', 'Branch 2', { tone: 'new', text: 'new' }],
        ['00001005', '30/01/2027', 'Branch 1', 'Branch 1', { tone: 'done', text: 'done' }],
      ]}
    />
  ),
  assetDisposal: () => (
    <TableScreen
      name="Asset"
      menu={assetMenu}
      active="Asset Disposal"
      label="Innsof asset disposal"
      title="Asset Disposal"
      action="Create New"
      stats={[
        ['Total', 5],
        ['New', 1, 'new'],
        ['Completed', 4, 'done'],
        ['Cancelled', 0],
      ]}
      columns={assetColumns}
      rows={[
        ['00001012', '25/02/2027', 'Main store', 'Main store', { tone: 'new', text: 'new' }],
        ['00001011', '16/02/2027', 'Branch 1', 'Branch 1', { tone: 'done', text: 'done' }],
        ['00001010', '03/02/2027', 'Main store', 'Main store', { tone: 'done', text: 'done' }],
        ['00001009', '21/01/2027', 'Branch 2', 'Branch 2', { tone: 'done', text: 'done' }],
      ]}
    />
  ),
  stockTransfers: () => (
    <TableScreen
      name="Inventory"
      menu={stockMenu}
      active="Stock Transfer"
      label="Innsof stock transfers"
      title="Stock Transfer"
      action="Create New"
      stats={[
        ['Total', 48],
        ['New', 6, 'new'],
        ['Completed', 40, 'done'],
        ['Cancelled', 2],
      ]}
      columns={[
        { label: 'Transfer ID' },
        { label: 'Trans Date', from: 'md' },
        { label: 'From Busunit', from: 'sm' },
        { label: 'To Busunit', from: 'sm' },
        { label: 'Status' },
      ]}
      rows={[
        ['ST-02634', '02/03/2027', 'Main store', 'Branch 1', { tone: 'new', text: 'new' }],
        ['ST-02633', '02/03/2027', 'Main store', 'Branch 2', { tone: 'done', text: 'done' }],
        ['ST-02632', '01/03/2027', 'Branch 2', 'Branch 1', { tone: 'done', text: 'delivered' }],
        ['ST-02631', '01/03/2027', 'Main store', 'Branch 1', { tone: 'done', text: 'delivered' }],
        ['ST-02630', '28/02/2027', 'Branch 1', 'Main store', { tone: 'done', text: 'delivered' }],
      ]}
    />
  ),
  stockRequest: () => (
    <TableScreen
      name="Inventory"
      menu={stockMenu}
      active="Stock Request"
      label="Innsof stock request"
      title="Stock Request"
      action="Create New"
      fields={[
        ['Busunit', 'Branch 1'],
        ['To Busunit', 'Main store'],
        ['Date', '02/03/2027'],
        ['Type', 'Urgent'],
      ]}
      columns={[
        { label: 'Item', wrap: true },
        { label: 'Unit', from: 'sm' },
        { label: 'Qty', numeric: true },
      ]}
      rows={[
        ['Paracetamol 500 mg tab 24’s', 'PKT24', 10],
        ['Vitamin C 1 g tab 10’s', 'PKT10', 5],
        ['Saline nasal spray 30 ml', 'EACH', 6],
        ['Famotidine 20 mg tab 30’s', 'PKT30', 2],
      ]}
    />
  ),
  stockCount: () => (
    <TableScreen
      name="Inventory"
      menu={stockMenu}
      active="Stock PhysicalCount"
      label="Innsof stock physical count"
      title="Stock Physical Count"
      action="Create New"
      fields={[
        ['Busunit', 'Main store'],
        ['Site', 'Main store'],
        ['Date', '02/03/2027'],
        ['Shelf', 'General'],
      ]}
      columns={[
        { label: 'Item', wrap: true },
        { label: 'Batch', from: 'lg' },
        { label: 'Current Qty', numeric: true, from: 'sm' },
        { label: 'Count Qty', numeric: true, from: 'sm' },
        { label: 'Difference', numeric: true },
      ]}
      rows={[
        ['Famotidine 20 mg tab 30’s', '5175', 12, 12, 0],
        ['Clobetasol ointment 25 g', '153K', 2, 1, 1],
        ['Paracetamol 500 mg tab 24’s', 'BT1', 19, 19, 0],
        ['Carbamazepine 400 mg tab 30’s', 'TCPY6', 4, 4, 0],
      ]}
    />
  ),
  chartOfAccounts: () => (
    <TableScreen
      name="Finance"
      label="Innsof chart of accounts"
      title="Chart of accounts"
      action="New Account"
      segments={['Asset', 'Liabilities']}
      columns={[
        { label: 'Account' },
        { label: 'Description', wrap: true },
        { label: 'Account Type', from: 'sm' },
      ]}
      rows={[
        ['10102001', 'Buildings', 'Asset'],
        ['10103001', 'Furniture and Fixture', 'Asset'],
        ['10104001', 'Computer and Equipment', 'Asset'],
        ['10105001', 'Electronic Machines', 'Asset'],
        ['10106001', 'Motor Vehicles', 'Asset'],
      ]}
    />
  ),
  paymentVoucher: () => (
    <TableScreen
      name="Finance"
      menu={financeMenu}
      active="Payment"
      label="Innsof payment voucher"
      title="Payment Voucher"
      action="Create New"
      segments={['Cash', 'Cheque', 'Bank']}
      columns={[
        { label: 'Account', wrap: true },
        { label: 'Comments', wrap: true, from: 'md' },
        { label: 'Debit', numeric: true },
        { label: 'Credit', numeric: true },
      ]}
      rows={[
        ['Maintenance, main store', 'Maintenance for February', '500', '0'],
        ['Maintenance, Branch 1', 'Maintenance for February', '300', '0'],
        ['Maintenance, Branch 2', 'Maintenance for February', '300', '0'],
        ['Cash', 'Paid to contractor', '0', '1,100'],
      ]}
    />
  ),
  cheques: () => (
    <TableScreen
      name="Finance"
      menu={financeMenu}
      active="Cheque Handling"
      label="Innsof cheque handling"
      title="Cheque Handling"
      action="Create New"
      fields={[
        ['PDC Type', 'PDC Issued'],
        ['Cheque Action', 'Clearing'],
        ['From Date', '01/02/2027'],
        ['To Date', '02/03/2027'],
      ]}
      columns={[
        { label: 'Cheque No' },
        { label: 'PDC Account', wrap: true, from: 'md' },
        { label: 'Cheque Date', from: 'sm' },
        { label: 'Cheque Amt', numeric: true },
      ]}
      rows={[
        ['1001015', 'PD Cheques Issued', '01/03/2027', '3,705'],
        ['1001014', 'PD Cheques Issued', '25/02/2027', '1,250'],
        ['1001013', 'PD Cheques Issued', '18/02/2027', '2,400'],
        ['1001012', 'PD Cheques Issued', '09/02/2027', '980'],
      ]}
    />
  ),
  purchaseRequest: () => (
    <TableScreen
      name="Procurement"
      menu={buyingMenu}
      active="Transaction"
      label="Innsof purchase request"
      title="Purchase Request"
      action="Create New"
      fields={[
        ['Busunit', 'Branch 1'],
        ['Site', 'Branch 1'],
        ['Date', '01/03/2027'],
      ]}
      columns={[
        { label: 'Item', wrap: true },
        { label: 'Unit', from: 'sm' },
        { label: 'Qty', numeric: true },
      ]}
      rows={[
        ['Sunscreen lotion 50 g', 'EACH', 12],
        ['Hair repair shampoo 400 ml', 'EACH', 6],
        ['Hand sanitiser 500 ml', 'EACH', 24],
        ['Digital thermometer', 'EACH', 10],
      ]}
    />
  ),
  quotation: () => (
    <TableScreen
      name="Procurement"
      menu={buyingMenu}
      active="Transaction"
      label="Innsof request for quotation"
      title="Request For Quote"
      action="Save As Draft"
      fields={[
        ['Busunit', 'Main store'],
        ['Reference No', '2'],
        ['Date', '01/03/2027'],
      ]}
      columns={[
        { label: 'Item', wrap: true },
        { label: 'Unit', from: 'md' },
        { label: 'Qty', numeric: true },
        { label: 'Price', numeric: true, from: 'sm' },
        { label: 'Total', numeric: true },
      ]}
      rows={[
        ['Sunscreen lotion 50 g', 'EACH', 12, '31.00', '372.00'],
        ['Hair repair shampoo 400 ml', 'EACH', 6, '22.50', '135.00'],
        ['Hand sanitiser 500 ml', 'EACH', 24, '9.00', '216.00'],
        ['Digital thermometer', 'EACH', 10, '14.00', '140.00'],
      ]}
    />
  ),
  purchaseReceipt: () => (
    <TableScreen
      name="Procurement"
      menu={buyingMenu}
      active="Transaction"
      label="Innsof purchase receipt"
      title="Purchase Receipt"
      action="Create New"
      fields={[
        ['Busunit', 'Main store'],
        ['Site', 'Main store'],
        ['Date', '02/03/2027'],
        ['Supplier Inv Amt', '863.00'],
      ]}
      columns={[
        { label: 'Item', wrap: true },
        { label: 'Batch', from: 'lg' },
        { label: 'Expiry', from: 'md' },
        { label: 'Qty', numeric: true },
        { label: 'Total', numeric: true },
      ]}
      rows={[
        ['Sunscreen lotion 50 g', 'SL204', '31/10/2028', 12, '372.00'],
        ['Hair repair shampoo 400 ml', 'HR118', '30/06/2028', 6, '135.00'],
        ['Hand sanitiser 500 ml', 'HS077', '31/12/2028', 24, '216.00'],
        ['Digital thermometer', 'DT310', '', 10, '140.00'],
      ]}
    />
  ),

  // Doctor EMR
  emrVisits: () => (
    <TableScreen
      name="Doctor EMR"
      label="Doctor EMR visit summary"
      tabs={[
        'Summary',
        'Vitals',
        'Complaints & Diagnosis',
        'HPI',
        'Meds & Allergy',
        'History',
        'Diagnosis',
        'Treatment',
      ]}
      tab="Summary"
      columns={[
        { label: 'Code' },
        { label: 'Date Time', from: 'sm' },
        { label: 'Department', from: 'md' },
        { label: 'Diagnosis' },
        { label: 'Details', from: 'lg' },
      ]}
      rows={[
        ['OP/24-CL10549', '02/03/2027 11:10 AM', 'ENT', 'Consulting', 'Details'],
        ['OP/24-CL10431', '09/02/2027 10:40 AM', 'ENT', 'Follow-up', 'Details'],
        ['OP/24-CL10312', '18/01/2027 09:20 AM', 'ENT', 'Follow-up', 'Details'],
        ['OP/24-CL10279', '04/01/2027 02:30 PM', 'ENT', 'Consulting', 'Details'],
        ['OP/24-CL10262', '15/12/2026 11:00 AM', 'ENT', 'Follow-up', 'Details'],
      ]}
    />
  ),
  emrQueue: () => (
    <TableScreen
      name="Doctor EMR"
      label="Doctor EMR queue"
      title="Queue"
      stats={[
        ['Current Token', 'MA-11', 'new'],
        ['Next Token', 'MA-12'],
        ['Waiting', 4],
        ['Done', 6, 'done'],
      ]}
      columns={[{ label: 'Token' }, { label: 'Time' }, { label: 'Status' }]}
      rows={[
        ['MA-11', '10:00 AM', { tone: 'new', text: 'With Doctor' }],
        ['MA-12', '10:10 AM', 'Waiting'],
        ['MA-13', '10:15 AM', 'Waiting'],
        ['MA-14', '10:30 AM', 'Waiting'],
        ['MA-15', '10:45 AM', 'Waiting'],
      ]}
    />
  ),
  emrTreatment: () => (
    <TableScreen
      name="Doctor EMR"
      label="Doctor EMR prescription"
      tabs={['Summary', 'Vitals', 'Complaints & Diagnosis', 'Investigations', 'Treatment']}
      tab="Treatment"
      columns={[
        { label: 'Drug', wrap: true },
        { label: 'Dosage & Frequency' },
        { label: 'Intake', from: 'md' },
        { label: 'Duration', from: 'sm' },
      ]}
      rows={[
        ['Paracetamol 500 mg tab', '1 tab, 3 times a day', 'After food', '5 days'],
        ['Vitamin C 1 g tab', '1 tab, once a day', 'After food', '10 days'],
        ['Cough syrup 100 ml', '5 ml, 3 times a day', 'After food', '5 days'],
        ['Saline nasal spray 30 ml', '2 sprays, 3 times a day', 'Any time', '7 days'],
      ]}
    />
  ),
  emrHistory: () => (
    <TableScreen
      name="Doctor EMR"
      label="Doctor EMR medical history"
      tabs={['Summary', 'Vitals', 'HPI', 'Meds & Allergy', 'History', 'Diagnosis', 'Treatment']}
      tab="History"
      segments={['Medical History', 'Surgical History', 'Social History', 'Family History']}
      columns={[
        { label: 'Medical', wrap: true },
        { label: 'Start Date' },
        { label: 'Occurrence', from: 'md' },
        { label: 'Status', from: 'sm' },
      ]}
      rows={[
        ['01000 Hypertension', '04/06/2021', 'Ongoing', active],
        ['01002 Asthma', '12/09/2015', 'Seasonal', active],
        ['01003 Diabetes', '20/11/2023', 'Ongoing', active],
      ]}
    />
  ),

  emrLabOrders: () => <LabOrdersScreen name="Doctor EMR" />,

  // LIMS
  limsDashboard: () => (
    <TableScreen
      name="LIMS"
      menu={['Dashboard', 'Registration', 'Appointments', 'Consultation', 'Setup']}
      active="Dashboard"
      label="LIMS dashboard"
      stats={[
        ['Total Patients', 48],
        ['Queue', 9, 'new'],
        ['Hold/Cancel', 2],
        ['Collected', 37, 'done'],
      ]}
      title="Orders"
      columns={[
        { label: 'Id' },
        { label: 'Token No.', from: 'sm' },
        { label: 'Date', from: 'md' },
        { label: 'Status' },
        { label: 'Print PDF', from: 'lg' },
      ]}
      rows={[
        ['OP/24-CL10549', 'MA-48', '02/03/2027', { tone: 'new', text: 'Pending' }, 'Print'],
        ['OP/24-CL10548', 'MA-47', '02/03/2027', { tone: 'done', text: 'Done' }, 'Print'],
        ['OP/24-CL10546', 'MA-46', '02/03/2027', { tone: 'done', text: 'Done' }, 'Print'],
        ['OP/24-CL10545', 'MA-45', '02/03/2027', { tone: 'new', text: 'Pending' }, 'Print'],
        ['OP/24-CL10541', 'MA-44', '02/03/2027', { tone: 'done', text: 'Done' }, 'Print'],
      ]}
    />
  ),
  limsSamples: () => (
    <TableScreen
      name="LIMS"
      label="LIMS sample collection"
      title="Sample Collection"
      action="Sample Collected"
      columns={[
        { label: 'Serum', wrap: true },
        { label: 'Sample Collected' },
        { label: 'OutSourced', from: 'sm' },
      ]}
      rows={[
        ['021 Glucose Fasting', check(true), check(false)],
        ['025 Glucose Tolerance Test (GTT)', check(true), check(false)],
        ['029 Cholesterol (Total)', check(true), check(false)],
        ['036 Serum Creatinine', check(false), check(false)],
        ['037 Uric Acid', check(false), check(true)],
      ]}
    />
  ),
  limsResultEntry: () => (
    <TableScreen
      name="LIMS"
      label="LIMS result entry"
      fields={[
        ['Test', '025 GTT'],
        ['Status', 'Verified'],
        ['Invoice No', 'BI-10322'],
        ['Sample Date', '02/03/2027'],
      ]}
      columns={[
        { label: 'Description', wrap: true },
        { label: 'Result', numeric: true },
        { label: 'Unit', from: 'sm' },
        { label: 'Ref Range' },
      ]}
      rows={[
        ['Fasting Blood Glucose', 88, 'mg/dl', '<95'],
        ['1 Hr Post Prandial', 142, 'mg/dl', '<180'],
        ['2 Hr Post Prandial', 118, 'mg/dl', '<155'],
        ['3 Hr Post Prandial', 96, 'mg/dl', '<140'],
      ]}
    />
  ),
  limsPackages: () => (
    <TableScreen
      name="LIMS"
      label="LIMS health packages"
      title="Packages"
      action="Create"
      stats={[
        ['Total', 5],
        ['Active', 4, 'done'],
        ['Inactive', 1],
      ]}
      columns={[
        { label: 'Package #', from: 'sm' },
        { label: 'Package Name', wrap: true },
        { label: 'Status' },
      ]}
      rows={[
        ['01003', 'Routine Checkup', active],
        ['01004', 'Executive Checkup', active],
        ['01005', 'Diabetes Package', active],
        ['01006', 'Heart Package', active],
        ['01007', 'Kidney Function Package', { tone: 'cancelled', text: 'Inactive' }],
      ]}
    />
  ),

  // RIS
  risWorklist: () => (
    <TableScreen
      name="RIS"
      label="RIS patient list"
      title="Patient Details"
      segments={['All', 'Consulted', 'Not Consulted', 'Cancelled']}
      columns={[
        { label: 'Token No' },
        { label: 'Date', from: 'sm' },
        { label: 'Investigation' },
        { label: 'Status', from: 'xs' },
      ]}
      rows={[
        ['DA-12', '02/03/2027 | 4:30 pm', 'XRay', { tone: 'new', text: 'Waiting' }],
        ['KA-10', '02/03/2027 | 4:10 pm', 'CT, XRay', { tone: 'done', text: 'Consulted' }],
        ['KA-09', '02/03/2027 | 3:50 pm', 'USS', { tone: 'done', text: 'Consulted' }],
        ['DA-11', '02/03/2027 | 3:30 pm', 'CT', { tone: 'done', text: 'Consulted' }],
        ['RA-07', '02/03/2027 | 3:00 pm', 'XRay', { tone: 'cancelled', text: 'Cancelled' }],
      ]}
    />
  ),
  risBilling: () => (
    <TableScreen
      name="RIS"
      label="RIS billing"
      stats={[
        ['Subtotal (QAR)', '420.00'],
        ['Additional Discount(%)', '0.00'],
        ['Net Total', '420.00', 'done'],
      ]}
      columns={[
        { label: 'List of Services', wrap: true },
        { label: 'Unit', numeric: true, from: 'sm' },
        { label: 'Discount', numeric: true, from: 'md' },
        { label: 'Net Amt', numeric: true },
      ]}
      rows={[
        ['201 Chest X-ray (P. A.)', 1, 0, '120.00'],
        ['205 Chest X-ray for Ribs', 1, 0, '120.00'],
        ['USS Abdomen', 1, 0, '180.00'],
      ]}
    />
  ),
  risReports: () => (
    <TableScreen
      name="RIS"
      label="RIS investigations"
      segments={['Radiology Report', 'Lab Report', 'Investigation']}
      columns={[{ label: 'Name', wrap: true }, { label: 'Type', from: 'sm' }, { label: 'Status' }]}
      rows={[
        ['201 Chest X-ray (P. A.)', 'Radiology', { tone: 'done', text: 'Verified' }],
        ['205 Chest X-ray for Ribs', 'Radiology', { tone: 'done', text: 'Verified' }],
        ['USS Abdomen', 'Radiology', { tone: 'done', text: 'Verified' }],
        ['CT Sinuses', 'Radiology', { tone: 'new', text: 'New' }],
      ]}
    />
  ),
  access: () => (
    <TableScreen
      name="Innsof"
      label="Innsof role access"
      title="Roles"
      action="Create"
      columns={accessColumns}
      rows={[
        ['Doctor', check(true), check(true), check(true), check(false), check(true), check(false)],
        ['Reception', check(true), check(true), check(false), check(false), check(false), check(true)],
        ['Lab Sample', check(true), check(true), check(false), check(false), check(false), check(false)],
        ['Xray', check(true), check(true), check(true), check(false), check(false), check(false)],
        ['Pharmacist', check(true), check(false), check(false), check(false), check(false), check(false)],
      ]}
    />
  ),

  // HRMS
  hrDashboard: () => (
    <TableScreen
      name="HRMS"
      menu={['Dashboard', 'Analysis']}
      active="Dashboard"
      label="HRMS dashboard"
      segments={['HR Details', 'HR General', 'HR Analysis', 'Attendance Details', 'Leave']}
      stats={[
        ['Head Count', 64],
        ['New Hires', 5, 'done'],
        ['Separations', 2],
      ]}
      title="Employee Absent List"
      columns={[
        { label: 'Employee' },
        { label: 'Title', from: 'md' },
        { label: 'From Date', from: 'lg' },
        { label: 'Days', numeric: true, from: 'sm' },
        { label: 'Leave Type' },
      ]}
      rows={[
        ['EMP01005', 'Accountant', '01/03/2027', 2, 'Sick Leave'],
        ['EMP01012', 'IT Support', '01/03/2027', 5, 'Annual Leave'],
        ['EMP01018', 'Driver', '02/03/2027', 1, 'Emergency Leave'],
        ['EMP01023', 'Team Lead', '02/03/2027', 1, 'Casual Leave'],
      ]}
    />
  ),
  hrEmployees: () => (
    <TableScreen
      name="HRMS"
      label="HRMS employees"
      title="Employees"
      action="Create"
      stats={[
        ['Total', 64],
        ['Active', 61, 'done'],
        ['Inactive', 3],
      ]}
      columns={[
        { label: 'Employee ID' },
        { label: 'Department', from: 'sm' },
        { label: 'Profession', from: 'md' },
        { label: 'Status' },
      ]}
      rows={[
        ['EMP01004', 'Front office', 'Reception', active],
        ['EMP01005', 'Finance', 'Accountant', active],
        ['EMP01012', 'IT', 'IT Support', active],
        ['EMP01018', 'Delivery', 'Driver', active],
        ['EMP01021', 'Pharmacy', 'Pharmacist', active],
      ]}
    />
  ),
  hrShifts: () => (
    <TableScreen
      name="HRMS"
      label="HRMS shift roster"
      title="Shift Setup"
      action="Add Shift"
      fields={[
        ['Effect From', '01/03/2027'],
        ['Effect To', '31/03/2027'],
        ['Swap Interval', '1'],
      ]}
      columns={[
        { label: 'Employee', wrap: true },
        { label: 'Swap', from: 'sm' },
        { label: 'Shift In Charge' },
      ]}
      rows={[
        ['EMP01004 : Reception', check(false), check(true)],
        ['EMP01021 : Pharmacist', check(true), check(false)],
        ['EMP01022 : Pharmacist', check(true), check(false)],
        ['EMP01030 : Lab Sample', check(false), check(false)],
      ]}
    />
  ),
  hrTraining: () => (
    <TableScreen
      name="HRMS"
      label="HRMS training requests"
      title="Training Request"
      action="Create"
      columns={[
        { label: 'Training Request' },
        { label: 'Trans Date', from: 'md' },
        { label: 'Course', wrap: true },
        { label: 'Status', from: 'sm' },
      ]}
      rows={[
        ['TR-001049', '01/03/2027', 'Healthcare Management', { tone: 'new', text: 'In Progress' }],
        ['TR-001047', '24/02/2027', 'Nursing', { tone: 'new', text: 'In Progress' }],
        ['TR-001045', '17/02/2027', 'Medical Tourism', { tone: 'new', text: 'In Progress' }],
        ['TR-001044', '11/02/2027', 'Nursing', { tone: 'new', text: 'In Progress' }],
      ]}
    />
  ),

  // Financials
  financeSummary: () => (
    <TableScreen
      name="Financials"
      menu={['Finance Summary', 'Cash Position', 'AR and AP']}
      active="Finance Summary"
      label="Financials summary"
      stats={[
        ['Beginning Cash', '30,480.00'],
        ['Cash Inward', '12,040.00', 'done'],
        ['Cash Outward', '8,120.00'],
        ['Ending Cash', '34,400.00', 'new'],
      ]}
      title="Recent Sales"
      columns={[
        { label: 'Transactions' },
        { label: 'Category', from: 'md' },
        { label: 'Date', from: 'sm' },
        { label: 'Amount', numeric: true },
        { label: 'Status', from: 'xs' },
      ]}
      rows={[
        ['Card', 'Payment', '02/03/2027', 'QAR 80.05', { tone: 'new', text: 'Pending' }],
        ['Bank transfer', 'Payment', '02/03/2027', 'QAR 1,000.00', { tone: 'done', text: 'Completed' }],
        ['Cash', 'Payment', '01/03/2027', 'QAR 85.00', { tone: 'done', text: 'Completed' }],
        ['Card', 'Payment', '01/03/2027', 'QAR 240.00', { tone: 'done', text: 'Completed' }],
      ]}
    />
  ),
  receivables: () => (
    <TableScreen
      name="Financials"
      menu={['Finance Summary', 'Cash Position', 'AR and AP']}
      active="AR and AP"
      label="Financials receivables and payables"
      title="AR & AP"
      segments={['AR Details', 'AP Details']}
      columns={[
        { label: 'Doc No' },
        { label: 'Invoice Date', from: 'sm' },
        { label: 'Due Date' },
        { label: 'Status', from: 'xs' },
      ]}
      rows={[
        ['BI-10322', '01/02/2027', '03/03/2027', { tone: 'new', text: 'New' }],
        ['BI-10319', '28/01/2027', '27/02/2027', { tone: 'done', text: 'Posted' }],
        ['BI-10311', '20/01/2027', '19/02/2027', { tone: 'done', text: 'Posted' }],
        ['BI-10304', '12/01/2027', '11/02/2027', { tone: 'done', text: 'Posted' }],
      ]}
    />
  ),
  tax: () => (
    <TableScreen
      name="Financials"
      label="Financials tax setup"
      title="New Tax"
      action="Save"
      fields={[
        ['Tax Authority', 'GST'],
        ['Status', 'Active'],
        ['Country', 'India'],
      ]}
      columns={[{ label: 'Tax' }, { label: 'Tax %', numeric: true }]}
      rows={[
        ['CGST9', 9],
        ['SGST9', 9],
        ['CGST6', 6],
        ['SGST6', 6],
      ]}
    />
  ),

  // Retail POS
  posTill: () => (
    <TillScreen
      name="Retail POS"
      menu={['Easy POS', 'Dashboard', 'Sales Insurance', 'Reports']}
      active="Easy POS"
      label="Retail POS billing"
      payments={['Cash', 'Card', 'Credit', 'Multiple', 'Loyalty', 'Wallet']}
    />
  ),
  posShifts: () => (
    <TableScreen
      name="Retail POS"
      label="Retail POS shift details"
      title="Shift Details"
      columns={[
        { label: 'Code', wrap: true },
        { label: 'Day' },
        { label: 'From Date', from: 'sm' },
        { label: 'To Date', from: 'md' },
      ]}
      rows={[
        ['General Shift A (07:00 am to 01:00 pm)', 'General', '01/01/2027', '31/12/2027'],
        ['General Shift B (01:00 pm to 07:00 pm)', 'General', '01/01/2027', '31/12/2027'],
        ['Friday Shift (01:00 pm to 09:00 pm)', 'Friday', '01/01/2027', '31/12/2027'],
        ['Ramadan Shift (08:00 pm to 01:00 am)', 'Ramadan', '08/02/2027', '09/03/2027'],
      ]}
    />
  ),
  posStock: () => (
    <TableScreen
      name="Retail POS"
      label="Retail POS stock status"
      title="Stock Status"
      columns={[
        { label: 'Code', from: 'sm' },
        { label: 'Name', wrap: true },
        { label: 'Unit', from: 'md' },
        { label: 'Total Stk', numeric: true },
      ]}
      rows={[
        ['4718', 'Digital thermometer', 'Each', 81],
        ['4568', 'Elastic bandage 10 cm', 'Each', 53],
        ['4536', 'Hand sanitiser 500 ml', 'Each', 12],
        ['4258', 'Vitamin C 1 g tab 10’s', 'PKT10', 23],
        ['4856', 'Saline nasal spray 30 ml', 'Each', 45],
      ]}
    />
  ),
  posLoyalty: () => (
    <TableScreen
      name="Retail POS"
      label="Retail POS payment with loyalty points"
      title="Payment Mode"
      stats={[
        ['Total (QAR)', '50.60'],
        ['Payable (QAR)', '50.60'],
        ['Balance (QAR)', '0.00', 'done'],
      ]}
      columns={[{ label: 'Payment Mode' }, { label: 'Amount', numeric: true }]}
      rows={[
        ['Card', '30.60'],
        ['Loyalty', '12.00'],
        ['Wallet', '8.00'],
        ['Cash', '0.00'],
      ]}
    />
  ),

  // E-commerce
  shopCart: () => <CartScreen />,
  shopWishlist: () => (
    <TableScreen
      name="E-Commerce"
      menu={['Wishlist', 'Shop by Category', 'Special Offers']}
      active="Wishlist"
      label="E-commerce wishlist"
      title="My Wishlist Products"
      columns={[
        { label: 'Product', wrap: true },
        { label: 'Price', numeric: true },
        { label: '', from: 'sm' },
      ]}
      rows={[
        ['Sunscreen lotion 50 g', 'QAR 48.00', { tone: 'new', text: 'Move to Cart' }],
        ['Vitamin C 1 g tab 10’s', 'QAR 12.00', { tone: 'new', text: 'Move to Cart' }],
        ['Hair repair shampoo 400 ml', 'QAR 36.00', { tone: 'new', text: 'Move to Cart' }],
        ['Digital thermometer', 'QAR 25.00', { tone: 'new', text: 'Move to Cart' }],
      ]}
    />
  ),
  shopPayment: () => (
    <TableScreen
      name="E-Commerce"
      label="E-commerce payment options"
      title="Payment Options"
      fields={[
        ['Shipping Method', 'Standard Shipping'],
        ['Delivery Time', 'Up to 3 hours'],
        ['Handling Fee', 'QAR 20.00'],
      ]}
      columns={[{ label: 'Payment Options', wrap: true }, { label: '' }]}
      rows={[
        ['Pay On Delivery (POD)', check(true)],
        ['Pay With Card', check(false)],
        ['Pay With Insurance', check(false)],
      ]}
    />
  ),
  shopAccess: () => (
    <TableScreen
      name="E-Commerce"
      label="E-commerce role access"
      title="Roles"
      action="Create"
      columns={accessColumns}
      rows={[
        ['Innsof Admin', check(true), check(true), check(true), check(true), check(true), check(true)],
        ['Pharmacist', check(true), check(true), check(true), check(false), check(false), check(false)],
        ['Reception', check(true), check(true), check(false), check(false), check(false), check(true)],
        ['IT Support', check(true), check(false), check(false), check(true), check(true), check(false)],
      ]}
    />
  ),
} satisfies Record<string, () => ReactNode>;

export type ScreenId = keyof typeof screens;

export const ProductScreen = ({ id }: { id: ScreenId }) => screens[id]();
