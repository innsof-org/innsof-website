import type { ReactNode } from 'react';
import { DataTable, Options, Screen, Status } from './parts';

const menu = ['Dashboard', 'Consultation', 'Reports', 'Token Display'];
const tabs = [
  'Summary',
  'Vitals',
  'History',
  'Allergy',
  'Complaints & Diagnosis',
  'Investigations',
  'Dental',
  'Treatment',
  'Gynecology',
];

export function Consultation({
  name = 'Medcare',
  tab,
  label,
  className,
  children,
}: {
  name?: string;
  tab: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Screen name={name} menu={menu} active="Consultation" label={label} className={className}>
      <div className="consult">
        <div className="consult-side">
          <div className="consult-tokens">
            <span>
              Current Token<b>MA-60</b>
            </span>
            <span>
              Next Token<b>MA-32</b>
            </span>
          </div>
          <Options
            className="consult-queue"
            items={['Waiting (1)', 'Hold (0)', 'Done (1)']}
            selected={['Waiting (1)']}
          />
          <b className="consult-chip">MA-32</b>
        </div>
        <div className="screen-main">
          <div className="consult-patient">
            <span>
              OP Number: <b>OP/24-CL10549</b>
            </span>
            <span>
              Status: <b>With Doctor</b>
            </span>
          </div>
          <Options className="screen-tabs" items={tabs} selected={[tab]} />
          <div className="screen-body">{children}</div>
        </div>
      </div>
    </Screen>
  );
}

const labTests = [
  '001 CBC',
  '006 Platelet Count',
  '007 ESR',
  '008 Reticulocyte Count',
  '014 APTT',
  '015 Blood Grouping & RH Typing',
  '021 Glucose Fasting',
  '022 Glucose Post Prandial',
  '027 Glycosylated Haemoglobin',
  '028 Lipid Profile',
  '029 Cholesterol (Total)',
  '035 Blood Urea',
  '036 Serum Creatinine',
  '037 Uric Acid',
  '038 Liver Function Test',
];

export function LabOrdersScreen({ name = 'Medcare' }: { name?: string }) {
  return (
    <Consultation name={name} tab="Investigations" label={`${name} lab orders`}>
      <Options
        className="screen-segments is-wide"
        items={['Labs', 'Radiology', 'Procedures', 'Injections', 'Packages']}
        selected={['Labs']}
      />
      <div className="lab-orders">
        <Options className="lab-chips" items={labTests} selected={['001 CBC', '007 ESR']} />
        <div className="lab-list">
          <b>Lab Orders</b>
          <span>001 CBC</span>
          <span>007 ESR</span>
          <span>CBC with Platelet Count</span>
        </div>
      </div>
    </Consultation>
  );
}

const results = [
  ['001 CBC', 'Lab'],
  ['CBC with Platelet Count', 'Lab'],
  ['007 ESR', 'Lab'],
  ['201 Chest X-ray (P. A.)', 'Radiology'],
];

export function ResultsScreen() {
  return (
    <Consultation tab="Summary" label="Medcare results, verified">
      <p className="results-links">
        <b>Investigations</b>
        <span>Lab Report</span>
        <span>Radiology Report</span>
        <span>Xray Images</span>
      </p>
      <DataTable
        className="table-results"
        columns={['S.No', 'Name', 'Type', 'Status']}
        rows={results.map(([name, type], i) => ({
          key: `${name}`,
          cells: [i + 1, name, type, <Status key="status" value="verified" />],
        }))}
      />
    </Consultation>
  );
}

const specialities = ['Obstetrics & Gynecology', 'ENT', 'Orthopaedic Surgery', 'Optics', 'Dental'];
const languages = ['English', 'Arabic', 'Hindi', 'Malayalam'];
const doctors = [
  { speciality: 'Obstetrics & Gynecology', years: 8 },
  { speciality: 'Obstetrics & Gynecology', years: 12 },
  { speciality: 'ENT', years: 5 },
];

function Filter({ title, items, selected }: { title: string; items: string[]; selected: string[] }) {
  return (
    <>
      <b>{title}</b>
      {items.map((item) => (
        <span key={item} className={selected.includes(item) ? 'is-on' : undefined}>
          <i />
          {item}
        </span>
      ))}
    </>
  );
}

export function PortalScreen() {
  return (
    <Screen name="Patient Portal" menu={[]} label="Medcare patient portal">
      <div className="portal">
        <div className="portal-filters">
          <Filter title="Speciality" items={specialities} selected={['Obstetrics & Gynecology']} />
          <Filter title="Language" items={languages} selected={['English', 'Arabic']} />
        </div>
        <div className="portal-doctors">
          {doctors.map((doctor) => (
            <div key={doctor.years}>
              <span className="portal-avatar">Dr</span>
              <p>
                <b>{doctor.speciality}</b>
                {doctor.years} years experience
              </p>
              <p>
                <b>150 QR</b>Consultation fee at clinic
              </p>
              <p>
                Today<b className="is-available">Available</b>
              </p>
              <span className="portal-book">Book Appointment</span>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

const schedule = [
  { token: 'MA-52', time: 'On 02:30 PM', status: 'With Doctor' },
  { token: 'MA-32', time: 'On 11:10 AM', status: 'Waiting' },
  { token: 'MA-60', time: 'On 10:40 AM', status: 'Done' },
];

export function TokenScreen() {
  return (
    <Screen name="Medcare" menu={menu} active="Token Display" label="Medcare token display">
      <div className="token">
        <div>
          <span>Token</span>
          <b>MA-52</b>
        </div>
        <div className="token-schedule">
          <b>Today’s Schedule</b>
          {schedule.map((visit, i) => (
            <p key={visit.token} className={i === 0 ? 'is-on' : undefined}>
              <b>{visit.token}</b>
              {visit.time}
              <span>{visit.status}</span>
            </p>
          ))}
        </div>
      </div>
    </Screen>
  );
}
