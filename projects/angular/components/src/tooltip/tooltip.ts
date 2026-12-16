import {
  ApplicationRef,
  booleanAttribute,
  Component,
  createComponent,
  Directive,
  DOCUMENT,
  effect,
  ElementRef,
  EnvironmentInjector,
  inject,
  Injector,
  input,
  numberAttribute,
  untracked,
  ViewEncapsulation
} from '@angular/core';
import {
  AgnosWidgetDirective,
  AngularWidget,
  callWidgetFactory,
  useDirectiveForElement,
  useDirectiveForHost
} from '@design-factory/angular/internals';
import { createTooltip, TooltipPlacement, TooltipSize, TooltipWidget } from '@design-factory/core/components/tooltip';
import { resolveOverlayContainer } from '@design-factory/core/services/overlayContainer';

/**
 * Valid placement values for the tooltip.
 * Includes all individual placement values plus `'auto'`, `'vertical'` and `'horizontal'` shortcuts.
 *
 * - `'auto'` expands to `'vertical horizontal'`
 * - `'vertical'` expands to `'top top-start top-end bottom bottom-start bottom-end'`
 * - `'horizontal'` expands to `'end end-end end-start start start-end start-start'`
 *
 * @since 22.0
 */
export type DfTooltipPlacement = TooltipPlacement;

/**
 * Accepted value for the tooltip `placement` input.
 *
 * Either an array of placements or a space-separated string of placements, in order of preference.
 * The first placement that fits the viewport will be used.
 *
 * @since 22.0
 */
export type DfTooltipPlacementArray = DfTooltipPlacement[] | `${DfTooltipPlacement}${string}`;

/**
 * Available tooltip sizes.
 * @since 22.0
 */
export type DfTooltipSize = TooltipSize;

@Component({
  selector: 'df-tooltip-window',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'df-tooltip-window',
    '[class.df-tooltip-sm]': "widget().state.size() === 'sm'",
    '[class.df-tooltip-lg]': "widget().state.size() === 'lg'"
  },
  styles: "@use '@design-factory/components-styles/tooltip';",
  template: `{{ widget().state.content() }}`
})
class DfTooltipWindow {
  readonly widget = input.required<AngularWidget<TooltipWidget>>();
}

/**
 * A directive that attaches a tooltip to its host element.
 *
 * The tooltip is shown when the host element is hovered, receives keyboard focus or long press, and hidden when the mouse leaves,
 * the element loses keyboard focus, or the user presses `Escape`. The tooltip window is rendered in `document.body`,
 * or in the closest open dialog when the host is inside one, and positioned next to the host using the configured
 * placement preference.
 *
 * @since 22.0
 */
@Directive({
  selector: '[dfTooltip]'
})
export class DfTooltip extends AgnosWidgetDirective<TooltipWidget> {
  /**
   * Text content to be displayed inside the tooltip.
   */
  readonly content = input<string | null | undefined>(undefined, { alias: 'dfTooltip' });

  /**
   * Size of the tooltip.
   *
   * @defaultValue `'md'`
   */
  readonly size = input<DfTooltipSize>('md', { alias: 'dfTooltipSize' });

  /**
   * List of placements, in order of preference. The first valid placement will be used.
   *
   * @defaultValue `'auto'`
   */
  readonly placement = input<DfTooltipPlacementArray>('auto', { alias: 'dfTooltipPlacement' });

  /**
   * Whether the tooltip is disabled. When `true`, the tooltip will not be displayed, even if the reference element is focused, hovered or long-pressed.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { alias: 'dfTooltipDisabled', transform: booleanAttribute });

  /**
   * Delay in milliseconds before showing on hover or keyboard focus.
   * @defaultValue `200`
   * @since 23.0
   */
  readonly openDelay = input(200, { alias: 'dfTooltipOpenDelay', transform: numberAttribute });

  /**
   * Delay in milliseconds before hiding on pointer exit. Escape and focus loss skip this delay.
   * @defaultValue `200`
   * @since 23.0
   */
  readonly closeDelay = input(200, { alias: 'dfTooltipCloseDelay', transform: numberAttribute });

  /**
   * Whether showing or hiding the tooltip should be animated.
   *
   * @defaultValue `true`
   */
  readonly animated = input(true, { alias: 'dfTooltipAnimated', transform: booleanAttribute });

  constructor() {
    super(callWidgetFactory(createTooltip));
    useDirectiveForHost(this.directives.referenceDirective);

    const applicationRef = inject(ApplicationRef);
    const document = inject(DOCUMENT);
    const elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
    const elementInjector = inject(Injector);
    const environmentInjector = inject(EnvironmentInjector);
    effect((onCleanup) => {
      if (!this.state.hidden()) {
        untracked(() => {
          const container = resolveOverlayContainer(elementRef.nativeElement, document.body);
          const hostElement = container.appendChild(document.createElement('df-tooltip-window'));
          const tooltipWindow = createComponent(DfTooltipWindow, {
            hostElement,
            elementInjector,
            environmentInjector
          });
          useDirectiveForElement(hostElement, this.directives.floatingDirective, tooltipWindow.injector);
          tooltipWindow.setInput('widget', this._agnosWidget);
          applicationRef.attachView(tooltipWindow.hostView);
          tooltipWindow.changeDetectorRef.detectChanges();
          onCleanup(() => {
            applicationRef.detachView(tooltipWindow.hostView);
            tooltipWindow.destroy();
            hostElement.remove();
          });
        });
      }
    });
  }
}
