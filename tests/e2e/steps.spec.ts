import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('steps：示例渲染', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('.u-steps')).toHaveCount(3);
  await expect(page.locator('.u-step')).toHaveCount(9);
  await captureStep(page, testInfo, '01-entry');
  await expect(page.locator('.u-step.is-current')).toHaveCount(3);
  await expect(page.locator('.u-steps--sm')).toHaveCount(1);
  await expect(page.getByText('确认内容', { exact: true }).first()).toBeVisible();
  await captureStep(page, testInfo, '02-result');
  expect(errors).toEqual([]);
});
