import { billTotal, favouriteMedicines, firstMedicine, type Medicine } from '@/content/screens';
import { DataTable, Options, Screen, Status } from './parts';

type TillProps = { items?: Medicine[]; added?: Medicine[]; className?: string; announce?: boolean };

export function TillScreen({
  items = [firstMedicine, ...favouriteMedicines],
  added = [],
  className,
  announce,
}: TillProps) {
  const total = billTotal(items);
  return (
    <Screen
      name="Pharma"
      menu={['Dashboard', 'Easy Pos', 'Reports']}
      active="Easy Pos"
      label="Pharma point of sale"
      className={className}
    >
      <div className="till">
        <div className="screen-main">
          <div className="till-search">
            <span>Search products with name, code</span>
            <span>Search with barcode</span>
          </div>
          <DataTable
            className="table-bill"
            columns={['Name', 'Unit', 'Batch', 'Expiry', 'Qty', 'Total']}
            numeric={[4, 5]}
            rows={items.map((item) => ({
              key: item.batch,
              className: added.includes(item) ? 'is-added' : undefined,
              cells: [item.name, item.unit, item.batch, item.expiry, 1, item.price.toFixed(2)],
            }))}
          />
          <Options className="till-actions" items={['Void', 'Retrieve', 'Hold', 'New']} selected={[]} />
        </div>
        <div className="till-pay">
          <p>
            <span>Subtotal (QAR)</span>
            <span className="tabular">{total}</span>
          </p>
          <p>
            <span>Discount (QAR)</span>
            <span className="tabular">0</span>
          </p>
          <p className="till-total">
            <span>Total Price</span>
            <b className="tabular" aria-live={announce ? 'polite' : undefined}>
              QAR {total}
            </b>
          </p>
          <Options
            className="till-methods"
            items={['Cash', 'Card', 'Credit', 'Multiple']}
            selected={['Cash']}
          />
        </div>
      </div>
    </Screen>
  );
}

const stock = [
  ['Silicone gel 15 g', 'EACH', 'L2210-1483', '30/04/2027', 1, 1, 0],
  ['Famotidine 20 mg tab 30’s', 'PKT30', '5175', '01/06/2027', 12, 1, 0],
  ['Clobetasol ointment 25 g', 'EACH', '153K', '01/08/2027', 2, 2, 0],
  ['Royal jelly 1 g cap 100’s', 'PKT100', 'LB2000293', '31/08/2027', 1, 1, 0],
  ['Carbamazepine 400 mg tab 30’s', 'PKT30', 'TCPY6', '30/09/2027', 4, 4, 0],
  ['Paracetamol 500 mg tab 24’s', 'PKT24', 'BT1', '31/10/2027', 19, 0, 0],
];

const expiryFilters = {
  Site: 'Main store',
  'Expiry Period': '10 Months',
  'From Date': '01/03/2027',
  'To Date': '01/01/2028',
};

export function ExpiryScreen() {
  return (
    <Screen
      name="Inventory"
      menu={['Transaction', 'Expiry Management', 'Reports']}
      active="Expiry Management"
      label="Pharma expiry management"
    >
      <div className="screen-body">
        <div className="screen-fields">
          {Object.entries(expiryFilters).map(([label, value]) => (
            <span key={label}>
              {label}
              <b>{value}</b>
            </span>
          ))}
        </div>
        <DataTable
          className="table-expiry"
          columns={['Item Name', 'Unit', 'Batch', 'Expiry', 'QOH', 'Excess', 'Short']}
          numeric={[4, 5, 6]}
          rows={stock.map((cells, i) => ({
            key: `${cells[2]}`,
            cells,
            className: i === 0 ? 'is-marked' : undefined,
          }))}
        />
      </div>
    </Screen>
  );
}

function ListTitle({ children }: { children: string }) {
  return (
    <div className="screen-title">
      <b>{children}</b>
      <span className="screen-create">Create New</span>
    </div>
  );
}

const orders = [
  ['PO01985', '02/03/2027', 'Main store', 'new'],
  ['PO01984', '01/03/2027', 'Main store', 'received'],
  ['PO01983', '28/02/2027', 'Branch 2', 'received'],
  ['PO01982', '28/02/2027', 'Main store', 'received'],
  ['PO01981', '27/02/2027', 'Branch 1', 'new'],
  ['PO01980', '27/02/2027', 'Branch 2', 'cancelled'],
] as const;

const orderCounts = [
  ['Total', orders.length, ''],
  ['New', orders.filter((o) => o[3] === 'new').length, 'is-new'],
  ['Received', orders.filter((o) => o[3] === 'received').length, 'is-done'],
  ['Cancelled', orders.filter((o) => o[3] === 'cancelled').length, ''],
] as const;

export function PurchaseOrdersScreen() {
  return (
    <Screen
      name="Procurement"
      menu={['Dashboard', 'Transaction', 'Reports']}
      active="Transaction"
      label="Pharma purchase orders"
    >
      <div className="screen-body">
        <ListTitle>Purchase Order</ListTitle>
        <div className="screen-stats">
          {orderCounts.map(([label, count, tone]) => (
            <span key={label} className={tone || undefined}>
              <b className="tabular">{count}</b>
              {label}
            </span>
          ))}
        </div>
        <DataTable
          className="table-orders"
          columns={['Purchase Order ID', 'Trans Date', 'Site', 'Currency', 'Status']}
          rows={orders.map(([id, date, branch, status]) => ({
            key: id,
            cells: [id, date, branch, 'Qatar Riyal', <Status key="status" value={status} />],
          }))}
        />
      </div>
    </Screen>
  );
}

const journal = [
  ['JV00117', '01/03/2027', 'Cash sales deposited to bank, Branch 1', '6,930.00', 'done'],
  ['JV00116', '01/03/2027', 'Cash sales deposited to bank, Branch 2', '2,490.00', 'done'],
  ['JV00115', '28/02/2027', 'Depreciation for the month', '1,300.00', 'done'],
  ['JV00114', '28/02/2027', 'Maintenance, main store', '500.00', 'done'],
  ['JV00113', '27/02/2027', 'Discount received from supplier', '200.00', 'new'],
] as const;

export function JournalScreen() {
  return (
    <Screen
      name="Finance"
      menu={['Journal Voucher', 'Payment', 'Receipt', 'Cheque Handling']}
      active="Journal Voucher"
      label="Innsof journal vouchers"
    >
      <div className="screen-body">
        <ListTitle>Journal Voucher</ListTitle>
        <DataTable
          className="table-journal"
          columns={['Journal ID', 'Trans Date', 'Comments', 'Total Amount', 'Status']}
          numeric={[3]}
          rows={journal.map(([id, date, comment, amount, status]) => ({
            key: id,
            cells: [id, date, comment, amount, <Status key="status" value={status} />],
          }))}
        />
      </div>
    </Screen>
  );
}
