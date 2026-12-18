import { computed, derived } from '@amadeus-it-group/tansu';
import type {
  ComputePositionConfig,
  ComputePositionReturn,
  Placement as FloatingUIPlacement,
  Middleware,
  SizeOptions,
  Strategy
} from '@floating-ui/dom';
import { autoUpdate, computePosition, detectOverflow, flip, hide, offset, shift, size } from '@floating-ui/dom';
import type {
  Directive,
  PickRequired,
  PropsConfig,
  SSRHTMLElement,
  Widget,
  WritableWithDefaultOptions
} from '../types';
import { createAttributesDirective, createBrowserStoreDirective, mergeDirectives } from '../utils/directive';
import { promiseStoreToValueStore } from '../utils/internal/promise';
import { getTextDirection } from '../utils/internal/textDirection';
import { stateStores, writablesForProps } from '../utils/stores';
import { createTypeEnum, createTypeStringSpacedArray } from '../utils/writables';

/**
 * Represents the possible placement values for a floating element relative to its reference element.
 *
 * Standard placements (`top`, `bottom`, `left`, `right`) position the floating element on the corresponding side.
 * Compound placements (e.g. `top-start`, `bottom-end`) add alignment along the cross axis.
 *
 * The `start` and `end` placements are RTL-aware: `start` resolves to `left` in LTR and `right` in RTL,
 * while `end` resolves to `right` in LTR and `left` in RTL.
 */
export type Placement =
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'top-start'
  | 'top-end'
  | 'bottom-start'
  | 'bottom-end'
  | 'left-start'
  | 'left-end'
  | 'right-start'
  | 'right-end'
  | 'start'
  | 'end'
  | 'start-start'
  | 'start-end'
  | 'end-start'
  | 'end-end';

/**
 * Normalizes a single placement value, ensuring it is one of the allowed placements defined in the `Placement` type.
 */
export const typePlacement: PickRequired<WritableWithDefaultOptions<Placement>, 'normalizeValue'> = createTypeEnum([
  'top',
  'bottom',
  'left',
  'right',
  'top-start',
  'top-end',
  'bottom-start',
  'bottom-end',
  'left-start',
  'left-end',
  'right-start',
  'right-end',
  'start',
  'end',
  'start-start',
  'start-end',
  'end-start',
  'end-end'
] as Placement[]);

/**
 * Normalizes an array of placements, allowing the input to be either a space-separated string or an array of strings.
 */
export const typePlacementArray: PickRequired<
  WritableWithDefaultOptions<readonly Placement[]>,
  'normalizeValue' | 'equal'
> = createTypeStringSpacedArray(typePlacement.normalizeValue);

/**
 * Valid placement values for floating elements.
 * Includes all individual {@link Placement} values plus `'auto'`, `'vertical'` and `'horizontal'` shortcuts.
 *
 * - `'auto'` expands to `'vertical horizontal'`
 * - `'vertical'` expands to `'top top-start top-end bottom bottom-start bottom-end'`
 * - `'horizontal'` expands to `'end end-end end-start start start-end start-start'`
 *
 * @since 22.1
 */
export type PlacementWithShortcuts = Placement | 'auto' | 'vertical' | 'horizontal';

/**
 * Placements used by the `'vertical'` shortcut, in order of preference.
 * @since 22.1
 */
export const verticalPlacements: readonly Placement[] = [
  'top',
  'top-start',
  'top-end',
  'bottom',
  'bottom-start',
  'bottom-end'
];

/**
 * Placements used by the `'horizontal'` shortcut, in order of preference.
 * @since 22.1
 */
export const horizontalPlacements: readonly Placement[] = [
  'end',
  'end-end',
  'end-start',
  'start',
  'start-end',
  'start-start'
];

/**
 * Default placements, in order of preference (vertical first, then horizontal).
 * @since 22.1
 */
export const autoPlacements: readonly Placement[] = [...verticalPlacements, ...horizontalPlacements];

/**
 * Normalizes an array of placements, expanding the `'auto'`, `'vertical'` and `'horizontal'` shortcuts to their
 * respective placement lists.
 * @since 22.1
 */
