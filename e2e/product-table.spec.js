import { test, expect } from '@playwright/test';

const getSearchInput = (page) => page.getByPlaceholder('Search...');
const getInStockCheckbox = (page) => page.getByRole('checkbox');
const getProductRow = (page, name) =>
  page.locator('table tbody tr').filter({ hasText: name });
const getAllProductRows = (page) => page.locator('table tbody tr:has(td)');
const getCategoryHeading = (page, category) => page.getByText(category, { exact: true });

test.describe('Product table', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('renders the table', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
  });

  test('has column headers for category, price, stocked and name', async ({ page }) => {
    const headers = page.locator('table thead th');
    await expect(headers).toHaveText(['category', 'price', 'stocked', 'name']);
  });

  test('renders 6 product rows', async ({ page }) => {
    // Product rows use <td> cells; category header rows use <th> only.
    await expect(getAllProductRows(page)).toHaveCount(6);
  });
});

test.describe('Search filter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('shows all 6 products when search is empty', async ({ page }) => {
    await expect(getAllProductRows(page)).toHaveCount(6);
  });

  test('typing a lowercase name shows only the matching product', async ({ page }) => {
    await getSearchInput(page).fill('football');
    await expect(getAllProductRows(page)).toHaveCount(1);
    await expect(getProductRow(page, 'Football')).toBeVisible();
  });

  test('typing an uppercase name matches case-insensitively', async ({ page }) => {
    await getSearchInput(page).fill('FOOTBALL');
    await expect(getAllProductRows(page)).toHaveCount(1);
    await expect(getProductRow(page, 'Football')).toBeVisible();
  });

  test('matches substrings, not just prefixes', async ({ page }) => {
    await getSearchInput(page).fill('ball');
    const rows = getAllProductRows(page);
    await expect(rows).toHaveCount(3);
    await expect(getProductRow(page, 'Football')).toBeVisible();
    await expect(getProductRow(page, 'Baseball')).toBeVisible();
    await expect(getProductRow(page, 'Basketball')).toBeVisible();
  });

  test('filters live without needing a submit or blur', async ({ page }) => {
    await getSearchInput(page).fill('nexus');
    await expect(getAllProductRows(page)).toHaveCount(1);
  });

  test('shows zero rows when nothing matches', async ({ page }) => {
    await getSearchInput(page).fill('zzz');
    await expect(getAllProductRows(page)).toHaveCount(0);
  });

  test('clearing the search box restores all 6 products', async ({ page }) => {
    const input = getSearchInput(page);
    await input.fill('football');
    await expect(getAllProductRows(page)).toHaveCount(1);
    await input.fill('');
    await expect(getAllProductRows(page)).toHaveCount(6);
  });
});

test.describe('In-stock filter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('checkbox is unchecked by default and all 6 products are shown', async ({ page }) => {
    await expect(getInStockCheckbox(page)).not.toBeChecked();
    await expect(getAllProductRows(page)).toHaveCount(6);
  });

  test('checking the box hides out-of-stock products', async ({ page }) => {
    await getInStockCheckbox(page).check();
    await expect(getAllProductRows(page)).toHaveCount(4);
    await expect(getProductRow(page, 'Basketball')).toHaveCount(0);
    await expect(getProductRow(page, 'iPhone 5')).toHaveCount(0);
    await expect(getProductRow(page, 'Football')).toBeVisible();
    await expect(getProductRow(page, 'Baseball')).toBeVisible();
    await expect(getProductRow(page, 'iPod Touch')).toBeVisible();
    await expect(getProductRow(page, 'Nexus 7')).toBeVisible();
  });

  test('unchecking the box after checking it restores all 6 products', async ({ page }) => {
    const checkbox = getInStockCheckbox(page);
    await checkbox.check();
    await expect(getAllProductRows(page)).toHaveCount(4);
    await checkbox.uncheck();
    await expect(getAllProductRows(page)).toHaveCount(6);
  });
});

test.describe('Combined filters (AND)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('search text and in-stock combine with AND, not OR', async ({ page }) => {
    await getSearchInput(page).fill('e');
    await getInStockCheckbox(page).check();
    await expect(getAllProductRows(page)).toHaveCount(2);
    await expect(getProductRow(page, 'Baseball')).toBeVisible();
    await expect(getProductRow(page, 'Nexus 7')).toBeVisible();
  });

  test('a text match excluded by the stock filter yields zero rows', async ({ page }) => {
    await getSearchInput(page).fill('phone');
    await getInStockCheckbox(page).check();
    await expect(getAllProductRows(page)).toHaveCount(0);
  });
});

test.describe('Category grouping', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('each category heading appears exactly once, not once per row', async ({ page }) => {
    await expect(getCategoryHeading(page, 'Sporting Goods')).toHaveCount(1);
    await expect(getCategoryHeading(page, 'Electronics')).toHaveCount(1);
  });

  test('category headings appear before their member rows', async ({ page }) => {
    const rowTexts = await page.locator('table tbody tr').allTextContents();
    const sportingGoodsIndex = rowTexts.findIndex((t) => t.includes('Sporting Goods'));
    const footballIndex = rowTexts.findIndex((t) => t.includes('Football'));
    const electronicsIndex = rowTexts.findIndex((t) => t.includes('Electronics'));
    const ipodIndex = rowTexts.findIndex((t) => t.includes('iPod Touch'));

    expect(sportingGoodsIndex).toBeGreaterThanOrEqual(0);
    expect(electronicsIndex).toBeGreaterThanOrEqual(0);
    expect(sportingGoodsIndex).toBeLessThan(footballIndex);
    expect(electronicsIndex).toBeLessThan(ipodIndex);
  });

  test('a category with no visible matches drops its heading', async ({ page }) => {
    // "i" matches iPod Touch and iPhone 5 only; no Sporting Goods product contains "i".
    await getSearchInput(page).fill('i');
    await expect(getCategoryHeading(page, 'Electronics')).toBeVisible();
    await expect(getCategoryHeading(page, 'Sporting Goods')).toHaveCount(0);
    await expect(getAllProductRows(page)).toHaveCount(2);
  });

  test('no category headings remain when nothing matches', async ({ page }) => {
    await getSearchInput(page).fill('zzz');
    await expect(getCategoryHeading(page, 'Sporting Goods')).toHaveCount(0);
    await expect(getCategoryHeading(page, 'Electronics')).toHaveCount(0);
  });
});

test.describe('Stretch goals (optional)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('shows a "No products found" message when the filtered list is empty', async ({ page }) => {
    await getSearchInput(page).fill('zzz');
    await expect(page.getByText('No products found')).toBeVisible();
  });
});
