import { DfInput, DfNumberInput } from '@design-factory/angular/input';
import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-skipped-size',
  imports: [NgClass, FormsModule, DfInput, DfNumberInput],
  template: `
    <div [class.form-sm]="compact">
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: dynamic inherited form sizing needs review. -->
      <label class="form-label" for="dynamic-small">Dynamic small</label>
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: dynamic inherited form sizing needs review. -->
      <input class="form-control" id="dynamic-small" />
    </div>
    <div [ngClass]="{ 'form-lg': large }">
<!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
<!-- TODO(df-migration input.unsupported-reason): Not migrated because: dynamic inherited form sizing needs review. -->
<input class="form-control" /></div>
    <div class="{{ compact ? 'form-sm' : 'form-lg' }}">
<!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
<!-- TODO(df-migration input.unsupported-reason): Not migrated because: dynamic inherited form sizing needs review. -->
<input class="form-control" /></div>

    <div class="form-sm">
      <div class="form-lg">
        <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
        <!-- TODO(df-migration input.unsupported-reason): Not migrated because: conflicting form-sm and form-lg scopes need review. -->
        <label class="form-label" for="conflicting-scopes">Conflicting scopes</label>
        <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
        <!-- TODO(df-migration input.unsupported-reason): Not migrated because: conflicting form-sm and form-lg scopes need review. -->
        <input class="form-control" id="conflicting-scopes" />
      </div>
    </div>
    <div class="form-sm form-lg">
<!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
<!-- TODO(df-migration input.unsupported-reason): Not migrated because: conflicting form-sm and form-lg scopes need review. -->
<input class="form-control" /></div>
    <div class="form-sm">
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: explicit input size conflicts with inherited form sizing. -->
      <input class="form-control form-control-lg" />
    </div>

    <div class="form-sm">
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: explicit label size conflicts with inherited form sizing. -->
      <label class="col-form-label-lg" for="conflicting-label">Conflicting label size</label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input id="conflicting-label"  dfSize="sm" dfInput/>
    </div>

    <div class="form-sm">
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: input group and control sizes need a consistent mapping. -->
      <div class="input-group input-group-lg">
        <input class="form-control" />
        <span class="input-group-text">Conflicting group size</span>
      </div>
    </div>
    <div [class.form-sm]="compact">
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: dynamic inherited form sizing needs review. -->
      <div class="input-group"><input class="form-control" /><span class="input-group-text">Dynamic group size</span></div>
    </div>

    <div class="form-group form-sm mb-0">
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: converted addon references or dynamic classes need review. -->
      <div class="input-group">
        <div class="input-group-prepend">
          <button #nativeButton class="input-group-text fa-filter" [class.fa-solid]="active"
            (click)="nativeButton.focus()" type="button"></button>
        </div>
        <input class="form-control form-control-sm df-input-withicon" [(ngModel)]="query" />
      </div>
    </div>

    <form class="form-lg">
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: explicit label size conflicts with inherited form sizing. -->
      <label class="col-form-label-sm" for="large-number">Large numeric form</label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input id="large-number" type="number" [(ngModel)]="amount" name="amount"  dfSize="lg" dfNumberInput/>
    </form>
    <div class="form-lg form-floating">
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: surrounding input group, floating label, inherited size, or validation state needs review. -->
      <label class="form-label" for="large-select">Large select</label>
      <select class="form-control form-control-lg" id="large-select"><option>Choice</option></select>
    </div>
  `
})
export class SkippedSizeComponent {
  compact = true;
  large = false;
  active = false;
  query = '';
  amount = 0;
}
