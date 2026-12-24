import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const slugs = ['medcare', 'pharma', 'emr', 'lims', 'ris', 'hrms', 'financials', 'pos', 'ecommerce'];
const more = [
  ...['asset', 'finance', 'inventory', 'procurement'].map((name) => `/solutions/${name}-management`),
  '/services',
  ...['erp-consulting', 'web-applications', 'mobile-apps', 'data-analytics'].map(
    (slug) => `/services/${slug}`,
  ),
  '/about',
  '/customers',
  '/blog',
  '/blog/cloud-erp-benefits',
  '/resources',
  '/resources/medcare-video',
  '/careers',
  '/careers/sql-developer',
  '/contact',
  '/demo',
  '/privacy',
  '/terms',
];
const pages = ['/', '/products', ...slugs.map((slug) => `/products/${slug}`), ...more].flatMap((path) => [
  path,
  `/ar${path === '/' ? '' : path}`,
]);

for (const path of pages) {
  test(`${path} is accessible, with one h1 and no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on(
      'console',
      (message) => message.type() === 'error' && errors.push(`${message.text()} ${message.location().url}`),
    );
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    for (const link of await page.locator('.page-links a').all()) {
      await expect(page.locator((await link.getAttribute('href')) ?? 'missing')).toHaveCount(1);
    }
    await expect(page.locator('html')).toHaveAttribute('dir', path.startsWith('/ar') ? 'rtl' : 'ltr');
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
    expect(errors).toEqual([]);
  });

  test(`${path} never scrolls sideways or cuts a screen`, async ({ page }) => {
    await page.goto(path);
    for (const width of [320, 375, 600, 768, 900, 1024, 1100, 1280, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      const problems = await page.evaluate(() => {
        const found = document.documentElement.scrollWidth > innerWidth ? ['page scrolls sideways'] : [];
        for (const cell of document.querySelectorAll('.screen :is(td, th, button)')) {
          const right = cell.closest('.screen')?.getBoundingClientRect().right ?? 0;
          if (cell.getBoundingClientRect().right > right + 2) found.push(`cut: ${cell.textContent}`);
        }
        return found;
      });
      expect(problems, `at ${width}px`).toEqual([]);
    }
  });
}

test('a medicine added in Medcare appears on the Pharma bill', async ({ page }) => {
  await page.goto('/');
  const bill = page.getByRole('group', { name: 'Pharma point of sale' }).first();
  const medicine = page.getByRole('button', { name: 'Vitamin C' });
  await expect(bill.locator('.till-total')).toContainText('QAR 5.85');
  await medicine.click();
  await expect(medicine).toHaveAttribute('aria-pressed', 'true');
  await expect(bill.locator('tbody tr')).toHaveCount(2);
  await expect(bill.locator('.till-total')).toContainText('QAR 17.85');
  await medicine.press('Enter');
  await expect(bill.locator('.till-total')).toContainText('QAR 5.85');
});

for (const path of ['/', '/ar']) {
  test(`the client carousel on ${path} moves by logo, arrow and swipe`, async ({ page }) => {
    await page.goto(path);
    const track = page.locator('.client-track');
    const arrows = page.locator('.client-arrows button');
    const quote = (text: string) => track.locator('blockquote', { hasText: text });
    await track.scrollIntoViewIfNeeded();
    await expect(quote('multiple outlets')).toBeInViewport();
    await page.getByRole('button', { name: 'Allevia Clinic' }).press('Enter');
    await expect(quote('wait time for patients')).toBeInViewport({ ratio: 0.9 });
    await expect(quote('multiple outlets')).not.toBeInViewport();
    await arrows.first().click();
    await expect(quote('multiple outlets')).toBeInViewport({ ratio: 0.9 });
    await arrows.first().click();
    await expect(page.getByRole('button', { name: 'Raf Pharmacy' })).toHaveAttribute('aria-pressed', 'true');
    await arrows.last().click();
    await expect(quote('multiple outlets')).toBeInViewport({ ratio: 0.9 });
    await track.evaluate((box) =>
      box.scrollBy({ left: (document.dir === 'rtl' ? -1 : 1) * box.clientWidth }),
    );
    await expect(page.getByRole('button', { name: 'Allevia Clinic' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
}

test('a stall while a slide moves does not lose the next arrow press', async ({ page }) => {
  await page.goto('/');
  await page.locator('.client-track').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Allevia Clinic' }).click();
  await page.waitForTimeout(1200);
  await page.evaluate(async () => {
    const track = document.querySelector('.client-track') as HTMLElement;
    const back = document.querySelector('.client-arrows button') as HTMLElement;
    const until = async (slide: number) => {
      while (track.scrollLeft / track.clientWidth > slide) await new Promise(requestAnimationFrame);
    };
    back.click();
    await until(0.85);
    const stall = performance.now() + 250;
    while (performance.now() < stall);
    await until(0.02);
    back.click();
  });
  await expect(page.getByRole('button', { name: 'Raf Pharmacy' })).toHaveAttribute('aria-pressed', 'true');
});

test('the keyboard moves the carousel, the record and the phone menu at once', async ({ page }) => {
  await page.goto('/');
  const track = page.locator('.client-track');
  await page.locator('.client-arrows button').last().press('Enter');
  expect(await track.evaluate((box) => Math.round(box.scrollLeft / box.clientWidth))).toBe(1);
  await page.getByRole('button', { name: 'Vitamin C' }).press('Enter');
  await expect(page.locator('.record tbody tr')).toHaveCount(4);
  await expect(page.locator('.is-added')).toHaveCount(0);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open menu' }).press('Enter');
  expect(await page.locator('.sheet').evaluate(transitions)).toBe(0);
  await page.locator('.sheet summary').last().press('Enter');
  await expect(page.locator('.sheet details').last()).toHaveAttribute('open');
  expect(await page.locator('.sheet').evaluate(transitions)).toBe(0);
});

test('the phone menu brings its rows in one by one, and its groups unfold', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/', '/ar']) {
    await page.goto(path);
    const sheet = page.locator('.sheet');
    // Counted in the page, right after the press, so a slow computer cannot miss it.
    const press = (selector: string) =>
      page.locator(selector).evaluate(async (target) => {
        target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));
        await new Promise(requestAnimationFrame);
        const menu = document.querySelector('.sheet');
        return menu?.getAnimations({ subtree: true }).length;
      });
    expect(await press('.menu-button')).toBeGreaterThan(10);
    await expect.poll(() => sheet.evaluate(transitions)).toBe(0);
    for (const row of await sheet.locator('.sheet-pages > a, .tile, .menu-row').all())
      await expect(row).toHaveCSS('opacity', '1');
    expect(await sheet.evaluate((menu) => menu.scrollWidth - menu.clientWidth)).toBe(0);
    const group = sheet.locator('details').last();
    const height = () => group.evaluate((box) => box.getBoundingClientRect().height);
    const folded = await height();
    expect(await press('.sheet details:last-of-type summary')).toBeGreaterThan(0);
    await expect.poll(() => sheet.evaluate(transitions)).toBe(0);
    expect(await height()).toBeGreaterThan(folded + 150);
    await press('.sheet details:last-of-type summary');
    await expect.poll(height).toBe(folded);
  }
});

for (const path of ['/', '/ar/products/pharma', '/solutions/inventory-management', '/services/mobile-apps']) {
  test(`the hero on ${path} has threads behind its screens`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('.hero .hero-threads canvas')).toHaveCount(1);
  });
}

for (const path of ['/products/pharma', '/ar/products/medcare']) {
  test(`the section links on ${path} stay on screen and mark the section being read`, async ({ page }) => {
    await page.goto(path);
    const links = page.locator('.page-links a');
    const line = page.locator('.page-links-line');
    await expect(page.locator('.page-links [aria-current]')).toHaveCount(0);
    for (const link of await links.all()) {
      await link.click();
      await expect(link).toHaveAttribute('aria-current', 'location');
      await expect(page.locator('.page-links [aria-current]')).toHaveCount(1);
      await expect(link).toBeInViewport();
      // The section starts right below the bar, and the line sits under its link.
      const section = page.locator((await link.getAttribute('href')) ?? 'missing');
      await expect
        .poll(async () => Math.round((await section.boundingBox())?.y ?? 0))
        .toBeLessThanOrEqual(129);
      const target = await link.boundingBox();
      await expect
        .poll(async () => Math.abs(((await line.boundingBox())?.x ?? 0) - (target?.x ?? 0)))
        .toBeLessThan(1);
    }
    await page.locator('.closing').scrollIntoViewIfNeeded();
    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect(page.locator('.page-links [aria-current]')).toHaveCount(0);
  });
}

test('the closing threads load only when the visitor gets near them', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-threads canvas')).toHaveCount(1);
  await expect(page.locator('.closing-threads canvas')).toHaveCount(0);
  await page.locator('.closing').scrollIntoViewIfNeeded();
  await expect(page.locator('.closing-threads canvas')).toHaveCount(1);
});

test('content below the window fades in when reached, and never on a page without motion', async ({
  page,
}) => {
  await page.goto('/');
  const tiles = page.locator('.tiles > li');
  const row = page.locator('.services li').last();
  await expect(row).toHaveCSS('opacity', '0');
  await tiles.first().scrollIntoViewIfNeeded();
  await expect(tiles.first()).toHaveCSS('opacity', '1');
  // Everything passed in one jump is shown too.
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect(row).toHaveCSS('opacity', '1');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(300);
  await expect(row).toHaveCSS('opacity', '1');
});

test('a product tile lights up and leans under the mouse, then rests', async ({ page }) => {
  await page.goto('/products');
  const tile = page.locator('.tiles > li').first();
  const near = () => tile.evaluate((item) => item.style.getPropertyValue('--bento-near'));
  // A move made before the page's code has loaded goes unseen, so move again until the tile answers.
  await expect(async () => {
    await page.mouse.move(2, 2);
    await tile.hover({ position: { x: 40, y: 40 } });
    await expect.poll(near, { timeout: 1500 }).toBe('1.000');
  }).toPass({ timeout: 15_000 });
  expect(await tile.evaluate((item) => item.style.transform)).toContain('perspective');
  await page.mouse.move(2, 2);
  await expect.poll(near).toBe('0.000');
  await expect.poll(() => tile.evaluate((item) => item.style.transform)).toBe('');
});

test('main headlines set their key words in the serif italic, in English only', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('We keep pharmacies and clinics running');
  await expect(page.locator('h1 .split-accent')).toHaveText(['pharmacies', 'and', 'clinics']);
  await expect(page.locator('h1 .split-accent').first()).toHaveCSS('font-style', 'italic');
  await page.goto('/ar');
  await expect(page.locator('h1 .split-accent')).toHaveCount(0);
});

test('Home’s headline keeps naming who Innsof works for, and only for those who want motion', async ({
  page,
}) => {
  for (const [path, words, headline] of [
    [
      '/',
      ['pharmacies', 'clinics', 'laboratories', 'radiology centres'],
      'We keep pharmacies and clinics running',
    ],
    [
      '/ar',
      ['الصيدليات', 'العيادات', 'المختبرات', 'مراكز الأشعة'],
      'نحافظ على استمرار عمل الصيدليات والعيادات',
    ],
  ] as const) {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(path);
    const turning = page.locator('h1 .turn-word:not(.is-held)');
    await expect(turning).toHaveCount(4);
    expect(await turning.evaluateAll((items) => items.map((item) => item.dataset.word))).toEqual(words);
    expect(await turning.evaluateAll((items) => items.every((item) => item.ariaHidden === 'true'))).toBe(
      true,
    );
    await expect(page.locator('h1')).toHaveText(headline);
    const settled = () =>
      page.evaluate(() =>
        document
          .getAnimations()
          .filter((animation) => (animation as CSSAnimation).animationName?.startsWith('word-'))
          .every((animation) => animation.playState === 'finished'),
      );
    expect(await settled()).toBe(false);
    await expect(page.locator('h1 .turn-last').first()).toHaveCSS('opacity', '0');
    const height = (await page.locator('h1').boundingBox())?.height;
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(turning.first()).toBeHidden();
    await expect(page.locator('h1 .turn-last').first()).toHaveCSS('opacity', '1');
    expect((await page.locator('h1').boundingBox())?.height).toBe(height);
  }
});

test('Home lists the four specialties, the five values and the four services', async ({ page }) => {
  for (const [path, specialties, services] of [
    ['/', 'Our specialties', 'Our services'],
    ['/ar', 'مجالات تميزنا', 'خدماتنا'],
  ] as const) {
    await page.goto(path);
    await expect(page.locator('#specialties h2')).toHaveText(specialties);
    await expect(page.locator('.specialties > li')).toHaveCount(4);
    await expect(page.locator('.specialties .screen')).toHaveCount(0);
    await expect(page.locator('.values > li')).toHaveCount(5);
    await expect(page.locator('.services h2')).toHaveText(services);
    await expect(page.locator('.services li a')).toHaveCount(4);
  }
});

test('titles and footer links change colour under the mouse, without an underline', async ({ page }) => {
  const blue = 'rgb(27, 68, 156)';
  for (const [path, target, text, colour] of [
    ['/blog', '.article-cards a', '.article-cards h2', blue],
    ['/services', '.services li a', '.services li a', blue],
    ['/careers', '.link-rows li', '.link-rows h3 a', blue],
    ['/products/pharma', '.faq summary', '.faq summary h3', blue],
    ['/contact', 'footer li a', 'footer li a', blue],
    ['/contact', '.offices li a', '.offices li a', 'rgb(0, 174, 239)'],
  ] as const) {
    await page.goto(path);
    await page.locator(target).first().hover();
    await expect(page.locator(text).first(), target).toHaveCSS('color', colour);
    await expect(page.locator(text).first(), target).toHaveCSS('text-decoration-line', 'none');
  }
});

test('buttons do not shrink with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Send message' }).hover();
  await page.mouse.down();
  await expect(page.getByRole('button', { name: 'Send message' })).toHaveCSS('transform', 'none');
});

/** How many transitions are running inside. The screens' rise is tied to scrolling and never ends, so it does not count. */
const transitions = (box: Element) =>
  box.getAnimations({ subtree: true }).filter((move) => move instanceof CSSTransition).length;

test('the product menu unfolds for the mouse, turns round halfway, and is instant from the keyboard', async ({
  page,
}) => {
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Products' });
  const menu = page.locator('#mega');
  const moving = () => menu.evaluate(transitions);
  // Two presses in one go: the second lands while the menu is still opening.
  await button.click();
  expect(await moving()).toBeGreaterThan(0);
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeHidden();
  await button.click();
  await expect.poll(moving).toBe(0);
  await expect(menu.locator('.tile').first()).toHaveCSS('opacity', '1');
  await page.keyboard.press('Escape');
  expect(await moving()).toBe(0);
  await expect(menu).toBeHidden();
  await button.press('Enter');
  expect(await moving()).toBe(0);
  await expect(menu).toBeVisible();
});

test('the product menu works from the keyboard', async ({ page }) => {
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Products' });
  await button.press('Enter');
  await expect(page.locator('#mega')).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.locator('#mega a').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#mega')).toBeHidden();
  await expect(button).toBeFocused();
});

for (const [path, name] of [
  ['/services/mobile-apps', 'Services'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
  ['/solutions/inventory-management', 'Products'],
] as const) {
  test(`the header marks ${name} on ${path}`, async ({ page }) => {
    await page.goto(path);
    const current = page.locator('.main-nav > [aria-current]');
    await expect(current).toHaveText([name]);
    // Its own line is enough: no second underline under the mouse.
    await current.hover();
    await expect(current).toHaveCSS('text-decoration-line', 'none');
  });
}

// On Contact, a light page: the header is the same everywhere, and Home is slow to resize without a graphics card.
test('the header fits every width', async ({ page }) => {
  for (const path of ['/contact', '/ar/contact']) {
    await page.goto(path);
    for (const width of [320, 375, 768, 1024, 1100, 1199, 1200, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      const outside = await page.locator('.header-bar').evaluate((bar) => {
        const { paddingLeft, paddingRight } = getComputedStyle(bar.parentElement ?? bar);
        const box = (bar.parentElement ?? bar).getBoundingClientRect();
        return [...bar.querySelectorAll('.logo, .main-nav > *, .header-end > *')]
          .map((item) => item.getBoundingClientRect())
          .filter(
            ({ width, left, right }) =>
              width > 0 &&
              (left < box.left + Number.parseFloat(paddingLeft) - 1 ||
                right > box.right - Number.parseFloat(paddingRight) + 1),
          ).length;
      });
      expect(outside, `${path} at ${width}px`).toBe(0);
    }
  }
});

test('a line draws under the header link the mouse is on, and leaves with it', async ({ page }) => {
  for (const path of ['/', '/ar']) {
    await page.goto(path);
    const links = page.locator('.main-nav > :is(a, button)');
    if (path === '/')
      await expect(links).toHaveText(['About', 'Products', 'Services', 'Careers', 'Blog', 'Contact']);
    await expect(links).toHaveCount(6);
    const lines = () =>
      links.evaluateAll((all) => all.map((link) => getComputedStyle(link, '::after').transform !== 'none'));
    for (const index of [0, 1, 5]) {
      await links.nth(index).hover();
      // true means still folded away.
      await expect.poll(lines).toEqual([0, 1, 2, 3, 4, 5].map((other) => other !== index));
    }
  }
});

test('the product menu links to every product and solution, fits, and is accessible', async ({ page }) => {
  await page.goto('/products/lims');
  await page.getByRole('button', { name: 'Products' }).click();
  await expect(page.locator('#mega a[href^="/products/"]')).toHaveCount(9);
  await expect(page.locator('#mega a[href^="/solutions/"]')).toHaveCount(4);
  await expect(page.locator('#mega [aria-current]')).toHaveAttribute('href', '/products/lims');
  for (const width of [1024, 1199, 1280, 1920]) {
    await page.setViewportSize({ width, height: 768 });
    const cut = await page.locator('#mega').evaluate((menu) => menu.scrollHeight - menu.clientHeight);
    expect(cut, `cut at ${width}px`).toBeLessThanOrEqual(0);
  }
  await expect.poll(() => page.locator('#mega').evaluate(transitions)).toBe(0);
  const { violations } = await new AxeBuilder({ page }).include('.site-header').analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test('the header is clear over the threads at the top, and frosted once scrolled or its menu is open', async ({
  page,
}) => {
  const glass = () =>
    page.locator('.site-header').evaluate((header) => {
      const { opacity, backdropFilter } = getComputedStyle(header, '::before');
      return `${opacity} ${backdropFilter}`;
    });
  await page.goto('/products/medcare');
  await expect.poll(glass).toMatch(/^0 /);
  expect(await page.locator('.hero-threads').evaluate((threads) => threads.getBoundingClientRect().top)).toBe(
    0,
  );
  await page.locator('.main-nav > button').click();
  await expect.poll(glass).toMatch(/^1 blur\(16px\)/);
  await expect(page.locator('#mega')).toHaveCSS('backdrop-filter', /blur\(32px\)/);
  await page.keyboard.press('Escape');
  await expect.poll(glass).toMatch(/^0 /);
  // Over a dark section, where the text has the least contrast.
  await page.locator('main section:nth-of-type(3)').evaluate((section) => {
    scrollTo({ top: section.getBoundingClientRect().top + scrollY + 60, behavior: 'instant' });
  });
  await expect.poll(glass).toMatch(/^1 blur\(16px\)/);
  await expect(page.locator('.page-links')).toHaveCSS('backdrop-filter', /blur\(16px\)/);
  await page.locator('.main-nav > button').click();
  await expect.poll(() => page.locator('#mega').evaluate(transitions)).toBe(0);
  const { violations } = await new AxeBuilder({ page })
    .include('.site-header')
    .include('.page-links')
    .analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test('the phone menu opens, closes and changes language', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/products/medcare');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const menu = page.getByRole('dialog', { name: 'Menu' });
  await expect(menu).toBeVisible();
  await expect(menu.locator('a[href^="/products/"]')).toHaveCount(9);
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await page.getByRole('button', { name: 'Open menu' }).click();
  await menu.getByRole('link', { name: 'العربية' }).click();
  await expect(page).toHaveURL('/ar/products/medcare');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  // Beside the close button, at the far end from the logo, in Arabic too.
  await page.locator('.menu-button').click();
  await page
    .locator('.sheet')
    .evaluate((sheet) => Promise.all(sheet.getAnimations().map((move) => move.finished)));
  const close = await page.locator('.sheet-close').boundingBox();
  const box = await page.locator('.sheet .lang').boundingBox();
  expect((box?.x ?? 0) - (close?.x ?? 0) - (close?.width ?? 0)).toBeLessThan(16);
});

test('the Medcare visit changes screen while scrolling', async ({ page }) => {
  await page.goto('/products/medcare');
  const steps = page.locator('.visit > ol > li');
  for (const i of [0, 2, 4]) {
    await steps.nth(i).evaluate((step) => step.scrollIntoView({ block: 'center' }));
    await expect(page.locator('.visit-screen').nth(i)).toHaveClass(/is-on/);
  }
});

test('every brochure on Resources downloads as a PDF', async ({ page, request }) => {
  await page.goto('/resources');
  const links = page.locator('a[download]');
  await expect(links).toHaveCount(5);
  for (const link of await links.all()) {
    const response = await request.get((await link.getAttribute('href')) ?? 'missing');
    expect(response.headers()['content-type']).toBe('application/pdf');
  }
});

test('the language switch marks the current language, and changes it wherever it is pressed', async ({
  page,
}) => {
  for (const [path, current, other, next] of [
    ['/blog', 'English', 'العربية', '/ar/blog'],
    ['/ar/blog', 'العربية', 'English', '/blog'],
  ] as const) {
    await page.goto(path);
    const box = page.locator('.header-end .lang');
    await expect(box.locator('[aria-current]')).toContainText(current);
    await expect(box.getByRole('link')).toHaveAccessibleName(other);
    const { violations } = await new AxeBuilder({ page }).include('.header-end .lang').analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
    // On the current language, at the far end from the link's own words.
    const { width = 0 } = (await box.boundingBox()) ?? {};
    await box.click({ position: { x: current === 'English' ? 12 : width - 12, y: 19 } });
    await expect(page).toHaveURL(next);
  }
});

test('changing language needs no redirect', async ({ page, request }) => {
  for (const [path, name, href] of [
    ['/ar/blog', 'English', '/blog'],
    ['/ar', 'English', '/'],
    ['/blog', 'العربية', '/ar/blog'],
  ] as const) {
    await page.goto(path);
    await expect(page.locator('.header-end').getByRole('link', { name })).toHaveAttribute('href', href);
    expect((await request.get(href, { maxRedirects: 0 })).status()).toBe(200);
  }
});

test('pages carry a security policy and a picture for shared links', async ({ page, request }) => {
  const response = await page.goto('/ar/products/pharma');
  expect(response?.headers()['content-security-policy']).toContain("default-src 'self'");
  const picture = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect((await request.get(new URL(picture ?? '').pathname)).status()).toBe(200);
});

test('Home is about the company before its products', async ({ page }) => {
  await page.goto('/');
  const order = await page
    .locator('main > section')
    .evaluateAll((sections) => sections.map((section) => section.id || section.className.split(' ')[0]));
  expect(order).toEqual([
    'hero',
    'about',
    'section-night',
    'products',
    'services',
    'specialties',
    'clients',
    'leaders',
    'articles',
    'closing',
  ]);
  await expect(page.locator('.hero .screen')).toHaveCount(0);
  await expect(page.locator('.hero-facts li')).toHaveCount(4);
  await expect(page.locator('#products .tiles a')).toHaveCount(3);
  await expect(page.locator('.leaders .is-leader')).toHaveCount(2);
  await expect(page.locator('.leaders .more a')).toHaveAttribute('href', '/about#team');
});

test('pages about the company close with a way to talk, and product pages with the demo', async ({
  page,
}) => {
  for (const path of ['/about', '/services', '/services/mobile-apps', '/customers', '/blog']) {
    await page.goto(path);
    await expect(page.locator('.closing h2').first(), path).toHaveText('Let’s work together');
    await expect(page.locator('.closing .button-primary'), path).toHaveAttribute('href', '/contact');
  }
  for (const path of ['/', '/products/pharma']) {
    await page.goto(path);
    await expect(page.locator('.closing h2').first(), path).toHaveText('See it with your own workflow');
  }
});

test('Services asks for a project, and says how Innsof works', async ({ page }) => {
  await page.goto('/services');
  await expect(page.locator('.hero .actions a')).toHaveText(['Start a project']);
  await expect(page.locator('.hero .actions a')).toHaveAttribute('href', '/contact');
  await expect(page.locator('.features li')).toHaveCount(4);
  await expect(page.locator('.testimonial figcaption')).toContainText('for over 10 years');
});

test('the footer says what Innsof is and lists its services', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.locator('.footer-brand p')).toContainText('healthcare software company');
  await expect(page.locator('.footer-brand li a')).toHaveCount(4);
  await expect(page.locator('footer a[href^="/services/"]')).toHaveCount(4);
  await expect(page.locator('footer a[href="/blog"]')).toHaveCount(1);
});

test('About shows the leaders and the whole team', async ({ page }) => {
  await page.goto('/about');
  await expect(page.getByRole('heading', { name: 'Meet the team' })).toBeVisible();
  await expect(page.locator('.wall > .is-leader')).toHaveCount(2);
  await expect(page.locator('.wall > .is-leader p').first()).toContainText('More than 24 years');
  await expect(page.locator('.who-links a')).toHaveCount(2);
  await expect(page.locator('.wall > li')).toHaveCount(20);
  await expect(page.locator('.wall .is-initials')).toHaveText(['AM', 'NA']);
  await expect(page.locator('.wall').getByRole('link')).toHaveAttribute('href', '/careers');
});

test('old addresses go to their new pages', async ({ request }) => {
  const moved = {
    '/aboutus': '/about',
    '/teampage': '/about#team',
    '/product/rims': '/products/ris',
    '/product/medcare': '/products/medcare',
    '/Pharma': '/products/pharma',
    '/Product/Financial': '/products/financials',
    '/module/asset-management': '/solutions/asset-management',
    '/contactus': '/contact',
    '/termofservice': '/terms',
    '/signup': '/demo',
    '/medcare-video': '/resources/medcare-video',
    '/profile.pdf': '/brochures/innsof-profile.pdf',
    '/Home/Index': '/',
  };
  for (const [from, to] of Object.entries(moved)) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(301);
    expect(response.headers().location, from).toBe(to);
  }
});

test('unknown addresses return 404', async ({ request }) => {
  for (const path of [
    '/no-such-page',
    '/products/no-such-product',
    '/solutions/no-such-solution',
    '/ar/services/no-such-service',
  ]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});
