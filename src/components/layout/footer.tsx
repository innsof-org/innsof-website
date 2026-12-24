import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { quotedClients } from '@/content/clients';
import { socialLinks } from '@/content/company';
import { publishedPolicies } from '@/content/policies';
import { productGroups, solutions } from '@/content/products';
import { services } from '@/content/services';
import { Link } from '@/i18n/routing';

const companyPages = [
  'about',
  ...(quotedClients.length ? (['customers'] as const) : []),
  'careers',
  'blog',
  'resources',
  'contact',
] as const;

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="group-title">{title}</p>
      <ul>{children}</ul>
    </div>
  );
}

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <footer>
      <div className="page-container">
        <div className="footer-brand">
          <Image src="/images/logo.svg" alt="Innsof" width={172} height={61} />
          <p>{t('footer.text')}</p>
          <ul>
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} lang="en">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {productGroups.map((group) => (
          <Group key={group.id} title={t(`groups.${group.id}`)}>
            {group.items.map((product) => (
              <li key={product.slug}>
                <Link href={`/products/${product.slug}`} lang="en">
                  {product.name}
                </Link>
              </li>
            ))}
          </Group>
        ))}
        <Group title={t('nav.solutions')}>
          {solutions.map((solution) => (
            <li key={solution.slug}>
              <Link href={`/solutions/${solution.slug}`}>{solution.name[locale]}</Link>
            </li>
          ))}
        </Group>
        <Group title={t('nav.services')}>
          {services.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`}>{service.title[locale]}</Link>
            </li>
          ))}
        </Group>
        <Group title={t('footer.company')}>
          {companyPages.map((page) => (
            <li key={page}>
              <Link href={`/${page}`}>{t(`footer.${page}`)}</Link>
            </li>
          ))}
        </Group>
        <div className="legal">
          <p>© {new Date().getFullYear()} Innsof Pvt Ltd</p>
          {publishedPolicies.map((name) => (
            <Link key={name} href={`/${name}`}>
              {t(`policy.${name}`)}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
