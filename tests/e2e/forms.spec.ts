import { expect, type Page, test } from '@playwright/test';

/** Each test sends as a different visitor, because the server limits how many enquiries one visitor can send. */
const visitor = () => `test-${Math.random()}`;
test.beforeEach(({ page }) => page.setExtraHTTPHeaders({ 'x-forwarded-for': visitor() }));

const received = async (page: Page, replyTo: string) => {
  const emails = await (await page.request.get('http://localhost:3101')).json();
  return emails.filter((email: { reply_to: string }) => email.reply_to === replyTo);
};

async function fillContact(page: Page, email: string) {
  await page.getByLabel('Name', { exact: true }).fill('Test Person');
  await page.getByLabel('Work email').fill(email);
  await page.getByLabel('Subject').selectOption('product');
  await page.getByLabel('Message').fill('<b>Hello</b>');
}

test('every "Request a demo" button leads to the form', async ({ page }) => {
  await page.goto('/ar/products/pharma');
  const links = page.getByRole('link', { name: 'اطلب عرضًا توضيحيًا' });
  for (const link of await links.all()) await expect(link).toHaveAttribute('href', '/ar/demo');
  await links.first().click();
  // Often the first test to run, while the server and every browser are still starting.
  await expect(page).toHaveURL('/ar/demo', { timeout: 15_000 });
});

test('a demo request goes through both steps and is emailed', async ({ page }) => {
  const email = `demo-${Date.now()}@example.com`;
  await page.goto('/demo');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Choose a type.')).toBeVisible();
  await expect(page.getByLabel('Type of business')).toBeFocused();

  await page.getByLabel('Type of business').selectOption('pharmacy');
  await page.getByLabel('Number of branches').selectOption('2-5');
  await page.getByLabel('Pharma', { exact: true }).check();
  await page.getByLabel('Retail POS').check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page).toHaveURL('/demo?step=2');
  await expect(page.getByRole('heading', { name: 'About you' })).toBeFocused();

  await page.getByLabel('Name', { exact: true }).fill('Test Person');
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'About your business' })).toBeFocused();
  await expect(page.getByLabel('Type of business')).toHaveValue('pharmacy');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue('Test Person');

  await page.getByLabel('Company').fill('Test Pharmacy');
  await page.getByLabel('Mobile').fill('+974 0000 0000');
  await page.getByLabel('Country').selectOption('qatar');
  await page.getByLabel('Work email').fill('not an email');
  await page.getByRole('button', { name: 'Request a demo' }).click();
  await expect(page.getByLabel('Work email')).toBeFocused();
  await expect(page.getByLabel('Work email')).toHaveAccessibleDescription(/name@company.com/);
  await page.getByLabel('Work email').fill(email);
  await page.getByRole('button', { name: 'Request a demo' }).click();

  await expect(page.getByRole('heading', { name: 'We have your request' })).toBeFocused();
  await expect(page).toHaveURL('/demo');
  const [sent] = await received(page, email);
  expect(sent.subject).toBe('Demo request from Test Pharmacy');
  expect(sent.text).toContain('Business: Pharmacy\nBranches: 2 to 5\nProducts: Pharma, Retail POS');
});

test('an empty contact form moves to its first field', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByLabel('Name', { exact: true })).toBeFocused();
});

test('reloading on the second step starts again at the first', async ({ page }) => {
  await page.goto('/demo?step=2');
  await expect(page.getByLabel('Type of business')).toBeVisible();
  await expect(page).toHaveURL('/demo');
});

test('an error message moves nothing on the page', async ({ page }) => {
  await page.goto('/contact');
  const button = page.getByRole('button', { name: 'Send message' });
  const before = await button.evaluate((item) => item.getBoundingClientRect().top + scrollY);
  await button.click();
  await expect(page.getByText('Enter your name')).toBeVisible();
  expect(await button.evaluate((item) => item.getBoundingClientRect().top + scrollY)).toBe(before);
});

test('a contact message is sent as plain text', async ({ page }) => {
  const email = `contact-${Date.now()}@example.com`;
  await page.goto('/contact');
  await fillContact(page, email);
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByRole('heading', { name: 'We have your message' })).toBeVisible();
  const [sent] = await received(page, email);
  expect(sent.text).toContain('Message: <b>Hello</b>');
  expect(sent.html).toBeUndefined();
});

const pdf = (bytes = 100) => Buffer.concat([Buffer.from('%PDF-1.7\n'), Buffer.alloc(bytes)]);

