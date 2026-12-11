import { expect } from '@playwright/test';
import { test } from '../../test';

for (const { name, url, activationKey, focusTarget } of [
  {
    name: 'basic',
    url: '/pagination/basic',
    activationKey: 'Space',
    focusTarget: 'currentPage'
  },
  {
    name: 'input',
    url: '/pagination/input',
    activationKey: 'Space',
    focusTarget: 'input'
  },
  {
    name: 'routed',
    url: '/pagination/routed?page=2',
    activationKey: 'Enter',
    focusTarget: 'currentPage'
  },
  {
    name: 'routed input',
    url: '/pagination/routed/input?page=2',
    activationKey: 'Enter',
    focusTarget: 'input'
  }
] as const) {
  test(`${name} pagination moves focus when the previous control becomes disabled @non-legacy`, async ({
    page,
    PaginationPO
  }) => {
    await page.goto(url);

    const pagination = PaginationPO.get();
    await pagination.previousButton.focus();
    await pagination.previousButton.press(activationKey);

    if (focusTarget === 'input') {
      const input = pagination.locatorRoot.locator('input');
      await expect(input).toHaveValue('1');
      await expect(input).toBeFocused();
    } else {
      await expect(pagination.activePage).toHaveText('1');
      await expect(pagination.activePage).toBeFocused();
    }
  });
}

test('basic pagination navigation', async ({ page, PaginationPO }) => {
  await page.goto('/pagination/basic?collectionSize=100&boundaryLinks=true');

  const pagination = PaginationPO.get();
  await expect(pagination.activePage).toHaveText('2');

  await pagination.pageLink('3').press('Enter');
  await expect(pagination.activePage).toHaveText('3');

  await pagination.nextButton.click();
  await expect(pagination.activePage).toHaveText('4');

  await pagination.previousButton.click();
  await expect(pagination.activePage).toHaveText('3');

  await pagination.lastButton.click();
  await expect(pagination.activePage).toHaveText('10');

  await pagination.firstButton.click();
  await expect(pagination.activePage).toHaveText('1');
});

test('input pagination navigation', async ({ page, PaginationPO }) => {
  await page.goto('/pagination/input?boundaryLinks=true');

  const pagination = PaginationPO.get();
  const input = pagination.locatorRoot.locator('input');
  await expect(input).toHaveValue('2');

  await pagination.nextButton.click();
  await expect(input).toHaveValue('3');

  await pagination.previousButton.click();
  await expect(input).toHaveValue('2');

  await pagination.lastButton.click();
  await expect(input).toHaveValue('5');

  await pagination.firstButton.click();
  await expect(input).toHaveValue('1');

  await input.fill('5');
  await input.press('Enter');
  await expect(pagination.lastButton).toBeDisabled();
  await expect(input).toHaveValue('5');

  await input.fill('1');
  await page.keyboard.press('Tab');
  await expect(pagination.firstButton).toBeDisabled();
  await expect(input).toHaveValue('1');

  await input.fill('16');
  await input.press('Enter');
  await expect(pagination.lastButton).toBeDisabled();
  await expect(input).toHaveValue('5');

  await input.fill('0');
  await input.press('Enter');
  await expect(pagination.firstButton).toBeDisabled();
  await expect(input).toHaveValue('1');
});

test('routed input pagination navigation @non-legacy', async ({ page, PaginationPO }) => {
  await page.goto('/pagination/routed/input?page=2&boundaryLinks=true');

  const pagination = PaginationPO.get();
  const input = pagination.locatorRoot.locator('input');
  const expectPage = async (pageNumber: string) => {
    await expect(page).toHaveURL((url) => url.searchParams.get('page') === pageNumber);
    await expect(input).toHaveValue(pageNumber);
  };
  await expectPage('2');

  await pagination.nextButton.click();
  await expectPage('3');

  await pagination.previousButton.click();
  await expectPage('2');

  await pagination.lastButton.click();
  await expectPage('5');

  await pagination.firstButton.click();
  await expectPage('1');

  await input.fill('5');
  await input.press('Enter');
  await expect(pagination.lastButton).toBeDisabled();
  await expect(input).toHaveValue('5');
  await expectPage('5');

  await input.fill('1');
  await page.keyboard.press('Tab');
  await expect(pagination.firstButton).toBeDisabled();
  await expect(input).toHaveValue('1');
  await expectPage('1');

  await input.fill('16');
  await input.press('Enter');
  await expect(pagination.lastButton).toBeDisabled();
  await expect(input).toHaveValue('5');
  await expectPage('5');

  await input.fill('0');
  await input.press('Enter');
  await expect(pagination.firstButton).toBeDisabled();
  await expect(input).toHaveValue('1');
  await expectPage('1');
});
