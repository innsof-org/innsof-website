import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { AnimatedContent } from '@/components/react-bits/animated-content';
import { leaders, type Person, team } from '@/content/about';
import { jobs } from '@/content/jobs';
import { Link, type Locale } from '@/i18n/routing';

/** The first letters of the first and last names. */
const initials = (name: string) => {
  const words = name.split(' ');
  return `${words[0]?.[0]}${words.length > 1 ? words.at(-1)?.[0] : ''}`;
};

function Photo({ name, photo, zoom, sizes }: Person & { sizes: string }) {
  if (!photo)
    return (
      <span className="wall-photo is-initials" lang="en" aria-hidden="true">
        {initials(name)}
      </span>
    );
  return (
    <span className="wall-photo">
      <Image
        src={photo}
        alt=""
        width={390}
        height={390}
        sizes={sizes}
        style={zoom && { scale: zoom[0], transformOrigin: `${zoom[1]}% ${zoom[2]}%` }}
      />
    </span>
  );
}

function LeaderCard({ full, ...person }: (typeof leaders)[number] & { full?: boolean }) {
  const locale = useLocale() as Locale;
  return (
    <li className={full ? 'is-leader is-full' : 'is-leader'}>
      <Photo {...person} sizes="(width < 40rem) 50vw, 380px" />
      <div className="wall-words">
        <h3>
          <bdi lang="en">{person.name}</bdi>
        </h3>
        <b>{person.role[locale]}</b>
        <p>{(full ? person.bio : person.text)[locale]}</p>
      </div>
    </li>
  );
}

/** The two leaders alone, with a link to everyone else on About. */
export function Leaders({ title, more }: { title: string; more: string }) {
  return (
    <section className="leaders">
      <div className="page-container">
        <AnimatedContent as="h2">{title}</AnimatedContent>
        <AnimatedContent as="ul" className="wall" stagger>
          {leaders.map((person) => (
            <LeaderCard key={person.name} {...person} />
          ))}
        </AnimatedContent>
        <p className="more">
          <Link href="/about#team">{more}</Link>
        </p>
      </div>
    </section>
  );
}

/** Everyone at Innsof in one grid: the two leaders, the team, and a way to join them. */
export function TeamWall({ title }: { title: string }) {
  const locale = useLocale() as Locale;
  const t = useTranslations();
  const openRoles = jobs.filter(({ isOpen }) => isOpen);

  return (
    <section id="team">
      <div className="page-container">
        <AnimatedContent as="h2">{title}</AnimatedContent>
        <AnimatedContent as="ul" className="wall" stagger>
          {leaders.map((person) => (
            <LeaderCard key={person.name} {...person} full />
          ))}
          {team.map((person) => (
            <li key={person.name}>
              <div className="wall-words">
                <h3>
                  <bdi lang="en">{person.name}</bdi>
                </h3>
                <p>{person.role[locale]}</p>
              </div>
              <Photo {...person} sizes="(width < 40rem) 60vw, (width < 60rem) 40vw, 280px" />
            </li>
          ))}
          <li className="is-join">
            <Link href="/careers">
              <h3>{t('about.join')}</h3>
              {openRoles.length ? (
                openRoles.slice(0, 4).map(({ slug, title }) => <span key={slug}>{title[locale]}</span>)
              ) : (
                <span>{t('careers.sendCv')}</span>
              )}
            </Link>
          </li>
        </AnimatedContent>
      </div>
    </section>
  );
}
