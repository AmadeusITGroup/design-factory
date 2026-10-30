import { computed, readable } from '@amadeus-it-group/tansu';
import { createEscapeStackDirective } from '../../services/escapeStack';
import { createHasFocus } from '../../services/focustrack';
import { createNavManager, type NavManagerItemConfig } from '../../services/navManager';
import { createPositioning, type Placement, typePlacementArray } from '../../services/positioning';
import { type ConfigValidator, type Directive, type PropsConfig, type Widget, type WidgetFactory } from '../../types';
import { bindDirective, browserDirective, createAttributesDirective, mergeDirectives } from '../../utils/directive';
import { noop } from '../../utils/func';
import { generateId } from '../../utils/id';
import { addEvent } from '../../utils/internal/dom';
import { findNextTabbableElementOutside, isFocusable } from '../../utils/internal/isFocusable';
import { addAnchoredTabOrder } from '../../utils/internal/tabOrder';
import { bindableProp, stateStores, writablesForProps } from '../../utils/stores';
import { createWidgetFactory } from '../../utils/widget';
import { createTypeEnum, typeBoolean, typeFunction } from '../../utils/writables';

export type DropdownSize = 'sm' | 'md' | 'lg';

/**
 * Popup types that can be announced by the dropdown toggle through `aria-haspopup`.
 */
export type DropdownRole = 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog';

/**
 * Common props and state for the Dropdown component.
 */
interface DropdownCommonPropsAndState {
  /**
   * If `true` the dropdown menu is open
   */
  opened: boolean;

  /**
   * Size of the dropdown.
   *
   * @defaultValue `'md'`
   */
  size: DropdownSize;
}

/**
 * Represents the state of a Dropdown component.
 */
export interface DropdownState extends DropdownCommonPropsAndState {}

/**
 * Properties for the Dropdown component.
 */
export interface DropdownProps extends DropdownCommonPropsAndState {
  /**
   * Callback called when the open state of the dropdown changes.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onOpenedChange: (opened: boolean) => void;

  /**
   * Preferred dropdown menu placement.
   *
   * Must be a space-separated list or an array of Placement, where the first value is the main placement and
   * subsequent values are fallback placements.
   *
   * @defaultValue `['bottom-start', 'bottom-end', 'top-start', 'top-end']`
   */
  placement: readonly Placement[];

  /**
   * Which element should contain the dropdown menu DOM element.
   * - `'body'`: the framework layer appends the menu to `document.body`, or to the closest open dialog when the toggle
   *   is inside one (useful when the toggle is inside an element that clips its content via `overflow` or creates a
   *   stacking context).
   * - `null` (default): the menu is rendered inline, where the dropdown is declared.
   *
   * @defaultValue `null`
   */
  container: 'body' | null;

  /**
   * Role of the popup, also rendered as `aria-haspopup` on the anchor element.
   * When `null`, neither attribute is rendered.
   *
   * @defaultValue `null`
   */
  role: DropdownRole | null;
}

/**
 * Interface representing the API for a dropdown component.
 */
export interface DropdownApi {
  /**
   * Triggers dropdown closing programmatically.
   */
  close(): void;

  /**
   * Triggers the dropdown content to be displayed for the user.
   */
  open(): void;

  /**
   * Toggles the dropdown content visibility.
   * @param open Optional parameter to explicitly set the dropdown state. If not provided, the state will be toggled.
   */
  toggle(open?: boolean): void;
}

/**
 * Interface representing the directives used in a dropdown component.
 */
export interface DropdownDirectives {
  /**
   * Directive to apply to the anchor element (the reference point for positioning the dropdown menu)
   */
  anchorDirective: Directive;

  /**
   * Directive to apply positioned.
   */
  menuDirective: Directive;

  /**
   * Directive to apply to the dropdown host element (carries the ARIA semantics: `id`, `aria-live`).
   */
  dropdownDirective: Directive;
}

/**
 * Represents a widget for handling dropdown functionality.
 *
 * This type defines the structure of a DropdownWidget, which includes properties, state, API, and directives
 * necessary for managing the dropdown behavior in the UI.
 *
 * @type {Widget<DropdownProps, DropdownState, DropdownApi, DropdownDirectives>}
 */
export type DropdownWidget = Widget<DropdownProps, DropdownState, DropdownApi, DropdownDirectives>;

