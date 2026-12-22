import { Component, computed, inject, effect, ElementRef, signal, viewChild } from '@angular/core';
import {
  A2uiRendererService,
  AccessibilityTargetDirective,
  CatalogComponent,
  ValidationErrorsDirective
} from '@a2ui/angular';
import { ChoicePickerApi } from '@a2ui/web_core/catalogs/basic/v1';
import { DynamicBooleanSchema } from '@a2ui/web_core/v1_0';
import type { ComponentApi } from '@a2ui/web_core';
import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { DfCheckbox, DfCheckboxGroup } from '@design-factory/angular/checkbox';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';
import { DfMultiSelect, DfSelect, type DfSelectEntry } from '@design-factory/angular/select';
import { accessibilityText, hasRequiredCheck, uniqueInstanceId } from './df-accessibility-props';

/** Above this number of options the picker renders a select (radio group and checkboxes for 2 to 7). */
const MAX_INLINE_OPTIONS = 7;

interface ChoiceOption {
  label: string;
  value: string;
  disabled: boolean;
}

/**
 * Design Factory extension of the A2UI ChoicePicker (1.0) Api.
 *
 * Additive and backward-compatible: it keeps the upstream `ChoicePicker` name and schema and
 * layers the disabled support the Design Factory radio and checkbox components expose but the
 * upstream schema never did — a group-level `disabled` and a per-option `disabled`. Both are
 * optional dynamic booleans so agents can bind them to surface data; the option array element
 * stays strict, so an unknown option key is still rejected. Omitting them leaves the component
 * behaving exactly as before.
 */
const DfChoicePickerApiDefinition = {
  ...ChoicePickerApi,
  schema: ChoicePickerApi.schema.extend({
    disabled: DynamicBooleanSchema.optional(),
    options: ChoicePickerApi.schema.shape.options.element.extend({ disabled: DynamicBooleanSchema.optional() }).array()
  })
};

// Cast to the portable public `ComponentApi` (see `DfCheckBoxApi`) to avoid TS2883.
export const DfChoicePickerApi = DfChoicePickerApiDefinition as unknown as ComponentApi;

/**
 * Design Factory renderer for the A2UI ChoicePicker (1.0).
 *
 * Delegates to real DF components for the default `checkbox` displayStyle: a
 * `mutuallyExclusive` picker renders a `df-radio-group`/`df-radio` set from
 * `@design-factory/angular/radio` (single select), and a `multipleSelection` picker
 * renders one `df-checkbox` per option from `@design-factory/angular/checkbox`
 * (DF radio groups are single-select only, so checkboxes are the faithful multi-select
 * primitive). The `chips` displayStyle keeps a group of DF toggle buttons, all outline (primary when
 * selected, neutral otherwise) so that no solid button competes with the page's main action. A2UI `value` is always a `string[]`; single-select writes a
 * one-element array so the contract is preserved across variants.
 *
 * The nested `df-radio-group` has its own `role="radiogroup"`: it is named by `@accessibility.label` when
 * supplied, otherwise by the visible legend through `aria-labelledby`.
 *
 * With `filterable: true` a `dfInput` text field above the options hides the options whose label does not
 * contain the typed text (case-insensitive), like the upstream renderer.
 *
 * The DF-specific group `disabled` and per-option `disabled` props (see
 * {@link DfChoicePickerApi}) disable the whole group or an individual option respectively.
 */
