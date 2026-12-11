import {
  idWithDefault,
  mergeConfigStores,
  normalizeConfigStores,
  stateStores,
  writablesForProps
} from '../../utils/stores';
import type { TransitionFn } from '../../services/transitions/baseTransitions';
import { createTransition } from '../../services/transitions/baseTransitions';
import { createCollapseTransition } from '../../services/transitions/collapse';
import type { ConfigValidator, Directive, PropsConfig, Widget, WidgetFactory } from '../../types';
import { asWritable, computed, readable, writable } from '@amadeus-it-group/tansu';
import { noop } from '../../utils/func';
import type { WidgetsCommonPropsAndState } from '../commonProps';
import { createTypeEnum, typeBoolean, typeFunction, typeString } from '../../utils/writables';
import {
  createAttributesDirective,
  directiveSubscribe,
  mergeDirectives,
  registrationArray
} from '../../utils/directive';
import { createWidgetFactory } from '../../utils/widget';

/**
 * Adjusts the expanded state of accordion items based on the provided open items.
 * If there are exactly two open items, it keeps the one that is not the old open item expanded.
 * If there are more than two open items, it keeps the first one expanded.
 * All other items are set to not expanded.
 *
 * @param items - The array of AccordionItemWidget objects to adjust.
 * @param openItems - An array of strings representing the IDs of the open items.
 * @param oldOpen - (Optional) The ID of the previously open item.
 * @returns The adjusted array of AccordionItemWidget objects.
 */
function adjustItemsCloseOthers(
  items: AccordionItemWidget[],
  openItems: string[],
  oldOpen?: string
): AccordionItemWidget[] {
  let keepOpen: undefined | string;
  if (openItems.length == 2) {
    oldOpen = oldOpen ?? openItems[0];
    keepOpen = openItems.find((id) => id !== oldOpen)!;
  } else if (openItems.length > 2) {
    //this case can happen when you have multiple items open and you toggle the close others
    keepOpen = openItems[0];
  }
  if (keepOpen) {
    items.forEach((item) => {
      if (item.stores.id$() !== keepOpen && item.stores.expanded$()) {
        item.patch({ expanded: false });
      }
    });
  }
  return items;
}

/**
 * Retrieves an accordion item by its ID.
 *
 * @param items - An array of `AccordionItemWidget` objects.
 * @param id - The ID of the accordion item to retrieve.
 * @returns The `AccordionItemWidget` with the matching ID, or `undefined` if no match is found.
 */
function getItem(items: AccordionItemWidget[], id: string): AccordionItemWidget | undefined {
  return items.find((item) => item.stores.id$() === id);
}

const accordionItemCollapseTransition = createCollapseTransition({
  showClasses: ['df-collapse-show'],
  hideClasses: ['df-collapse-hide'],
  animationPendingClasses: ['df-collapse-collapsing']
});
/**
 * Interface representing the common properties and state for an accordion.
 */
interface AccordionCommonPropsAndState extends WidgetsCommonPropsAndState {
  /**
   * Defines how the subtitle is displayed on accordion items.
   *
   * @defaultValue `'none'`
   */
  subtitleType: 'none' | 'inline' | 'block';

  /**
   * The HTML heading level to use for the accordion-item-header.
   *
   * @defaultValue `2`
   */
  itemHeadingLevel: 1 | 2 | 3 | 4 | 5 | 6;

  /**
   * Accessibility label for the accordion-item toggle button in the interactive variant.
   *
   * @defaultValue `'Toggle item'`
   */
  ariaToggleButtonLabel: string;
  /**
   * The size of the accordion.
   *
   * @defaultValue `'md'`
   */
  size: 'sm' | 'md' | 'lg';
  /**
   * Position of the expandable icon on the accordion header.
   *
   * @defaultValue `'end'`
   */
  arrowPosition: 'start' | 'end';
  /**
   * Addon type to show on the left side of the accordion header.
   *
   * @defaultValue `'none'`
   */
  addon: 'none' | 'icon' | 'number';
  /**
   * When an item is expanded, a separator line is shown below the item header.
   *
   * @defaultValue `false`
   */
  separator: boolean;
  /**
   * The id of the accordion. It is used in the accordion selectable variant.
   *
   * @defaultValue `dfId-[number]`
   */
  id: string;