const defaultDropdownConfig: DropdownProps = {
  opened: false,
  onOpenedChange: noop,
  placement: ['bottom-start', 'bottom-end', 'top-start', 'top-end'],
  container: null,
  size: 'md',
  role: null
};

/**
 * Retrieve a shallow copy of the default dropdown config
 * @returns the default dropdown config
 */
export function getDropdownDefaultConfig(): DropdownProps {
  return { ...defaultDropdownConfig };
}

const commonDropdownConfigValidator: ConfigValidator<DropdownProps> = {
  opened: typeBoolean,
  onOpenedChange: typeFunction,
  placement: typePlacementArray,
  container: createTypeEnum<'body' | null>(['body', null]),
  size: createTypeEnum<DropdownSize>(['sm', 'md', 'lg']),
  role: createTypeEnum<DropdownRole | null>(['menu', 'listbox', 'tree', 'grid', 'dialog', null])
};

/**
 * Create an DropdownWidget factory
 * @returns an DropdownWidget
 */
export const createDropdown: WidgetFactory<DropdownWidget> = createWidgetFactory(
  'dropdown',
  (config?: PropsConfig<DropdownProps>) => {
    const [{ placement$, opened$: _dirtyOpened$, container$, onOpenedChange$, role$, ...stateProps }, patch] =
      writablesForProps(defaultDropdownConfig, config, commonDropdownConfigValidator);

    const opened$ = bindableProp(_dirtyOpened$, onOpenedChange$);
    const id$ = computed(generateId);
    const menuId$ = computed(generateId);
    const {
      directive: navDirective,
      focusPrevious,
      focusNext,
      focusFirst,
      focusLast,
      refreshElements
    } = createNavManager();
    let anchorElement: HTMLElement | undefined;
    const menuItemSelector = '.df-dropdown-item:not(:disabled):not([aria-disabled="true"])';
    const navManagerConfig$ = readable<NavManagerItemConfig>({
      keys: {
        Tab: ({ event, directiveElement }) => {
          if (anchorElement) {
            const next = findNextTabbableElementOutside(anchorElement, directiveElement);
            if (next) {
              event.preventDefault();
              next.focus();
            }
          }
        },
        'Shift+Tab': ({ event }) => {
          if (anchorElement) {
            event.preventDefault();
            anchorElement.focus();
          }
        },
        ArrowUp: ({ event }) => {
          event.preventDefault();
          focusPrevious({ event });
        },
        ArrowDown: ({ event }) => {
          event.preventDefault();
          focusNext({ event });
        },
        Home: ({ event }) => {
          event.preventDefault();
          focusFirst({ event });
        },
        End: ({ event }) => {
          event.preventDefault();
          focusLast({ event });
        }
      },
      selector: (menuElement: HTMLElement) => menuElement.querySelectorAll<HTMLElement>(menuItemSelector)
    });

    const positioning = createPositioning({
      props: {
        placement: placement$,
        strategy: 'absolute'
      }
    });

    const { directive: hasFocusDirective, hasFocus$ } = createHasFocus();
    function toggle(opened?: boolean) {
      opened$.update((currentOpened) => {
        return opened !== undefined ? opened : !currentOpened;
      });
    }

    const menuDismissDirective = browserDirective((menuElement: HTMLElement) => {
      let hadFocus = hasFocus$();
      const unsubscribeFocus = hasFocus$.subscribe((hasFocus) => {
        if (hadFocus && !hasFocus) {
          toggle(false);
        }
        hadFocus = hasFocus;
      });
      const isInsideDropdown = (event: Event) => {
        const eventPath = event.composedPath();
        return eventPath.includes(menuElement) || (!!anchorElement && eventPath.includes(anchorElement));
      };
      const removeClickEvent = addEvent(
        document.documentElement,
        'click',
        (event) => {
          if (opened$() && !isInsideDropdown(event)) {
            toggle(false);
          }
        },
        { capture: true }
      );
      const removeTabOrderEvent = addAnchoredTabOrder({
        isActive: opened$,
        anchor: () => anchorElement,
        content: () => menuElement,
        focusLast: () => {
          refreshElements(true);
          return !!focusLast();
        }
      });
      return {
        destroy: () => {
          unsubscribeFocus();
          removeClickEvent();
          removeTabOrderEvent();
        }
      };
    });

    const menuIdIfNeeded$ = computed(() => (opened$() && container$() === 'body' ? menuId$() : undefined));
    const idIfOpen$ = computed(() => (opened$() ? id$() : undefined));

    return {
      ...stateStores({ opened$, ...stateProps }),
      patch,
      api: {
        open: () => toggle(true),
        close: () => toggle(false),
        toggle
      },
      directives: {
        menuDirective: mergeDirectives(
          positioning.directives.floatingDirective,
          bindDirective(navDirective, navManagerConfig$),
          hasFocusDirective,
          menuDismissDirective,
          createEscapeStackDirective(opened$, () => {
            toggle(false);
            anchorElement?.focus();
          }),
          createAttributesDirective(() => ({
            events: {
              // Clicking a non-interactive region of the menu (separator, padding, headers, aria-disabled items)
              // would otherwise blur focus to <body> and trigger the focus-loss auto-close. Prevent the focus shift
              // so the menu stays open; only enabled items are allowed to move focus and then close on click.
              mousedown: (event: MouseEvent) => {
                let { currentTarget, target } = event as unknown as {
                  currentTarget: HTMLElement;
                  target: HTMLElement | null;
                };
                while (target && target !== currentTarget) {
                  if (isFocusable(target)) {
                    return;
                  }
                  target = target.parentElement;
                }
                event.preventDefault();
              },
              // Selecting an enabled menu item performs its action and closes the menu. Click also covers keyboard
              // activation (Enter on link/button, Space on button), which dispatches a bubbling click event.
              // The walk is bounded at `currentTarget` (this menu): an item belonging to an enclosing dropdown
              // (e.g. when this menu is nested inside another dropdown's item) is never reached, so it cannot
              // close this menu.
              click: (event: MouseEvent) => {
                let { currentTarget, target } = event as unknown as {
                  currentTarget: HTMLElement;
                  target: HTMLElement | null;
                };
                while (target && target !== currentTarget) {
                  if (target.matches(menuItemSelector)) {
                    toggle(false);
                    // Return focus to the toggle so a keyboard selection keeps :focus-visible on it.
                    anchorElement?.focus();
                    return;
                  }
                  target = target.parentElement;
                }
              }
            },
            attributes: {
              id: menuIdIfNeeded$,
              role: computed(() => role$() ?? undefined)
            }
          }))
        ),
        dropdownDirective: createAttributesDirective(() => ({
          attributes: {
            id: id$,
            'aria-owns': menuIdIfNeeded$,
            'aria-live': readable(`polite`),
            // The host only holds the menu content while opened, so it is hidden from the accessibility tree when closed.
            'aria-hidden': computed(() => (opened$() ? undefined : 'true'))
          }
        })),
        anchorDirective: mergeDirectives(
          positioning.directives.referenceDirective,
          browserDirective((anchor: HTMLElement) => {
            anchorElement = anchor;
            return {
              destroy: () => {
                if (anchorElement === anchor) {
                  anchorElement = undefined;
                }
              }
            };
          }),
          hasFocusDirective,
          createAttributesDirective(() => ({
            events: {
              click: () => toggle(),
              keydown: (event: KeyboardEvent) => {
                const key = event.key;
                if (opened$()) {
                  if (key === 'ArrowDown') {
                    event.preventDefault();
                    refreshElements(true);
                    focusFirst();
                  } else if (key === 'ArrowUp') {
                    event.preventDefault();
                    refreshElements(true);
                    focusLast();
                  } else if (key === 'Tab') {
                    if (!event.shiftKey) {
                      event.preventDefault();
                      refreshElements(true);
                      focusFirst();
                    }
                  }
                } else if (key === 'Enter' || key === ' ') {
                  event.preventDefault();
                  toggle(true);
                  requestAnimationFrame(() => {
                    refreshElements(true);
                    const menuElement = document.getElementById(menuIdIfNeeded$() ?? id$());
                    const activeItem = menuElement?.querySelector<HTMLElement>(
                      `.df-dropdown-item.df-active:not(:disabled):not([aria-disabled="true"])`
                    );
                    if (activeItem) {
                      activeItem.focus();
                    } else {
                      focusFirst();
                    }
                  });
                }
              }
            },
            attributes: {
              'aria-haspopup': computed(() => role$() ?? undefined),
              'aria-expanded': computed(() => `${opened$()}`),
              'aria-controls': idIfOpen$
            }
          }))
        )
      }
    };
  }
);
