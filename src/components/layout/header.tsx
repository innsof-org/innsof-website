'use client';

import { ChevronDown, Menu, Plus, X } from 'lucide-react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { type MouseEventHandler, type ReactNode, useEffect, useRef, useState } from 'react';
import { Actions } from '@/components/actions';
import { type Product, productGroups, products, solutions } from '@/content/products';
import { getPathname, Link, usePathname } from '@/i18n/routing';
import { isPointer } from '@/lib/pointer';

/** The company comes first: About leads, before the Products menu. */
const pages = [
  { href: '/about', label: 'about' },
  { href: '/services', label: 'services' },
  { href: '/careers', label: 'careers' },
  { href: '/blog', label: 'blog' },
  { href: '/contact', label: 'contact' },
] as const;

/**
 * The letter ain from IBM Plex Sans Arabic SemiBold, cut to its edges. Drawn, because as text it hangs below the middle,
 * by a different amount in every device's font, and English pages do not load the Arabic font.
 */
const ain = (
  <svg viewBox="39 -632 623 936" aria-hidden="true">
    <path
      transform="scale(1 -1)"
      d="M341 -304Q199 -304 119 -236.5Q39 -169 39 -45Q39 35 86 99Q133 163 230 208L230 213Q110 286 110 404Q110 450 125.5 491Q141 532 170 563.5Q199 595 240 613.5Q281 632 332 632Q401 632 450 601.5Q499 571 530 519L440 435Q417 470 388 485.5Q359 501 317 501Q263 501 232 475.5Q201 450 201 403Q201 351 241 326Q281 301 355 301Q405 301 473 313L554 327L574 207L443 183Q285 155 212 107Q139 59 139 -19L139 -33Q139 -102 192.5 -137Q246 -172 341 -172Q410 -172 476 -146.5Q542 -121 593 -73L662 -176Q599 -239 517 -271.5Q435 -304 341 -304Z"
    />
  </svg>
);
const languages = [
  { code: 'en', short: <span aria-hidden="true">EN</span>, name: 'English' },
  { code: 'ar', short: ain, name: 'العربية' },
] as const;

/**
 * Both languages side by side, the current one marked. With only two, pressing anywhere on it changes to the other.
 * Loads the page again, so text, direction and fonts change together. next-intl's own link adds /en, which costs a redirect.
 */