  /**
   * If `true`, accordion items will be animated.
   *
   * @defaultValue `true`
   */
  animated: boolean;
}

/**
 * Properties for the Accordion component.
 */
export interface AccordionProps extends AccordionCommonPropsAndState {
  /**
   * If `true`, only one accordion-item at the time can stay open.
   *
   * @defaultValue `false`
   */
  closeOthers: boolean;
  /**
   * If `true`, the accordion uses a radio-group pattern: `closeOthers` is always enforced
   * and the last open item cannot be collapsed.
   *
   * @defaultValue `false`
   */
  selectable: boolean;
  /**
   * An event fired when an item is shown.
   *
   * Event payload is the id of the item.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onItemShown: (itemId: string) => void;
  /**
   * An event fired when an item is hidden.
   *
   * Event payload is the id of the item.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onItemHidden: (itemId: string) => void;
  /**
   * If `true`, the accordion-item body container will be removed from the DOM when the accordion-item is collapsed. It will be just hidden otherwise.
   *
   * @defaultValue `true`
   */
  itemDestroyOnHide: boolean;
  /**
   * The transition to use for the accordion-item body-container when the accordion-item is toggled.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  itemTransition: TransitionFn;
  /**
   * CSS classes to add on the accordion-item DOM element.
   *
   * @defaultValue `''`
   */
  itemClassName: string;
  /**
   * CSS classes to add on the accordion-item header DOM element.
   *
   * @defaultValue `''`
   */
  itemHeaderClassName: string;
  /**
   * CSS classes to add on the accordion-item toggle button DOM element.
   *
   * @defaultValue `''`
   */
  itemButtonClassName: string;
  /**
   * CSS classes to add on the accordion-item body container DOM element.
   * The accordion-item body container is the DOM element on what the itemTransition is applied.
   *
   * @defaultValue `''`
   */
  itemBodyContainerClassName: string;
  /**
   * CSS classes to add on the accordion-item body DOM element.
   *
   * @defaultValue `''`
   */
  itemBodyClassName: string;
}

/**
 * Represents the state of an Accordion component.
 */
export interface AccordionState extends AccordionCommonPropsAndState {
  /**
   * Array containing all the accordion-items contained in the accordion.
   */
  itemWidgets: AccordionItemWidget[];
  /**
   * Computed CSS class name for the accordion based on its visual configuration.
   */
  accordionClassName: string;
}

/**
 * Interface representing the API for an accordion component.
 */
export interface AccordionApi {
  /**
   * Given the itemId, will expand the corresponding accordion-item.
   *
   * If the itemId is not valid, nothing will happen.
   * @returns A promise that resolves when the expand operation is completed.
   */
  expand(itemId: string, animated?: boolean): Promise<void>;

  /**
   * Given the itemId, will collapse the corresponding accordion-item.
   *
   * If the itemId is not valid, nothing will happen.
   * @returns A promise that resolves when the collapse operation is completed.
   */
  collapse(itemId: string, animated?: boolean): Promise<void>;

  /**
   * Given the itemId, will toggle the corresponding accordion-item.
   *
   * @returns A promise that resolves when the toggle operation is completed.
   * If the itemId is not valid, nothing will happen.
   */
  toggle(itemId: string, animated?: boolean): Promise<void>;

  /**
   * It will expand all the items in the accordion.
   *
   * If `closeOthers` is `true` it will expand only the last accordion-item.
   *
   * @returns A promise that resolves when all the expand operations are completed.
   */
  expandAll(animated?: boolean): Promise<void>;

  /**
   * It will collapse all the accordion-items in the accordion.
   *
   * @returns A promise that resolves when all the collapse operations are completed.
   */
  collapseAll(animated?: boolean): Promise<void>;

  /**
   * Creates a new accordionItem.
   */
  registerItem(itemConfig?: PropsConfig<AccordionItemProps>): AccordionItemWidget;
}

/**
 * Interface representing the directives used in the Accordion component.
 */
export interface AccordionDirectives {
  /**
   * Directive to put on the accordion DOM element
   */
  accordionDirective: Directive;
}

/**
 * Represents an Accordion widget with specific properties, state, API, and directives.
 */