export const typePlacementWithShortcutsArray: PickRequired<
  WritableWithDefaultOptions<readonly Placement[]>,
  'normalizeValue' | 'equal'
> = createTypeStringSpacedArray((placement) => {
  if (placement === 'auto') {
    return autoPlacements;
  } else if (placement === 'vertical') {
    return verticalPlacements;
  } else if (placement === 'horizontal') {
    return horizontalPlacements;
  }
  return typePlacement.normalizeValue(placement);
});

/**
 * Interface representing the properties for configuring the positioning service.
 */
export interface PositioningProps {
  /**
   * List of placements, in order of preference.
   * The first placement is used as the primary position, and the remaining ones serve as fallbacks
   * when the primary placement does not fit within the available space.
   *
   * Placements starting with `start` or `end` are automatically converted to `left`/`right`
   * based on the text direction (LTR or RTL) of the reference element.
   */
  placement: readonly Placement[];

  /**
   * The distance in pixels between the reference and floating elements. This offset is applied along the main axis of the placement.
   * For example, if the placement is `top`, the offset will be applied vertically, creating space between the top of the reference element and the bottom of the floating element.
   */
  offset?: number;

  /**
   * The CSS `position` strategy used for the floating element.
   * - `'fixed'`: the floating element uses `position: fixed`.
   * - `'absolute'`: the floating element uses `position: absolute`.
   *
   * @defaultValue `'fixed'`
   */
  strategy?: Strategy;

  /**
   * Optional Floating UI sizing middleware. Its `apply` callback can match the reference dimensions or
   * constrain the floating element to the available space. Resize and scroll updates are handled automatically.
   */
  size?: SizeOptions;
}

/**
 * Represents the state of the positioning service.
 */
export interface PositioningState {
  /**
   * The final chosen placement of the floating element, after evaluating available space
   * and applying the flip middleware. Undefined until both reference and floating elements are attached.
   */
  placement: Placement | undefined;

  /**
   * Indicates whether the reference element is hidden (clipped).
   * The floating element should be consequently hidden as well in this case.
   */
  referenceHidden: boolean;
}

/**
 * Interface representing the directives used by the positioning service.
 */
export interface PositioningDirectives {
  /**
   * Directive to attach to the reference element.
   * The reference element serves as the anchor from which the floating element is positioned.
   * It is also used to determine the text direction (LTR/RTL) for resolving `start`/`end` placements.
   */
  referenceDirective: Directive<void, SSRHTMLElement>;
  /**
   * Directive to attach to the floating element.
   * The floating element is the one whose position is computed relative to the reference element.
   * Its `position`, `top`, and `left` CSS properties are automatically set
   * (`position` matches the configured `strategy`, defaulting to `'fixed'`),
   * so consumers should not override `position` from their own stylesheets.
   */
  floatingDirective: Directive<void, SSRHTMLElement>;
}

const defaultConfig: PositioningProps = {
  placement: ['top'],
  offset: 4,
  strategy: 'fixed',
  size: undefined
};

const shiftWhenOverflowing: Middleware = {
  name: 'shiftWhenOverflowing',
  async fn(state) {
    const overflow = await detectOverflow(state, { padding: 0 });
    const isVerticalPlacement = state.placement.startsWith('top') || state.placement.startsWith('bottom');
    const isOverflowingOnShiftAxis = isVerticalPlacement
      ? overflow.left > 0 || overflow.right > 0
      : overflow.top > 0 || overflow.bottom > 0;

    if (isOverflowingOnShiftAxis) {
      // Only apply shift when the floating element is actually overflowing.
      // Applying shift({ padding: 8 }) unconditionally would also move elements that already fit,
      // pushing them away from their reference element just to add padding near the viewport edge.
      // We prefer keeping the alignment with the reference element over enforcing an 8px viewport margin.
      return shift({ padding: 8 }).fn(state);
    }
    return {};
  }
};

/**
 * Represents the type returned by the {@link createPositioning} function.
 *
 * This type defines the structure and behavior of the positioning widget.
 */
export type Positioning = Widget<PositioningProps, PositioningState, object, PositioningDirectives>;

