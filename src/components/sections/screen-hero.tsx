import type { ReactNode } from 'react';
import { Actions } from '@/components/actions';
import { Headline } from '@/components/headline';
import { ProductScreen, type ScreenId } from '@/components/product-screens/library';
import { BackgroundThreads } from './background-threads';

type ScreenHeroProps = { title: string; lead: string; screens?: ScreenId[]; actions?: ReactNode };

/** Title and actions, then one screen on the threads, or several at phone size. No screens: text only. `actions` replaces the two usual ones. */
export function ScreenHero({ title, lead, screens = [], actions = <Actions /> }: ScreenHeroProps) {
  return (
    <section className={screens.length > 0 ? 'hero has-threads' : 'hero is-text'}>
      {screens.length > 0 && <BackgroundThreads place="hero" />}
      <div className="page-container">
        <Headline text={title} />
        <div className="ht">
          <p className="lead">{lead}</p>
          {actions}
        </div>
      </div>
      {screens.length > 0 && (
        <div className="hero-scene med">
          <div className="page-container">
            <div className={screens.length > 1 ? 'hero-screen is-phones' : 'hero-screen'} inert>
              {screens.map((screen) => (
                <ProductScreen key={screen} id={screen} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
