import { useLocale, useTranslations } from 'next-intl';
import { ClosingActions } from '@/components/actions';
import { site } from '@/config/site';
import { offices } from '@/content/company';
import { ColourField } from './colour-field';

export function Closing() {
  const t = useTranslations('closing');
  const locale = useLocale();
  return (
    <section className="closing" id="demo">
      <div className="closing-field">
        <ColourField id="closing" closing />
        <div className="page-container">
          <div className="split">
            <h2>{t('title')}</h2>
            <div>
              <p className="lead">{t('text')}</p>
              <ClosingActions />
            </div>
          </div>
        </div>
      </div>
      <div className="page-container">
        <div className="offices" id="offices">
          <div className="offices-head">
            <h3>{t('offices')}</h3>
            <a href={`mailto:${site.email}`}>
              <bdi dir="ltr">{site.email}</bdi>
            </a>
          </div>
          <ul>
            {offices.map((office) => (
              <li key={office.phone}>
                <h4>{office.country[locale]}</h4>
                <a className="tabular" href={`tel:${office.phone.replaceAll(' ', '')}`}>
                  <bdi dir="ltr">{office.phone}</bdi>
                </a>
                <p>
                  <bdi lang="en">{office.address}</bdi>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
