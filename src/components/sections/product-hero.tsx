import { useTranslations } from 'next-intl';
import type { ScreenId } from '@/components/product-screens/library';
import { ScreenHero } from './screen-hero';

type ProductHeroProps = { title: string; lead: string; screen: ScreenId; hasClients: boolean };

/** Title and actions, one product screen on the colour field, then links to the sections below. */
export function ProductHero({ title, lead, screen, hasClients }: ProductHeroProps) {
  const t = useTranslations('product');
  return (
    <>
      <ScreenHero title={title} lead={lead} screens={[screen]} />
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
