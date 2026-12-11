import { DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { Component, Directive, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { DfInput, DfAddonStart, DfAddonText, DfInputGroup, DfNumberInput } from '@design-factory/angular/input';

@Directive({ selector: '[integerInput]' })
export class IntegerInputDirective {}

@Component({
  selector: 'app-number-input',
  imports: [FormsModule, ReactiveFormsModule, FormField, IntegerInputDirective, DfInput, DfAddonStart, DfAddonText, DfFormField, DfHint, DfInputGroup, DfLabel, DfNumberInput],
  template: `
    <df-form-field size="sm">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label>Age</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input id="age" type="number" placeholder="Age" min="0" [max]="maximumAge" required  dfNumberInput/>
    </df-form-field>

    <form [formGroup]="settings">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input type="number" formControlName="releaseDays" min="{{ minimumDays }}" max="{{ maximumDays }}" readonly  dfNumberInput/>
    </form>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input type="number" [(ngModel)]="refund" step="0.01" inputmode="decimal" [readonly]="readonly"  dfNumberInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input type="number" [ngModel]="delay" (ngModelChange)="delay = $event" min="0"  dfNumberInput/>

    <df-form-field size="lg">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label>Price</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-input-group>
        <df-addon-text dfAddonStart>USD</df-addon-text>
        <!-- TODO(df-migration input.native-reference): #priceInput now resolves to DfNumberInput instead of HTMLInputElement. Review template and TypeScript consumers: focus() is supported, but native blur(), select(), value access and view queries may need adapting. -->
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input type="number" id="price" #priceInput [formControl]="price" step="0.01"
          inputmode="decimal" (keydown.enter)="priceInput.focus()"  dfNumberInput/>
      </df-input-group>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-hint id="price-help">Amount to refund</df-hint>
    </df-form-field>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input type="number" value="001234567890123456789"  dfInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input type="number" value="{{ code }}" inputmode="tel"  dfInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input type="number" [value]="'0007'"  dfInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input type="number" [value]="12.5"  dfNumberInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input type="number" [value]="-2"  dfNumberInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input type="number" [value]="null"  dfNumberInput/>

    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: number input needs its numeric versus string model contract checked. -->
    <input class="form-control" type="number" [value]="initialAmount" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: number input needs its numeric versus string model contract checked. -->
    <input class="form-control" type="number" [value]="code" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: number input needs its numeric versus string model contract checked. -->
    <input class="form-control" type="number" [formField]="fields.amount" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: unsupported attribute or directive "integerInput". -->
    <input class="form-control" type="number" integerInput [(ngModel)]="refund" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: unsupported attribute or directive "integerInput". -->
    <div class="input-group">
      <span class="input-group-text">Nights</span>
      <input class="form-control" type="number" integerInput [(ngModel)]="nights" />
    </div>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: dynamic classes or explicit validation state need a behavior-preserving mapping. -->
    <input class="form-control" type="number" [(ngModel)]="refund" [class.is-invalid]="invalid" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: competing value and form bindings need their source of truth checked. -->
    <input class="form-control" type="number" [formControl]="price" [value]="price.value" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: numeric inputmode must be a known numeric or decimal value supported by DfNumberInput. -->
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
