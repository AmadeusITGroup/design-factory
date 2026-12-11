import { expect } from '@playwright/test';
import { test } from '../../test';

const mapNewPlacementToLegacy = new Map([
  ['left-start', 'left-top'],
  ['left-end', 'left-bottom'],
  ['right-start', 'right-top'],
  ['right-end', 'right-bottom'],
  ['start-start', 'start-top'],
  ['start-end', 'start-bottom'],
  ['end-start', 'end-top'],
  ['end-end', 'end-bottom']
]);

const placementGroups = [
  {
    name: 'top and bottom',
    placements: ['top', 'bottom', 'top-start', 'top-end', 'bottom-start', 'bottom-end']
  },
  {
    name: 'left and right',
    placements: ['left', 'right', 'left-start', 'left-end', 'right-start', 'right-end']
  },
  {
    name: 'start and end',
    placements: ['start', 'end', 'start-start', 'start-end', 'end-start', 'end-end']
  }
];

const allSizes = ['sm', 'md', 'lg'];

interface TestCase {
  theme: 'light' | 'dark';
  placement: string;
  size: string;
  axe: boolean;
  rtl: boolean;
}

const splitTestCases: { name: string; cases: TestCase[] }[] = [
  ...placementGroups.flatMap(({ name, placements }) => [
    {
      name: `${name} placements`,
      cases: placements.map((placement): TestCase => ({
        theme: 'light',
        placement,
        size: 'md',
        axe: placement === 'top',
        rtl: false
      }))
    },
    {
      name: `rtl ${name} placements`,
      cases: placements
        .filter((placement) => placement !== 'top' && placement !== 'bottom')
        .map((placement): TestCase => ({ theme: 'light', placement, size: 'md', axe: false, rtl: true }))
    }
  ]),
  {
    name: 'sizes and dark theme',
    cases: [
      ...allSizes.map((size): TestCase => ({ theme: 'light', placement: 'top', size, axe: false, rtl: false })),
      { theme: 'dark', placement: 'top', size: 'md', axe: true, rtl: false }
    ]
  }
];

for (const { name, cases } of splitTestCases) {
  test(`basic ${name}`, async ({ page, snapshot, setView, axe, TooltipPO, legacy }) => {
    const tooltip = TooltipPO.get();
    const trigger = page.getByRole('button', { name: 'Button' });

    async function snapshotTooltip(placement: string, size: string, runAxe: boolean) {
      await page.goto(`/tooltip/basic?placement=${placement}&size=${size}`);
      await trigger.hover();
      await expect(tooltip.tooltip).toBeVisible();
      await snapshot.expect({ suffix: `${placement}-${size}` });
      if (runAxe) {
        await snapshot.expectA11y();
        await axe();
      }
      await page.mouse.move(0, 0);
      await expect(tooltip.tooltip).toBeHidden();
    }

    for (const { theme, rtl, placement, size, axe } of cases) {
      await setView({ theme, rtl, media: 'md' });
      await snapshotTooltip(legacy ? (mapNewPlacementToLegacy.get(placement) ?? placement) : placement, size, axe);
    }
  });
}
