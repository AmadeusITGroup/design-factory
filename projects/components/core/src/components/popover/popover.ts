import { computed, derived, readable, writable } from '@amadeus-it-group/tansu';
import { createEscapeStackDirective } from '../../services/escapeStack';
import {
  autoPlacements,
  createPositioning,
  typePlacementWithShortcutsArray,
  type Placement,
  type PlacementWithShortcuts
} from '../../services/positioning';
import { createTransition } from '../../services/transitions/baseTransitions';
import { fadeTransition } from '../../services/transitions/simpleClassTransition';
import type { ConfigValidator, Directive, PropsConfig, SSRHTMLElement, Widget, WidgetFactory } from '../../types';
import {
  browserDirective,
  createAttributesDirective,
  createBrowserStoreDirective,
  directiveSubscribe,
  mergeDirectives
} from '../../utils/directive';
import { noop } from '../../utils/func';
import { addEvent, isLogicallyInside } from '../../utils/internal/dom';
import { findNextTabbableElementOutside, getTabbableElements } from '../../utils/internal/isFocusable';
import { addAnchoredTabOrder } from '../../utils/internal/tabOrder';
import { idWithDefault, stateStores, writablesForProps } from '../../utils/stores';
import { createWidgetFactory } from '../../utils/widget';
import { createTypeEnum, typeBoolean, typeFunction, typeString } from '../../utils/writables';

let currentOpenPopoverClose: (() => void) | undefined;

export type PopoverPlacement = PlacementWithShortcuts;
export type PopoverSize = 'sm' | 'md' | 'lg';

/**
 * Common props and state for the Popover component.
 */
interface PopoverCommonPropsAndState {
  /**
   * Id of the popover window. A generated id is used when empty.
   */
  id: string;

  /**
   * Id of the popover heading. A generated id is used when empty.
   */
  headingId: string;

  /**
   * If `true` the popover is open.
   */
  opened: boolean;

  /**
   * Preferred placements for the popover.
   */
  placement: readonly Placement[];

  /**
   * Element that contains the popover window.
   */
  container: 'body' | null;

  /**
   * Size of the popover.
   */
  size: PopoverSize;

  /**
   * Whether clicks on the anchor are disabled. The anchor then has no `aria-haspopup`, and has `aria-expanded` and
   * `aria-controls` only while the popover is opened through the API.
   */
  disabled: boolean;

  /**
   * Whether showing and hiding the popover should be animated.
   */
  animated: boolean;
}

/**
 * Properties accepted by the popover widget.
 */
export interface PopoverProps extends PopoverCommonPropsAndState {
  onOpenedChange: (opened: boolean) => void;
  onShown: () => void;
  onHidden: () => void;
}

/**
 * Reactive state exposed by the popover widget.
 */
export interface PopoverState extends PopoverCommonPropsAndState {
  visible: boolean;
  hidden: boolean;
}

/**
 * Imperative operations supported by the popover widget.
 */
export interface PopoverApi {
  /**
   * Opens the popover.
   *
   * @param animated - whether the transition should be animated. If omitted, the `animated` prop is used.
   * @returns A promise that resolves once the opening transition has finished.
   */
  open(animated?: boolean): Promise<void>;

  /**
   * Closes the popover.
   *
   * @param animated - whether the transition should be animated. If omitted, the `animated` prop is used.
   * @returns A promise that resolves once the closing transition has finished.
   */
  close(animated?: boolean): Promise<void>;

  /**
   * Opens or closes the popover.
   *
   * @param animated - whether the transition should be animated. If omitted, the `animated` prop is used.
   * @returns A promise that resolves once the opening or closing transition has finished.
   */
  toggle(animated?: boolean): Promise<void>;
}

/**
 * DOM directives provided by the popover widget.
 */
export interface PopoverDirectives {
  /**
   * Anchor for ARIA attributes, focus restoration and positioning. Clicks toggle the popover.
   */
  anchorDirective: Directive<void, SSRHTMLElement>;
  /**
   * Optional positioning reference. Clicks inside it do not close the popover.
   */
  positionTargetDirective: Directive<void, SSRHTMLElement>;
  windowDirective: Directive<void, SSRHTMLElement>;
  headingDirective: Directive<void, SSRHTMLElement>;
}

export type PopoverWidget = Widget<PopoverProps, PopoverState, PopoverApi, PopoverDirectives>;

