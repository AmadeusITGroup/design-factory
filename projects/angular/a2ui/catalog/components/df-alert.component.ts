import { Component, computed, inject } from '@angular/core';
import { A2uiRendererService, AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
import { DataContext } from '@a2ui/web_core';
import type { Action } from '@a2ui/web_core/v1_0';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';
import type { DfAlertAppearance, DfAlertSize, DfAlertType } from '@design-factory/angular/alert';
import { AlertApi } from './df-alert.api';
import { namedGroupRole } from './df-named-group-role';

@Component({
  selector: 'df-a2ui-alert',
  imports: [AccessibilityTargetDirective, DfAlert, DfAlertTitle, DfAlertDetails],
  template: `
    <df-alert
      a2uiAccessibilityTarget
      [attr.role]="role()"
      [style.flex]="weight()"
      [type]="type()"
      [appearance]="appearance()"
      [size]="size()"
      [dismissible]="dismissible()"
      [expandable]="expandable()"
      [expanded]="expanded()"
      (closed)="handleClosed()"
    >
      <df-alert-title>{{ title() }}</df-alert-title>
      @if (details(); as alertDetails) {
        <df-alert-details>{{ alertDetails }}</df-alert-details>
      }
    </df-alert>
  `
})
export class DfAlertComponent extends CatalogComponent<typeof AlertApi> {
  private readonly rendererService = inject(A2uiRendererService);

  readonly title = computed(() => (this.props()['title']?.value() as string | undefined) ?? '');
  readonly details = computed(() => this.props()['details']?.value() as string | undefined);
  // No fallback here: an unset type leaves DF's own default (`warning`) in charge.
  readonly type = computed(() => this.props()['type']?.value() as DfAlertType | undefined);
  readonly appearance = computed(() => this.props()['appearance']?.value() as DfAlertAppearance | undefined);
  readonly size = computed(() => this.props()['size']?.value() as DfAlertSize | undefined);
  readonly expandable = computed(() => (this.props()['expandable']?.value() as boolean | undefined) ?? false);
  readonly expanded = computed(() => (this.props()['expanded']?.value() as boolean | undefined) ?? false);
  // Never dismissible for `danger`: DF guidelines say an error alert stays until it is resolved.
  readonly dismissible = computed(
    () => ((this.props()['dismissible']?.value() as boolean | undefined) ?? false) && this.type() !== 'danger'
  );
  readonly role = computed(() => namedGroupRole(this.props()));
  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);

  handleClosed(): void {
    // The binder resolves `action` to an async closure; the declared action object is on `raw`.
    const action = this.props()['action']?.raw as Action | undefined;
    const surface = this.rendererService.surfaceGroup.getSurface(this.surfaceId());
    if (action && surface) {
      const dataContext = new DataContext(surface, this.dataContextPath());
      void surface.dispatchAction(dataContext.resolveAction(action), this.componentId());
    }
  }
}
