import { useTranslations } from 'next-intl';
import type { ScreenId } from '@/components/product-screens/library';
import { ScreenHero } from './screen-hero';
import { SectionLinks } from './section-links';

type ProductHeroProps = { title: string; lead: string; screen: ScreenId; hasClients: boolean };

/** Title and actions, one product screen on the threads, then links to the sections below. */
export function ProductHero({ title, lead, screen, hasClients }: ProductHeroProps) {
  const t = useTranslations('product');
  return (
    <>
      <ScreenHero title={title} lead={lead} screens={[screen]} />
      <SectionLinks
        label={t('onThisPage')}
        links={[
          { id: 'overview', text: t('overview') },
          { id: 'modules', text: t('modules') },
          ...(hasClients ? [{ id: 'clients', text: t('clients') }] : []),
          { id: 'questions', text: t('questions') },
        ]}
      />
    </>
  );
}
