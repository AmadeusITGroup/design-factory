import { DfButton } from '@design-factory/angular/button';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput, DfInputGroup, DfAddonEnd, DfAddonStart, DfAddonText } from '@design-factory/angular/input';

@Component({
  selector: 'app-sized-input',
  imports: [FormsModule, ReactiveFormsModule, DfFormField, DfLabel, DfInput, DfInputGroup, DfAddonEnd, DfAddonStart, DfAddonText, DfButton],
  template: `
    <form class="form-sm payment-form" [formGroup]="form">
      <div class="row">
        <df-form-field class="col-4 mb-5" size="sm">
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <df-label i18n="@@employee">Employee number</df-label>
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <input type="text" id="employee" formControlName="employee"  dfInput/>
        </df-form-field>
        <df-form-field class="col-4 mb-5" size="sm">
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <df-label>Cost centre</df-label>
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <input id="cost-centre" formControlName="costCentre"  dfInput dfSize="sm"/>
        </df-form-field>
      </div>
      <select class="form-control" aria-label="Payment type"><option>Cash</option></select>
      <input class="form-check-input" type="checkbox" id="enabled" />
      <label class="form-check-label" for="enabled">Enabled</label>
    </form>

    <section class="form-lg">
      <df-form-field class="mb-5" size="lg">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-label>Large field</df-label>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input id="large-text" [(ngModel)]="query" name="large"  dfInput/>
      </df-form-field>
      <div class="row">
        <!-- TODO(df-migration input.label-layout): [human] Legacy col-form-label classes were retained to preserve alignment. Change this layout to use df-form-field or explicit grid/spacing, then remove the legacy label classes after checking alignment and sizing. -->
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-label class="col-form-label col-3 d-inline-block" for="large-grid" size="lg">Large grid field</df-label>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input class="col-9" id="large-grid"  dfSize="lg" dfInput/>
      </div>
    </section>

    <div class="form-sm row">
      <!-- TODO(df-migration input.label-layout): [human] Legacy col-form-label classes were retained to preserve alignment. Change this layout to use df-form-field or explicit grid/spacing, then remove the legacy label classes after checking alignment and sizing. -->
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="col-form-label col-3 d-inline-block" for="small-grid" size="sm">Small grid field</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input class="col-9" id="small-grid" size="40" (blur)="record($event)"  dfSize="sm" dfInput/>
    </div>

    <table class="form-sm">
      <tbody><tr><td>
<!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
<input class="val-carrier" disabled value="{{ carrier }}" aria-label="Carrier"  dfSize="sm" dfInput/></td></tr></tbody>
    </table>

    <df-form-field class="mb-3" size="sm">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label>Small search</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-input-group>
        <span class="fa-search" aria-hidden="true"></span>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input id="small-search" [(ngModel)]="query" name="search"  dfInput/>
        <button (click)="clear()" dfAddonEnd dfButton variant="neutral" appearance="outline" size="sm">Clear</button>
      </df-input-group>
    </df-form-field>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group class="custom-group" size="lg">
      <df-addon-text id="large-prefix" dfAddonStart>Prefix</df-addon-text>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input aria-describedby="large-prefix"  dfInput/>
      <button dfAddonEnd dfButton variant="neutral" appearance="outline" size="lg">Action</button>
    </df-input-group>

    <section class="form-sm">
      @for (item of items; track item.id) {
        <df-form-field size="sm">
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <df-label>{{ item.label }}</df-label>
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <input [id]="item.id" [value]="item.value"  dfInput/>
        </df-form-field>
      }
      <div>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-label class="mb-3" for="conditional" size="sm">Conditional input</df-label>
        @if (show) { 
<!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
<input id="conditional"  dfSize="sm" dfInput/> }
      </div>
      <div class="form-sm">
        <df-form-field size="sm">
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <df-label>Nested small field</df-label>
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <input id="nested-small"  dfInput/>
        </df-form-field>
      </div>
    </section>

    <section class="form-sm">
      <df-form-field [size]="existingSize">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-label class="mb-3" size="sm">Existing field</df-label>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input id="existing-field"  dfSize="sm" dfInput/>
      </df-form-field>
      <df-input-group [size]="existingSize">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input aria-label="Existing group"  dfSize="sm" dfInput/>
      </df-input-group>
      <df-form-field size="sm">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-label size="sm">Keep explicit control size</df-label>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-input-group>
          <df-addon-text dfAddonStart>Prefix</df-addon-text>
          <input dfInput id="explicit-new" dfSize="lg" />
        </df-input-group>
      </df-form-field>
      <df-form-field size="lg">
        <df-label for="already-new" size="lg">Already migrated</df-label>
        <input dfInput id="already-new" dfSize="lg" />
      </df-form-field>
    </section>
  `
})
export class SizedInputComponent {
  form = new FormGroup({
    employee: new FormControl('', { nonNullable: true }),
    costCentre: new FormControl('', { nonNullable: true })
  });
  query = '';
  carrier = 'XX';
  items = [{ id: 'item', label: 'Item', value: '' }];
  show = true;
  existingSize: 'sm' | 'md' | 'lg' = 'lg';
  record(_event: Event) {}
  clear() { this.query = ''; }
}
