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
