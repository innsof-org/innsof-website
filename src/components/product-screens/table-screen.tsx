import type { ReactNode } from 'react';
import { type Column, DataTable, Options, Screen } from './parts';

type Tone = 'new' | 'done' | 'cancelled';
type Cell = ReactNode | { tone: Tone; text: string };

type TableScreenProps = {
  name: string;
  label: string;
  menu?: string[];
  active?: string;
  title?: string;
  action?: string;
  tabs?: string[];
  tab?: string;
  /** The first segment is the open one. */
  segments?: string[];
  fields?: [label: string, value: string][];
  stats?: [label: string, value: string | number, tone?: 'new' | 'done'][];
  columns: Column[];
  rows: Cell[][];
};

const isStatus = (cell: Cell): cell is { tone: Tone; text: string } =>
  typeof cell === 'object' && cell !== null && 'tone' in cell;

/** A list screen: the form most Innsof screens take. Columns with `from` appear when the screen is wide enough. */
export function TableScreen({
  name,
  label,
  menu = [],
  active,
  title,
  action,
  tabs,
  tab,
  segments,
  fields,
  stats,
  columns,
  rows,
}: TableScreenProps) {
  return (
    <Screen name={name} menu={menu} active={active} label={label}>
      {tabs && tab && (
        <Options
          className="screen-tabs is-scrolling"
          items={[tab, ...tabs.filter((item) => item !== tab)]}
          selected={[tab]}
        />
      )}
      <div className="screen-body">
        {segments?.[0] && (
          <Options className="screen-segments has-space" items={segments} selected={[segments[0]]} />
        )}
        {stats && (
          <div className={stats.length === 3 ? 'screen-stats is-three' : 'screen-stats is-even'}>
            {stats.map(([text, value, tone]) => (
              <span key={text} className={tone && `is-${tone}`}>
                <b>{value}</b>
                {text}
              </span>
            ))}
          </div>
        )}
        {title && (
          <div className="screen-title">
            <b>{title}</b>
            {action && <span className="screen-create">{action}</span>}
          </div>
        )}
        {fields && (
          <div className="screen-fields">
            {fields.map(([text, value]) => (
              <span key={text}>
                {text}
                <b>{value}</b>
              </span>
            ))}
          </div>
        )}
        <DataTable
          columns={columns}
          rows={rows.map((cells, i) => ({
            key: String(i),
            cells: cells.map((cell) =>
              isStatus(cell) ? (
                <span key={cell.text} className={`status is-${cell.tone}`}>
                  {cell.text}
                </span>
              ) : (
                cell
              ),
            ),
          }))}
        />
      </div>
    </Screen>
  );
}
