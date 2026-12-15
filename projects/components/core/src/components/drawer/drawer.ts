import { asWritable, computed, readable, untrack, writable } from '@amadeus-it-group/tansu';
import { createEscapeStackDirective } from '../../services/escapeStack';
import { focusElement } from '../../services/focusElement';
import { createPointerdownPositionDirective } from '../../services/pointerdownPosition';
import { portal } from '../../services/portal';
import { siblingsInert } from '../../services/siblingsInert';
import type { TransitionFn } from '../../services/transitions/baseTransitions';
import { createTransition } from '../../services/transitions/baseTransitions';
import type { Directive, WidgetFactory } from '../../types';
import { type ConfigValidator, type PropsConfig, type Widget } from '../../types';
import {
  bindDirective,
  conditionalDirective,
  createAttributesDirective,
  createBrowserStoreDirective,
  directiveSubscribe,
  isBrowserHTMLElement,
  mergeDirectives
} from '../../utils/directive';
import { noop } from '../../utils/func';
import { lockBodyScroll } from '../../utils/scrollbars';
import { bindableProp, stateStores, true$, writablesForProps } from '../../utils/stores';
import { createWidgetFactory } from '../../utils/widget';
import {
  createTypeEnum,
  typeBoolean,
  typeBooleanOrNull,
  typeFunction,
  typeHTMLElementOrNull,
  typeNumberOrNull,
  typeString
} from '../../utils/writables';
import type { WidgetsCommonPropsAndState } from '../commonProps';
import { getTextDirection } from '../../utils/internal/textDirection';

/**
 * Possible values for the drawer positions
 */
export type DrawerPosition = 'inline-start' | 'inline-end' | 'block-start' | 'block-end';

/**
 * Possible values for the drawer display configuration.
 * - `'overlay'`: the drawer overlays the page content with a backdrop.
 * - `'inline'`: the drawer stays in the document flow and moves content as it expands/resizes.
 */
export type DrawerConfiguration = 'inline' | 'overlay';

interface DrawerCommonPropsAndState extends WidgetsCommonPropsAndState {
  /**
   * CSS classes to be applied on the widget main container
   *
   * @defaultValue `''`
   */
  className: string;
  /**
   * Which element should contain the drawer and backdrop DOM elements.
   * If it is not null, the drawer and backdrop DOM elements are moved to the specified container.
   * Otherwise, they stay where the widget is located.
   *
   * @defaultValue
   * ```ts
   * typeof window !== 'undefined' ? document.body : null
   * ```
   */
  container: HTMLElement | null;
  /**
   * Classes to add on the backdrop DOM element.
   *
   * @defaultValue `''`
   */
  backdropClass: string;
  /**
   * If `true`, the drawer is shown; otherwise, it is hidden.
   *
   * @defaultValue `false`
   */
  visible: boolean;
  /**
   * If `true`, the drawer can be resized by the user.
   *
   * @defaultValue `false`
   */
  resizable: boolean;
  /**
   * Size of the drawer in pixel once the user start interacting.
   * It corresponds to the height or the width depending on the drawer orientation
   *
   * @defaultValue `null`
   */
  size: number | null;
  /**
   * The display configuration of the drawer.
   * - `'overlay'` (default): the drawer overlays the page content with a backdrop.
   * - `'inline'`: the drawer stays in the document flow and moves content as it expands/resizes.
   *
   * @defaultValue `'overlay'`
   */
  configuration: DrawerConfiguration;
  /**
   * The position of the drawer on the screen.
   *
   * @defaultValue `'inline-start'`
   */
  position: DrawerPosition;
}

/**
 * Interface representing the properties for the Drawer component.
 */
