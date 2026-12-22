import Image from 'next/image';
import type { ReactNode } from 'react';

type ScreenProps = {
  name: string;
  menu: string[];
  active?: string;
  label: string;
  className?: string;
  children: ReactNode;
};

/** The frame shared by every product screen. The product's own interface is in English. */
export function Screen({ name, menu, active, label, className = '', children }: ScreenProps) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset would announce this picture of the product as a form
    <div className={`screen ${className}`} role="group" aria-label={label} lang="en" dir="ltr">
      <div className="screen-bar">
        <Image className="screen-orb" src="/images/orb.svg" alt="" width={22} height={22} />
        <b>{name}</b>
        <div className="screen-menu">
          {menu.map((item) => (
            <span key={item} className={item === active ? 'is-on' : undefined}>
              {item}
            </span>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}

export type Row = { key: string; cells: ReactNode[]; className?: string };

export type Column = {
  label: string;
  numeric?: boolean;
  /** Text may run to a second line. */
  wrap?: boolean;
  /** Hidden until the screen itself is this wide. */
  from?: 'xs' | 'sm' | 'md' | 'lg';
};

type DataTableProps = { columns: (string | Column)[]; rows: Row[]; className?: string; numeric?: number[] };

const cellClass = ({ numeric, wrap, from }: Column) =>
  [numeric && 'is-number', wrap && 'is-wrapping', from && `from-${from}`].filter(Boolean).join(' ') ||
  undefined;

export function DataTable({ columns, rows, className, numeric = [] }: DataTableProps) {
  const heads: Column[] = columns.map((column, i) =>
    typeof column === 'string' ? { label: column, numeric: numeric.includes(i) } : column,
  );
  return (
    <table className={className}>
      <thead>
        <tr>
          {heads.map((head) =>
            head.label ? (
              <th key={head.label} scope="col" className={cellClass(head)}>
                {head.label}
              </th>
            ) : (
              <td key="unnamed" className={cellClass(head)} />
            ),
          )}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.key} className={row.className}>
            {heads.map((head, i) => (
              <td key={head.label} className={cellClass(head)}>
                {row.cells[i]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Status({ value }: { value: 'new' | 'done' | 'received' | 'verified' | 'cancelled' }) {
  const tone = value === 'new' ? 'is-new' : value === 'cancelled' ? 'is-cancelled' : 'is-done';
  return <span className={`status ${tone}`}>{value}</span>;
}

/** A row of labels with one selected. */
export function Options({
  items,
  selected,
  className,
}: {
  items: string[];
  selected: string[];
  className: string;
}) {
  return (
    <div className={className}>
      {items.map((item) => (
        <span key={item} className={selected.includes(item) ? 'is-on' : undefined}>
          {item}
        </span>
      ))}
    </div>
  );
}
