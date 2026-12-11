import { DfInput } from '@design-factory/angular/input';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-layout-input',
  imports: [FormsModule, ReactiveFormsModule, DfFormField, DfInput, DfLabel],
  template: `
    <div class="form-group row mb-5">
      <!-- TODO(df-migration input.label-layout): [human] Legacy col-form-label classes were retained to preserve alignment. Change this layout to use df-form-field or explicit grid/spacing, then remove the legacy label classes after checking alignment and sizing. -->
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="col-sm-3 col-form-label col-form-label-sm d-inline-block" [for]="controlId" i18n="@@name" size="sm">Name</df-label>
      <div class="col-sm-9">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input [id]="controlId" [formControl]="name" required  dfInput dfSize="sm"/>
      </div>
    </div>

    <div class="row mb-5">
      <!-- TODO(df-migration input.label-layout): [human] Legacy col-form-label classes were retained to preserve alignment. Change this layout to use df-form-field or explicit grid/spacing, then remove the legacy label classes after checking alignment and sizing. -->
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="col-sm-3 col-form-label col-form-label-lg d-inline-block" for="large-grid" size="lg">Large grid field</df-label>
      <div class="col-sm-9">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input id="large-grid"  dfInput dfSize="lg"/>
      </div>
    </div>

    <df-form-field class="mb-5">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="d-inline-block" size="lg">Large field</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input id="large-field"  dfInput dfSize="lg"/>
    </df-form-field>

    <div class="mb-5">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="mb-3" for="literal-star"><span i18n="@@code">Code</span>*</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input id="literal-star" required  dfInput/>
    </div>

    @if (show) {
      @for (item of items; track item.id) {
        <df-form-field class="mb-3">
          <!-- Keep the app's annotation. -->
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <df-label>Field {{ item.id }}</df-label>
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <input id="field-{{item.id}}" [(ngModel)]="item.value"  dfInput/>
        </df-form-field>
      }
    }

    <ng-template #fieldTemplate>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="mb-3" for="template-input">Template input</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input id="template-input"  dfInput/>
    </ng-template>
  `
})
export class LayoutInputComponent {
  controlId = 'name';
  name = new FormControl('', { nonNullable: true });
  show = true;
  items = [{ id: 'first', value: '' }];
}