export interface DrawerProps extends DrawerCommonPropsAndState {
  /**
   * The transition function will be executed when the drawer is displayed or hidden.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  transition: TransitionFn;
  /**
   * The transition function for vertically positioned drawer (top, bottom) that will be executed when the drawer is displayed or hidden.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  verticalTransition: TransitionFn;
  /**
   * The transition to use for the backdrop behind the drawer (if present).
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  backdropTransition: TransitionFn;
  /**
   * If `true` opening and closing will be animated.
   *
   * @defaultValue `true`
   */
  animated: boolean;
  /**
   * If `true` the backdrop fade in / out will be animated.
   * Will use the `animated` property if set to `null`.
   *
   * @defaultValue `null`
   */
  backdropAnimated: boolean | null;
  /**
   * aria-labelledby attribute to use for the drawer element.
   *
   * @defaultValue `''`
   */
  ariaLabelledBy: string;
  /**
   * aria-describedby attribute to use for the drawer element.
   *
   * @defaultValue `''`
   */
  ariaDescribedBy: string;
  /**
   * If `true` displays the backdrop element and disables the body scrolling, otherwise the body of the document is navigable
   *
   * @defaultValue `true`
   */
  backdrop: boolean;
  /**
   * If `true` the drawer will be closed when clicking on the backdrop, otherwise the backdrop is static and non iteractive.
   *
   * @defaultValue `true`
   */
  closeOnBackdropClick: boolean;
  /**
   * If `true` allows body scrolling when the drawer is open.
   *
   * @defaultValue `false`
   */
  bodyScroll: boolean;
  /**
   * If `true` focuses the drawer when it is opened.
   *
   * @defaultValue `true`
   */
  focusOnInit: boolean;
  /**
   * Event to be triggered when the transition is completed and the drawer is not visible.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onHidden: () => void;
  /**
   * Event to be triggered when the transition is completed and the drawer is visible.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onShown: () => void;
  /**
   * An event emitted when the drawer size changes (width or height depending on the orientation).
   *
   * Event payload is equal to the newly selected width or height.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onSizeChange: (size: number | null) => void;
  /**
   * Event to be triggered when the visible property changes.
   *
   * @param visible - new value of the visible propery
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onVisibleChange: (visible: boolean) => void;
  /**
   * Event to be triggered when the minimized state changes.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onMinimizedChange: (isMinimized: boolean) => void;
  /**
   * Event to be triggered when the maximized state changes.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onMaximizedChange: (isMaximized: boolean) => void;
  /**
   * Event to be triggered when the user starts or stops resizing the drawer.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onResizingChange: (isResizing: boolean) => void;
}

/**
 * Represents the state of a Drawer component.
 */
export interface DrawerState extends DrawerCommonPropsAndState {
  /**
   * Whether the backdrop is fully hidden. This can be true either because {@link DrawerProps.backdrop|backdrop} is false or
   * because {@link DrawerProps.visible|visible} is false and there is no current transition.
   */
  backdropHidden: boolean;
  /**
   * Flag to show whether the drawer is fully hidden.
   */
  hidden: boolean;
  /**
   * Flag to show whether the drawer is vertically positioned.
   */
  isVertical: boolean;
}

/**
 * Interface representing the API for a Drawer component.
 */
export interface DrawerApi {
  /**
   * Trigger the opening of the drawer.
   */
  open: (animated?: boolean) => Promise<void>;
  /**
   * Trigger the closing of the drawer.
   */
  close: (animated?: boolean) => Promise<void>;
}

/**
 * Interface representing various directives used in the Drawer component.
 */
export interface DrawerDirectives {
  /**
   * Directive to put on the drawer DOM element.
   */
  drawerDirective: Directive;
  /**
   * Portal directive to put on the drawer DOM element.
   */
  drawerPortalDirective: Directive;
  /**
   * Directive to put on the backdrop DOM element.
   */
  backdropDirective: Directive;
  /**
   * Portal directive to put on the backdrop DOM element.
   */
  backdropPortalDirective: Directive;
  /**
   * Directive to put on the splitter DOM element.
   */
  splitterDirective: Directive;
}

/**
 * Represents a Drawer widget component.
 */
export type DrawerWidget = Widget<DrawerProps, DrawerState, DrawerApi, DrawerDirectives>;

/**
 * Retrieve a shallow copy of the default Drawer config
 * @returns the default Drawer config
 */
export function getDrawerDefaultConfig(): DrawerProps {
  return {
    ...defaultDrawerConfig
  };
}

const defaultDrawerConfig: DrawerProps = {
  animated: true,
  backdropAnimated: null,
  ariaDescribedBy: '',
  ariaLabelledBy: '',
  backdropClass: '',
  backdropTransition: noop,
  className: '',
  visible: false,
  container: typeof window !== 'undefined' ? document.body : null,
  transition: noop,
  verticalTransition: noop,
  onHidden: noop,
  onShown: noop,
  onSizeChange: noop,
  onVisibleChange: noop,
  onMinimizedChange: noop,
  onMaximizedChange: noop,
  onResizingChange: noop,
  resizable: false,
  backdrop: true,
  closeOnBackdropClick: true,
  bodyScroll: false,
  size: null,
  focusOnInit: true,
  configuration: 'overlay',
  position: 'inline-start'
};

const configValidator: ConfigValidator<DrawerProps> = {
  animated: typeBoolean,
  backdropAnimated: typeBooleanOrNull,
  ariaDescribedBy: typeString,
  ariaLabelledBy: typeString,
  backdropClass: typeString,
  backdropTransition: typeFunction,
  className: typeString,
  visible: typeBoolean,
  transition: typeFunction,
  verticalTransition: typeFunction,
  container: typeHTMLElementOrNull,
  onHidden: typeFunction,
  onShown: typeFunction,
  onSizeChange: typeFunction,
  onVisibleChange: typeFunction,
  onMinimizedChange: typeFunction,
  onMaximizedChange: typeFunction,
  onResizingChange: typeFunction,
  resizable: typeBoolean,
  backdrop: typeBoolean,
  closeOnBackdropClick: typeBoolean,
  bodyScroll: typeBoolean,
  size: typeNumberOrNull,
  focusOnInit: typeBoolean,
  configuration: createTypeEnum<DrawerConfiguration>(['inline', 'overlay']),
  position: createTypeEnum<DrawerPosition>(['inline-start', 'inline-end', 'block-start', 'block-end'])
};

/**
 * Focuses the element and shows or hides its focus ring (:focus-visible).
 *
 * focus() does not change the ring of the element that already has the focus,
 * so the element is blurred first when its ring has to change.
 *
 * @param element - the element to focus
 * @param focusVisible - whether the focus ring is shown
 */
const focusWithRing = (element: HTMLElement, focusVisible: boolean) => {
  if (element === document.activeElement && element.matches(':focus-visible') !== focusVisible) {
    element.blur();
  }
  element.focus({ focusVisible });
};

/** Keyboard resize step, in pixels */
const KEYBOARD_RESIZE_STEP = 10;

/** Splitter movement per key, in screen coordinates (same sign as clientX) */
const horizontalKeyDeltas: Partial<Record<string, number>> = {
  ArrowLeft: -KEYBOARD_RESIZE_STEP,
  ArrowRight: KEYBOARD_RESIZE_STEP
};

/** Splitter movement per key, in screen coordinates (same sign as clientY) */
const verticalKeyDeltas: Partial<Record<string, number>> = {
  ArrowUp: -KEYBOARD_RESIZE_STEP,
  ArrowDown: KEYBOARD_RESIZE_STEP
};

/**
 * Create a Drawer widget with given config props
 * @param config - an optional Drawer config
 * @returns a DrawerWidget
 */
export const createDrawer: WidgetFactory<DrawerWidget> = createWidgetFactory(
  'drawer',
  (config?: PropsConfig<DrawerProps>) => {
    const [
      {
        backdropAnimated$: _backdropAnimated$,
        backdrop$: _backdrop$,
        backdropTransition$,
        backdropClass$,
        bodyScroll$: _bodyScroll$,
        transition$,
        verticalTransition$,
        visible$: requestedVisible$,
        container$: _container$,
        className$,
        size$: _dirtySize$,
        animated$,
        ariaDescribedBy$,
        ariaLabelledBy$,
        onHidden$,
        onShown$,
        onSizeChange$,
        onVisibleChange$,
        onMinimizedChange$,
        onMaximizedChange$,
        onResizingChange$,
        focusOnInit$,
        configuration$,
        position$,
        closeOnBackdropClick$,
        ...stateProps
      },
      patch
    ] = writablesForProps(defaultDrawerConfig, config, configValidator);

    const inline$ = computed(() => configuration$() === 'inline');

    // Override props when inline mode is enabled
    const backdrop$ = computed(() => (inline$() ? false : _backdrop$()));
    const bodyScroll$ = computed(() => (inline$() ? true : _bodyScroll$()));
    const container$ = computed(() => (inline$() ? null : _container$()));

    const size$ = bindableProp(_dirtySize$, onSizeChange$, (value) => (value ? Math.round(value) : value));

    const isVertical$ = computed(() => {
      const position = position$();
      return position === 'block-start' || position === 'block-end';
    });

    // Combine position class with any user-provided className for the DOM element
    const combinedClass$ = computed(() => `df-${position$()} ${className$()}`);
    const transition = createTransition({
      props: {
        animated: animated$,
        animatedOnInit: animated$,
        transition: asWritable(computed(() => (isVertical$() ? verticalTransition$() : transition$()))),
        visible: requestedVisible$,
        onVisibleChange: onVisibleChange$,
        onHidden: onHidden$,
        onShown: onShown$
      }
    });

    const drawerPortalDirective = bindDirective(
      portal,
      computed(() => ({ container: container$() }))
    );

    const { directive: drawerElementDirective, element$: drawerElement$ } = createBrowserStoreDirective();
    const drawerAttributeDirective = mergeDirectives(
      drawerElementDirective,
      createAttributesDirective(() => ({
        attributes: {
          class: combinedClass$,
          role: computed(() => (inline$() ? 'complementary' : 'dialog')),
          'aria-describedby': computed(() => ariaDescribedBy$() || undefined),
          'aria-labelledby': computed(() => ariaLabelledBy$() || undefined),
          'aria-modal': computed(() => (inline$() ? undefined : 'true')),
          tabIndex: readable('-1')
        },
        styles: {
          position: computed(() => {
            if (inline$()) {
              return 'relative';
            }
            const container = container$();
            return container && isBrowserHTMLElement(container) && container !== document.body ? 'relative' : 'fixed';
          }),
          outline: readable('none')
        }
      }))
    );

    const backdropAnimated$ = asWritable(
      computed(() => _backdropAnimated$() ?? animated$()),
      (val) => _backdropAnimated$.set(val)
    );

    const backdropTransition = createTransition({
      props: {
        animated: backdropAnimated$,
        transition: backdropTransition$
      }
    });

    const backdropPortalDirective = bindDirective(
      portal,
      computed(() => {
        const container = container$();
        const element = container ? transition.stores.element$() : undefined;
        return {
          container,
          insertBefore: element?.parentElement === container ? element : undefined
        };
      })
    );

    const backdropAttributeDirective = createAttributesDirective(() => ({
      attributes: {
        class: backdropClass$,
        'data-agnos-ignore-inert': true$
      },
      events: {
        click: () => {
          if (closeOnBackdropClick$()) {
            void transition.api.hide();
          }
        }
      }
    }));

    const direction$ = computed(() => {
      const position = position$();
      return position === 'inline-start' || position === 'block-start' ? 1 : -1;
    });

    const isMinimized$ = writable(<boolean | undefined>undefined);
    const isMaximized$ = writable(<boolean | undefined>undefined);

    /**
     * Sets the size of the drawer element and updates related state.
     *
     * This function updates the drawer's dimensions (width or height depending on orientation),
     * calculates the actual rendered size, and adjusts the minimized/maximized states
     *
     * @param size - The desired size in pixels for the drawer. Must be a non-negative number. Will be rounded to the nearest integer and clamped to a minimum of 0.
     *
     * @returns The actual rendered size of the drawer element in pixels after applying the style.
     */
    function setSize(size: number) {
      const drawerElement = drawerElement$()!;
      const isVertical = isVertical$();
      size = Math.round(Math.max(0, size));
      drawerElement.style[isVertical ? 'height' : 'width'] = `${size}px`;
      const elementSize = Math.round(drawerElement[isVertical ? 'offsetHeight' : 'offsetWidth']);
      size$.set(elementSize);
      isMinimized$.set(size != null && (size < elementSize || size === 0));
      isMaximized$.set(!!size && size > elementSize);

      return elementSize;
    }

    /**
     * Checks, without updating any state, whether applying the given size would change the rendered size of the drawer.
     *
     * It is used before starting a resize, so that a resize towards a limit the drawer has already reached
     * (0 or its min/max size) does not trigger `onResizingChange` (e.g. a minimized sidenav would leave its minimized state).
     *
     * @param size - The desired size in pixels for the drawer.
     *
     * @returns `true` if the rendered size of the drawer would change.
     */
    function canResizeTo(size: number) {
      const drawerElement = drawerElement$()!;
      const isVertical = isVertical$();
      const dimension = isVertical ? 'height' : 'width';
      const offsetDimension = isVertical ? 'offsetHeight' : 'offsetWidth';
      const currentSize = Math.round(drawerElement[offsetDimension]);
      const currentStyle = drawerElement.style[dimension];
      drawerElement.style[dimension] = `${Math.round(Math.max(0, size))}px`;
      const newSize = Math.round(drawerElement[offsetDimension]);
      drawerElement.style[dimension] = currentStyle;
      return newSize !== currentSize;
    }

    const splitterDirective = mergeDirectives(
      createPointerdownPositionDirective((event) => {
        // The pointerdown default action (focus) is prevented to avoid text selection while dragging, so the splitter
        // trigger is focused here, wherever the splitter is clicked: it can then be resized with the keyboard right away.
        // The focus ring is only shown for a keyboard resize.
        const trigger = (event.currentTarget as HTMLElement).querySelector('button');
        if (trigger) {
          focusWithRing(trigger, false);
        }
        const drawerElement = drawerElement$()!;
        const isVertical = isVertical$();
        const documentDirection = getTextDirection(drawerElement) === 'ltr' ? 1 : -1;
        // should invert the direction factor for horizontal drawer in rtl, but not for vertical drawer since top and bottom are not impacted by text direction
        const directionFactor = isVertical ? 1 : documentDirection;
        const startSize = drawerElement[isVertical ? 'offsetHeight' : 'offsetWidth'];
        const clientXorY = isVertical ? 'clientY' : 'clientX';
        const startPos = event[clientXorY];
        const direction = direction$();
        let isResizing = false;
        let canGrow: boolean | undefined;
        let canShrink: boolean | undefined;

        return {
          onMove(event) {
            const requestedSize = startSize + directionFactor * direction * (event[clientXorY] - startPos);
            if (!isResizing) {
              // sizes are applied in whole pixels: a move of less than a pixel says nothing about the limits
              if (Math.round(requestedSize) === startSize) {
                return;
              }
              // dragging towards a limit the drawer has already reached is not a resize
              const canResize =
                requestedSize > startSize
                  ? (canGrow ??= canResizeTo(requestedSize))
                  : (canShrink ??= canResizeTo(requestedSize));
              if (!canResize) {
                return;
              }
              isResizing = true;
              onResizingChange$()(true);
            }
            setSize(requestedSize);
          },
          onEnd() {
            drawerElement.style[isVertical ? 'height' : 'width'] = '';
            if (isResizing) {
              onResizingChange$()(false);
              isResizing = false;
            }
          }
        };
      }),
      createAttributesDirective(() => {
        // A keyboard resize lasts from the first arrow keydown until that key is released (or focus leaves),
        // so holding a key (auto-repeat) reports a single resizing session
        let resizeKey: string | undefined;
        // Key whose press could not change the size: its auto-repeats are ignored until it is released
        let blockedKey: string | undefined;
        const endKeyboardResize = () => {
          blockedKey = undefined;
          if (resizeKey) {
            resizeKey = undefined;
            onResizingChange$()(false);
          }
        };
        return {
          events: {
            keydown: (e: KeyboardEvent) => {
              const drawerElement = drawerElement$();
              const isVertical = isVertical$();
              // Arrow keys move the splitter in the arrow direction, along the drawer axis only (WAI-ARIA window splitter pattern)
              const delta = isVertical ? verticalKeyDeltas[e.key] : horizontalKeyDeltas[e.key];
              if (!drawerElement || delta == null) {
                return;
              }
              e.preventDefault();
              // A keyboard resize shows the focus ring on the trigger, even when it was focused by a click
              // (before the resize starts: changing the ring blurs the trigger, which ends a keyboard resize)
              if (e.target instanceof HTMLButtonElement) {
                focusWithRing(e.target, true);
              }
              if (e.key === blockedKey) {
                return;
              }
              const size = size$() || drawerElement[isVertical ? 'offsetHeight' : 'offsetWidth'];
              // same factors as the pointer resize: text direction only flips the inline axis
              const directionFactor = isVertical || getTextDirection(drawerElement) === 'ltr' ? 1 : -1;
              const requestedSize = size + directionFactor * direction$() * delta;
              if (resizeKey !== e.key) {
                if (!resizeKey) {
                  if (!canResizeTo(requestedSize)) {
                    blockedKey = e.key;
                    return;
                  }
                  onResizingChange$()(true);
                }
                resizeKey = e.key;
              }
              setSize(requestedSize);
            },
            keyup: (e: KeyboardEvent) => {
              if (e.key === blockedKey) {
                blockedKey = undefined;
              }
              if (e.key === resizeKey) {
                endKeyboardResize();
              }
            },
            focusout: endKeyboardResize
          }
        };
      })
    );

    const visible$ = transition.stores.visible$;
    const escapeOverlay$ = computed(() => backdrop$() || !bodyScroll$());
    const escapeOverlayDirective = createEscapeStackDirective(
      computed(() => visible$() && escapeOverlay$()),
      () => void transition.api.hide()
    );
    const escapeRegionDirective = createEscapeStackDirective(
      computed(() => visible$() && !escapeOverlay$()),
      () => void transition.api.hide(),
      { region: true }
    );
    const transitioning$ = computed(
      () => transition.stores.transitioning$() || backdropTransition.stores.transitioning$()
    );
    const hidden$ = computed(() => !transitioning$() && !visible$());
    const backdropHidden$ = computed(() => !backdrop$() || hidden$());
    const scrollLocked$ = computed(() => !bodyScroll$() && !hidden$());
    const scrollLockDirective: Directive = () => {
      let releaseScrollLock: (() => void) | undefined;
      const unsubscribe = scrollLocked$.subscribe((locked) => {
        if (locked) {
          releaseScrollLock ??= lockBodyScroll();
        } else {
          releaseScrollLock?.();
          releaseScrollLock = undefined;
        }
      });
      return {
        destroy() {
          unsubscribe();
          releaseScrollLock?.();
        }
      };
    };

    const minSizeAction$ = computed(() => {
      const isMinimized = isMinimized$();
      if (isMinimized != null) {
        untrack(() => onMinimizedChange$()(isMinimized));
      }
    });

    const maxSizeAction$ = computed(() => {
      const isMaximized = isMaximized$();
      if (isMaximized != null) {
        untrack(() => onMaximizedChange$()(isMaximized));
      }
    });

    const action$ = computed(() => {
      minSizeAction$();
      maxSizeAction$();
    });

    const widget: DrawerWidget = {
      ...stateStores({
        ...stateProps,
        backdropClass$,
        className$,
        position$,
        container$,
        size$,
        visible$,
        backdropHidden$,
        hidden$,
        isVertical$,
        configuration$
      }),
      patch,
      api: {
        open: transition.api.show,
        close: transition.api.hide
      },
      directives: {
        drawerPortalDirective,
        drawerDirective: mergeDirectives(
          directiveSubscribe(action$),
          drawerAttributeDirective,
          escapeOverlayDirective,
          escapeRegionDirective,
          bindDirective(
            siblingsInert,
            computed(() => (backdrop$() || !bodyScroll$()) && !hidden$())
          ),
          // This directive must come after the attribute directive, to ensure that all the classes and attributes are applied for the transition
          transition.directives.directive,
          scrollLockDirective,
          conditionalDirective(focusElement, focusOnInit$)
        ),
        backdropPortalDirective,
        backdropDirective: mergeDirectives(backdropTransition.directives.directive, backdropAttributeDirective),
        splitterDirective
      }
    };
    return widget;
  }
);