const defaultPopoverConfig: PopoverProps = {
  id: '',
  headingId: '',
  opened: false,
  onOpenedChange: noop,
  onShown: noop,
  onHidden: noop,
  placement: autoPlacements,
  container: null,
  size: 'md',
  disabled: false,
  animated: true
};

const popoverConfigValidator: ConfigValidator<PopoverProps> = {
  id: typeString,
  headingId: typeString,
  opened: typeBoolean,
  onOpenedChange: typeFunction,
  onShown: typeFunction,
  onHidden: typeFunction,
  placement: typePlacementWithShortcutsArray,
  container: createTypeEnum<'body' | null>(['body', null]),
  size: createTypeEnum<PopoverSize>(['sm', 'md', 'lg']),
  disabled: typeBoolean,
  animated: typeBoolean
};

/**
 * Creates a PopoverWidget with the given configuration.
 * @param config - Optional popover configuration.
 * @returns A PopoverWidget.
 */
export const createPopover: WidgetFactory<PopoverWidget> = createWidgetFactory(
  'popover',
  (config?: PropsConfig<PopoverProps>): PopoverWidget => {
    const [
      {
        opened$: initialOpened$,
        onOpenedChange$,
        onShown$,
        onHidden$,
        placement$,
        container$,
        size$,
        disabled$,
        animated$,
        id$: dirtyId$,
        headingId$: dirtyHeadingId$,
        ...stateProps
      },
      patch
    ] = writablesForProps(defaultPopoverConfig, config, popoverConfigValidator);

    const positioning = createPositioning({
      props: {
        placement: placement$,
        strategy: 'absolute'
      }
    });
    const transition = createTransition({
      props: {
        transition: fadeTransition,
        visible: initialOpened$,
        animated: animated$,
        animatedOnInit: animated$,
        onVisibleChange: onOpenedChange$,
        onShown: () => onShown$()(),
        onHidden: () => onHidden$()()
      }
    });
    const visible$ = transition.stores.visible$;
    const id$ = idWithDefault(dirtyId$);
    const headingId$ = idWithDefault(dirtyHeadingId$);

    const { directive: anchorElementDirective, element$: anchorElement$ } = createBrowserStoreDirective();
    const { directive: positionTargetElementDirective, element$: positionTargetElement$ } =
      createBrowserStoreDirective();
    let windowElement: HTMLElement | undefined;
    const hasHeading$ = writable(false);

    const positionReferenceSubscription$ = derived(
      computed(() => positionTargetElement$() ?? anchorElement$()),
      (element, set) => {
        const instance = element ? positioning.directives.referenceDirective(element) : undefined;
        set(undefined);
        return () => instance?.destroy?.();
      },
      undefined
    );

    const close = (animated?: boolean, restoreOnBody = false): Promise<void> => {
      const referenceElement = anchorElement$();
      const activeElement = typeof document === 'undefined' ? null : document.activeElement;
      const focusWasInside = !!windowElement && !!activeElement && windowElement.contains(activeElement);
      const focusIsOnBody =
        restoreOnBody && typeof document !== 'undefined' && (!activeElement || activeElement === document.body);
      const shouldRestoreFocus = !!referenceElement && (focusWasInside || focusIsOnBody);
      const promise = transition.api.hide(animated);
      if (shouldRestoreFocus) {
        referenceElement?.focus();
      }
      return promise;
    };
    const toggle = (animated?: boolean) => (visible$() ? close(animated) : transition.api.show(animated));

    const singleOpenSubscription$ = readable(undefined, {
      onUse() {
        const closeCurrentPopover = () => void transition.api.hide();
        const update = () => {
          if (visible$()) {
            if (currentOpenPopoverClose !== closeCurrentPopover) {
              currentOpenPopoverClose?.();
              currentOpenPopoverClose = closeCurrentPopover;
            }
          } else if (currentOpenPopoverClose === closeCurrentPopover) {
            currentOpenPopoverClose = undefined;
          }
        };
        const unsubscribeOpened = visible$.subscribe(update);
        return () => {
          unsubscribeOpened();
          if (currentOpenPopoverClose === closeCurrentPopover) {
            currentOpenPopoverClose = undefined;
          }
        };
      }
    });

    const windowElementDirective = browserDirective((element: HTMLElement) => {
      windowElement = element;
      const removeClickListener = addEvent(
        document.documentElement,
        'click',
        (event: MouseEvent) => {
          if (visible$() && !isLogicallyInside(event, [anchorElement$(), positionTargetElement$(), windowElement])) {
            void close(undefined, true);
          }
        },
        { capture: true }
      );
      const removeTabOrderEvent = addAnchoredTabOrder({
        isActive: visible$,
        anchor: anchorElement$,
        content: () => windowElement,
        focusLast: () => {
          const last = windowElement && getTabbableElements(windowElement).at(-1);
          if (!last) {
            return false;
          }
          last.focus();
          return true;
        }
      });
      return {
        destroy() {
          removeClickListener();
          removeTabOrderEvent();
          if (windowElement === element) {
            windowElement = undefined;
          }
        }
      };
    });

    const headingDirective = mergeDirectives(
      createAttributesDirective(() => ({
        attributes: {
          id: headingId$
        }
      })),
      browserDirective(() => {
        hasHeading$.set(true);
        return {
          destroy() {
            hasHeading$.set(false);
          }
        };
      })
    );

    const anchorEventsDirective = createAttributesDirective(() => ({
      attributes: {
        'aria-haspopup': computed(() => (disabled$() ? undefined : 'dialog')),
        'aria-expanded': computed(() => (visible$() ? 'true' : disabled$() ? undefined : 'false')),
        'aria-controls': computed(() => (!transition.stores.hidden$() ? id$() : undefined))
      },
      events: {
        click: () => {
          if (!disabled$()) {
            void toggle();
          }
        },
        keydown: (event) => {
          const keyboardEvent = event;
          if (
            keyboardEvent.defaultPrevented ||
            keyboardEvent.key !== 'Tab' ||
            keyboardEvent.shiftKey ||
            !visible$() ||
            !windowElement
          ) {
            return;
          }
          const tabbableElements = getTabbableElements(windowElement);
          const first = tabbableElements[0];
          if (first) {
            keyboardEvent.preventDefault();
            first.focus();
          }
        }
      }
    }));

    const windowEventsDirective = createAttributesDirective(() => ({
      attributes: {
        id: id$,
        role: readable('dialog'),
        'aria-labelledby': computed(() => (hasHeading$() ? headingId$() : undefined))
      },
      events: {
        keydown: (event) => {
          const keyboardEvent = event;
          const referenceElement = anchorElement$();
          if (keyboardEvent.defaultPrevented || keyboardEvent.key !== 'Tab' || !windowElement || !referenceElement) {
            return;
          }
          const tabbableElements = getTabbableElements(windowElement);
          if (!tabbableElements.length) {
            return;
          }
          if (keyboardEvent.shiftKey && keyboardEvent.target === tabbableElements[0]) {
            keyboardEvent.preventDefault();
            referenceElement.focus();
          } else if (!keyboardEvent.shiftKey && keyboardEvent.target === tabbableElements.at(-1)) {
            const next = findNextTabbableElementOutside(referenceElement, windowElement);
            if (next) {
              keyboardEvent.preventDefault();
              next.focus();
            }
          }
        }
      }
    }));

    const anchorDirective = mergeDirectives(
      anchorElementDirective,
      directiveSubscribe(positionReferenceSubscription$),
      directiveSubscribe(singleOpenSubscription$),
      // A shared popover can switch anchors while the old anchor remains in the DOM.
      browserDirective((element) => {
        const original = ['aria-haspopup', 'aria-expanded', 'aria-controls'].map(
          (name) => [name, element.getAttribute(name)] as const
        );
        return {
          destroy() {
            for (const [name, value] of original) {
              if (value === null) {
                element.removeAttribute(name);
              } else {
                element.setAttribute(name, value);
              }
            }
          }
        };
      }),
      anchorEventsDirective
    );

    return {
      ...stateStores<PopoverState>({
        opened$: visible$,
        ...stateProps,
        id$,
        headingId$,
        placement$,
        container$,
        size$,
        disabled$,
        animated$,
        visible$: transition.stores.visible$,
        hidden$: transition.stores.hidden$
      }),
      patch,
      api: {
        open: (animated) => transition.api.show(animated),
        close: (animated) => close(animated),
        toggle
      },
      directives: {
        anchorDirective,
        positionTargetDirective: mergeDirectives(
          positionTargetElementDirective,
          directiveSubscribe(positionReferenceSubscription$)
        ),
        windowDirective: mergeDirectives(
          positioning.directives.floatingDirective,
          transition.directives.directive,
          createEscapeStackDirective(visible$, () => void close(undefined, true)),
          windowElementDirective,
          windowEventsDirective
        ),
        headingDirective
      }
    };
  }
);