test('an application is sent with its CV', async ({ page }) => {
  const email = `apply-${Date.now()}@example.com`;
  await page.goto('/careers');
  await page.getByRole('link', { name: 'SQL Developer' }).click();
  await expect(page).toHaveURL('/careers/sql-developer');
  await page.getByLabel('Name', { exact: true }).fill('Test: Person');
  await page.getByLabel('Mobile').fill('+91 00000 00000');
  await page.getByLabel('Email').fill(email);
  await page.getByRole('button', { name: 'Send application' }).click();
  await expect(page.getByLabel('CV', { exact: true })).toBeFocused();
  const cv = page.getByLabel('CV', { exact: true });
  await cv.setInputFiles({ name: 'photo.png', mimeType: 'image/png', buffer: Buffer.from('x') });
  await expect(page.getByText('Add a PDF or DOCX')).toBeVisible();
  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.getByText('photo.png')).toBeHidden();
  await cv.setInputFiles({ name: 'big.pdf', mimeType: 'application/pdf', buffer: pdf(5.1 * 1024 ** 2) });
  await expect(page.getByText('Add a PDF or DOCX')).toBeVisible();
  // Close to the limit, so this also proves that the server accepts large requests.
  await cv.setInputFiles({ name: '../../my cv.PDF', mimeType: '', buffer: pdf(4.9 * 1024 ** 2) });
  await expect(page.getByText('Add a PDF or DOCX')).toBeHidden();
  await page.getByRole('button', { name: 'Send application' }).click();
  await expect(page.getByRole('heading', { name: 'We have your application' })).toBeFocused();
  const [sent] = await received(page, email);
  expect(sent.to).toEqual(['jobs@example.com']);
  expect(sent.text).toContain('Role: SQL Developer');
  expect(sent.attachments[0].filename).toBe('CV Test Person.pdf');
  expect(Buffer.from(sent.attachments[0].content, 'base64').length).toBe(pdf(4.9 * 1024 ** 2).length);
});

test('a program renamed to .pdf is refused by the server', async ({ page }) => {
  await page.goto('/careers');
  await page.getByLabel('Name', { exact: true }).fill('Test Person');
  await page.getByLabel('Mobile').fill('+91 00000 00000');
  await page.getByLabel('Email').fill('renamed@example.com');
  await page
    .getByLabel('CV', { exact: true })
    .setInputFiles({ name: 'cv.pdf', mimeType: 'application/pdf', buffer: Buffer.from('MZ program') });
  await page.getByRole('button', { name: 'Send application' }).click();
  await expect(page.getByText('Add a PDF or DOCX')).toBeVisible();
  expect(await received(page, 'renamed@example.com')).toEqual([]);
});

test('when the email service fails, the form says so and keeps what was typed', async ({ page }) => {
  await page.goto('/contact');
  await fillContact(page, 'refused@example.com');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.locator('.form-status')).toContainText('wasn’t sent');
  await expect(page.getByLabel('Message')).toHaveValue('<b>Hello</b>');
  await expect(page.getByLabel('Subject')).toHaveValue('product');
});

test('a visitor can send five messages, not six', async ({ browser }) => {
  const context = await browser.newContext({ extraHTTPHeaders: { 'x-forwarded-for': visitor() } });
  const page = await context.newPage();
  for (let i = 0; i < 6; i++) {
    await page.goto('/contact');
    await fillContact(page, 'many@example.com');
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.locator(i < 5 ? '.form-sent' : '.form-status .form-error')).toBeVisible();
  }
  await context.close();
});

test('programs that fill in the hidden field send nothing', async ({ page }) => {
  await page.goto('/contact');
  await fillContact(page, 'robot@example.com');
  await page.locator('[name="leave_empty"]').fill('spam', { force: true });
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.locator('.form-sent')).toBeVisible();
  expect(await received(page, 'robot@example.com')).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('an application can be sent', async ({ page }) => {
    const email = `plain-cv-${Date.now()}@example.com`;
    await page.goto('/careers/flutter-developer');
    await page.getByLabel('Name', { exact: true }).fill('Test Person');
    await page.getByLabel('Mobile').fill('+91 00000 00000');
    await page.getByLabel('Email').fill(email);
    await page
      .getByLabel('CV', { exact: true })
      .setInputFiles({ name: 'cv.pdf', mimeType: 'application/pdf', buffer: pdf() });
    await page.getByRole('button', { name: 'Send application' }).click();
    await expect(page.getByRole('heading', { name: 'We have your application' })).toBeVisible();
    expect((await received(page, email))[0].attachments).toHaveLength(1);
  });

  test('the demo form shows both steps, keeps input after an error, and sends', async ({ page }) => {
    const email = `plain-${Date.now()}@example.com`;
    await page.goto('/demo');
    await page.getByLabel('Type of business').selectOption('clinic');
    await page.getByLabel('Number of branches').selectOption('1');
    await page.getByLabel('Name', { exact: true }).fill('Test Person');
    await page.getByLabel('Mobile').fill('+974 0000 0000');
    await page.getByLabel('Country').selectOption('qatar');
    await page.getByLabel('Work email').fill(email);
    await page.getByRole('button', { name: 'Request a demo' }).click();
    await expect(page.getByText('Enter your company’s name')).toBeVisible();
    await expect(page.getByLabel('Type of business')).toHaveValue('clinic');
    await page.getByLabel('Company').fill('Test Clinic');
    await page.getByRole('button', { name: 'Request a demo' }).click();
    await expect(page.getByRole('heading', { name: 'We have your request' })).toBeVisible();
    expect(await received(page, email)).toHaveLength(1);
  });
});
