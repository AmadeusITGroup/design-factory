import { AgnosWidgetDirective, callWidgetFactory, useComponentStyles } from '@design-factory/angular/internals';
import { booleanAttribute, Directive, input, output, Component, ViewEncapsulation } from '@angular/core';
import { type AccordionWidget, createAccordion } from '@design-factory/core/components/accordion';

/**
 * Shared styles for the accordion component.
 *
 * @internal
 */
@Component({
  selector: 'df-accordion-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/accordion';",
  template: ''
})
class DfAccordionStyles {}

/**
 * Hook to apply the shared accordion styles to a component.
 *
 * @internal
 */
function useDfAccordionStyles(): void {
  useComponentStyles(DfAccordionStyles);
}

const DF_ACCORDION_I18N_DEFAULTS = {
  ariaToggleButtonLabel: $localize`:@@df.accordion.toggle:Toggle item`
};

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Input transform that coerces a string or number value into a valid HTML heading level (1–6).
 *
 * Accepts both static template attributes (`itemHeadingLevel="3"`) and bound values (`[itemHeadingLevel]="3"`).
 *
 * Noninteger or out-of-range values fall back to `2`.
 */
function dfHeadingLevelAttribute(value: `${HeadingLevel}` | HeadingLevel): HeadingLevel {
  const num = +value;
  return num >= 1 && num <= 6 && Number.isInteger(num) ? (num as HeadingLevel) : 2;
}

/**
 * Abstract base class for accordion variants.
 *
 * Provides the shared inputs, outputs and methods common to all accordion types.
 *
 * @internal
 */
@Directive()
export abstract class DfAccordionBase extends AgnosWidgetDirective<AccordionWidget> {
  /**
   * An event fired when an item is shown.
   *
   * Event payload is the id of the item.
   */
  readonly itemShown = output<string>();

  /**
   * An event fired when an item is hidden.
   *
   * Event payload is the id of the item.
   */
  readonly itemHidden = output<string>();

  /**
   * If `true`, the accordion-item body container will be removed from the DOM when the accordion-item is collapsed. It will be just hidden otherwise.
   *
   * @defaultValue `true`
   */
  readonly itemDestroyOnHide = input(true, { transform: booleanAttribute });

  /**
   * If `true`, accordion-item will be animated.
   *
   * @defaultValue `true`
   */
  readonly animated = input(true, { transform: booleanAttribute });

  /**
   * The HTML heading level to use for the accordion-item-header.
   *
   * Should be an integer between 1 and 6, if an invalid value is provided, it will default to 2.
   * @defaultValue 2
   */
  readonly itemHeadingLevel = input.required({ transform: dfHeadingLevelAttribute });

  /**
   * The size of the accordion.
   *
   * @defaultValue `'md'`
   */
  readonly size = input<'sm' | 'md' | 'lg'>();

  /**
   * Position of the expandable icon on the accordion header.
   *
   * @defaultValue `'end'`
   */
  readonly arrowPosition = input<'start' | 'end'>();

  /**
   * Addon type to show on the left side of the accordion header.
   *
   * Only valid for 'default' and 'interactive' variant.
   *
   * @defaultValue `'none'`
   */
  readonly addon = input<'none' | 'icon' | 'number'>();

  /**
   * In case of subtitle, defines how the subtitle is displayed.
   *
   * Only valid for 'default' and 'interactive'.
   *
   * On an interactive variant, subtitle is always displayed as inline.
   *
   * @defaultValue `'none'`
   */
  readonly subtitleType = input<'none' | 'inline' | 'block'>();

  /**
   * When an item is expanded, a separator line is shown below the item header.
   *
   * @defaultValue `false`
   */
  readonly separator = input(false, { transform: booleanAttribute });

  constructor() {
    super(
      callWidgetFactory(createAccordion, {
        defaultConfig: {
          ...DF_ACCORDION_I18N_DEFAULTS
        },
        events: {
          onItemShown: (id) => this.itemShown.emit(id),
          onItemHidden: (id) => this.itemHidden.emit(id)
        }
      })
    );
    useDfAccordionStyles();
  }

  /**
   *  Toggles an item with the given id.
   *
   *  It will toggle an item, even if it is disabled.
   *
   * @param itemId - the id of the item to toggle.
   * @param animated - when set, overrides the accordion's `animated` setting for this operation only.
   */
  public async toggle(itemId: string, animated?: boolean) {
    await this.api.toggle(itemId, animated);
  }

  /**
   *  Expands an item with the given id.
   *
   *  If closeOthers is true, it will collapse other panels.
   *
   * @param itemId - the id of the item to expand.
   * @param animated - when set, overrides the accordion's `animated` setting for this operation only.
   */
  public async expand(itemId: string, animated?: boolean) {
    await this.api.expand(itemId, animated);
  }

  /**
   *  Expands all items.
   *
   *  If closeOthers is true and all items are closed, it will open the first one. Otherwise, it will keep the opened one.
   *
   * @param animated - when set, overrides the accordion's `animated` setting for this operation only.
   */
  public async expandAll(animated?: boolean) {
    await this.api.expandAll(animated);
  }

  /**
   * Checks if an item with the given id is expanded.
   *
   * If the itemId does not correspond to any item, it returns false.
   */
  public isExpanded(itemId: string) {
    return (
      this.state
        .itemWidgets()
        .find((item) => item.state$.get().id === itemId)
        ?.state$.get().expanded || false
    );
  }
}
