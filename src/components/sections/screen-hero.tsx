import { Actions } from '@/components/actions';
import { ProductScreen, type ScreenId } from '@/components/product-screens/library';
import { SplitText } from '@/components/react-bits/split-text';
import { BackgroundThreads } from './background-threads';

type ScreenHeroProps = { title: string; lead: string; screens?: ScreenId[] };

/** Title and actions, then one screen on the threads, or several at phone size. No screens: text only. */
export function ScreenHero({ title, lead, screens = [] }: ScreenHeroProps) {
  return (
    <section className={screens.length > 0 ? 'hero has-threads' : 'hero is-text'}>
      {screens.length > 0 && <BackgroundThreads place="hero" />}
      <div className="page-container">
        <h1>
          <SplitText text={title} />
        </h1>
        <div className="ht">
          <p className="lead">{lead}</p>
          <Actions />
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
