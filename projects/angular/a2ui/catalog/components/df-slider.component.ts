import { Component, computed, viewChild } from '@angular/core';
import { AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
import { SliderApi } from '@a2ui/web_core/catalogs/basic/v1';
import { DynamicBooleanSchema, DynamicStringSchema } from '@a2ui/web_core/v1_0';
import type { ComponentApi } from '@a2ui/web_core';
import { DfSlider } from '@design-factory/angular/slider';
import { createSlider } from '@design-factory/core/components/slider';
import { accessibilityText, uniqueInstanceId } from './df-accessibility-props';

/**
 * Design Factory extension of the A2UI Slider (1.0) Api.
 *
 * Additive and backward-compatible: it keeps the upstream `Slider` name and schema and layers three optional props
 * that the Design Factory `df-slider` supports: `valueText` (the text assistive technology announces for the
 * value, `{value}` standing for the number, e.g. `{value}%`), and the dynamic booleans `disabled` and `readonly`.
 * Omitting them leaves the component behaving exactly as before.
 */
const DfSliderApiDefinition = {
  ...SliderApi,
  schema: SliderApi.schema.extend({
    valueText: DynamicStringSchema.optional(),
    disabled: DynamicBooleanSchema.optional(),
    readonly: DynamicBooleanSchema.optional()
  })
};

// Cast to the portable public `ComponentApi` (see `DfCheckBoxApi`) to avoid TS2883.
export const DfSliderApi = DfSliderApiDefinition as unknown as ComponentApi;

/** Number of decimal places of a number, capped to keep the step finite for values such as 1/3. */
function decimals(value: number): number {
  const [mantissa, exponent = '0'] = String(value).split('e');
  return Math.min(10, Math.max(0, (mantissa.split('.')[1]?.length ?? 0) - Number(exponent)));
}

/** Keys df-slider moves the handle with. */
const SLIDER_KEYS = new Set(['ArrowDown', 'ArrowLeft', 'ArrowUp', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown']);

/**
 * Design Factory renderer for the A2UI Slider (1.0). Renders a df-slider component
 * preceded by an optional label. Value updates are propagated back to the A2UI surface
 * via the bound property's onUpdate callback.
 *
 * Since DF 22.1, df-slider is single-value (scalar number). The A2UI Slider's value
 * property is also a scalar, so the mapping is direct (no array wrapping needed).
 *
 * Layout: the universal Angular host is `display: contents`, so the label and the control are wrapped in one
 * flex column container that carries `weight`; inside a Row the pair stays one flex item.
 *
 * Only user moves are written back: df-slider has no output telling a user move from the normalization (snapping,
 * clamping) of an incoming value, so the host listens to the user's pointer, touch and slider-key input and writes back
 * only while that input is active. Normalization of an incoming value never touches the data model. Because a server
 * update can arrive during a drag or the release window (e.g. 150 with max 100), a value equal to what df-slider makes of
 * the latest incoming value (`normalizedIncoming`, computed by the core slider widget df-slider uses) is not written back
 * either.
 *
 * The optional `valueText` (see {@link DfSliderApi}) becomes df-slider's `ariaValueText`, and the optional
 * `disabled` / `readonly` props map onto the matching df-slider inputs.
 *
 * Clicking the visible label focuses the slider handle (`DfSlider.focus()`).
 *
 * Accessibility: the focusable element is the slider handle inside df-slider, so A2UI cannot
 * name it directly. `@accessibility.label` is forwarded through [ariaLabel] (and wins over the visible
 * label for the handle's name); otherwise the visible label carries a generated id passed via
 * [ariaLabelledBy]. `@accessibility.description` is forwarded through [aria-describedby] to a
 * visually hidden element. Ids are unique per rendered instance, since a List template renders the
 * same component id once per row. Validation failure is not surfaced by
 * disabling the control (that would trap the user); isValid is left to future validation
 * feedback rather than a disabled lockout.
 */
@Component({
  selector: 'df-a2ui-slider',
  host: {
    '(keydown)': 'onKeydown($event)',
    '(pointerdown)': 'startInteraction()',
    '(touchstart)': 'startInteraction()',
    // Released anywhere: a drag may end outside the slider.
    '(document:pointerup)': 'endInteraction()',
    '(document:pointercancel)': 'endInteraction()',
    '(document:touchend)': 'endInteraction()',
    '(document:touchcancel)': 'endInteraction()'
  },
  imports: [AccessibilityTargetDirective, DfSlider],
  template: `
    <div class="d-flex flex-column" [style.flex]="weight()">
      @if (label()) {
        <label [id]="labelId()" (click)="slider()?.focus()">{{ label() }}</label>
      }
      <df-slider
        a2uiAccessibilityTarget
        [id]="sliderId()"
        [ariaLabelledBy]="label() && !a11y().label ? labelId() : undefined"
        [ariaLabel]="ariaLabelFn()"
        [aria-describedby]="a11y().description ? descriptionId : undefined"
        [min]="min()"
        [max]="max()"
        [stepSize]="stepSize()"
        [disabled]="disabled()"
        [readonly]="readonly()"
        [ariaValueText]="ariaValueTextFn()"
        [value]="value()"
        (valueChange)="handleValueChange($event)"
      />
      @if (a11y().description) {
        <span class="visually-hidden" [id]="descriptionId">{{ a11y().description }}</span>
      }
    </div>
  `
})
export class DfSliderComponent extends CatalogComponent<typeof DfSliderApi> {
  private readonly uid = uniqueInstanceId('df-a2ui-slider');
  // True while the user is moving the slider (key press, or pointer / touch held down).
  private userInteracting = false;

  private releaseTimer?: ReturnType<typeof setTimeout>;

  // df-slider moves its value from its own key and pointer handlers, then emits valueChange from an effect, i.e. a
  // little after the event: the flag is released after a short grace period.
  // shortcut: a fixed 100 ms grace period, replace it if df-slider gets an output for user moves.
  protected startInteraction(): void {
    clearTimeout(this.releaseTimer);
    this.userInteracting = true;
  }

  protected endInteraction(): void {
    if (this.userInteracting) {
      clearTimeout(this.releaseTimer);
      this.releaseTimer = setTimeout(() => (this.userInteracting = false), 100);
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (SLIDER_KEYS.has(event.key)) {
      this.startInteraction();
      this.endInteraction();
    }
  }

  // df-slider's host is not labelable, so a `for` label would do nothing: label clicks are forwarded to the handle.
  readonly slider = viewChild(DfSlider);
  readonly sliderId = computed(() => this.uid);
  readonly labelId = computed(() => `${this.uid}-label`);
  readonly descriptionId = `${this.uid}-description`;

  readonly a11y = computed(() => accessibilityText(this.props()));
  readonly ariaLabelFn = computed(() => {
    const label = this.a11y().label;
    return label ? () => label : undefined;
  });

  readonly label = computed(() => {
    const raw = this.props()['label']?.value();
    return typeof raw === 'string' ? raw : undefined;
  });

  readonly min = computed(() => this.props()['min']?.value() ?? 0);
  readonly max = computed(() => this.props()['max']?.value() ?? 100);

  // `steps` is a number of discrete divisions; df-slider takes the unit between two steps. Without `steps` the
  // slider is continuous: df-slider always snaps to a step, so use a power of ten 1000x finer than the range, and
  // never coarser than the incoming value's own decimals so that value is not rounded
  // (shortcut: continuous means a resolution of range/1000 to range/10000 or the value's precision, switch if
  // df-slider gets a continuous mode).
  readonly stepSize = computed(() => {
    const steps = this.props()['steps']?.value();
    const range = this.max() - this.min();
    if (typeof steps === 'number' && steps > 0) {
      return range / steps;
    }
    const base = range > 0 ? Math.pow(10, Math.floor(Math.log10(range)) - 3) : 1;
    return Math.min(base, Math.pow(10, -decimals(this.value())));
  });

  readonly weight = computed(() => this.props()['weight']?.value() ?? null);
  readonly disabled = computed(() => this.props()['disabled']?.value() === true);
  readonly readonly = computed(() => this.props()['readonly']?.value() === true);

  // `valueText` is a template where `{value}` stands for the number df-slider announces (aria-valuetext).
  readonly ariaValueTextFn = computed(() => {
    const template = this.props()['valueText']?.value();
    return typeof template === 'string' && template
      ? (value: number) => template.replaceAll('{value}', String(value))
      : undefined;
  });

  readonly value = computed(() => {
    const v = this.props()['value']?.value();
    return typeof v === 'number' ? v : this.min();
  });

  // The latest incoming value as df-slider clamps and snaps it, computed by the same core widget df-slider uses.
  private readonly normalizedIncoming = computed(
    () =>
      createSlider({
        props: { min: this.min(), max: this.max(), stepSize: this.stepSize(), values: [this.value()] }
      }).state$().values[0]
  );

  handleValueChange(newValue: number): void {
    if (!this.userInteracting || newValue === this.normalizedIncoming()) {
      return;
    }
    this.props()['value']?.onUpdate(newValue);
  }
}