@Component({
  selector: 'df-a2ui-choice-picker',
  imports: [
    AccessibilityTargetDirective,
    ValidationErrorsDirective,
    DfCheckbox,
    DfCheckboxGroup,
    DfError,
    DfFormField,
    DfInput,
    DfLabel,
    DfMultiSelect,
    DfRadio,
    DfRadioGroup,
    DfSelect
  ],
  template: `
    <div [style.flex]="weight()">
      @if (filterable()) {
        <input
          dfInput
          type="text"
          class="mb-2"
          [placeholder]="filterPlaceholder"
          [attr.aria-label]="filterLabel"
          [value]="filter()"
          (input)="filter.set($any($event.target).value)"
        />
      }
      @if (displayStyle() === 'chips') {
        <div role="group" a2uiAccessibilityTarget [attr.aria-labelledby]="label() ? legendId : null">
          @if (label()) {
            <div class="form-label" [id]="legendId">{{ label() }}</div>
          }
          <div class="d-flex flex-wrap gap-2">
            @for (option of visibleOptions(); track option.value) {
              <button
                type="button"
                class="btn btn-sm"
                [class.btn-outline-primary]="isSelected(option.value)"
                [class.btn-outline-neutral]="!isSelected(option.value)"
                [disabled]="disabled() || option.disabled"
                [attr.aria-pressed]="isSelected(option.value)"
                (click)="toggleChip(option.value)"
              >
                {{ option.label }}
              </button>
            }
          </div>
          @for (msg of errors(); track msg) {
            <div class="text-danger small" a2uiValidationErrors>{{ msg }}</div>
          }
        </div>
      } @else if (useSelect() && isMultiple()) {
        <!-- One df-form-field per control: its required control query must not sit behind control flow (NG0951 on hydration). -->
        <df-form-field>
          @if (label()) {
            <df-label>{{ label() }}</df-label>
          }
          <df-multi-select
            [options]="selectEntries()"
            [value]="selectedValue()"
            [disabled]="disabled()"
            [required]="required()"
            [aria-label]="a11y().label"
            [aria-describedby]="a11y().description ? descriptionId : undefined"
            (valueChange)="setValues($event)"
          />
          @for (msg of errors(); track msg) {
            <df-error>{{ msg }}</df-error>
          }
        </df-form-field>
      } @else if (useSelect()) {
        <df-form-field>
          @if (label()) {
            <df-label>{{ label() }}</df-label>
          }
          <df-select
            [options]="selectEntries()"
            [value]="singleValue() ?? null"
            [disabled]="disabled()"
            [required]="required()"
            [aria-label]="a11y().label"
            [aria-describedby]="a11y().description ? descriptionId : undefined"
            (valueChange)="selectSingle($event ?? undefined)"
          />
          @for (msg of errors(); track msg) {
            <df-error>{{ msg }}</df-error>
          }
        </df-form-field>
      } @else if (isMultiple()) {
        <df-form-field>
          @if (label()) {
            <df-label>{{ label() }}</df-label>
          }
          <df-checkbox-group a2uiAccessibilityTarget #checkboxGroup [disabled]="disabled()" [required]="required()">
            @for (option of visibleOptions(); track option.value) {
              <df-checkbox
                [checked]="isSelected(option.value)"
                [disabled]="disabled() || option.disabled"
                (checkedChange)="setOption(option.value, $event)"
              >
                {{ option.label }}
              </df-checkbox>
            }
          </df-checkbox-group>
          @for (msg of errors(); track msg) {
            <df-error>{{ msg }}</df-error>
          }
        </df-form-field>
      } @else {
        <df-form-field>
          @if (label()) {
            <df-label>{{ label() }}</df-label>
          }
          <df-radio-group
            a2uiAccessibilityTarget
            #radioGroup
            [value]="singleValue()"
            [disabled]="disabled()"
            [required]="required()"
            (valueChange)="selectSingle($event)"
          >
            @for (option of visibleOptions(); track option.value) {
              <df-radio [value]="option.value" [disabled]="option.disabled">{{ option.label }}</df-radio>
            }
          </df-radio-group>
          @for (msg of errors(); track msg) {
            <df-error>{{ msg }}</df-error>
          }
        </df-form-field>
      }
      @if (useSelect() && a11y().description) {
        <span class="visually-hidden" [id]="descriptionId">{{ a11y().description }}</span>
      }
    </div>
  `
})
export class DfChoicePickerComponent extends CatalogComponent<typeof DfChoicePickerApi> {
  // Unique per rendered instance: a List template renders the same component id once per row.
  // Unique per rendered instance: a List template renders the same component id once per row.
  private readonly instanceId = uniqueInstanceId('df-a2ui-choice-picker');
  readonly legendId = `${this.instanceId}-legend`;
  readonly descriptionId = `${this.instanceId}-description`;
  readonly a11y = computed(() => accessibilityText(this.props()));
  private readonly radioGroup = viewChild<DfRadioGroup, ElementRef<HTMLElement>>('radioGroup', { read: ElementRef });
  private readonly checkboxGroup = viewChild<DfCheckboxGroup, ElementRef<HTMLElement>>('checkboxGroup', {
    read: ElementRef
  });

