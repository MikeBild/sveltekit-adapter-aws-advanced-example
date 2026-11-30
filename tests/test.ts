import { expect, test } from '@playwright/test';

test('home links to the prerendered About page', async ({ page }) => {
	await page.goto('/');
	await expect(page).toHaveTitle('Home');
	await page.getByRole('link', { name: 'About' }).click();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('About this app');
	await expect(page.getByRole('link', { name: 'About' }).locator('..')).toContainClass('active');
});
test('the data route renders without AWS credentials', async ({ page }) => {
	await page.goto('/data');
	await expect(page.getByRole('heading', { name: 'List data from AWS DynamoDB' })).toBeVisible();
	await expect(page.locator('tbody tr')).toHaveCount(0);
});
