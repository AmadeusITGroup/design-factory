import { Component, computed, inject } from '@angular/core';
import { A2uiRendererService, AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
import { DataContext } from '@a2ui/web_core';
import type { Action } from '@a2ui/web_core/v1_0';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfRating } from '@design-factory/angular/rating';
import { RatingApi } from './df-rating.api';

@Component({
  selector: 'df-a2ui-rating',
  imports: [AccessibilityTargetDirective, DfError, DfFormField, DfHint, DfLabel, DfRating],
  // The Rating guidelines always place the rating in a Form Field: label, help text and error come from it.
  template: `
    <div [style.flex]="weight()">
      <df-form-field>
        @if (label(); as ratingLabel) {
          <df-label>{{ ratingLabel }}</df-label>
        }
        <df-rating
          a2uiAccessibilityTarget
          [class.df-rating-invalid]="invalid()"
          [value]="value()"
          [max]="max()"
          [readonly]="readonly()"
          [resettable]="resettable()"
          [showValue]="showValue()"
          [disabled]="disabled()"
          [aria-label]="ariaLabel()"
          [aria-labelledby]="ariaLabel() ? '' : undefined"
          (valueChange)="handleValueChange($event)"
        />
        @if (description(); as ratingDescription) {
          <df-hint>{{ ratingDescription }}</df-hint>
        }
        @if (invalid()) {
          @for (message of validationErrors(); track message) {
            <df-error>{{ message }}</df-error>
          }
        }
      </df-form-field>
    </div>
  `
})
export class DfRatingComponent extends CatalogComponent<typeof RatingApi> {
  private readonly rendererService = inject(A2uiRendererService);

  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);
  readonly surface = computed(() => this.rendererService.surfaceGroup.getSurface(this.surfaceId()));

  readonly label = computed(() => this.props()['label']?.value() as string | undefined);
  readonly description = computed(() => this.props()['description']?.value() as string | undefined);
  // `@checks` rules are evaluated by the A2UI binder. df-rating only shows its error state from an NgControl,
  // so the invalid class is applied here and the messages go through df-error. df-form-field already adds the
  // visible df-error ids to `aria-describedby`: marking df-error with `a2uiValidationErrors` would add a second,
  // dangling id (df-error's host has no id), so it is left unmarked.
  readonly invalid = computed(() => this.props()['isValid']?.value() === false);
  readonly validationErrors = computed(() => (this.props()['validationErrors']?.value() as string[] | undefined) ?? []);

  readonly max = computed(() => {
    const raw = this.props()['max']?.value();
    return typeof raw === 'number' && Number.isInteger(raw) && raw > 0 ? raw : 5;
  });
  // df-rating normalizes 0 to null (no rating) and clamps a value above `max`, and it emits `valueChange` when it
  // does so. That would dispatch the action without any user interaction (also when an update lowers `max`
  // below the current value): pass null for 0 and clamp to `max` here, so df-rating never has to adjust it.
  readonly value = computed(() => {
    const raw = this.props()['value']?.value();
    return typeof raw === 'number' && Number.isFinite(raw) && raw > 0 ? Math.min(raw, this.max()) : null;
  });
  readonly readonly = computed(() => (this.props()['readonly']?.value() as boolean | undefined) ?? false);
  readonly resettable = computed(() => (this.props()['resettable']?.value() as boolean | undefined) ?? false);
  readonly showValue = computed(() => (this.props()['showValue']?.value() as boolean | undefined) ?? false);
  readonly disabled = computed(() => (this.props()['disabled']?.value() as boolean | undefined) ?? false);
  // df-rating is already a role="slider" and takes its accessible name through the `aria-label` input. Without
  // `@accessibility.label`, the form field label names it (aria-labelledby), else DF's own default applies. An
  // empty `aria-labelledby` keeps the associated label from overriding an explicit `@accessibility.label`.
  readonly ariaLabel = computed(() => {
    const a11y = this.props()['@accessibility']?.value() as { label?: unknown } | undefined;
    return typeof a11y?.label === 'string' && a11y.label ? a11y.label : undefined;
  });

  handleValueChange(value: number | null): void {
    const resolved = value ?? 0;
    // Write the new value back to the bound data model (two-way binding).
    this.props()['value']?.onUpdate(resolved);

    // The binder resolves `action` to an async closure; the declared action object is on `raw`.
    const action = this.props()['action']?.raw as Action | undefined;
    const surface = this.surface();
    if (action && surface) {
      const dataContext = new DataContext(surface, this.dataContextPath());
      // Only an event carries the value context; a functionCall is forwarded unchanged.
      const withContext =
        'event' in action
          ? { event: { ...action.event, context: { ...(action.event.context ?? {}), value: resolved } } }
          : action;
      void surface.dispatchAction(dataContext.resolveAction(withContext), this.componentId());
    }
  }
}
