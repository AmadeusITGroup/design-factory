import { DfAddonStart, DfAddonText, DfInput, DfInputGroup } from '@design-factory/angular/input';
import { DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-portal-input',
  imports: [FormField, DfAddonStart, DfAddonText, DfFormField, DfHint, DfInput, DfInputGroup, DfLabel],
  template: `
    <form class="row" novalidate autocomplete="off">
      <div class="col-md-6">
        <df-form-field class="mb-5">
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <df-label>Email example</df-label>
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <input type="email" id="portal-email" placeholder="name@example.com"  dfInput/>
        </df-form-field>
        <df-form-field class="mb-5">
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <df-label>Disabled input</df-label>
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <input type="text" id="portal-disabled" [disabled]="disabled()"  dfInput/>
        </df-form-field>
        <df-form-field class="mb-5">
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <df-label>Readonly input</df-label>
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <input id="portal-readonly" type="text" value="Readonly input" readonly  dfInput/>
        </df-form-field>
        <df-form-field class="mb-5">
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <df-label
             required>Password</df-label>
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <input type="password" id="portal-required" required  dfInput/>
        </df-form-field>
      </div>
    </form>

    <df-form-field class="mb-5" size="sm">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label>Last name</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input type="text" id="portal-last-name" [formField]="fields.lastName"
         dfInput/>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-hint id="portal-last-name-help" i18n="@@lastName.help">Your last name must be 8-20 characters.</df-hint>
    </df-form-field>

    <p id="portal-policy">Do not share your password.</p>
    <df-form-field class="mb-5">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label>Password</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input type="password" id="portal-password"
        aria-describedby="portal-policy"  dfInput/>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-hint id="portal-password-help" class="text-muted">{{ passwordHelp }}</df-hint>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-hint id="portal-password-extra">Use a unique password.</df-hint>
    </df-form-field>

    <df-form-field class="mb-5">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label>Account ID</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-input-group>
        <df-addon-text id="portal-account-prefix" dfAddonStart>&#64;</df-addon-text>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input type="text" id="portal-account"
          aria-describedby="portal-account-prefix"  dfInput/>
      </df-input-group>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-hint id="portal-account-help" class="text-muted">Your account ID is on your invoice.</df-hint>
    </df-form-field>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label for="portal-icon" class="mb-3">Example search icon left:</df-label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group class="mb-5">
        <span class="fa-light fa-search"></span>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input type="search" id="portal-icon" placeholder="Search" aria-label="Search"  dfInput/>
    </df-input-group>

    <nav class="navbar navbar-expand-lg bg-dark-primary mb-3">
      <form class="form-inline mx-3 my-1">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-input-group class="flex-nowrap">
          <div class="text-bg-neutral-alt">
            <span class="fa-light fa-search"></span>
          </div>
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <input type="search" id="portal-navbar" class="text-bg-neutral-alt"
            placeholder="Search" aria-label="Search"  dfInput/>
        </df-input-group>
      </form>
    </nav>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label class="mb-3" for="portal-root-account">Account ID</df-label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input id="portal-root-account" aria-describedby="portal-root-help"  dfInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-hint id="portal-root-help" class="text-muted" i18n="@@root.help">Your account ID is on your invoice.</df-hint>

    <form>
      <!-- TODO(df-migration input.label-layout): [human] Legacy col-form-label classes were retained to preserve alignment. Change this layout to use df-form-field or explicit grid/spacing, then remove the legacy label classes after checking alignment and sizing. -->
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label for="portal-inline" class="col-form-label d-inline-block">Password</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input type="password" id="portal-inline" class="mx-sm-3 d-inline w-auto"
        aria-describedby="portal-inline-help"  dfInput/>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-hint id="portal-inline-help" class="d-inline text-muted mt-0">Must be 8-20 characters long.</df-hint>
    </form>

    <div>
      <label class="form-label visually-hidden" for="portal-hidden" i18n="@@hidden.label">Hidden label</label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input id="portal-hidden"  dfInput/>
    </div>

    <df-form-field>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="d-inline-block">Inline label</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input id="portal-unclassed"  dfInput/>
    </df-form-field>

    <div class="form-sm">
      <div class="row mb-5">
        <!-- TODO(df-migration input.label-layout): [human] Legacy col-form-label classes were retained to preserve alignment. Change this layout to use df-form-field or explicit grid/spacing, then remove the legacy label classes after checking alignment and sizing. -->
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-label for="portal-horizontal" class="col-sm-2 col-form-label d-inline-block" size="sm">Small first name</df-label>
        <div class="col-sm-10">
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <input type="text" id="portal-horizontal" placeholder="Small first name"  dfSize="sm" dfInput/>
        </div>
      </div>
      <input type="checkbox" class="form-check-input" id="portal-checkbox" />
      <label class="form-check-label" for="portal-checkbox">Small checkbox</label>
    </div>
  `
})
export class PortalInputComponent {
  readonly disabled = signal(true);
  readonly model = signal({ lastName: '' });
  readonly fields = form(this.model);
  passwordHelp = 'Must be 8-20 characters long.';
}
