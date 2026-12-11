import {
  booleanAttribute,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  numberAttribute,
  output,
  viewChildren,
  Component,
  ViewEncapsulation
} from '@angular/core';
import {
  type AngularWidget,
  booleanUndefinedAttribute,
  numberUndefinedAttribute,
  useDirectiveForHost,
  useComponentStyles
} from '@design-factory/angular/internals';
import { DfSizeableFormFieldControl } from '@design-factory/angular/form-field';
import type { SliderWidget } from '@design-factory/core/components/slider';

/**
 * Shared styles for the slider component.
 *
 * @internal
 */
@Component({
  selector: 'df-slider-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/slider';",
  template: ''
})
class DfSliderStyles {}

/**
 * Hook to apply the shared slider styles to a component.
 *
 * @internal
 */
function useDfSliderStyles(): void {
  useComponentStyles(DfSliderStyles);
}

/**
 * import type { AngularState } from '@design-factory/angular/internals';
 * import type { DfLabel } from '@design-factory/angular/form-field';
 * import type { DfSlider } from './slider';
 */

/**
 * Default translations shared by every slider variant.
 *
 * @internal
 */
export const DF_SLIDER_I18N_DEFAULTS = {
  ariaLabel: () => $localize`:@@df.slider.label:Value`
};

/**
 * Coerces bounds supplied by templates or Signal Forms.
 *
 * Signal Forms forwards `min` and `max` validator metadata to inputs with the same names. Range fields provide array
 * metadata, but slider bounds must be finite numbers. Returning `undefined` for absent or invalid metadata lets the
 * core widget restore its default bound.
 */
const sliderBoundAttribute = (value: unknown): number | undefined => {
  const bound = numberUndefinedAttribute(value);
  return typeof bound === 'number' && Number.isFinite(bound) ? bound : undefined;
};

/**
 * Shared implementation for single-value and range sliders.
 *
 * @internal
 */
@Directive()
export abstract class DfSliderBase extends DfSizeableFormFieldControl {
  private updateTimeout?: ReturnType<typeof setTimeout>;

  /** Emitted when focus leaves a slider handle. Angular forms use it to mark the control as touched. */
  readonly touch = output<void>();

  /**
   * Minimum value that can be assigned to the slider.
   *
   * @defaultValue `0`
   */
  readonly min = input<number | undefined>(0, { transform: sliderBoundAttribute });

  /**
   * Maximum value that can be assigned to the slider.
   *
   * @defaultValue `100`
   */
  readonly max = input<number | undefined>(100, { transform: sliderBoundAttribute });

  /**
   * Unit value between slider steps.
   *
   * @defaultValue `1`
   */
  readonly stepSize = input(1, { transform: numberAttribute });

  /**
   * Increment applied by the PageUp and PageDown keys.
   * If set to `0`, the keys move the slider by 10% of (max - min).
   *
   * @defaultValue `0`
   */
  readonly pageStepSize = input(0, { transform: numberAttribute });

  /**
   * If `true`, slider value cannot be changed but the slider is still focusable.
   *
   * @defaultValue `false`
   */
  readonly readonly = input(false, { transform: booleanAttribute });

  /**
   * If `true`, slider value cannot be changed and the slider cannot be focused.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });

  /**
   * If `true`, the slider is vertically positioned; otherwise it is horizontal.
   *
   * @defaultValue `false`
   */
  readonly vertical = input(false, { transform: booleanAttribute });

  /**
   * If set, overrides the auto-detected RTL direction.
   * When not set, RTL is auto-detected from the element's computed CSS direction.
   */
  readonly rtl = input(undefined, { transform: booleanUndefinedAttribute });

  /**
   * If `true`, visually flips the slider direction (both horizontal and vertical).
   *
   * @defaultValue `false`
   */
  readonly flip = input(false, { transform: booleanAttribute });

  /**
   * If `true`, the value labels are displayed on the slider.
   *
   * @defaultValue `true`
   */
  readonly showValueLabels = input(true, { transform: booleanAttribute });

  /**
   * If `true`, the min and max labels are displayed on the slider.
   *
   * @defaultValue `true`
   */
  readonly showMinMaxLabels = input(true, { transform: booleanAttribute });

  /**
   * If `true`, the ticks are displayed on the slider.
   *
   * @defaultValue `false`
   */
  readonly showTicks = input(false, { transform: booleanAttribute });