export type AccordionWidget = Widget<AccordionProps, AccordionState, AccordionApi, AccordionDirectives>;

/**
 * Interface representing the API for an accordion item.
 */
export interface AccordionItemApi {
  /**
   * It will collapse the accordion-item.
   * @returns A promise that resolves when the collapse operation is completed.
   */
  collapse(animated?: boolean): Promise<void>;

  /**
   * It will expand the accordion-item.
   * @returns A promise that resolves when the expand operation is completed.
   */
  expand(animated?: boolean): Promise<void>;

  /**
   * It will toggle the accordion-item.
   * @returns A promise that resolves when the toggle operation is completed.
   */
  toggle(animated?: boolean): Promise<void>;

  /**
   * Method to be called after the initialization to allow animations.
   */
  initDone(): void;
}

/**
 * Interface representing the directives used in an accordion item.
 */
export interface AccordionItemDirectives {
  /**
   * Directive to use in special cases, if the accordion header does not use a button element to control the collapsing.
   */
  toggleDirective: Directive;

  /**
   * Directive to put on the button element that will control the collapsing of the accordion-item.
   */
  buttonDirective: Directive;

  /**
   * Directive to put on the accordion-item header that will contain the button element.
   */
  headerDirective: Directive;

  /**
   * Directive to put on the accordion-item body.
   */
  bodyDirective: Directive;
  /**
   * Directive to apply the itemTransition
   */
  transitionDirective: Directive;
  /**
   * Directive to apply aria attributes to the expanded body panel
   */
  bodyContainerAttrsDirective: Directive;
  /**
   * Directive to be put on the accordion-item body container. It will handle the animation.
   */
  bodyContainerDirective: Directive;
  /**
   * Directive to be put on the accordion-item. It will handle adding the accordion-item to the accordion.
   */
  itemDirective: Directive;
}

/**
 * Interface representing the common properties and state for an accordion item.
 */
interface AccordionItemCommonPropsAndState extends WidgetsCommonPropsAndState {
  /**
   * If `true`, the accordion-item will be expanded. Otherwise, it will be collapsed.
   */
  expanded: boolean;
  /**
   * If `true`, the accordion-item will be disabled.
   * It will not react to user's clicks, but still will be possible to toggle programmatically.
   */
  disabled: boolean;
  /**
   * The id of the accordion-item. It can be used for controlling the accordion-item via the accordion api.
   */
  id: string;
  /**
   * CSS classes to add on the accordion-item header DOM element.
   */
  headerClassName: string;
  /**
   * CSS classes to add on the accordion-item collapse DOM element.
   */
  buttonClassName: string;
  /**
   * CSS classes to add on the accordion-item body container DOM element.
   * The accordion-item body container is the DOM element on what the itemTransition is applied.
   */
  bodyContainerClassName: string;
  /**
   * CSS classes to add on the accordion-item body DOM element.
   */
  bodyClassName: string;
  /**
   * The HTML heading level to use for the accordion-item-header.
   */
  headingLevel: 1 | 2 | 3 | 4 | 5 | 6;
}

/**
 * Properties for an AccordionItem component.
 */
export interface AccordionItemProps extends AccordionItemCommonPropsAndState {
  /**
   * If `true`, accordion-item will be animated.
   */
  animated: boolean;
  /**
   * The transition to use for the accordion-item body-container when the accordion-item is toggled.
   */
  transition: TransitionFn;
  /**
   * If `true`, the accordion-item body container will be removed from the DOM when the accordion-item is collapsed. It will be just hidden otherwise.
   */
  destroyOnHide: boolean;
  /**
   * An event fired when an item is shown.
   */
  onShown: () => void;
  /**
   * An event fired when an item is hidden.
   */
  onHidden: () => void;
  /**
   * An event fired when the `expanded` value changes.
   *
   * Event payload is the new value of expanded.
   */
  onExpandedChange: (expanded: boolean) => void;
}

/**
 * Represents the state of an accordion item.
 */
export interface AccordionItemState extends AccordionItemCommonPropsAndState {
  /**
   * If `true` the content of the accordion-item collapse should be in DOM. Its value depends on the
   * value of the `expanded` and `destroyOnHide`.
   */
  shouldBeInDOM: boolean;
}