function LanguageSwitch({ className = '' }: { className?: string }) {
  const t = useTranslations('nav');
  const locale = useLocale();
  const path = usePathname();
  const box = useRef<HTMLFieldSetElement>(null);

  // The browser may bring this page back as it was left, with the mark already moved.
  useEffect(() => {
    const reset = () => box.current?.removeAttribute('data-leaving');
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  /** The mark slides over while the other page loads. Not for a new tab, where this page stays. */
  const slide: MouseEventHandler = (event) => {
    if (!isPointer(event) || event.ctrlKey || event.metaKey || event.shiftKey) return;
    box.current?.setAttribute('data-leaving', '');
  };

  return (
    <fieldset className={`lang ${className}`} ref={box} aria-label={t('language')} data-at={locale}>
      {languages.map(({ code, short, name }) => {
        const text = (
          <>
            {short}
            <span className="sr-only">{name}</span>
          </>
        );
        return code === locale ? (
          <span key={code} lang={code} aria-current="true">
            {text}
          </span>
        ) : (
          <a
            key={code}
            lang={code}
            hrefLang={code}
            href={getPathname({ href: path, locale: code })}
            onClick={slide}
          >
            {text}
          </a>
        );
      })}
    </fieldset>
  );
}

/** The two products most visitors come for. They lead both menus as coloured tiles, like on Home. */
const leading = products.filter((product) => product.slug === 'pharma' || product.slug === 'medcare');
const others = products.filter((product) => !leading.includes(product));

type MenuLinkProps = { product: Product; path: string; onClick: MouseEventHandler };

function LeadingTile({ product, path, onClick, screen }: MenuLinkProps & { screen?: ReactNode }) {
  const href = `/products/${product.slug}`;
  return (
    <div className={product.slug === 'pharma' ? 'tile tile-blue' : 'tile tile-azure'}>
      <Link href={href} onClick={onClick} aria-current={path === href ? 'page' : undefined}>
        <span className="tile-head">
          <Image
            src={`/images/products/${product.slug}.svg`}
            alt=""
            width={40}
            height={40}
            loading="eager"
            fetchPriority="low"
          />
          <span>
            <b lang="en">{product.name}</b>
            <span>{product.summary[useLocale()]}</span>
          </span>
        </span>
      </Link>
      {screen && (
        <div className="tile-screen" inert>
          {screen}
        </div>
      )}
    </div>
  );
}

function ProductRow({ product, path, onClick }: MenuLinkProps) {
  const href = `/products/${product.slug}`;
  return (
    <Link
      className="menu-row"
      href={href}
      onClick={onClick}
      aria-current={path === href ? 'page' : undefined}
    >
      <Image
        src={`/images/products/${product.slug}.svg`}
        alt=""
        width={36}
        height={36}
        loading="eager"
        fetchPriority="low"
      />
      <span>
        <b lang="en">{product.name}</b>
        <span className="menu-row-text">{product.summary[useLocale()]}</span>
      </span>
    </Link>
  );
}

type MenuScreens = Record<string, ReactNode>;

function MegaMenu({
  path,
  screens,
  onClose,
}: {
  path: string;
  screens: MenuScreens;
  onClose: MouseEventHandler;
}) {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <>
      <div className="page-container mega-products">
        {productGroups.map((group) => (
          <div key={group.id} className={`mega-${group.id}`}>
            <p className="group-title">{t(`groups.${group.id}`)}</p>
            <div className="mega-group">
              {group.items
                .filter((product) => leading.includes(product))
                .map((product) => (
                  <LeadingTile
                    key={product.slug}
                    product={product}
                    path={path}
                    onClick={onClose}
                    screen={screens[product.slug]}
                  />
                ))}
              <ul>
                {group.items
                  .filter((product) => others.includes(product))
                  .map((product) => (
                    <li key={product.slug}>
                      <ProductRow product={product} path={path} onClick={onClose} />
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <div className="mega-foot">
        <div className="page-container">
          <p className="group-title">{t('nav.solutions')}</p>
          <ul>
            {solutions.map(({ slug, name }) => (
              <li key={slug}>
                <Link
                  href={`/solutions/${slug}`}
                  onClick={onClose}
                  aria-current={path === `/solutions/${slug}` ? 'page' : undefined}
                >
                  {name[locale]}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/products" onClick={onClose} aria-current={path === '/products' ? 'page' : undefined}>
            <b>{t('nav.allProducts')}</b>
          </Link>
        </div>
      </div>
    </>
  );
}

/** Unfolds for a tap, and opens and closes at once from the keyboard. */
function FoldingGroup({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open}>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: a summary is a button, and presses it itself from the keyboard */}
      <summary
        onClick={(event) =>
          event.currentTarget.parentElement?.toggleAttribute('data-instant', !isPointer(event))
        }
      >
        {title}
        <Plus className="icon fold-icon" aria-hidden="true" />
      </summary>
      <div className="fold">{children}</div>
    </details>
  );
}

/** `screens` are drawn by the server, so the pictures in the menu add no script. */
export function Header({ screens }: { screens: MenuScreens }) {
  const t = useTranslations('nav');
  const actions = useTranslations('actions');
  const locale = useLocale();
  const [megaOpen, setMegaOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const mega = useRef<HTMLDivElement>(null);
  const megaButton = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  /** The product menu unfolds for the mouse, and opens and closes at once from the keyboard. */
  const showMega = (isOpen: boolean, isSmooth: boolean) => {
    mega.current?.toggleAttribute('data-instant', !isSmooth);
    setMegaOpen(isOpen);
  };
  /** The demo page keeps only the logo and the language, so nothing competes with the form. */
  const path = usePathname();
  const isDemo = path === '/demo';
  /** 'page' on the page itself, 'true' on the pages below it. */
  const current = (href: string) =>
    path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined;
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
      mega.current?.setAttribute('data-instant', '');
      setMegaOpen(false);
      megaButton.current?.focus();
    };
    const onClick = (event: MouseEvent) => {
      if (header.current?.contains(event.target as Node)) return;
      mega.current?.toggleAttribute('data-instant', !isPointer(event));
      setMegaOpen(false);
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
            <Link href={pages[0].href} aria-current={current(pages[0].href)}>
              {t(pages[0].label)}
            </Link>
            <button
              type="button"
              ref={megaButton}
              aria-expanded={megaOpen}
              aria-controls="mega"
              aria-current={current('/products') || current('/solutions') ? 'true' : undefined}
              onClick={(event) => showMega(!megaOpen, isPointer(event))}
            >
              {t('products')}
              <ChevronDown className="icon" aria-hidden="true" />
            </button>
            {/* Right after its button, so Tab goes from one into the other. */}
            <div className="mega" id="mega" ref={mega} hidden={!megaOpen}>
              <MegaMenu
                path={path}
                screens={screens}
                onClose={(event) => showMega(false, isPointer(event))}
              />
            </div>
            {pages.slice(1).map((page) => (
              <Link key={page.href} href={page.href} aria-current={current(page.href)}>
                {t(page.label)}
              </Link>
            ))}
          </nav>
          <div className="header-end">
            <LanguageSwitch className={isDemo ? 'is-always' : ''} />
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
          <div className="sheet-bar">
            <Link className="logo" href="/" aria-label={t('home')} onClick={closeSheet}>
              <Image src="/images/logo.svg" alt="Innsof" width={129} height={46} />
            </Link>
            <LanguageSwitch className="is-always" />
            <button type="button" className="sheet-close" aria-label={t('closeMenu')} onClick={closeSheet}>
              <X className="icon" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={t('menu')}>
            <FoldingGroup title={t('products')} open>
              <div className="sheet-products">
                {leading.map((product) => (
                  <LeadingTile key={product.slug} product={product} path={path} onClick={closeSheet} />
                ))}
                {others.map((product) => (
                  <ProductRow key={product.slug} product={product} path={path} onClick={closeSheet} />
                ))}
                <Link
                  className="menu-row"
                  href="/products"
                  onClick={closeSheet}
                  aria-current={path === '/products' ? 'page' : undefined}
                >
                  <b>{t('allProducts')}</b>
                </Link>
              </div>
            </FoldingGroup>
            <FoldingGroup title={t('solutions')}>
              {solutions.map((solution) => (
                <Link
                  key={solution.slug}
                  href={`/solutions/${solution.slug}`}
                  onClick={closeSheet}
                  aria-current={current(`/solutions/${solution.slug}`)}
                >
                  {solution.name[locale]}
                </Link>
              ))}
            </FoldingGroup>
            <div className="sheet-pages">
              {pages.map((page) => (
                <Link key={page.href} href={page.href} onClick={closeSheet} aria-current={current(page.href)}>
                  {t(page.label)}
                </Link>
              ))}
            </div>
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
