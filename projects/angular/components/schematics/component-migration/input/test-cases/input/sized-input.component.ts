import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput, DfInputGroup } from '@design-factory/angular/input';

@Component({
  selector: 'app-sized-input',
  imports: [FormsModule, ReactiveFormsModule, DfFormField, DfLabel, DfInput, DfInputGroup],
  template: `
    <form class="form-sm payment-form" [formGroup]="form">
      <div class="row">
        <div class="col-4 mb-5">
          <label class="form-label" for="employee" i18n="@@employee">Employee number</label>
          <input class="form-control" type="text" id="employee" formControlName="employee" />
        </div>
        <div class="col-4 mb-5">
          <label class="form-label" for="cost-centre">Cost centre</label>
          <input class="form-control form-control-sm" id="cost-centre" formControlName="costCentre" />
        </div>
      </div>
      <select class="form-control" aria-label="Payment type"><option>Cash</option></select>
      <input class="form-check-input" type="checkbox" id="enabled" />
      <label class="form-check-label" for="enabled">Enabled</label>
    </form>

    <section class="form-lg">
      <div class="form-group mb-5">
        <label class="form-label" for="large-text">Large field</label>
        <input class="form-control" id="large-text" [(ngModel)]="query" name="large" />
      </div>
      <div class="row">
        <label class="col-form-label col-3" for="large-grid">Large grid field</label>
        <input class="form-control col-9" id="large-grid" />
      </div>
    </section>

    <div class="form-sm row">
      <label class="col-form-label col-3" for="small-grid">Small grid field</label>
      <input class="form-control col-9" id="small-grid" size="40" (blur)="record($event)" />
    </div>

    <table class="form-sm">
      <tbody><tr><td><input class="form-control val-carrier" disabled value="{{ carrier }}" aria-label="Carrier" /></td></tr></tbody>
    </table>

    <div class="form-group form-sm mb-3">
      <label class="form-label" for="small-search">Small search</label>
      <div class="input-group">
        <div class="input-group-prepend"><span class="input-group-text fa-search" aria-hidden="true"></span></div>
        <input class="form-control df-input-withicon" id="small-search" [(ngModel)]="query" name="search" />
        <button class="input-group-text" type="button" (click)="clear()">Clear</button>
      </div>
    </div>

    <div class="input-group form-lg custom-group">
      <span class="input-group-text" id="large-prefix">Prefix</span>
      <input class="form-control" aria-describedby="large-prefix" />
      <button class="input-group-text" type="button">Action</button>
    </div>

    <section class="form-sm">
      @for (item of items; track item.id) {
        <div class="form-group">
          <label class="form-label" [for]="item.id">{{ item.label }}</label>
          <input class="form-control" [id]="item.id" [value]="item.value" />
        </div>
      }
      <div>
        <label class="form-label" for="conditional">Conditional input</label>
        @if (show) { <input class="form-control" id="conditional" /> }
      </div>
      <div class="form-sm">
        <div class="form-group">
          <label class="form-label" for="nested-small">Nested small field</label>
          <input class="form-control" id="nested-small" />
        </div>
      </div>
    </section>

    <section class="form-sm">
      <df-form-field [size]="existingSize">
        <label class="form-label" for="existing-field">Existing field</label>
        <input class="form-control" id="existing-field" />
      </df-form-field>
      <df-input-group [size]="existingSize">
        <input class="form-control" aria-label="Existing group" />
      </df-input-group>
      <div class="form-group">
        <label class="form-label" for="explicit-new">Keep explicit control size</label>
        <div class="input-group">
          <span class="input-group-text">Prefix</span>
          <input dfInput id="explicit-new" dfSize="lg" />
        </div>
      </div>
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