/**
 * Represents a widget for an accordion item.
 */
export type AccordionItemWidget = Widget<
  AccordionItemProps,
  AccordionItemState,
  AccordionItemApi,
  AccordionItemDirectives
>;

const defaultAccordionConfig: AccordionProps = {
  closeOthers: false,
  selectable: false,
  onItemShown: noop,
  onItemHidden: noop,
  className: '',
  itemDestroyOnHide: true,
  animated: true,
  itemTransition: noop,
  itemHeadingLevel: 2,
  itemClassName: '',
  itemHeaderClassName: '',
  itemButtonClassName: '',
  itemBodyContainerClassName: '',
  itemBodyClassName: '',
  size: 'md',
  arrowPosition: 'end',
  addon: 'none',
  subtitleType: 'none',
  separator: false,
  ariaToggleButtonLabel: 'Toggle item',
  id: ''
};

const defaultItemConfig: AccordionItemProps = {
  id: '',
  destroyOnHide: defaultAccordionConfig.itemDestroyOnHide,
  disabled: false,
  expanded: false,
  animated: defaultAccordionConfig.animated,
  transition: defaultAccordionConfig.itemTransition,
  onShown: noop,
  onHidden: noop,
  onExpandedChange: noop,
  className: defaultAccordionConfig.itemClassName,
  headerClassName: defaultAccordionConfig.itemHeaderClassName,
  buttonClassName: defaultAccordionConfig.itemButtonClassName,
  bodyContainerClassName: defaultAccordionConfig.itemBodyContainerClassName,
  bodyClassName: defaultAccordionConfig.itemBodyClassName,
  headingLevel: defaultAccordionConfig.itemHeadingLevel
};
const coreAccordionItemProps = Object.keys(defaultItemConfig);

/**
 * Retrieve a shallow copy of the default accordion config
 * @returns the default accordion config
 */
export function getAccordionDefaultConfig(): AccordionProps {
  return { ...defaultAccordionConfig };
}

const configAccordionValidator: ConfigValidator<AccordionProps> = {
  closeOthers: typeBoolean,
  selectable: typeBoolean,
  onItemShown: typeFunction,
  onItemHidden: typeFunction,
  className: typeString,
  itemDestroyOnHide: typeBoolean,
  animated: typeBoolean,
  itemTransition: typeFunction,
  itemClassName: typeString,
  itemHeaderClassName: typeString,
  itemButtonClassName: typeString,
  itemBodyContainerClassName: typeString,
  itemBodyClassName: typeString,
  itemHeadingLevel: createTypeEnum([1, 2, 3, 4, 5, 6]),
  size: createTypeEnum(['sm', 'md', 'lg']),
  arrowPosition: createTypeEnum(['start', 'end']),
  addon: createTypeEnum(['none', 'icon', 'number']),
  subtitleType: createTypeEnum(['none', 'inline', 'block']),
  separator: typeBoolean,
  ariaToggleButtonLabel: typeString,
  id: typeString
};

const configItemValidator: ConfigValidator<AccordionItemProps> = {
  id: typeString,
  destroyOnHide: typeBoolean,
  disabled: typeBoolean,
  expanded: typeBoolean,
  animated: typeBoolean,
  transition: typeFunction,
  onShown: typeFunction,
  onHidden: typeFunction,
  onExpandedChange: typeFunction,
  className: typeString,
  headerClassName: typeString,
  buttonClassName: typeString,
  bodyContainerClassName: typeString,
  bodyClassName: typeString,
  headingLevel: createTypeEnum([1, 2, 3, 4, 5, 6])
};

/**
 * Creates a new AccordionItem widget instance.
 * @param config - config of the accordion item, either as a store or as an object containing values or stores.
 * @returns a new accordion item widget instance
 */
