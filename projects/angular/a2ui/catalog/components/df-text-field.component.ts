import { Component, computed, inject, signal } from '@angular/core';
import { A2uiRendererService, AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
import { TextFieldApi } from '@a2ui/web_core/catalogs/basic/v1';
import { DynamicStringSchema } from '@a2ui/web_core/v1_0';
import type { ComponentApi } from '@a2ui/web_core';
import { DfFormField, DfHint, DfLabel, DfError } from '@design-factory/angular/form-field';
import { DfIconButton } from '@design-factory/angular/button';
import { DfInput, DfInputGroup, DfTextArea } from '@design-factory/angular/input';
import { hasRequiredCheck } from './df-accessibility-props';

/**
 * Design Factory extension of the A2UI TextField (1.0) Api.
 *
 * Additive and backward-compatible: it keeps the upstream `TextField` name and schema and layers one optional
 * dynamic-string prop, `helpText`, that the Design Factory form field shows as a hint under the control.
 * Omitting it leaves the component behaving exactly as before.
 */
const DfTextFieldApiDefinition = {
  ...TextFieldApi,
  schema: TextFieldApi.schema.extend({ helpText: DynamicStringSchema.optional() })
};

// Cast to the portable public `ComponentApi` (see `DfCheckBoxApi`) to avoid TS2883.
export const DfTextFieldApi = DfTextFieldApiDefinition as unknown as ComponentApi;

/**
 * Design Factory renderer for the A2UI TextField (1.0). Renders a df-form-field shell
 * containing a df-label and an input[dfInput]. Validation errors from the A2UI surface
 * are shown via df-error when isValid is false. A `required` check (`@checks`) shows the
 * mandatory indicator of the label, and the optional `helpText` is shown as a df-hint.
 *
 * The obscured variant wraps the input in a df-input-group with a password visibility toggle button.
 *
 * The longText variant renders a textarea[dfTextArea] so users can enter line breaks, like the
 * upstream renderer.
 */
@Component({
  selector: 'df-a2ui-text-field',
  imports: [
    AccessibilityTargetDirective,
    DfFormField,
    DfLabel,
    DfIconButton,
    DfInput,
    DfInputGroup,
    DfTextArea,
    DfError,
    DfHint
  ],
  template: `
    <df-form-field [style.flex]="weight()">
      @if (label()) {
        <df-label>{{ label() }}</df-label>
      }
      @if (variant() === 'longText') {
        <textarea
          dfTextArea
          [value]="value()"
          [class.df-textarea-invalid]="invalid()"
          [placeholder]="placeholder()"
          [required]="required()"
          a2uiAccessibilityTarget
          (input)="handleInput($event)"
        ></textarea>
      } @else if (variant() === 'obscured') {
        <df-input-group>
          <input
            dfInput
            [type]="showPassword() ? 'text' : 'password'"
            autocomplete="current-password"
            [value]="value()"
            [class.df-input-invalid]="invalid()"
            [placeholder]="placeholder()"
            [required]="required()"
            a2uiAccessibilityTarget
            (input)="handleInput($event)"
          />
          <button
            dfIconButton
            type="button"
            variant="neutral"
            appearance="text"
            [class.fa-eye]="!showPassword()"
            [class.fa-eye-slash]="showPassword()"
            [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
            (click)="$event.stopPropagation(); showPassword.set(!showPassword())"
          ></button>
        </df-input-group>
      } @else {
        <input
          dfInput
          [type]="inputType()"
          [value]="value()"
          [class.df-input-invalid]="invalid()"
          [placeholder]="placeholder()"
          [required]="required()"
          a2uiAccessibilityTarget
          (input)="handleInput($event)"
        />
      }
      @if (helpText()) {
        <df-hint>{{ helpText() }}</df-hint>
      }
      @if (invalid()) {
        @for (msg of validationErrors(); track msg) {
          <df-error>{{ msg }}</df-error>
        }
      }
    </df-form-field>
  `
})
export class DfTextFieldComponent extends CatalogComponent<typeof DfTextFieldApi> {
  readonly label = computed(() => this.props()['label']?.value() ?? '');
  readonly helpText = computed(() => (this.props()['helpText']?.value() as string | undefined) ?? '');
  private readonly renderer = inject(A2uiRendererService);
  readonly required = computed(() => {
    this.props();
    return hasRequiredCheck(this.renderer, this.surfaceId(), this.componentId());
  });
  readonly weight = computed(() => this.props()['weight']?.value() ?? null);
  readonly placeholder = computed(() => (this.props()['placeholder']?.value() as string | undefined) ?? '');
  readonly value = computed(() => this.props()['value']?.value() ?? '');
  readonly variant = computed(() => this.props()['variant']?.value() ?? 'shortText');
  readonly invalid = computed(() => this.props()['isValid']?.value() === false);
  readonly validationErrors = computed(() => this.props()['validationErrors']?.value() ?? []);

  readonly showPassword = signal(false);

  readonly inputType = computed(() => {
    switch (this.variant()) {
      case 'number':
        return 'number';
      default:
        return 'text';
    }
  });

  handleInput(event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    this.props()['value']?.onUpdate(value);
  }
}
