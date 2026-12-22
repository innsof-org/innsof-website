'use client';

import { Minus, Plus } from 'lucide-react';
import { type MouseEvent, useState } from 'react';
import { Consultation } from '@/components/product-screens/medcare';
import { DataTable, Options } from '@/components/product-screens/parts';
import { TillScreen } from '@/components/product-screens/till';
import { favouriteMedicines, firstMedicine, type Medicine } from '@/content/screens';
import { isPointer } from '@/lib/pointer';
import { useRowMoves } from './use-row-moves';

/** Adding a medicine in Medcare adds it to the Pharma bill. Newest first in Medcare, last on the bill. */
export function PlayableRecord() {
  const [added, setAdded] = useState<Medicine[]>([]);
  /** Medicines added with a mouse or finger. Their rows fade in; the keyboard adds a row at once. */
  const [faded, setFaded] = useState<Medicine[]>([]);
  const { box, remember } = useRowMoves(added);
  const toggle = (medicine: Medicine, event: MouseEvent) => {
    const others = (list: Medicine[]) => list.filter((item) => item !== medicine);
    const isAdded = added.includes(medicine);
    if (isPointer(event)) remember();
    setAdded(isAdded ? others(added) : [...added, medicine]);
    setFaded(isPointer(event) && !isAdded ? [...others(faded), medicine] : others(faded));
  };
  const prescription = [...added.toReversed(), firstMedicine];

  return (
    <div className="record" ref={box}>
      <Consultation tab="Treatment" label="Medcare consultation, treatment tab" className="record-clinic">
        <div className="favourites">
          <Options
            className="screen-segments"
            items={['Text Search', 'Favorite Medications List', 'Patient’s Previous Medications']}
            selected={['Favorite Medications List']}
          />
          <div className="favourites-list">
            {favouriteMedicines.map((medicine) => {
              const isAdded = added.includes(medicine);
              const Icon = isAdded ? Minus : Plus;
              return (
                <button
                  key={medicine.batch}
                  type="button"
                  aria-pressed={isAdded}
                  onClick={(event) => toggle(medicine, event)}
                >
                  <Icon className="icon" aria-hidden="true" />
                  {medicine.name}
                </button>
              );
            })}
          </div>
        </div>
        <DataTable
          className="table-rx"
          columns={['#', 'Drug', 'Dosage & Frequency', 'Intake', 'Duration']}
          rows={prescription.map((item, i) => ({
            key: item.batch,
            className: faded.includes(item) ? 'is-added' : undefined,
            cells: [i + 1, item.name, item.dosage, item.intake, item.duration],
          }))}
        />
      </Consultation>
      <TillScreen items={[firstMedicine, ...added]} added={faded} className="record-bill" announce />
    </div>
  );
}
