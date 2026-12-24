import { readFileSync, statSync } from 'node:fs';
import { describe, expect, test, vi } from 'vitest';
import { oldSiteRedirects } from '@/config/redirects';
import { type Client, canQuote, clients } from '@/content/clients';
import { offices } from '@/content/company';
import { headlineAccents } from '@/content/headline-accents';
import { policies } from '@/content/policies';
import { productPages } from '@/content/product-pages';
import { products, solutions } from '@/content/products';
import { brochures } from '@/content/resources';
import { billTotal, favouriteMedicines, firstMedicine } from '@/content/screens';
import { services } from '@/content/services';
import { solutionPages } from '@/content/solution-pages';
import ar from '@/messages/ar.json';
import en from '@/messages/en.json';

const keys = (value: object, path = ''): string[] =>
  Object.entries(value).flatMap(([key, child]) =>
    typeof child === 'object' ? keys(child, `${path}${key}.`) : `${path}${key}`,
  );

describe('content', () => {
  test('both languages have the same messages', () => {
    expect(keys(ar).sort()).toEqual(keys(en).sort());
  });

  test('every headline accent is part of a headline that is still used', () => {
    const headlines = [
      ...Object.values(en).flatMap((group) => ('title' in group ? [group.title] : [])),
      ...Object.values(productPages).map((page) => page.title.en),
      ...Object.values(solutionPages).map((page) => page.title.en),
      ...services.map((service) => service.headline.en),
    ];
    for (const [headline, accent] of Object.entries(headlineAccents)) {
      expect(headlines).toContain(headline);
      expect(` ${headline} `).toContain(` ${accent} `);
    }
  });

  test('bill totals have no rounding errors', () => {
    expect(billTotal([firstMedicine])).toBe('5.85');
    expect(billTotal([firstMedicine, ...favouriteMedicines])).toBe('50.60');
  });

  test('phone numbers are in international format', () => {
    for (const { phone } of offices) expect(phone).toMatch(/^\+\d[\d ]{8,}$/);
  });

  test('client quotes are at most 45 words and match the words on the old site', () => {
    const source = readFileSync('docs/content/01-core-pages.md', 'utf8');
    for (const { name, text, years } of Object.values<Client>(clients)) {
      expect(text.split(' ').length, name).toBeLessThanOrEqual(45);
      expect(source, name).toContain(text);
      if (years) expect(source, name).toMatch(new RegExp(`(for|past) ${years}\\+? years`));
    }
  });

  test('the live site quotes only clients who agreed', async () => {
    vi.stubEnv('SITE_LIVE', 'true');
    vi.resetModules();
    const live = await import('@/content/clients');
    expect(live.canQuote({ ...clients.allevia, approved: false })).toBe(false);
    expect(live.canQuote({ ...clients.allevia, approved: true })).toBe(true);
    vi.unstubAllEnvs();
    expect(canQuote({ ...clients.allevia, approved: false })).toBe(true);
  });

  test('an approved policy has nothing left to confirm, and drafts stay off the live site', async () => {
    for (const policy of Object.values(policies))
      if (policy.approved) expect(JSON.stringify(policy)).not.toContain('TO CONFIRM');
    vi.stubEnv('SITE_LIVE', 'true');
    vi.resetModules();
    const live = await import('@/content/policies');
    vi.unstubAllEnvs();
    for (const name of live.publishedPolicies) expect(policies[name].approved).toBe(true);
  });

  test('brochure sizes match the files', () => {
    for (const { file, megabytes } of brochures)
      expect((statSync(`public/brochures/${file}`).size / 1e6).toFixed(1), file).toBe(megabytes);
  });

  test('no redirect points to another redirect', () => {
    const sources = oldSiteRedirects.map((item) => item.source);
    for (const { destination } of oldSiteRedirects) expect(sources).not.toContain(destination);
  });

  test('every product has a page, with a title of at most seven words', () => {
    expect([...Object.keys(productPages), 'medcare'].sort()).toEqual(
      products.map((item) => item.slug).sort(),
    );
    for (const { title } of Object.values(productPages))
      expect(title.en.split(' ').length, title.en).toBeLessThanOrEqual(7);
  });

  test('solution and service pages link only to products and solutions that exist', () => {
    const productSlugs = products.map((item) => item.slug);
    const solutionSlugs = solutions.map((item) => item.slug);
    expect(Object.keys(solutionPages).sort()).toEqual([...solutionSlugs].sort());
    for (const page of Object.values(solutionPages)) {
      expect(productSlugs).toEqual(expect.arrayContaining(page.products));
      expect(page.title.en.split(' ').length, page.title.en).toBeLessThanOrEqual(7);
    }
    for (const service of services) {
      expect(solutionSlugs).toEqual(expect.arrayContaining(service.related));
      expect(service.headline.en.split(' ').length, service.headline.en).toBeLessThanOrEqual(7);
    }
  });
});
