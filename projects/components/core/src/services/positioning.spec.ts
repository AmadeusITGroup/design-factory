import { beforeEach, describe, expect, expectTypeOf, test, vi } from 'vitest';
import { createPopover } from '../components/popover';
import { createTooltip } from '../components/tooltip';
import { INVALID_VALUE } from '../types';
import {
  autoPlacements,
  createPositioning,
  horizontalPlacements,
  typePlacementWithShortcutsArray,
  verticalPlacements
} from './positioning';
import type { Placement, PositioningProps } from './positioning';

describe('shared placement constants', () => {
  test('exposes readonly placement constants', () => {
    expectTypeOf(autoPlacements).toEqualTypeOf<readonly Placement[]>();
    expectTypeOf(verticalPlacements).toEqualTypeOf<readonly Placement[]>();
    expectTypeOf(horizontalPlacements).toEqualTypeOf<readonly Placement[]>();
    expectTypeOf<PositioningProps['placement']>().toEqualTypeOf<readonly Placement[]>();
  });

  test.each([
    ['auto', autoPlacements],
    ['vertical', verticalPlacements],
    ['horizontal', horizontalPlacements]
  ] as const)('normalizes %s into a fresh readonly array', (shortcut, constant) => {
    const value = typePlacementWithShortcutsArray.normalizeValue(shortcut);
    expect(value).toEqual(constant);
    expect(value).not.toBe(constant);
    expectTypeOf(value).toEqualTypeOf<readonly Placement[] | typeof INVALID_VALUE>();
  });

  test('uses the shared readonly auto placements as tooltip and popover defaults', () => {
    const tooltipPlacement = createTooltip().state$().placement;
    expect(tooltipPlacement).toBe(autoPlacements);
    expectTypeOf(tooltipPlacement).toEqualTypeOf<readonly Placement[]>();

    const popoverPlacement = createPopover().state$().placement;
    expect(popoverPlacement).toBe(autoPlacements);
    expectTypeOf(popoverPlacement).toEqualTypeOf<readonly Placement[]>();
  });

  test('rejects mutations of shared placements', () => {
    const mutate = () => {
      // @ts-expect-error shared placements are readonly
      autoPlacements.push('top');
    };
    expect(mutate).toBeTypeOf('function');
  });
});

