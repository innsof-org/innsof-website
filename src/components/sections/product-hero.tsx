import { useTranslations } from 'next-intl';
import { Actions } from '@/components/actions';
import { ProductScreen, type ScreenId } from '@/components/product-screens/library';
import { ColourField } from './colour-field';

type ProductHeroProps = { title: string; lead: string; screen: ScreenId; hasClients: boolean };

/** Title and actions, one product screen on the colour field, then links to the sections below. */
export function ProductHero({ title, lead, screen, hasClients }: ProductHeroProps) {
  const t = useTranslations('product');
  return (
    <>
      <section className="hero">
        <div className="page-container">
          <h1>{title}</h1>
          <div className="ht">
            <p className="lead">{lead}</p>
            <Actions />
          </div>
        </div>
        <div className="hero-scene med">
          <ColourField id="hero" />
          <div className="page-container">
            <div className="hero-screen" inert>
              <ProductScreen id={screen} />
            </div>
          </div>
        </div>
      </section>
      <nav className="page-links" aria-label={t('onThisPage')}>
        <div className="page-container">
          <a href="#overview">{t('overview')}</a>
          <a href="#modules">{t('modules')}</a>
          {hasClients && <a href="#clients">{t('clients')}</a>}
          <a href="#questions">{t('questions')}</a>
        </div>
      </nav>
    </>
  );
}
