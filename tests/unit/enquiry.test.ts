import { describe, expect, test } from 'vitest';
import { isEnquiryKind, readForm } from '@/lib/enquiry';
import { isLimited } from '@/lib/rate-limit';

const form = (values: Record<string, string>) => {
  const data = new FormData();
  for (const [name, value] of Object.entries(values)) data.append(name, value);
  return data;
};
const good = { subject: 'enquiry', name: 'Test', email: 'test@example.com', message: 'Hello' };

describe('enquiries', () => {
  test('an empty form names its fields in the order the page shows them', () => {
    expect(readForm('contact', form({})).errors).toEqual(['name', 'email', 'subject', 'message']);
    expect(readForm('demo', form({})).errors).toEqual([
      'business',
      'branches',
      'name',
      'company',
      'email',
      'mobile',
      'country',
    ]);
  });

  test('a complete message passes, and optional fields can be missing', () => {
    expect(readForm('contact', form(good)).errors).toEqual([]);
  });

  test('wrong fields are named in page order', () => {
    expect(
      readForm('contact', form({ ...good, message: '  ', email: 'test@', mobile: '12' })).errors,
    ).toEqual(['email', 'mobile', 'message']);
  });

  test('choices that are not offered are refused', () => {
    expect(readForm('contact', form({ ...good, subject: 'hack' })).errors).toEqual(['subject']);
    expect(isEnquiryKind('constructor')).toBe(false);
  });

  test('mobile numbers may have spaces and a plus', () => {
    for (const mobile of ['+974 3332 4468', '077 364 43777', '(974) 3332-4468'])
      expect(readForm('contact', form({ ...good, mobile })).errors).toEqual([]);
  });

  test('a visitor is limited after five, and free again after ten minutes', () => {
    const results = Array.from({ length: 6 }, () => isLimited('visitor', 0));
    expect(results).toEqual([false, false, false, false, false, true]);
    expect(isLimited('someone else', 0)).toBe(false);
    expect(isLimited('visitor', 10 * 60 * 1000)).toBe(false);
  });
});