  constructor() {
    super();
    // The group is named by its df-label (aria-labelledby, set by the DF group); an explicit
    // @accessibility.label must win over it, so the labelledby is dropped and the label set on the group itself.
    effect(() => {
      const el = (this.radioGroup() ?? this.checkboxGroup())?.nativeElement;
      const label = this.a11y().label;
      if (!el) return;
      if (label) {
        el.setAttribute('aria-label', label);
        el.removeAttribute('aria-labelledby');
      } else {
        el.removeAttribute('aria-label');
      }
    });
  }

  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);
  readonly label = computed(() => {
    const v = this.props()['label']?.value();
    return typeof v === 'string' ? v : '';
  });
  readonly options = computed<ChoiceOption[]>(() => {
    const raw = this.props()['options']?.value() ?? [];
    return (raw as { label: unknown; value: string; disabled?: unknown }[]).map((o) => ({
      label: typeof o.label === 'string' ? o.label : '',
      value: o.value,
      disabled: o.disabled === true
    }));
  });
  protected readonly filterPlaceholder = $localize`:@@df.a2ui.choicePicker.filterPlaceholder:Filter options...`;
  protected readonly filterLabel = $localize`:@@df.a2ui.choicePicker.filterLabel:Filter options`;
  readonly filterable = computed(() => this.props()['filterable']?.value() === true);
  /** Text typed in the filter field; options whose label does not contain it (case-insensitive) are hidden. */
  readonly filter = signal('');
  readonly visibleOptions = computed(() => {
    const term = this.filter().toLowerCase();
    return this.filterable() && term
      ? this.options().filter((o) => o.label.toLowerCase().includes(term))
      : this.options();
  });
  readonly variant = computed(() => this.props()['variant']?.value() ?? 'mutuallyExclusive');
  readonly displayStyle = computed(() => this.props()['displayStyle']?.value() ?? 'checkbox');
  readonly disabled = computed(() => this.props()['disabled']?.value() === true);
  private readonly renderer = inject(A2uiRendererService);
  readonly required = computed(() => {
    this.props();
    return hasRequiredCheck(this.renderer, this.surfaceId(), this.componentId());
  });
  readonly errors = computed<string[]>(() =>
    this.props()['isValid']?.value() === false ? (this.props()['validationErrors']?.value() ?? []) : []
  );
  readonly useSelect = computed(() => this.displayStyle() !== 'chips' && this.options().length > MAX_INLINE_OPTIONS);
  readonly selectEntries = computed<DfSelectEntry<string>[]>(() =>
    this.visibleOptions().map((o) => ({ value: o.value, label: o.label, disabled: o.disabled }))
  );
  readonly selectedValue = computed<string[]>(() => {
    const v = this.props()['value']?.value();
    return Array.isArray(v) ? v : [];
  });

  readonly isMultiple = computed(() => this.variant() === 'multipleSelection');
  // Single-select surfaces the first selected value for df-radio-group's scalar value model.
  readonly singleValue = computed<string | undefined>(() => this.selectedValue()[0]);

  isSelected(value: string): boolean {
    return this.selectedValue().includes(value);
  }

  selectSingle(value: string | undefined): void {
    this.props()['value']?.onUpdate(value === undefined ? [] : [value]);
  }

  setValues(values: string[]): void {
    this.props()['value']?.onUpdate(values);
  }

  setOption(value: string, active: boolean): void {
    this.updateValue(value, active);
  }

  toggleChip(value: string): void {
    this.updateValue(value, !this.isSelected(value));
  }

  private updateValue(value: string, active: boolean): void {
    const current = this.selectedValue();
    if (this.isMultiple()) {
      let next = [...current];
      if (active) {
        if (!next.includes(value)) next.push(value);
      } else {
        next = next.filter((v) => v !== value);
      }
      this.props()['value']?.onUpdate(next);
    } else if (active) {
      this.props()['value']?.onUpdate([value]);
    }
  }
}
