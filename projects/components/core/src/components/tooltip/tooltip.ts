import { computed, derived, readable, writable } from '@amadeus-it-group/tansu';
import { createEscapeStackDirective } from '../../services/escapeStack';
import { activeElement$, createHasFocus } from '../../services/focustrack';
import { createHasMouseInside } from '../../services/mousetrack';
import {
  autoPlacements,
  createPositioning,
  typePlacementWithShortcutsArray,
  type Placement,
  type PlacementWithShortcuts
} from '../../services/positioning';
import { createTransition } from '../../services/transitions/baseTransitions';
import { fadeTransition } from '../../services/transitions/simpleClassTransition';
import type {
  ConfigValidator,
  Directive,
  PickRequired,
  PropsConfig,
  SSRHTMLElement,
  Widget,
  WidgetFactory,
  WritableWithDefaultOptions
} from '../../types';
import { debounceSignal } from '../../utils/debounceSignal';
import { createAttributesDirective, mergeDirectives } from '../../utils/directive';
import { createEdgeState } from '../../utils/edgeState';
import { generateId } from '../../utils/id';
import { stateStores, writablesForProps } from '../../utils/stores';
import { createWidgetFactory } from '../../utils/widget';
import { createTypeEnum, typeBoolean, typeNumberInRangeFactory, typeStringOrNull } from '../../utils/writables';

/**
 * Valid placement values for the tooltip. See {@link PlacementWithShortcuts}.
 */
export type TooltipPlacement = PlacementWithShortcuts;

/**
 * Default tooltip placements, in order of preference (vertical first, then horizontal).
 */
export const defaultPlacement: Placement[] = autoPlacements;

/**
 * Validator for the tooltip `placement` prop. Normalizes a space-separated string or array of placements, expanding the
 * `'auto'`, `'vertical'` and `'horizontal'` shortcuts to their respective placement lists.
 */
export const tooltipPlacementValidator: PickRequired<
  WritableWithDefaultOptions<Placement[]>,
  'normalizeValue' | 'equal'
> = typePlacementWithShortcutsArray;

export type TooltipSize = 'sm' | 'md' | 'lg';

export interface TooltipCommonPropsAndState {
  /**
   * Text content to be displayed inside the tooltip.
   */
  content: string | null;

  /**
   * Size of the tooltip.
   */
  size: TooltipSize;

  /**
   * Whether showing or hiding the tooltip should be animated.
   */
  animated: boolean;

  /**
   * Whether the tooltip is disabled. When `true`, the tooltip will not be displayed, even if the reference element is focused, hovered or long-pressed.
   */
  disabled: boolean;

  /**
   * List of placements, in order of preference. The first valid placement will be used.
   */
  placement: Placement[];
}

export interface TooltipProps extends TooltipCommonPropsAndState {
  /** Delay in milliseconds before opening on hover or keyboard focus. */
  openDelay: number;

  /** Delay in milliseconds before closing on pointer exit. */
  closeDelay: number;
}

export interface TooltipState extends TooltipProps {
  /**
   * Whether the tooltip is currently visible.
   */
  visible: boolean;

  /**
   * Whether the tooltip is currently hidden. Note that there can be a delay between when `visible` becomes false and when `hidden` becomes true (while the transition is running if animated is true).
   */
  hidden: boolean;
}

export interface TooltipDirectives {
  /**
   * Directive to attach to the reference element
   */
  referenceDirective: Directive<void, SSRHTMLElement>;
  /**
   * Directive to attach to the floating element
   */
  floatingDirective: Directive<void, SSRHTMLElement>;
}

export type TooltipWidget = Widget<TooltipProps, TooltipState, Record<string, never>, TooltipDirectives>;

const defaultTooltipConfig: TooltipProps = {
  animated: true,
  content: '',
  openDelay: 200,
  closeDelay: 200,
  disabled: false,
  placement: defaultPlacement,
  size: 'md'
};

const tooltipConfigValidator: ConfigValidator<TooltipProps> = {
  animated: typeBoolean,
  content: typeStringOrNull,
  openDelay: typeNumberInRangeFactory(0, +Infinity),
  closeDelay: typeNumberInRangeFactory(0, +Infinity),
  disabled: typeBoolean,
  placement: tooltipPlacementValidator,
  size: createTypeEnum<TooltipSize>(['sm', 'md', 'lg'])
};

