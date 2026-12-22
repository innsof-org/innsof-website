import { existsSync } from 'node:fs';
import { expect, test } from 'vitest';
import { articles } from '@/content/articles';

test('every article has a cover and somewhere to read it, newest first', () => {
  for (const { slug, linkedIn, body } of articles) {
    expect(existsSync(`public/images/articles/${slug}.png`), slug).toBe(true);
    expect(linkedIn ?? body, slug).toBeDefined();
  }
  const dates = articles.map(({ date }) => date ?? '');
  expect(dates).toEqual([...dates].sort().reverse());
});
