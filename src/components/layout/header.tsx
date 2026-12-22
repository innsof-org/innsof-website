'use client';

import { ChevronDown, Menu, Minus, Plus, X } from 'lucide-react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { type MouseEventHandler, type ReactNode, useEffect, useRef, useState } from 'react';
import { Actions } from '@/components/actions';
import { productGroups, products, solutions } from '@/content/products';
import { getPathname, Link, usePathname } from '@/i18n/routing';
import { isPointer } from '@/lib/pointer';

const pages = [
  { href: '/services', label: 'services' },
  { href: '/about', label: 'company' },
  { href: '/blog', label: 'blog' },
] as const;

/** Loads the page again, so text, direction and fonts change together. next-intl's own link adds /en, which costs a redirect. */
function LanguageLink({ className, onClick }: { className?: string; onClick?: MouseEventHandler }) {
  const t = useTranslations('nav');
  const other = useLocale() === 'en' ? 'ar' : 'en';
  return (
    <a
      href={getPathname({ href: usePathname(), locale: other })}
      hrefLang={other}
      lang={other}
      className={className}
      onClick={onClick}
    >
      {t('otherLanguage')}
    </a>
  );
}

function MegaMenu({ onClose }: { onClose: () => void }) {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <div className="page-container">
      {productGroups.map((group) => (
        <div key={group.id}>
          <p className="group-title">{t(`groups.${group.id}`)}</p>
          <ul>
            {group.items.map((product) => (
              <li key={product.slug}>
                <Link href={`/products/${product.slug}`} onClick={onClose}>
                  <Image src={`/images/products/${product.slug}.svg`} alt="" width={36} height={36} />
                  <span>
                    <b lang="en">{product.name}</b>
                    <span>{product.summary[locale]}</span>
                  </span>
                </Link>
              </li>
            ))}
            {group.id === 'business' && (
              <li>
                <Link href="/products" onClick={onClose}>
                  <b>{t('nav.allProducts')}</b>
                </Link>
              </li>
            )}
          </ul>
        </div>
      ))}
      <div>
        <p className="group-title">{t('nav.solutions')}</p>
        <ul>
          {solutions.map((solution) => (
            <li key={solution.slug}>
              <Link href={`/solutions/${solution.slug}`} onClick={onClose}>
                <b>{solution.name[locale]}</b>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function FoldingGroup({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open}>
      <summary>
        {title}
        <Plus className="icon icon-closed" aria-hidden="true" />
        <Minus className="icon icon-open" aria-hidden="true" />
      </summary>
      {children}
    </details>
  );
}

export function Header() {
  const t = useTranslations('nav');
  const actions = useTranslations('actions');
  const locale = useLocale();
  const [megaOpen, setMegaOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const megaButton = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  /** The demo page keeps only the logo and the language, so nothing competes with the form. */
  const isDemo = usePathname() === '/demo';
  /** The menu slides for a tap, and opens and closes at once from the keyboard. */
  const setSlide = (isOn: boolean) => sheet.current?.toggleAttribute('data-instant', !isOn);
  const closeSheet: MouseEventHandler = (event) => {
    setSlide(isPointer(event));
    sheet.current?.close();
  };

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMegaOpen(false);
      megaButton.current?.focus();
    };
    const onClick = (event: MouseEvent) => {
      if (!header.current?.contains(event.target as Node)) setMegaOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [megaOpen]);

  return (
    <>
      <header className="site-header" ref={header}>
        <div className="page-container header-bar">
          <Link className="logo" href="/" aria-label={t('home')}>
            <Image src="/images/logo.svg" alt="Innsof" width={129} height={46} preload />
          </Link>
          <nav className="main-nav" aria-label={t('main')} hidden={isDemo}>
            <button
              type="button"
              ref={megaButton}
              aria-expanded={megaOpen}
              aria-controls="mega"
              onClick={() => setMegaOpen(!megaOpen)}
            >
              {t('products')}
              <ChevronDown className="icon" aria-hidden="true" />
            </button>
            {/* Right after its button, so Tab goes from one into the other. */}
            <div className="mega" id="mega" hidden={!megaOpen}>
              <MegaMenu onClose={() => setMegaOpen(false)} />
            </div>
            {pages.map((page) => (
              <Link key={page.href} href={page.href}>
                {t(page.label)}
              </Link>
            ))}
          </nav>
          <div className="header-end">
            <LanguageLink className={isDemo ? 'lang is-always' : 'lang'} />
            {!isDemo && (
              <Link className="button button-primary button-small" href="/demo">
                {actions('demo')}
              </Link>
            )}
            <button
              type="button"
              className="menu-button"
              hidden={isDemo}
              aria-label={t('openMenu')}
              onClick={(event) => {
                setSlide(isPointer(event));
                sheet.current?.showModal();
              }}
            >
              <Menu className="icon" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog className="sheet" ref={sheet} aria-label={t('menu')} onCancel={() => setSlide(false)}>
        <div className="sheet-panel">
          <button type="button" className="sheet-close" aria-label={t('closeMenu')} onClick={closeSheet}>
            <X className="icon" aria-hidden="true" />
          </button>
          <nav aria-label={t('menu')}>
            <FoldingGroup title={t('products')} open>
              <Link href="/products" onClick={closeSheet}>
                {t('allProducts')}
              </Link>
              {products.map((product) => (
                <Link key={product.slug} href={`/products/${product.slug}`} onClick={closeSheet}>
                  <Image src={`/images/products/${product.slug}.svg`} alt="" width={28} height={28} />
                  <span lang="en">{product.name}</span>
                </Link>
              ))}
            </FoldingGroup>
            <FoldingGroup title={t('solutions')}>
              {solutions.map((solution) => (
                <Link key={solution.slug} href={`/solutions/${solution.slug}`} onClick={closeSheet}>
                  {solution.name[locale]}
                </Link>
              ))}
            </FoldingGroup>
            {pages.map((page) => (
              <Link key={page.href} href={page.href} onClick={closeSheet}>
                {t(page.label)}
              </Link>
            ))}
            <LanguageLink onClick={closeSheet} />
          </nav>
          {/* biome-ignore lint/a11y/useKeyWithClickEvents: the links inside handle the keyboard; this only closes the menu after them */}
          {/* biome-ignore lint/a11y/noStaticElementInteractions: same reason */}
          <div onClick={closeSheet} className="sheet-actions">
            <Actions />
          </div>
        </div>
      </dialog>
    </>
  );
}
