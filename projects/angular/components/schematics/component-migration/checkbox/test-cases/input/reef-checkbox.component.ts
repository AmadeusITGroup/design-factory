import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  template: `
    <div class="form-check">
      <input
        class="form-check-input"
        type="checkbox"
        [prefixId]="'activate-tk-ok'"
        [ngModel]="activateTkOk()"
        (ngModelChange)="activateTkOk.set($event)"
      />
      <label class="form-check-label" [prefixFor]="'activate-tk-ok'" i18n="@@checkbox.activateTkOk">Add TK OK</label>
    </div>

    <div class="form-check">
      <input
        class="form-check-input"
        type="checkbox"
        [formControlName]="payment"
        (change)="onPaymentTypeCheckedChange()"
        [prefixId]="'payment-type-filter-' + payment"
      />
      <label class="form-check-label" [prefixFor]="'payment-type-filter-' + payment" i18n="@@checkbox.paymentType">
        {payment, select, G {Guarantee} D {Deposit} N {No Guarantee} P {Prepaid}}
      </label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="office-{{ notificationIndex }}" [checked]="officeSelected" />
      <label class="form-check-label" for="office-{{ notificationIndex }}">Office</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="prefixed-control" prefixId="prefixed-control" />
      <label class="form-check-label" for="prefixed-control" prefixFor="prefixed-control">Prefixed control</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" prefixId="notification-{{ notificationIndex }}" />
      <label class="form-check-label" prefixFor="notification-{{ notificationIndex }}">Prefixed notifications</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" [prefixId]="boundNotificationId" />
      <label class="form-check-label" [prefixFor]="boundNotificationId">Bound prefixed notifications</label>
    </div>
  `
})
export class ReefCheckboxComponent {
  readonly activateTkOk = signal(false);
  readonly payment = 'payment';
  readonly notificationIndex = 1;
  readonly officeSelected = false;
  readonly boundNotificationId = 'bound-notification';

  onPaymentTypeCheckedChange(): void {}
}