describe('Positioning service', () => {
  let testArea: HTMLElement;

  beforeEach(() => {
    testArea = document.body.appendChild(document.createElement('div'));
    Object.assign(testArea.style, { position: 'relative', width: '800px', height: '600px' });
    return () => testArea.remove();
  });

  function createElements(refStyle: Partial<CSSStyleDeclaration> = {}) {
    const reference = document.createElement('div');
    Object.assign(reference.style, {
      position: 'absolute',
      width: '100px',
      height: '50px',
      top: '250px',
      left: '290px',
      ...refStyle
    });
    testArea.appendChild(reference);

    const floating = document.createElement('div');
    Object.assign(floating.style, { position: 'absolute', width: '80px', height: '40px' });
    testArea.appendChild(floating);

    return { reference, floating };
  }

  async function setup(props?: Partial<PositioningProps>, refStyle?: Partial<CSSStyleDeclaration>) {
    const { reference, floating } = createElements(refStyle);
    const positioning = createPositioning(props ? { props: props } : undefined);

    let placement: Placement | undefined;
    const unsubscribe = positioning.stores.placement$.subscribe((p) => {
      placement = p;
    });

    const refDestroy = positioning.directives.referenceDirective(reference);
    const floatDestroy = positioning.directives.floatingDirective(floating);

    await vi.waitUntil(() => placement !== undefined);

    return {
      get placement() {
        return placement;
      },
      positioning,
      reference,
      floating,
      cleanup() {
        refDestroy?.destroy?.();
        floatDestroy?.destroy?.();
        unsubscribe();
      }
    };
  }

  function getGap(placement: string, reference: HTMLElement, floating: HTMLElement) {
    const refRect = reference.getBoundingClientRect();
    const floatRect = floating.getBoundingClientRect();
    if (placement.startsWith('top')) return refRect.top - floatRect.bottom;
    if (placement.startsWith('bottom')) return floatRect.top - refRect.bottom;
    if (placement.startsWith('left')) return refRect.left - floatRect.right;
    return floatRect.left - refRect.right;
  }

  describe('placement shortcuts', () => {
    test('expands auto', () => {
      expect(typePlacementWithShortcutsArray.normalizeValue('auto')).toEqual(autoPlacements);
    });

    test('expands vertical', () => {
      expect(typePlacementWithShortcutsArray.normalizeValue('vertical')).toEqual(verticalPlacements);
    });

    test('expands horizontal', () => {
      expect(typePlacementWithShortcutsArray.normalizeValue('horizontal')).toEqual(horizontalPlacements);
    });

    test('expands mixed shortcut strings in order', () => {
      expect(typePlacementWithShortcutsArray.normalizeValue('top-start vertical end horizontal')).toEqual([
        'top-start',
        ...verticalPlacements,
        'end',
        ...horizontalPlacements
      ]);
    });
  });

  // --- Placement resolution ---

  test('should default to top placement', async () => {
    const ctx = await setup();
    expect(ctx.placement).toBe('top');
    ctx.cleanup();
  });

  test.each([
    ['bottom', 'bottom'],
    ['left', 'left'],
    ['right', 'right'],
    ['start', 'left'],
    ['end', 'right'],
    ['start-start', 'left-start'],
    ['top-start', 'top-start'],
    ['bottom-end', 'bottom-end']
  ] as const)('should resolve "%s" to "%s" in LTR', async (input, expected) => {
    const ctx = await setup({ placement: [input] });
    expect(ctx.placement).toBe(expected);
    ctx.cleanup();
  });

  test.each([
    ['start', 'right'],
    ['end', 'left'],
    ['start-end', 'right-end'],
    ['end-end', 'left-end']
  ] as const)('should resolve "%s" to "%s" in RTL', async (input, expected) => {
    testArea.setAttribute('dir', 'rtl');
    const ctx = await setup({ placement: [input] });
    expect(ctx.placement).toBe(expected);
    ctx.cleanup();
  });

  // --- Flip ---

  test('should flip to fallback when preferred placement has no room', async () => {
    const ctx = await setup({ placement: ['top', 'bottom'] }, { top: '0px' });
    expect(ctx.placement).toBe('bottom');
    ctx.cleanup();
  });

  // --- Shift ---

  test('should shift the floating element back inside the viewport when it would overflow', async () => {
    // Narrow reference near the right edge of the viewport, but still fully visible: the floating element is wider
    // than the reference, so aligning it on the reference start edge would make it overflow on the right.
    const areaLeft = testArea.getBoundingClientRect().left;
    const ctx = await setup(
      { placement: ['bottom-start'] },
      { width: '20px', left: `${window.innerWidth - areaLeft - 25}px` }
    );
    const floatRect = ctx.floating.getBoundingClientRect();
    expect(floatRect.left).toBeGreaterThanOrEqual(8);
    expect(floatRect.right).toBeLessThanOrEqual(window.innerWidth - 8);
    ctx.cleanup();
  });

  test('should not shift a fitting floating element just to apply viewport padding', async () => {
    const areaLeft = testArea.getBoundingClientRect().left;
    const ctx = await setup(
      { placement: ['bottom-start'] },
      { width: '20px', left: `${window.innerWidth - areaLeft - 85}px` }
    );
    const floatRect = ctx.floating.getBoundingClientRect();
    expect(floatRect.right).toBeCloseTo(window.innerWidth - 5, 0);
    ctx.cleanup();
  });

  test('should shift the floating element back inside the viewport vertically for a horizontal placement', async () => {
    // Short reference near the bottom edge of the viewport, but still fully visible: the floating element is taller
    // than the reference, so aligning it on the reference start edge would make it overflow at the bottom.
    const areaTop = testArea.getBoundingClientRect().top;
    const ctx = await setup(
      { placement: ['right-start'] },
      { height: '20px', top: `${window.innerHeight - areaTop - 25}px` }
    );
    const floatRect = ctx.floating.getBoundingClientRect();
    expect(floatRect.top).toBeGreaterThanOrEqual(8);
    expect(floatRect.bottom).toBeLessThanOrEqual(window.innerHeight - 8);
    ctx.cleanup();
  });

  // --- Position assertions ---

  test('should align bottom-end correctly', async () => {
    const ctx = await setup({ placement: ['bottom-end'] });
    const refRect = ctx.reference.getBoundingClientRect();
    const floatRect = ctx.floating.getBoundingClientRect();
    expect(floatRect.top).toBeGreaterThanOrEqual(refRect.bottom - 1);
    expect(Math.abs(floatRect.right - refRect.right)).toBeLessThan(2);
    ctx.cleanup();
  });

  // --- Dynamic patching ---

  test('should update placement when patching', async () => {
    const ctx = await setup({ placement: ['top'] });
    expect(ctx.placement).toBe('top');

    ctx.positioning.patch({ placement: ['bottom'] });
    await vi.waitUntil(() => ctx.placement === 'bottom');

    const refRect = ctx.reference.getBoundingClientRect();
    const floatRect = ctx.floating.getBoundingClientRect();
    expect(floatRect.top).toBeGreaterThanOrEqual(refRect.bottom - 1);
    ctx.cleanup();
  });

  // --- Pre-directive state ---

  test('should apply optional sizing and track reference resizing', async () => {
    const ctx = await setup({
      placement: ['bottom-start', 'top-start'],
      size: {
        apply({ rects, elements }) {
          elements.floating.style.width = `${rects.reference.width}px`;
        }
      }
    });
    try {
      await vi.waitUntil(() => ctx.floating.getBoundingClientRect().width === 100);
      ctx.reference.style.width = '200px';
      await vi.waitUntil(() => ctx.floating.getBoundingClientRect().width === 200);
      ctx.positioning.patch({
        size: {
          apply({ rects, elements }) {
            elements.floating.style.width = `${rects.reference.width / 2}px`;
          }
        }
      });
      await vi.waitUntil(() => ctx.floating.getBoundingClientRect().width === 100);
    } finally {
      ctx.cleanup();
    }
  });

  test('should constrain sizing to the space on the flipped side', async () => {
    const ctx = await setup(
      {
        placement: ['bottom-start', 'top-start'],
        size: {
          padding: 8,
          apply({ availableHeight, elements }) {
            elements.floating.style.maxHeight = `${Math.max(0, availableHeight)}px`;
          }
        }
      },
      { top: `${window.innerHeight - testArea.getBoundingClientRect().top - 60}px` }
    );
    try {
      ctx.floating.style.height = '2000px';
      await vi.waitUntil(() => ctx.placement === 'top-start');
      await vi.waitUntil(() => {
        const rect = ctx.floating.getBoundingClientRect();
        return rect.height > 40 && rect.top >= 7 && rect.bottom <= ctx.reference.getBoundingClientRect().top;
      });
    } finally {
      ctx.cleanup();
    }
  });

  test('should return undefined placement before directives are applied', () => {
    const positioning = createPositioning();
    let placement: Placement | undefined;
    const unsubscribe = positioning.stores.placement$.subscribe((p) => {
      placement = p;
    });
    expect(placement).toBeUndefined();
    unsubscribe();
  });

  // --- Offset ---

  test.each([
    { placement: 'top', offset: undefined, expectedGap: 4 },
    { placement: 'top', offset: 10, expectedGap: 10 },
    { placement: 'top', offset: 0, expectedGap: 0 },
    { placement: 'bottom', offset: 8, expectedGap: 8 },
    { placement: 'left', offset: 5, expectedGap: 5 },
    { placement: 'right', offset: 5, expectedGap: 5 }
  ] as const)(
    'should apply $expectedGap px offset with $placement placement',
    async ({ placement, offset, expectedGap }) => {
      const props: Partial<PositioningProps> = { placement: [placement] };
      if (offset !== undefined) props.offset = offset;
      const ctx = await setup(props);
      expect(getGap(placement, ctx.reference, ctx.floating)).toBeCloseTo(expectedGap, 0);
      ctx.cleanup();
    }
  );

  test('should update gap when patching offset', async () => {
    const ctx = await setup({ placement: ['top'], offset: 4 });
    expect(getGap('top', ctx.reference, ctx.floating)).toBeCloseTo(4, 0);

    ctx.positioning.patch({ offset: 12 });
    await vi.waitUntil(() => Math.abs(getGap('top', ctx.reference, ctx.floating) - 12) < 1);
    expect(getGap('top', ctx.reference, ctx.floating)).toBeCloseTo(12, 0);
    ctx.cleanup();
  });

  // --- Strategy ---

  test('should use a fixed position strategy by default', async () => {
    const ctx = await setup({ placement: ['top'] });
    expect(ctx.floating.style.position).toBe('fixed');
    ctx.cleanup();
  });

  test('should use the configured position strategy', async () => {
    const ctx = await setup({ placement: ['top'], strategy: 'absolute' });
    expect(ctx.floating.style.position).toBe('absolute');
    ctx.cleanup();
  });

  test('should update the position strategy when patching', async () => {
    const ctx = await setup({ placement: ['top'], strategy: 'absolute' });
    expect(ctx.floating.style.position).toBe('absolute');

    ctx.positioning.patch({ strategy: 'fixed' });
    await vi.waitUntil(() => ctx.floating.style.position === 'fixed');
    expect(ctx.floating.style.position).toBe('fixed');
    ctx.cleanup();
  });

  // --- Reference hidden ---

  test('should expose referenceHidden$ as true when the reference is clipped by an ancestor', async () => {
    const scrollContainer = document.createElement('div');
    Object.assign(scrollContainer.style, {
      position: 'absolute',
      top: '0px',
      left: '0px',
      width: '200px',
      height: '200px',
      overflow: 'auto'
    });
    testArea.appendChild(scrollContainer);

    const spacer = document.createElement('div');
    Object.assign(spacer.style, { width: '1px', height: '2000px' });
    scrollContainer.appendChild(spacer);

    const reference = document.createElement('div');
    Object.assign(reference.style, {
      position: 'absolute',
      width: '100px',
      height: '50px',
      top: '20px',
      left: '20px'
    });
    scrollContainer.appendChild(reference);

    const floating = document.createElement('div');
    Object.assign(floating.style, { position: 'absolute', width: '80px', height: '40px' });
    testArea.appendChild(floating);

    const positioning = createPositioning({ props: { placement: ['top'] } });

    let referenceHidden: boolean | undefined;
    const unsubscribe = positioning.stores.referenceHidden$.subscribe((v) => {
      referenceHidden = v;
    });

    const refDestroy = positioning.directives.referenceDirective(reference);
    const floatDestroy = positioning.directives.floatingDirective(floating);

    await vi.waitUntil(() => referenceHidden === false);

    scrollContainer.scrollTop = 1500;
    await vi.waitUntil(() => referenceHidden === true);

    scrollContainer.scrollTop = 0;
    await vi.waitUntil(() => referenceHidden === false);

    refDestroy?.destroy?.();
    floatDestroy?.destroy?.();
    unsubscribe();
  });

  test('should default referenceHidden$ to false before directives are applied', () => {
    const positioning = createPositioning();
    let referenceHidden: boolean | undefined;
    const unsubscribe = positioning.stores.referenceHidden$.subscribe((v) => {
      referenceHidden = v;
    });
    expect(referenceHidden).toBe(false);
    unsubscribe();
  });

  // --- Text direction ---

  describe('text direction', () => {
    test('should not read the text direction while closed, only once the floating element is attached', async () => {
      const { reference, floating } = createElements();
      const positioning = createPositioning({ props: { placement: ['start'] } });
      let placement: Placement | undefined;
      // An active state subscription, as a framework wrapper rendering the widget state has.
      const unsubscribeState = positioning.state$.subscribe(() => {});
      const unsubscribePlacement = positioning.stores.placement$.subscribe((p) => {
        placement = p;
      });
      const getComputedStyleSpy = vi.spyOn(window, 'getComputedStyle');
      try {
        // Closed: only the reference is registered. Resolving a `start` placement needs the text direction, which
        // costs a forced style recalculation, so it must not be read before anything is positioned.
        const refDestroy = positioning.directives.referenceDirective(reference);
        expect(getComputedStyleSpy).not.toHaveBeenCalled();
        expect(placement).toBeUndefined();

        // Opened: the floating element is attached, the direction is read and the placement resolves.
        const floatDestroy = positioning.directives.floatingDirective(floating);
        await vi.waitUntil(() => placement !== undefined);
        expect(getComputedStyleSpy).toHaveBeenCalledWith(reference);
        expect(placement).toBe('left');

        floatDestroy?.destroy?.();
        refDestroy?.destroy?.();
      } finally {
        getComputedStyleSpy.mockRestore();
        unsubscribePlacement();
        unsubscribeState();
      }
    });

    test('should use the current direction when reopened after a direction change', async () => {
      const { reference, floating } = createElements();
      const positioning = createPositioning({ props: { placement: ['start'] } });
      let placement: Placement | undefined;
      const unsubscribe = positioning.stores.placement$.subscribe((p) => {
        placement = p;
      });
      const refDestroy = positioning.directives.referenceDirective(reference);

      // First opening in LTR: start is on the left.
      let floatDestroy = positioning.directives.floatingDirective(floating);
      await vi.waitUntil(() => placement !== undefined);
      expect(placement).toBe('left');

      // Close, switch the direction (e.g. a runtime language change), then reopen: start must now be on the right.
      floatDestroy?.destroy?.();
      await vi.waitUntil(() => placement === undefined);
      testArea.setAttribute('dir', 'rtl');
      floatDestroy = positioning.directives.floatingDirective(floating);
      await vi.waitUntil(() => placement !== undefined);
      expect(placement).toBe('right');

      floatDestroy?.destroy?.();
      refDestroy?.destroy?.();
      unsubscribe();
    });
  });
});
