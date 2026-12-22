import { useLocale } from 'next-intl';
import { ProductScreen, type ScreenId } from '@/components/product-screens/library';
import type { Localized } from '@/content/types';

type StackedModulesProps = {
  id?: string;
  title: string;
  modules: { title: Localized; text: Localized; screen: ScreenId }[];
};

/** Panels on the dark band. On large windows each one slides over the last. */
export function StackedModules({ id, title, modules }: StackedModulesProps) {
  const locale = useLocale();
  return (
    <section className="section-night" id={id}>
      <div className="page-container">
        <h2>{title}</h2>
        <ol className="stacked">
          {modules.map((module) => (
            <li key={module.screen}>
              <div>
                <h3>{module.title[locale]}</h3>
                <p className="lead">{module.text[locale]}</p>
              </div>
              <div className="panel-screen" inert>
                <ProductScreen id={module.screen} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