/**
 * Creates a positioning service that manages the placement of a floating element relative to a reference element.
 *
 * This service wraps Floating UI and provides RTL-aware placement resolution. Placements prefixed with `start` or `end`
 * are automatically converted to `left` or `right` based on the text direction of the reference element.
 * The flip middleware is used to fall back to alternative placements when the preferred one does not fit. When no
 * placement fits, the shift middleware slides the floating element along the reference side to keep it inside the
 * viewport instead of letting it be clipped, without detaching it from the reference element. The shift is only
 * applied when the floating element actually overflows the viewport on the cross axis, so it never moves an
 * already-fitting floating element just to add extra padding. We prefer keeping the alignment with the reference
 * element over enforcing an 8px viewport margin when there is no actual overflow.
 *
 * The returned service includes the patch method to update properties, stores to track state, and directives to apply
 * to the reference, floating, and arrow DOM elements.
 *
 * @param propsConfig - the props config for the positioning service
 * @returns the positioning service
 */
export const createPositioning = (propsConfig?: PropsConfig<PositioningProps>): Positioning => {
  const [{ placement$: placementProp$, offset$, strategy$, size$ }, patch] = writablesForProps(
    defaultConfig,
    propsConfig
  );

  const { directive: referenceDirective, element$: referenceElement$ } = createBrowserStoreDirective();
  const { directive: floatingDirective, element$: floatingElement$ } = createBrowserStoreDirective();

  const isRtl$ = computed(() => {
    const referenceElement = referenceElement$();
    // Only read the direction once something is actually positioned (the floating element exists).
    // `getComputedStyle` forces a style recalculation, and `promisePosition$` evaluates this chain as soon as a
    // trigger registers, open or not: every closed trigger with a `start` / `end` placement (the default of
    // tooltips) paid one recalculation on load, for a placement that is never used while closed. Reading it at
    // opening also follows a direction change made after the trigger was created.
    return referenceElement && floatingElement$() ? getTextDirection(referenceElement) === 'rtl' : false;
  });

  const placementsArray$ = computed(() =>
    placementProp$().map((p) => {
      return p.replace(/^(start|end)\b/, (match) => {
        if (match === 'start') {
          return isRtl$() ? 'right' : 'left';
        } else {
          return isRtl$() ? 'left' : 'right';
        }
      }) as FloatingUIPlacement;
    })
  );

  const computePositionOptions$ = computed((): ComputePositionConfig => {
    const placements = placementsArray$();
    const sizing = size$();
    return {
      placement: placements[0],
      strategy: strategy$(),
      middleware: [
        hide(),
        offset({ mainAxis: offset$() }),
        flip({ fallbackPlacements: placements.slice(1), padding: sizing?.padding }),
        shiftWhenOverflowing,
        sizing && size(sizing)
      ]
    };
  });

  const promisePosition$ = derived(
    [floatingElement$, referenceElement$, computePositionOptions$],
    ([floatingElement, referenceElement, computePositionOptions], set) => {
      if (floatingElement && referenceElement) {
        const clean = autoUpdate(referenceElement, floatingElement, () => {
          set(computePosition(referenceElement, floatingElement, computePositionOptions));
        });
        return () => {
          set(null);
          clean();
        };
      }
      return undefined;
    },
    null as null | Promise<ComputePositionReturn>
  );
  const position$ = promiseStoreToValueStore(promisePosition$, null);

  const placement$ = computed(() => position$()?.placement);
  const referenceHidden$ = computed(() => position$()?.middlewareData.hide?.referenceHidden ?? false);

  const floatingStyleDirective = createAttributesDirective(() => ({
    styles: {
      position: strategy$,
      left: computed(() => `${position$()?.x ?? 0}px`),
      top: computed(() => `${position$()?.y ?? 0}px`)
    }
  }));

  return {
    patch,
    ...stateStores<PositioningState>({
      placement$,
      referenceHidden$
    }),
    directives: {
      referenceDirective,
      floatingDirective: mergeDirectives(floatingDirective, floatingStyleDirective)
    },
    api: {}
  };
};
