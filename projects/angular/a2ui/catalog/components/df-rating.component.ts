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
      [style.flex]="weight()"
      [value]="value()"
      [max]="max()"
      [readonly]="readonly()"
      [resettable]="resettable()"
      [showValue]="showValue()"
      [disabled]="disabled()"
      a2uiAccessibilityTarget
      (valueChange)="handleValueChange($event)"
    />
  `
})
export class DfRatingComponent extends CatalogComponent<typeof RatingApi> {
  private readonly rendererService = inject(A2uiRendererService);

  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);
  readonly surface = computed(() => this.rendererService.surfaceGroup.getSurface(this.surfaceId()));

  readonly value = computed(() => {
    const raw = this.props()['value']?.value();
    return typeof raw === 'number' && Number.isFinite(raw) ? raw : 0;
  });
  readonly max = computed(() => {
    const raw = this.props()['max']?.value();
    return typeof raw === 'number' && Number.isInteger(raw) && raw > 0 ? raw : 5;
  });
  readonly readonly = computed(() => (this.props()['readonly']?.value() as boolean | undefined) ?? false);
  readonly resettable = computed(() => (this.props()['resettable']?.value() as boolean | undefined) ?? false);
  readonly showValue = computed(() => (this.props()['showValue']?.value() as boolean | undefined) ?? false);
  readonly disabled = computed(() => (this.props()['disabled']?.value() as boolean | undefined) ?? false);
  // The binder resolves `action` to an async closure; the declared action object is on `raw`.
  readonly action = computed(() => this.props()['action']?.raw as Action | undefined);

  handleValueChange(value: number | null): void {
    const resolved = value ?? 0;
    // Write the new value back to the bound data model (two-way binding).
    this.props()['value']?.onUpdate(resolved);

    const action = this.action();
    const surface = this.surface();
    if (action && surface) {
      const dataContext = new DataContext(surface, this.dataContextPath());
      const resolvedAction = dataContext.resolveAction(
        'event' in action
          ? { ...action, event: { ...action.event, context: { ...(action.event.context ?? {}), value: resolved } } }
          : action
      );
      void surface.dispatchAction(resolvedAction, this.componentId());
    }
  }

  private resolvedText(value: unknown): string | undefined {
    return typeof value === 'string' ? value : undefined;
  }
}
