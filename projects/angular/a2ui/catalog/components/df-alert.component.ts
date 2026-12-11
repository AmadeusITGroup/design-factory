import { Component, computed } from '@angular/core';
import { AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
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
      [dismissible]="false"
      [expandable]="expandable()"
      [expanded]="expanded()"
    >
      <df-alert-title>{{ title() }}</df-alert-title>
      @if (details(); as alertDetails) {
        <df-alert-details>{{ alertDetails }}</df-alert-details>
      }
    </df-alert>
  `
})
export class DfAlertComponent extends CatalogComponent<typeof AlertApi> {
  readonly title = computed(() => (this.props()['title']?.value() as string | undefined) ?? '');
  readonly details = computed(() => this.props()['details']?.value() as string | undefined);
  readonly type = computed<DfAlertType>(() => (this.props()['type']?.value() as DfAlertType | undefined) ?? 'warning');
  readonly appearance = computed(() => this.props()['appearance']?.value() as DfAlertAppearance | undefined);
  readonly size = computed(() => this.props()['size']?.value() as DfAlertSize | undefined);
  readonly expandable = computed(() => (this.props()['expandable']?.value() as boolean | undefined) ?? false);
  readonly expanded = computed(() => (this.props()['expanded']?.value() as boolean | undefined) ?? false);
  readonly role = computed(() => namedGroupRole(this.props()));
  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);
}
