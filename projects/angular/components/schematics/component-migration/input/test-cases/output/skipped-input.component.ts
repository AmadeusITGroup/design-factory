import { DfInput, DfNumberInput, DfTextArea } from '@design-factory/angular/input';
import { DfLabel } from '@design-factory/angular/form-field';
import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-skipped-input',
  imports: [NgClass, FormsModule, ReactiveFormsModule, DfInput, DfLabel, DfNumberInput, DfTextArea],
  template: `
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label class="mb-3" for="amount">Amount</df-label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input type="number" id="amount" [(ngModel)]="amount" min="0"  dfNumberInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <textarea [(ngModel)]="description" rows="4" dfTextArea></textarea>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label class="mb-3" for="native-search">Search</df-label>
    <!-- TODO(df-migration input.native-reference): #nativeInput now resolves to DfInput instead of HTMLInputElement. Review template and TypeScript consumers: focus() is supported, but native blur(), select(), value access and view queries may need adapting. -->
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input #nativeInput id="native-search" (keyup.enter)="nativeInput.blur()"  dfInput/>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: unsupported attribute or directive "appNumberValidator". -->
    <input class="form-control" appNumberValidator [(ngModel)]="formattedAmount" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: dynamic input type needs its possible values and model type checked. -->
    <input class="form-control" [type]="inputType" [(ngModel)]="description" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: unsupported binding or directive "ngClass"; dynamic classes or explicit validation state need a behavior-preserving mapping. -->
    <input class="form-control" [ngClass]="{ 'form-control-sm': compact }" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: dynamic classes or explicit validation state need a behavior-preserving mapping. -->
    <input [class.form-control]="true" />
    <input [ngClass]="inputClasses" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: binding "[attr.id]" conflicts with component-owned attributes; binding "[attr.aria-describedby]" conflicts with component-owned attributes. -->
    <input class="form-control" [attr.id]="dynamicId" [attr.aria-describedby]="descriptionId" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: binding "[attr.aria-invalid]" conflicts with component-owned attributes. -->
    <input class="form-control" [attr.aria-invalid]="invalid" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: explicit "aria-invalid" conflicts with control-managed state. -->
    <input class="form-control" aria-invalid="true" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: native boolean attribute "disabled" has a literal false string. -->
    <input class="form-control" disabled="false" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: conflicting input sizes. -->
    <input class="form-control form-control-sm form-control-lg" />
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: competing value and form bindings need their source of truth checked. -->
    <input class="form-control" [formControl]="control" [(ngModel)]="description" />

    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: addon wrapper has behavior, attributes, or multiple children that cannot be discarded. -->
    <div class="input-group">
      <span class="input-group-text fa-search"></span>
      <input class="form-control df-input-withicon" [(ngModel)]="query" />
      <div class="input-group-append" (click)="query = ''" [class.df-is-empty]="!query">
        <button class="input-group-text fa-times"><span class="visually-hidden">Clear text</span></button>
      </div>
    </div>
    <div [ngClass]="{ 'form-floating': floating }">
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: surrounding input group, floating label, inherited size, or validation state needs review. -->
      <input class="form-control" placeholder="Floating field" />
    </div>

    <span class="fw-medium">External validation<span class="mandatory-indicator">*</span></span>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: unsupported binding or directive "ngClass"; dynamic classes or explicit validation state need a behavior-preserving mapping. -->
    <input class="form-control" [ngClass]="{ 'is-invalid': invalid }" [readOnly]="readonly" />
    <div [class.is-invalid]="invalid">
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: surrounding input group, floating label, inherited size, or validation state needs review. -->
      <input class="form-control" />
      <div class="invalid-feedback">Server error</div>
    </div>

    <input class="form-control" type="file" id="file" />
    <label class="form-label" for="file">File</label>
    <input class="form-check-input" type="checkbox" id="checkbox" />
    <label class="form-check-label" for="checkbox">Checkbox</label>
    <input class="form-control" type="radio" id="radio" />
    <label class="form-label" for="radio">Radio</label>
    <label class="form-control border-0">Display only</label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label class="mb-3" for="selection">Selection</df-label>
    <select id="selection" class="form-control"><option>Option</option></select>
  `
})
export class SkippedInputComponent {
  amount = 0;
  description = '';
  formattedAmount = '';
  inputType = 'text';
  compact = false;
  dynamicId = 'dynamic';
  descriptionId = 'description';
  invalid = false;
  query = '';
  floating = false;
  readonly = false;
  inputClasses = 'form-control form-control-sm';
  control = new FormControl('', { nonNullable: true });
}
