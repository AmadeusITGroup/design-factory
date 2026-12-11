import { Component, Directive, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { DfInput } from '@design-factory/angular/input';

@Directive({ selector: '[integerInput]' })
export class IntegerInputDirective {}

@Component({
  selector: 'app-number-input',
  imports: [FormsModule, ReactiveFormsModule, FormField, IntegerInputDirective, DfInput],
  template: `
    <div class="form-group form-sm">
      <label class="form-label" for="age">Age</label>
      <input class="form-control" id="age" type="number" placeholder="Age" min="0" [max]="maximumAge" required />
    </div>

    <form [formGroup]="settings">
      <input class="form-control" type="number" formControlName="releaseDays" min="{{ minimumDays }}" max="{{ maximumDays }}" readonly />
    </form>
    <input class="form-control" type="number" [(ngModel)]="refund" step="0.01" inputmode="decimal" [readOnly]="readonly" />
    <input class="form-control" type="number" [ngModel]="delay" (ngModelChange)="delay = $event" min="0" />

    <div class="form-group form-lg">
      <label class="form-label" for="price">Price</label>
      <div class="input-group">
        <span class="input-group-text">USD</span>
        <input class="form-control" type="number" id="price" #priceInput [formControl]="price" step="0.01"
          inputmode="decimal" aria-describedby="price-help" (keydown.enter)="priceInput.focus()" />
      </div>
      <small class="form-text" id="price-help">Amount to refund</small>
    </div>

    <input class="form-control" type="number" value="001234567890123456789" />
    <input class="form-control" type="number" value="{{ code }}" inputmode="tel" />
    <input class="form-control" type="number" [value]="'0007'" />
    <input class="form-control" type="number" [value]="12.5" />
    <input class="form-control" type="number" [value]="-2" />
    <input class="form-control" type="number" [value]="null" />

    <input class="form-control" type="number" [value]="initialAmount" />
    <input class="form-control" type="number" [value]="code" />
    <input class="form-control" type="number" [formField]="fields.amount" />
    <input class="form-control" type="number" integerInput [(ngModel)]="refund" />
    <div class="input-group">
      <span class="input-group-text">Nights</span>
      <input class="form-control" type="number" integerInput [(ngModel)]="nights" />
    </div>
    <input class="form-control" type="number" [(ngModel)]="refund" [class.is-invalid]="invalid" />
    <input class="form-control" type="number" [formControl]="price" [value]="price.value" />
    <input class="form-control" type="number" inputmode="tel" />

    <input dfInput type="number" [(ngModel)]="nights" />
  `
})
export class NumberInputComponent {
  maximumAge = 120;
  minimumDays = 0;
  maximumDays = 30;
  settings = new FormGroup({ releaseDays: new FormControl(3) });
  refund: number | null = 12.5;
  delay: number | null = 0;
  price = new FormControl<number | null>(10);
  nights = 2;
  readonly = false;
  invalid = false;
  code = '0007';
  initialAmount: number | null = 10;
  fields = form(signal({ amount: 10 as number | null }));
}
