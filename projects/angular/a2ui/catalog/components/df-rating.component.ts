import { Component, computed, inject } from '@angular/core';
import { A2uiRendererService, AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
import { DataContext } from '@a2ui/web_core';
import type { Action } from '@a2ui/web_core/v1_0';
import { DfRating } from '@design-factory/angular/rating';
import { RatingApi } from './df-rating.api';

@Component({
  selector: 'df-a2ui-rating',
  imports: [AccessibilityTargetDirective, DfRating],
  template: `
    <df-rating
      a2uiAccessibilityTarget
      [style.flex]="weight()"
      [value]="value()"
      [max]="max()"
      [readonly]="readonly()"
      [resettable]="resettable()"
      [showValue]="showValue()"
      [disabled]="disabled()"
      [aria-label]="ariaLabel()"
      (valueChange)="handleValueChange($event)"
    />
  `
})
export class DfRatingComponent extends CatalogComponent<typeof RatingApi> {
  private readonly rendererService = inject(A2uiRendererService);

  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);
  readonly surface = computed(() => this.rendererService.surfaceGroup.getSurface(this.surfaceId()));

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
  // df-rating is already a role="slider" and takes its accessible name through the `aria-label` input.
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
