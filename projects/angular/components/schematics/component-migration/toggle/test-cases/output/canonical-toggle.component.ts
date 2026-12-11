import { DfToggle } from '@design-factory/angular/toggle';
import { DfLabel } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';
import { FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-canonical-toggle',
  template: `
    <a href="#dfToggle1">Connection details</a>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle1" title="{{ toggleTitle }}">Connection</df-label>
    <df-toggle #dfToggle1 [formField]="connectionForm">{{ connected() ? 'On' : 'Off' }}</df-toggle>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <!-- TODO(df-migration toggle.success-variant): [human] The legacy success variant was removed. Verify that the primary toggle color is acceptable. -->
    <df-label [for]="dfToggle2">Notifications</df-label>
    <df-toggle #dfToggle2 [formField]="notificationsForm">{{ notifications() ? 'On' : 'Off' }}</df-toggle>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle3">Active</df-label>
    <df-toggle #dfToggle3 disabled [checked]="true">On</df-toggle>

    <form class="form-sm mb-5">
      <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
      <df-label [for]="dfToggle4">Small</df-label>
      <df-toggle #dfToggle4 [formField]="smallForm" size="sm">{{ small() ? 'On' : 'Off' }}</df-toggle>
    </form>

    <div class="form-lg">
      <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
      <df-label [for]="dfToggle5">Large</df-label>
      <df-toggle #dfToggle5 [formField]="largeForm" size="lg">{{ large() ? 'On' : 'Off' }}</df-toggle>
    </div>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle6">Connection</df-label>
    <df-toggle #dfToggle6 [(ngModel)]="basicToggle" name="basic1" [disabled]="disabled">{{ basicToggle ? 'On' : 'Off' }}</df-toggle>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <!-- TODO(df-migration toggle.nested-label-pattern): [human] The nested label content was preserved automatically. Verify that the label and state are correct. -->
    <df-label [for]="dfToggle7" class="d-inline-block"><span class="customer-view-label text-nowrap" [class.invisible]="connected()" i18n>Customer view</span></df-label>
    <df-toggle #dfToggle7 analyticEvent="CustomerView" [ngModel]="basicToggle" (ngModelChange)="basicToggle = $event" name="customer-view" size="sm">@if (connected()) {
            <span class="form-check-label"></span>
          } @else {
            <span class="form-check-label" i18n>Off</span>
          }</df-toggle>
  `,
  styleUrl: './canonical-toggle.component.scss',
  imports: [FormField, DfToggle, DfLabel]
})
export class CanonicalToggleComponent {
  connectionForm = null;
  notificationsForm = null;
  smallForm = null;
  largeForm = null;
  connected = () => true;
  notifications = () => true;
  small = () => true;
  large = () => true;
  basicToggle = false;
  disabled = false;
}
