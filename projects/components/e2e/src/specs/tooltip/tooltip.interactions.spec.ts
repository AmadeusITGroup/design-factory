import { expect, Locator, type Page } from '@playwright/test';
import { test } from '../../test';

const getTrigger = (page: Page) => page.getByRole('button', { name: 'Button' });

const focusTriggerWithKeyboard = async (trigger: Locator) => {
  const page = trigger.page();
  const beforeTrigger = page.getByRole('button', { name: 'Before' });
  await beforeTrigger.focus();
  await page.keyboard.press('Tab');
  await expect(trigger).toBeFocused();
};

const blurTriggerWithKeyboard = async (trigger: Locator) => {
  const page = trigger.page();
  await page.keyboard.press('Tab');
  await expect(trigger).not.toBeFocused();
};

const hoverTrigger = async (trigger: Locator) => {
  await trigger.hover();
};

const leaveTriggerWithMouse = async (trigger: Locator) => {
  const page = trigger.page();
  await page.mouse.move(0, 0);
};

const pressEsc = async (trigger: Locator) => {
  const page = trigger.page();
  await page.keyboard.press('Escape');
};

const showActions = [
  { name: 'mouse enter', action: hoverTrigger },
  { name: 'keyboard focus', action: focusTriggerWithKeyboard }
] as const;

const hideActions = [
  {
    name: 'mouse leave',
    action: leaveTriggerWithMouse,
    valid: (showAction: (typeof showActions)[number]) => showAction.name === 'mouse enter'
  },
  {
    name: 'pressing Tab',
    action: blurTriggerWithKeyboard,
    valid: (showAction: (typeof showActions)[number]) => showAction.name === 'keyboard focus'
  },
  { name: 'pressing Escape', action: pressEsc, valid: () => true }
] as const;

for (const showAction of showActions) {
  for (const hideAction of hideActions) {
    if (!hideAction.valid(showAction)) {
      continue;
    }

    test(`shows on ${showAction.name} and hides on ${hideAction.name}`, async ({ page, TooltipPO }) => {
      await page.goto('/tooltip/interactions');
      const tooltip = TooltipPO.get();
      const trigger = getTrigger(page);
      await showAction.action(trigger);
      await expect(tooltip.tooltip).toBeVisible();
      await hideAction.action(trigger);
      await expect(tooltip.tooltip).toBeHidden();
    });
  }
}
