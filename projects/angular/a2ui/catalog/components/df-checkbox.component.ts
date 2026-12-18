import { Component, computed, inject } from '@angular/core';
import { A2uiRendererService, AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
import { CheckBoxApi } from '@a2ui/web_core/catalogs/basic/v1';
import { DynamicBooleanSchema } from '@a2ui/web_core/v1_0';
import type { ComponentApi } from '@a2ui/web_core';
import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfError, DfFormField } from '@design-factory/angular/form-field';
import { accessibilityText, hasRequiredCheck, uniqueInstanceId } from './df-accessibility-props';

/**
 * Design Factory extension of the A2UI CheckBox (1.0) Api.
 *
 * Additive and backward-compatible: it keeps the upstream `CheckBox` name and schema and
 * layers two optional dynamic-boolean props that the Design Factory `df-checkbox` component
 * supports but the upstream schema never exposed — `disabled` and `indeterminate`. Declaring
 * them as dynamic values (not plain booleans) lets agents bind them to surface data, and lets
 * the A2UI binder wire them reactively, exactly as it does for `value`. Omitting them leaves
 * the component behaving exactly as before.
 */
const DfCheckBoxApiDefinition = {
  ...CheckBoxApi,
  schema: CheckBoxApi.schema.extend({
    disabled: DynamicBooleanSchema.optional(),
    indeterminate: DynamicBooleanSchema.optional()
  })
};

// Cast to the portable public `ComponentApi` so the emitted `.d.ts` does not need to name the
// internal Zod generics from `@a2ui/web_core/node_modules/zod` (TS2883), exactly as the Card
// override does. The renderer reads props by string key, so the cast loses no runtime shape.
export const DfCheckBoxApi = DfCheckBoxApiDefinition as unknown as ComponentApi;

/**
 * Design Factory renderer for the A2UI CheckBox (1.0). Delegates to the DF
 * `df-checkbox` component from `@design-factory/angular/checkbox`, mapping the A2UI
 * `value` prop to the two-way `checked` model and rendering the A2UI `label` as the
 * checkbox's projected content inside a `df-form-field`, like the Design Factory checkbox guidelines require.
 * A `required` check (`@checks`) shows the DF mandatory indicator and the messages of failed checks are
 * shown through `df-error`. The DF component owns its own native input, label
 * association and accent styling, so no Bootstrap `form-check` markup is needed.
 *
 * `@accessibility.label` and `description` are forwarded to the native input through the
 * `aria-label` / `aria-describedby` inputs of `df-checkbox` (A2UI would otherwise write them on the
 * `df-checkbox` element, which is not the focused control); the description is rendered in a
 * visually hidden element.
 *
 * The DF-specific `disabled` and `indeterminate` props (see {@link DfCheckBoxApi}) map onto
 * the matching `df-checkbox` inputs when present.
 */
@Component({
  selector: 'df-a2ui-checkbox',
  imports: [AccessibilityTargetDirective, DfCheckbox, DfError, DfFormField],
  template: `<div [style.flex]="weight()">
    <df-form-field>
      <df-checkbox
        a2uiAccessibilityTarget
        [checked]="value()"
        [disabled]="disabled()"
        [indeterminate]="indeterminate()"
        [required]="required()"
        [aria-label]="a11y().label ?? null"
        [aria-describedby]="a11y().description ? descriptionId : undefined"
        (checkedChange)="handleChange($event)"
        >{{ label() }}</df-checkbox
      >
      @if (invalid()) {
        @for (msg of validationErrors(); track msg) {
          <df-error>{{ msg }}</df-error>
        }
      }
    </df-form-field>
    @if (a11y().description) {
      <span class="visually-hidden" [id]="descriptionId">{{ a11y().description }}</span>
    }
  </div>`
})
export class DfCheckBoxComponent extends CatalogComponent<typeof DfCheckBoxApi> {
  readonly descriptionId = uniqueInstanceId('df-a2ui-checkbox-description');
  readonly a11y = computed(() => accessibilityText(this.props()));
  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);
  readonly value = computed(() => this.props()['value']?.value() === true);
  readonly label = computed(() => this.props()['label']?.value() ?? '');
  readonly disabled = computed(() => this.props()['disabled']?.value() === true);
  readonly indeterminate = computed(() => this.props()['indeterminate']?.value() === true);
  private readonly renderer = inject(A2uiRendererService);
  readonly required = computed(() => {
    this.props();
    return hasRequiredCheck(this.renderer, this.surfaceId(), this.componentId());
  });
  readonly invalid = computed(() => this.props()['isValid']?.value() === false);
  readonly validationErrors = computed<string[]>(() => this.props()['validationErrors']?.value() ?? []);

  handleChange(checked: boolean): void {
    this.props()['value']?.onUpdate(checked);
  }
}