/**
 * Create a TooltipWidget with given config props
 * @param config - an optional tooltip config
 * @returns a TooltipWidget
 */
export const createTooltip: WidgetFactory<TooltipWidget> = createWidgetFactory(
  'tooltip',
  (config?: PropsConfig<TooltipProps>): TooltipWidget => {
    const [{ placement$, animated$, disabled$, content$, ...stateProps }, patch] = writablesForProps(
      defaultTooltipConfig,
      config,
      tooltipConfigValidator
    );

    const floating = createPositioning({
      props: {
        placement: placement$
      }
    });
    const { directive: hasFocusDirective, hasFocus$ } = createHasFocus();
    const forceVisibleOnFocus$ = writable(false);
    const hasVisibleFocus$ = derived(
      [hasFocus$, activeElement$, forceVisibleOnFocus$],
      ([hasFocus, activeElement, forceVisibleOnFocus], set) => {
        if (hasFocus) {
          if (forceVisibleOnFocus || activeElement?.matches(':focus-visible')) {
            set(true);
          }
        } else {
          set(false);
        }
      },
      false
    );
    // debounceSignal uses a negative delay for synchronous updates.
    const openDelay = () => stateProps.openDelay$() || -1;
    const debouncedHasVisibleFocus$ = debounceSignal(hasVisibleFocus$, (focused) => (focused ? openDelay() : -1));
    const { directive: hasMouseInsideDirective, hasMouseInside$ } = createHasMouseInside();
    const debouncedHasMouseInside$ = debounceSignal(hasMouseInside$, (inside) =>
      inside ? openDelay() : stateProps.closeDelay$() || -1
    );
    const visible$ = createEdgeState(
      {
        mouseInside: debouncedHasMouseInside$,
        hasVisibleFocus: debouncedHasVisibleFocus$
      },
      computed(() => disabled$() || !content$() || floating.stores.referenceHidden$())
    );
    const transition = createTransition({
      props: {
        transition: fadeTransition,
        visible: visible$,
        animated: animated$,
        animatedOnInit: animated$
      }
    });

    const id$ = computed(generateId);

    return {
      ...stateStores({
        ...stateProps,
        content$,
        animated$,
        disabled$,
        placement$,
        visible$: transition.stores.visible$,
        hidden$: transition.stores.hidden$
      }),
      patch,
      api: {},
      directives: {
        referenceDirective: mergeDirectives(
          floating.directives.referenceDirective,
          hasFocusDirective,
          hasMouseInsideDirective,
          createAttributesDirective(() => ({
            attributes: {
              'aria-describedby': computed(() => (transition.stores.hidden$() ? undefined : id$()))
            },
            styles: {
              // prevents the trigger element from being selected when long-pressing on touch devices
              userSelect: computed(() => (disabled$() ? undefined : 'none'))
            },
            events: {
              contextmenu: (event) => {
                if (event.pointerType === 'touch' && !disabled$()) {
                  event.preventDefault();
                  if (hasVisibleFocus$()) {
                    void transition.api.toggle(true);
                  } else {
                    forceVisibleOnFocus$.set(true);
                    (event.currentTarget as any)?.focus?.();
                    forceVisibleOnFocus$.set(false);
                  }
                }
              }
            }
          }))
        ),
        floatingDirective: mergeDirectives(
          floating.directives.floatingDirective,
          transition.directives.directive,
          hasMouseInsideDirective,
          createEscapeStackDirective(visible$, () => void transition.api.toggle(false)),
          createAttributesDirective(() => ({
            attributes: {
              role: readable('tooltip'),
              id: id$
            },
            events: {
              mousedown: (event) => {
                if (hasVisibleFocus$() && debouncedHasMouseInside$() && !event.defaultPrevented) {
                  // If the reference element has a visible focus and the user does a mouse down inside the tooltip
                  // this would normally cause the reference element to lose focus (if the default action of the event is not prevented)
                  // and the tooltip would be hidden, which is not the desired behavior since the user is trying to interact with the tooltip content
                  // (probably selecting text).
                  // To prevent this, we notify the visible signal to ignore the switch to false on the next update triggered by the focus loss,
                  // so that the tooltip remains visible.
                  visible$.skipNextSourceValue('hasVisibleFocus', false);
                }
              }
            }
          }))
        )
      }
    };
  }
);