export function createAccordionItem(config?: PropsConfig<AccordionItemProps>): AccordionItemWidget {
  const [
    {
      bodyClassName$,
      buttonClassName$,
      bodyContainerClassName$,
      headerClassName$,
      animated$,
      transition$,
      destroyOnHide$,
      onShown$,
      onHidden$,
      onExpandedChange$,
      expanded$: requestedExpanded$,
      id$: _dirtyId$,
      disabled$,
      ...stateProps
    },
    patch
  ] = writablesForProps(defaultItemConfig, config, configItemValidator);

  const initDone$ = writable(false);
  const id$ = idWithDefault(_dirtyId$);
  const transition = createTransition({
    props: {
      transition: transition$,
      visible: requestedExpanded$,
      onVisibleChange: onExpandedChange$,
      animated: animated$,
      animatedOnInit: false,
      initDone: initDone$,
      onHidden: () => {
        onHidden$()();
      },
      onShown: () => {
        onShown$()();
      }
    }
  });
  const expanded$ = transition.stores.visible$;
  const shouldBeInDOM$ = computed(() => !destroyOnHide$() || !transition.stores.hidden$());
  const toggleDirective = createAttributesDirective(() => ({
    attributes: {
      id: computed(() => `${id$()}-toggle`),
      'aria-expanded': computed(() => `${expanded$()}`),
      'aria-disabled': computed(() => `${disabled$()}`),
      'aria-controls': computed(() => `${id$()}-body-container`),
      disabled: disabled$
    },
    classNames: { 'df-collapsed': computed(() => !expanded$()) },
    events: {
      click: () => {
        if (!disabled$()) {
          void transition.api.toggle();
        }
      }
    }
  }));
  const transitionDirective = transition.directives.directive;
  const bodyContainerAttrsDirective = createAttributesDirective(() => ({
    attributes: {
      id: computed(() => `${id$()}-body-container`),
      class: bodyContainerClassName$,
      'aria-labelledby': computed(() => `${id$()}-toggle`),
      role: readable('region')
    }
  }));

  return {
    ...stateStores({
      expanded$,
      id$,
      shouldBeInDOM$,
      disabled$,
      bodyClassName$,
      buttonClassName$,
      bodyContainerClassName$,
      headerClassName$,
      ...stateProps
    }),
    patch,
    api: {
      initDone: () => {
        initDone$.set(true);
      },
      collapse: transition.api.hide,
      expand: transition.api.show,
      toggle: (animated?: boolean) => transition.api.toggle(undefined, animated)
    },
    directives: {
      toggleDirective,
      buttonDirective: mergeDirectives(
        toggleDirective,
        createAttributesDirective(() => ({
          attributes: {
            type: readable('button'),
            class: buttonClassName$
          }
        }))
      ),
      headerDirective: createAttributesDirective(() => ({ attributes: { class: headerClassName$ } })),
      bodyDirective: createAttributesDirective(() => ({ attributes: { class: bodyClassName$ } })),
      transitionDirective,
      bodyContainerAttrsDirective,
      bodyContainerDirective: mergeDirectives(transitionDirective, bodyContainerAttrsDirective),
      itemDirective: noop
    }
  };
}

/**
 * Create an accordion WidgetFactory based on an item factory and the list of item props that should inherit from the parent accordion
 *
 * @param itemFactory - the item factory
 * @param accordionItemProps - the list of item props
 * @param accordionConfig - the default accordion config
 * @param accordionValidator - the validator of props
 * @returns the accordion widget factory
 */
