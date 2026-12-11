import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfFormField } from '@design-factory/angular/form-field';
import { PrefixConfigService } from '@reef/core';
import { Component, signal, inject } from '@angular/core';

@Component({
  imports: [DfCheckbox, DfFormField],
  template: `
    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox [checked]="activateTkOk()" [id]="prefixConfigService.prefixId('activate-tk-ok')" i18n="@@checkbox.activateTkOk" (checkedChange)="activateTkOk.set($event)">Add TK OK</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox [formControlName]="payment" [id]="prefixConfigService.prefixId('payment-type-filter-' + payment)" i18n="@@checkbox.paymentType" (checkedChange)="onPaymentTypeCheckedChange()">{payment, select, G {Guarantee} D {Deposit} N {No Guarantee} P {Prepaid}}</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox [id]="'office-' + notificationIndex" [checked]="officeSelected">Office</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox [id]="prefixConfigService.prefixId('prefixed-control')">Prefixed control</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox [id]="prefixConfigService.prefixId('notification-' + notificationIndex)">Prefixed notifications</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox [id]="prefixConfigService.prefixId(boundNotificationId)">Bound prefixed notifications</df-checkbox>
</df-form-field>
  `
})
export class ReefCheckboxComponent {
  protected readonly prefixConfigService = inject(PrefixConfigService);

  readonly activateTkOk = signal(false);
  readonly payment = 'payment';
  readonly notificationIndex = 1;
  readonly officeSelected = false;
  readonly boundNotificationId = 'bound-notification';

  onPaymentTypeCheckedChange(): void {}
}