  /**
   * Unit value between the ticks.
   * If set to `0`, the {@link stepSize} is used to space the ticks.
   *
   * @defaultValue `0`
   */
  readonly tickInterval = input(0, { transform: numberAttribute });

  /**
   * If `true`, the tick values are displayed on the slider.
   *
   * @defaultValue `true`
   */
  readonly showTickValues = input(true, { transform: booleanAttribute });

  /**
   * Returns the value for the `aria-label` attribute of each slider handle.
   *
   * @param sortedIndex - Index of the handle in the sorted list.
   */
  readonly ariaLabel = input<(sortedIndex: number) => string>();

  /**
   * Returns the value for the `aria-valuetext` attribute of each slider handle.
   *
   * @param value - Current value of the handle.
   * @param sortedIndex - Index of the handle in the sorted list.
   */
  readonly ariaValueText = input<(value: number, sortedIndex: number) => string>();

  /** The core widget, created by each variant so its value events can target the right model. */
  protected readonly widget: AngularWidget<SliderWidget>;

  /** Access to the core widget state. */
  protected get state(): AngularWidget<SliderWidget>['state'] {
    return this.widget.state;
  }

  /** Access to the core widget directives. */
  protected get directives(): AngularWidget<SliderWidget>['directives'] {
    return this.widget.directives;
  }

  /**
   * Handle elements in sorted (rendered) order, the same order as {@link AngularState.sortedHandles}.
   */
  private readonly handleElements = viewChildren<ElementRef<HTMLSpanElement>>('handle');

  /**
   * Moves focus to the first handle, the one with the lowest value. Does nothing if the slider is disabled.
   */
  focus(options?: FocusOptions): void {
    if (this.disabled()) {
      return;
    }
    this.handleElements()[0]?.nativeElement.focus(options);
  }

  /**
   * Returns the value for the `aria-labelledby` attribute of a handle at the given sorted index.
   *
   * A single slider's one handle uses its own {@link DfSlider.ariaLabelledBy}, defaulting to an associated
   * {@link DfLabel} or parent {@link DfFormField} label. A range slider's handles have no such fallback: the
   * WAI-ARIA multi-thumb slider pattern names each handle individually (e.g. "Minimum price", "Maximum price"),
   * so one shared label id would give every handle the same, ambiguous name.
   *
   * @internal
   */
  protected abstract handleAriaLabelledBy(sortedIndex: number): string | undefined;

  // The core widget is created by each variant, not resolved through DI, so it can only be passed by value.
  // eslint-disable-next-line @angular-eslint/prefer-inject
  protected constructor(widget: AngularWidget<SliderWidget>) {
    super();
    this.widget = widget;
    useDirectiveForHost(this.directives.containerDirective);
    inject(DestroyRef).onDestroy(() => clearTimeout(this.updateTimeout));

    // Every core prop is patched here because this component does not inherit the automatic
    effect(() => {
      this.widget.patch({
        min: this.min(),
        max: this.max(),
        stepSize: this.stepSize(),
        pageStepSize: this.pageStepSize(),
        readonly: this.readonly(),
        disabled: this.disabled(),
        vertical: this.vertical(),
        rtl: this.rtl(),
        flip: this.flip(),
        showValueLabels: this.showValueLabels(),
        showMinMaxLabels: this.showMinMaxLabels(),
        showTicks: this.showTicks(),
        // The core rejects an explicit `0` (its range is strict) even though its own default is `0`,
        // so leave it unset and let the core default apply.
        tickInterval: this.tickInterval() || undefined,
        showTickValues: this.showTickValues(),
        ariaLabel: this.ariaLabel(),
        ariaLabelledBy: (sortedIndex: number) => this.handleAriaLabelledBy(sortedIndex) ?? '',
        ariaValueText: this.ariaValueText()
      });
    });
    useDfSliderStyles();
  }

  /**
   * Key handler that restores focus after the keystrokes that move a handle.
   */
  onKeyDown(event: KeyboardEvent): void {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowLeft':
      case 'Home':
      case 'ArrowUp':
      case 'ArrowRight':
      case 'End':
      case 'PageUp':
      case 'PageDown':
        clearTimeout(this.updateTimeout);
        this.updateTimeout = setTimeout(() => {
          (event.target as HTMLElement)?.focus();
        });
        break;
      default:
        break;
    }
  }
}
