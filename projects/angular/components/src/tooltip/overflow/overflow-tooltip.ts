import { booleanAttribute, Component, input, ViewEncapsulation } from '@angular/core';
import { DfIcon, ɵcircleEllipsis } from '@design-factory/angular/icon';
import { AgnosWidgetDirective, callWidgetFactory, UseDirective } from '@design-factory/angular/internals';
import { DfTooltip, DfTooltipPlacementArray, DfTooltipSize } from '@design-factory/angular/tooltip';
import { createOverflowTooltip, OverflowTooltipWidget } from '@design-factory/core/components/tooltip-overflow';

const DF_OVERFLOW_TOOLTIP_I18N_DEFAULTS = {
  iconAriaLabel: $localize`:@@df.tooltip.overflow.icon:Show full text`
};

/**
 * A component that shows an icon with a tooltip when the element's text overflows.
 *
 * An icon with a tooltip is automatically appended when the host element's content overflows its container.
 * The icon and tooltip are hidden when there is no overflow.
 *
 * The tooltip content defaults to the element's text content but can be overridden via the `dfOverflowTooltip` input.
 *
 * Note that this component is in the `@design-factory/angular/tooltip/overflow` entry point.
 *
 * @since 22.0
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: '[dfOverflowTooltip]',
  host: {
    class: 'df-tooltip-overflow'
  },
  template: `<span
      class="df-tooltip-overflow-content"
      [class.df-tooltip-overflow-overflowing]="state.overflowing()"
      [dfUse]="directives.referenceDirective"
    >
      <ng-content />
    </span>
    @if (state.overflowing()) {
      <span
        role="button"
        tabindex="0"
        class="df-tooltip-overflow-icon"
        [attr.aria-label]="state.iconAriaLabel()"
        [dfTooltip]="state.content()"
        [dfTooltipAnimated]="state.animated()"
        [dfTooltipPlacement]="state.placement()"
        [dfTooltipSize]="state.size()"
      >
        <df-icon [icon]="circleEllipsisIcon" />
      </span>
    }`,
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/tooltip/overflow-tooltip';",
  imports: [DfIcon, DfTooltip, UseDirective]
})
export class DfOverflowTooltip extends AgnosWidgetDirective<OverflowTooltipWidget> {
  private readonly circleEllipsisIcon = ɵcircleEllipsis;

  /**
   * Text content to be displayed inside the tooltip. When not provided, defaults to the element's textContent.
   */
  readonly content = input<string | null | undefined>(undefined, { alias: 'dfOverflowTooltip' });

  /**
   * Size of the tooltip.
   *
   * @defaultValue `'md'`
   */
  readonly size = input<DfTooltipSize>('md', { alias: 'dfOverflowTooltipSize' });

  /**
   * List of placements, in order of preference. The first valid placement will be used.
   *
   * @defaultValue `'auto'`
   */
  readonly placement = input<DfTooltipPlacementArray>('auto', {
    alias: 'dfOverflowTooltipPlacement'
  });

  /**
   * Whether showing or hiding the tooltip should be animated.
   *
   * @defaultValue `true`
   */
  readonly animated = input(true, { alias: 'dfOverflowTooltipAnimated', transform: booleanAttribute });

  /**
   * Aria label for the tooltip ellipsis icon.
   *
   * @defaultValue `'Show full text'`
   */
  readonly iconAriaLabel = input<string>('Show full text', { alias: 'dfOverflowTooltipIconAriaLabel' });

  constructor() {
    super(
      callWidgetFactory(createOverflowTooltip, {
        defaultConfig: { ...DF_OVERFLOW_TOOLTIP_I18N_DEFAULTS }
      })
    );
  }
}
