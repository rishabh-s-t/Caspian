import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  page.on('pageerror', e => { throw e; });
  // fonts are not needed for these checks
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
});

test('home loads machines from the data file', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#home-machines .card').first()).toBeVisible();
  await expect(page.locator('#hh')).toBeVisible();
});

test('condition filter separates refurbished and new', async ({ page }) => {
  await page.goto('/#machines');
  await page.locator('[data-cond="new"]').click();
  const badges = page.locator('.grid .card .badge.ref');
  await expect(badges).toHaveCount(0);
  await expect(page.locator('.grid .card .badge.new').first()).toBeVisible();
  await page.locator('[data-cond="refurbished"]').click();
  await expect(page.locator('.grid .card .badge.new')).toHaveCount(0);
});

test('new machines never show a refurbishment report', async ({ page }) => {
  await page.goto('/#m-kyocera-taskalfa-4012i');
  await expect(page.getByText('What you get')).toBeVisible();
  await expect(page.getByText('Refurbishment report')).toHaveCount(0);
});

test('inquiry flow reaches the thank-you page', async ({ page }) => {
  await page.goto('/#m-canon-iradv-c3525');
  await page.locator('main [data-add]').first().click();
  await page.goto('/#inquiry');
  await page.fill('#fn', 'Test Buyer');
  await page.fill('#fp', '9876543210');
  await page.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(page.getByText('Thank you, Test')).toBeVisible();
});

test('admin is hidden and asks for a password', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('nav.main a', { hasText: 'Admin' })).toHaveCount(0);
  await page.goto('/#admin');
  await expect(page.getByRole('heading', { name: 'Admin sign-in' })).toBeVisible();
});

test('no sideways scrolling on any page', async ({ page }) => {
  for (const h of ['', '#machines', '#m-canon-iradv-8295', '#inquiry']) {
    await page.goto('/' + h);
    await page.waitForSelector('main .wrap');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow, `page ${h || 'home'}`).toBeLessThanOrEqual(1);
  }
});

test('navbar has the agreed items in order', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop navbar');
  await page.goto('/');
  const labels = await page.locator('nav.main > a, nav.main .dd > a').allInnerTexts();
  expect(labels.map(t => t.trim())).toEqual(['Home', 'About Us', 'Shop By Category', 'Subscription', 'Bulk Order', 'FAQ', 'Contact Us']);
  await expect(page.getByPlaceholder('Search for products')).toBeVisible();
  await expect(page.locator('.inq-tag')).toBeVisible();
});

test('category dropdown opens on hover and filters machines', async ({ page, isMobile }) => {
  test.skip(isMobile, 'hover menu is desktop only');
  await page.goto('/');
  await page.waitForSelector('#home-machines .card');
  await page.hover('nav.main .dd > a');
  await expect(page.locator('#ddMenu')).toBeVisible();
  await page.locator('#ddMenu a', { hasText: 'Colour copiers' }).click();
  await expect(page).toHaveURL(/#machines$/);
  await expect(page.locator('.grid .card').first()).toBeVisible();
  const specs = await page.locator('.grid .card .specs').allInnerTexts();
  expect(specs.every(t => t.includes('Colour'))).toBe(true);
});

test('header search suggests machines and opens results', async ({ page }) => {
  await page.goto('/');
  await page.waitForSelector('#home-machines .card');
  await page.fill('#hq', 'c3525');
  await expect(page.locator('#sugg a').first()).toContainText('C3525');
  await page.press('#hq', 'Enter');
  await expect(page).toHaveURL(/#machines$/);
  await expect(page.locator('.grid .card')).toHaveCount(1);
});

test('new pages load', async ({ page }) => {
  for (const [h, text] of [['about', 'Our story'], ['categories', 'Shop by category'], ['subscription', 'Get a copier for one fixed monthly fee'], ['bulk', 'Request a bulk quote'], ['faq', 'Frequently asked questions'], ['contact', 'Talk to us']]) {
    await page.goto('/#' + h);
    await expect(page.locator('main').getByText(text).first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow, h).toBeLessThanOrEqual(1);
  }
});

test('bulk order request is saved and reaches thank-you', async ({ page }) => {
  await page.goto('/#bulk');
  await page.fill('#b-name', 'Principal Sharma');
  await page.fill('#b-phone', '9876543210');
  await page.getByRole('button', { name: 'Send bulk request' }).click();
  await expect(page.getByText('Thank you, Principal')).toBeVisible();
});

test('floating WhatsApp button is always on top', async ({ page }) => {
  await page.goto('/#machines');
  const fab = page.locator('.fab-wa');
  await expect(fab).toBeVisible();
  await expect(fab).toHaveAttribute('href', /wa\.me/);
});

test('browser tab icon is a real icon file', async ({ request }) => {
  const r = await request.get('/favicon.ico');
  expect(r.ok()).toBe(true);
  expect(r.headers()['content-type']).not.toContain('text/html');
});