export function factoryCreateAccordion(
  itemFactory: WidgetFactory<AccordionItemWidget> = createAccordionItem,
  accordionItemProps: string[] = coreAccordionItemProps,
  accordionConfig: AccordionProps = defaultAccordionConfig,
  accordionValidator: ConfigValidator<AccordionProps> = configAccordionValidator
): WidgetFactory<AccordionWidget> {
  return createWidgetFactory('accordion', (config?: PropsConfig<AccordionProps>) => {
    const [writables, patch] = writablesForProps(accordionConfig, config, accordionValidator);
    const {
      closeOthers$,
      selectable$,
      onItemShown$,
      onItemHidden$,
      className$,
      size$,
      addon$,
      subtitleType$,
      separator$,
      animated$,
      id$: _dirtyId$,
      ...stateStores$
    } = writables;
    const id$ = idWithDefault(_dirtyId$);
    const accordionItemConfig = Object.fromEntries(
      Object.entries(writables)
        .filter((entry) => entry[0].startsWith('item'))
        .map((entry) => [entry[0].charAt(4).toLowerCase() + entry[0].slice(5, -1), entry[1]])
    );
    const accordionClassName$ = computed(() => {
      const size = size$();
      const sizeClass = size === 'sm' ? 'df-accordion-sm ' : size === 'lg' ? 'df-accordion-lg ' : '';
      const separatorClass = separator$() ? 'df-accordion-separator ' : '';
      return `${sizeClass}${separatorClass}`.trim();
    });
    const itemWidgets$ = registrationArray<AccordionItemWidget>();
    const openItems$ = computed(() => {
      const openItems: string[] = [];
      itemWidgets$().forEach((item) => {
        if (item.stores.expanded$()) {
          openItems.push(item.stores.id$());
        }
      });
      return openItems;
    });

    const oldOpenItem$ = writable(openItems$()[0]);
    const checkCloseOthersAction$ = computed(() => {
      if (selectable$() || closeOthers$()) {
        adjustItemsCloseOthers(itemWidgets$(), openItems$(), oldOpenItem$());
        oldOpenItem$.set(openItems$()[0]);
      }
    });

    const action$ = computed(() => {
      checkCloseOthersAction$();
    });
    return {
      ...stateStores({
        itemWidgets$,
        className$,
        size$,
        addon$,
        subtitleType$,
        separator$,
        animated$,
        accordionClassName$,
        id$,
        ...stateStores$
      }),
      patch,
      api: {
        expand: async (id: string, animated?: boolean) => {
          await getItem(itemWidgets$(), id)?.api.expand(animated);
        },
        collapse: async (id: string, animated?: boolean) => {
          if (selectable$()) return;
          await getItem(itemWidgets$(), id)?.api.collapse(animated);
        },
        toggle: async (id: string, animated?: boolean) => {
          if (selectable$()) {
            await getItem(itemWidgets$(), id)?.api.expand(animated);
          } else {
            await getItem(itemWidgets$(), id)?.api.toggle(animated);
          }
        },
        expandAll: async (animated?: boolean) => {
          await Promise.all(itemWidgets$().map((i) => i.api.expand(animated)));
        },
        collapseAll: async (animated?: boolean) => {
          if (selectable$()) return;
          await Promise.all(itemWidgets$().map((i) => i.api.collapse(animated)));
        },
        registerItem: (propsConfig?: PropsConfig<AccordionItemProps>) => {
          const itemProps = accordionItemProps as (keyof AccordionItemProps)[];
          const config = mergeConfigStores(
            itemProps,
            normalizeConfigStores(itemProps, propsConfig?.config),
            accordionItemConfig
          );
          const [{ onHidden$, onShown$ }] = writablesForProps(
            {
              onHidden: defaultItemConfig.onHidden,
              onShown: defaultItemConfig.onShown
            },
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
            { config, props: propsConfig?.props } as PropsConfig<Pick<AccordionItemProps, 'onHidden' | 'onShown'>>
          );
          const item = itemFactory({
            config,
            props: {
              transition: accordionItemCollapseTransition,
              ...propsConfig?.props,
              animated: animated$,
              onHidden: asWritable(
                readable(() => {
                  onItemHidden$()(item.stores.id$());
                  onHidden$()?.();
                }),
                (val) => {
                  onItemHidden$.set(val);
                }
              ),
              onShown: asWritable(
                readable(() => {
                  onItemShown$()(item.stores.id$());
                  onShown$()?.();
                }),
                (val) => {
                  onItemShown$.set(val);
                }
              )
            }
          });

          item.directives.itemDirective = mergeDirectives(
            () => ({
              destroy: itemWidgets$.register(item)
            }),
            createAttributesDirective(() => ({
              attributes: { class: item.stores.className$, id: item.stores.id$ }
            }))
          );
          return item;
        }
      },
      directives: {
        accordionDirective: mergeDirectives(
          directiveSubscribe(action$),
          createAttributesDirective(() => ({
            attributes: { class: className$ }
          }))
        )
      }
    };
  });
}

/**
 * Creates a new Accordion widget instance.
 * @param config - config of the accordion, either as a store or as an object containing values or stores.
 * @returns a new accordion widget instance
 */
export const createAccordion: WidgetFactory<AccordionWidget> = factoryCreateAccordion();
