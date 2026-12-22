'use client';

import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { Consultation } from '@/components/product-screens/medcare';
import { DataTable, Options } from '@/components/product-screens/parts';
import { TillScreen } from '@/components/product-screens/pharma';
import { favouriteMedicines, firstMedicine, type Medicine } from '@/content/screens';

/** Adding a medicine in Medcare adds it to the Pharma bill. Newest first in Medcare, last on the bill. */
export function PlayableRecord() {
  const [added, setAdded] = useState<Medicine[]>([]);
  const toggle = (medicine: Medicine) =>
    setAdded((list) =>
      list.includes(medicine) ? list.filter((item) => item !== medicine) : [...list, medicine],
    );
  const prescription = [...added.toReversed(), firstMedicine];

  return (
    <div className="record">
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
                  onClick={() => toggle(medicine)}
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
            className: added.includes(item) ? 'is-added' : undefined,
            cells: [i + 1, item.name, item.dosage, item.intake, item.duration],
          }))}
        />
      </Consultation>
      <TillScreen items={[firstMedicine, ...added]} added={added} className="record-bill" announce />
    </div>
  );
}
