import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-basic-input',
  imports: [FormsModule, ReactiveFormsModule, FormField],
  template: `
    <form [formGroup]="credentials">
    <div class="form-group mb-5" data-testid="username-field">
      <label class="form-label fw-medium" for="username" i18n="@@form.username">Username</label>
      <input class="form-control form-control-sm custom-input" id="username" formControlName="username"
        placeholder="Username" i18n-placeholder="@@form.username.placeholder"
        autocomplete="username" (input)="record($event)" (change)="record($event)" (blur)="record($event)" />
    </div>
    </form>

    <div class="mb-5">
      <label for="password" class="form-label">Password<span class="mandatory-indicator" aria-hidden="true">*</span></label>
      <input class="form-control" id="password" type="password" [formControl]="password" required />
    </div>

    <label class="form-label" for="search">Search</label>
    <input id="search" type="search" class="form-control form-control-lg" name="search"
      [(ngModel)]="query" [ngModelOptions]="{ standalone: true, updateOn: 'blur' }"
      (ngModelChange)="search($event)" [readOnly]="readonly" [disabled]="disabled"
      aria-describedby="search-help" data-testid="search-input" />
    <small id="search-help">Search all items</small>

    <input class="form-control" [value]="query" (input)="record($event)" aria-label="Raw query" />
    <input class="form-control" [formField]="fields.email" type="email" />
    <input class="form-control" ngModel name="unbound" />
    <input class="form-control" value="Static text" readonly disabled />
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
