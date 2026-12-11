import { DfInput } from '@design-factory/angular/input';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-basic-input',
  imports: [FormsModule, ReactiveFormsModule, FormField, DfFormField, DfInput, DfLabel],
  template: `
    <form [formGroup]="credentials">
    <df-form-field class="mb-5" data-testid="username-field">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="fw-medium" i18n="@@form.username">Username</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input class="custom-input" id="username" formControlName="username"
        placeholder="Username" i18n-placeholder="@@form.username.placeholder"
        autocomplete="username" (input)="record($event)" (change)="record($event)" (blur)="record($event)"  dfInput dfSize="sm"/>
    </df-form-field>
    </form>

    <df-form-field class="mb-5">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label required>Password</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input id="password" type="password" [formControl]="password" required  dfInput/>
    </df-form-field>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label class="mb-3" for="search">Search</df-label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input id="search" type="search" name="search"
      [(ngModel)]="query" [ngModelOptions]="{ standalone: true, updateOn: 'blur' }"
      (ngModelChange)="search($event)" [readonly]="readonly" [disabled]="disabled"
      aria-describedby="search-help" data-testid="search-input"  dfInput dfSize="lg"/>
    <small id="search-help">Search all items</small>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input [value]="query" (input)="record($event)" aria-label="Raw query"  dfInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input [formField]="fields.email" type="email"  dfInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input ngModel name="unbound"  dfInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input value="Static text" readonly disabled  dfInput/>
  `
})
export class BasicInputComponent {
  readonly credentials = new FormGroup({ username: new FormControl('', { nonNullable: true }) });
  readonly password = new FormControl('', { nonNullable: true, validators: [Validators.required] });
  readonly model = signal({ email: '' });
  readonly fields = form(this.model);
  query = '';
  readonly = false;
  disabled = false;
  record(_event: Event) {}
  search(_query: string) {}
}
