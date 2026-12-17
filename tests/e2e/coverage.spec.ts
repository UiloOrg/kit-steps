import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('steps：单击选择、非可点击与上下文保护', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-steps');
  await expect(scope).toBeVisible();
  await scope.scrollIntoViewIfNeeded();
  await expect(scope.locator('#coverage-steps-log')).toHaveText('active=1｜select=｜step=0');
  await captureStep(page, testInfo, '01-entry', {
    selector: '#coverage-steps',
    kind: 'focus',
  });

  await page.locator('#coverage-steps-probe').click();
  await expect(scope.locator('#coverage-steps-log')).toHaveText('active=1｜select=｜step=0');
  await captureStep(page, testInfo, '02-probe', {
    selector: '#coverage-steps-probe-wrap',
    kind: 'focus',
  });

  const clickable = scope.locator('#coverage-steps-clickable');
  await clickable.getByRole('button', { name: '步骤三', exact: true }).click();
  await expect(scope.locator('#coverage-steps-log')).toHaveText('active=2｜select=2｜step=1');
  await expect(clickable.locator('.u-step.is-current .u-step__title')).toHaveText('步骤三');
  await captureStep(page, testInfo, '03-select', {
    selector: '#coverage-steps-clickable',
    kind: 'after',
  });

  const staticScope = scope.locator('#coverage-steps-static');
  await staticScope.getByRole('button', { name: '静态步骤', exact: true }).click();
  await expect(scope.locator('#coverage-steps-log')).toHaveText('active=2｜select=2｜step=1');
  await captureStep(page, testInfo, '04-static', {
    selector: '#coverage-steps-static',
    kind: 'focus',
  });

  await clickable.getByRole('button', { name: '步骤一', exact: true }).click();
  await expect(scope.locator('#coverage-steps-log')).toHaveText('active=0｜select=2,0｜step=2');
  await captureStep(page, testInfo, '05-select-first', {
    selector: '#coverage-steps-log',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});
