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

type DataTableProps = { columns: string[]; rows: Row[]; className: string; numeric?: number[] };

export function DataTable({ columns, rows, className, numeric = [] }: DataTableProps) {
  return (
    <table className={className}>
      <thead>
        <tr>
          {columns.map((column, i) => (
            <th key={column} scope="col" className={numeric.includes(i) ? 'is-number' : undefined}>
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.key} className={row.className}>
            {row.cells.map((cell, i) => (
              <td key={columns[i]} className={numeric.includes(i) ? 'is-number' : undefined}>
                {cell}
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
