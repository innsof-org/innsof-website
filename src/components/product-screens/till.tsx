import { billTotal, favouriteMedicines, firstMedicine, type Medicine } from '@/content/screens';
import { type Column, DataTable, Options, Screen } from './parts';

type TillProps = {
  items?: Medicine[];
  added?: Medicine[];
  className?: string;
  announce?: boolean;
  name?: string;
  menu?: string[];
  active?: string;
  label?: string;
  payments?: string[];
};

const everyItem = [firstMedicine, ...favouriteMedicines];

export function TillScreen({
  items = everyItem,
  added = [],
  className,
  announce,
  name = 'Pharma',
  menu = ['Dashboard', 'Easy Pos', 'Reports'],
  active = 'Easy Pos',
  label = 'Pharma point of sale',
  payments = ['Cash', 'Card', 'Credit', 'Multiple'],
}: TillProps) {
  const total = billTotal(items);
  return (
    <Screen name={name} menu={menu} active={active} label={label} className={className}>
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
          <Options className="till-methods" items={payments} selected={['Cash']} />
        </div>
      </div>
    </Screen>
  );
}

const cartColumns: Column[] = [
  { label: 'Product', wrap: true },
  { label: 'Qty', numeric: true },
  { label: 'Price', numeric: true },
];

/** The online shop's cart. It shares the till's layout. */
export function CartScreen() {
  const total = billTotal(everyItem);
  return (
    <Screen
      name="E-Commerce"
      menu={['My Cart', 'Shop by Category', 'Special Offers', 'Upload Prescription']}
      active="My Cart"
      label="E-commerce cart"
    >
      <div className="till">
        <div className="screen-main">
          <div className="till-search">
            <span>Search for medicine, health products</span>
            <span>Request Product</span>
          </div>
          <DataTable
            columns={cartColumns}
            rows={everyItem.map((item) => ({
              key: item.batch,
              cells: [item.name, 1, `QAR ${item.price.toFixed(2)}`],
            }))}
          />
          <Options className="till-actions" items={['Save For Later', 'Share', 'Delete']} selected={[]} />
        </div>
        <div className="till-pay">
          <b>Order Summary</b>
          <p>
            <span>Sub Total ({everyItem.length} Item)</span>
            <span className="tabular">{total}</span>
          </p>
          <p>
            <span>Delivery Charges</span>
            <span>Free</span>
          </p>
          <p className="till-total">
            <span>Total Amount</span>
            <b className="tabular">QAR {total}</b>
          </p>
          <span className="till-checkout">Proceed to Buy</span>
        </div>
      </div>
    </Screen>
  );
}
