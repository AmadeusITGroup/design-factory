import { DfInput, DfInputClear, DfInputGroup, DfNumberInput, DfTextArea } from '@design-factory/angular/input';
import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgbDatepickerModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-portal-skipped',
  imports: [FormField, FormsModule, NgSelectModule, NgbDatepickerModule, DfInput, DfInputClear, DfInputGroup, DfLabel, DfNumberInput, DfTextArea],
  template: `
    <div class="mb-5">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label for="portal-plaintext" class="mb-3">Readonly plaintext</df-label>
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: duplicate class attributes need their effective styling checked. -->
      <input class="form-control" class="form-control-plaintext" id="portal-plaintext" type="text"
        value="Plain text example" readonly />
    </div>
    <div class="mb-5 row">
      <!-- TODO(df-migration input.label-layout): [human] Legacy col-form-label classes were retained to preserve alignment. Change this layout to use df-form-field or explicit grid/spacing, then remove the legacy label classes after checking alignment and sizing. -->
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label for="portal-plaintext-inline" class="col-sm-3 col-form-label d-inline-block">Readonly plaintext inline</df-label>
      <div class="col-sm-9">
        <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
        <!-- TODO(df-migration input.unsupported-reason): Not migrated because: legacy input composition or plaintext styling needs review. -->
        <input type="text" readonly class="form-control-plaintext" id="portal-plaintext-inline" value="Plain text example" />
      </div>
    </div>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label for="portal-search" class="mb-3">Search input with clearance</df-label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group class="mb-5">
      <!-- TODO(df-migration input.native-reference): #searchInput now resolves to DfInput instead of HTMLInputElement. Review template and TypeScript consumers: focus() is supported, but native blur(), select(), value access and view queries may need adapting. -->
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input type="search" id="portal-search" [formField]="searchForm"
        #searchInput  dfInput/>
        <!-- TODO(df-migration input.clear-review): df-input-clear already resets and focuses its input and handles empty/disabled/readonly state. Review the retained click handler and visibility binding; remove redundant code only after checking model synchronization and application side effects. -->
        <df-input-clear
          (click)="query.set(''); searchInput.focus(); $event.preventDefault()" [class.df-is-empty]="query() === ''" aria-label="Clear text"></df-input-clear>
    </df-input-group>

    <div class="input-group">
      <input type="text" class="form-control" ngbDatepicker #datePicker="ngbDatepicker" />
      <button class="input-group-text fa-light fa-calendar" (click)="datePicker.toggle()" type="button">
        <span class="visually-hidden">Toggle datepicker</span>
      </button>
    </div>

    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: unsupported input-group addon "ng-select". -->
    <div class="input-group">
      <input type="text" class="form-control w-50" placeholder="Type an input" />
      <ng-select class="form-control df-selectno-arrow w-50" [items]="airports" [(ngModel)]="airport" name="airport" />
    </div>
    <div class="mb-5">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label for="portal-badges" class="mb-3">Label</df-label>
      <ng-select class="df-selectno-arrow form-control" labelForId="portal-badges"
        [items]="airports" [addTag]="true" [multiple]="true" [isOpen]="false" />
    </div>

    <div class="mb-5">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label for="portal-invalid" class="mb-3">City</df-label>
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: explicit "aria-invalid" conflicts with control-managed state; dynamic classes or explicit validation state need a behavior-preserving mapping. -->
      <input type="text" class="form-control is-invalid" id="portal-invalid" placeholder="City"
        aria-describedby="portal-invalid-error" aria-invalid="true" required />
      <div id="portal-invalid-error" class="invalid-feedback">Please provide a valid city.</div>
    </div>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input type="number" placeholder="Age"  dfNumberInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <textarea aria-label="Comments" dfTextArea></textarea>
    <label for="portal-file"><input type="file" id="portal-file" class="d-none" (change)="record($event)" /></label>
    <input type="checkbox" class="form-check-input" id="portal-check" />
    <label class="form-check-label" for="portal-check">Checkbox</label>
  `
})
export class PortalSkippedComponent {
  readonly query = signal('');
  readonly searchForm = form(this.query);
  airports = ['AAA', 'BBB'];
  airport = '';
  record(_event: Event) {}
}
