import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-portal-input',
  imports: [FormField],
  template: `
    <form class="row" novalidate autocomplete="off">
      <div class="col-md-6">
        <div class="mb-5">
          <label for="portal-email" class="form-label">Email example</label>
          <input type="email" class="form-control" id="portal-email" placeholder="name@example.com" />
        </div>
        <div class="mb-5">
          <label for="portal-disabled" class="form-label">Disabled input</label>
          <input type="text" class="form-control" id="portal-disabled" [disabled]="disabled()" />
        </div>
        <div class="mb-5">
          <label for="portal-readonly" class="form-label">Readonly input</label>
          <input class="form-control" id="portal-readonly" type="text" value="Readonly input" readonly />
        </div>
        <div class="mb-5">
          <label for="portal-required" class="form-label"
            >Password<span class="mandatory-indicator" aria-hidden="true">*</span></label>
          <input class="form-control" type="password" id="portal-required" required />
        </div>
      </div>
    </form>

    <div class="mb-5 form-sm">
      <label for="portal-last-name" class="form-label">Last name</label>
      <input type="text" class="form-control" id="portal-last-name" [formField]="fields.lastName"
        aria-describedby="portal-last-name-help" />
      <span id="portal-last-name-help" class="form-text" i18n="@@lastName.help">Your last name must be 8-20 characters.</span>
    </div>

    <p id="portal-policy">Do not share your password.</p>
    <div class="mb-5">
      <label for="portal-password" class="form-label">Password</label>
      <input type="password" class="form-control" id="portal-password"
        aria-describedby="portal-policy portal-password-help portal-password-extra" />
      <div id="portal-password-help" class="form-text text-muted">{{ passwordHelp }}</div>
      <span id="portal-password-extra" class="form-text">Use a unique password.</span>
    </div>

    <div class="mb-5">
      <label for="portal-account" class="form-label">Account ID</label>
      <div class="input-group">
        <span class="input-group-text" id="portal-account-prefix">&#64;</span>
        <input type="text" class="form-control" id="portal-account"
          aria-describedby="portal-account-prefix portal-account-help" />
      </div>
      <div id="portal-account-help" class="form-text text-muted">Your account ID is on your invoice.</div>
    </div>

    <label for="portal-icon" class="form-label">Example search icon left:</label>
    <div class="input-group mb-5">
      <div class="input-group-prepend">
        <span class="input-group-text fa-light fa-search"></span>
      </div>
      <input type="search" class="form-control" id="portal-icon" placeholder="Search" aria-label="Search" />
    </div>

    <nav class="navbar navbar-expand-lg bg-dark-primary mb-3">
      <form class="form-inline mx-3 my-1">
        <div class="input-group flex-nowrap">
          <div class="input-group-prepend text-bg-neutral-alt">
            <span class="input-group-text fa-light fa-search"></span>
          </div>
          <input type="search" id="portal-navbar" class="form-control text-bg-neutral-alt df-input-withicon"
            placeholder="Search" aria-label="Search" />
        </div>
      </form>
    </nav>

    <label class="form-label" for="portal-root-account">Account ID</label>
    <input class="form-control" id="portal-root-account" aria-describedby="portal-root-help" />
    <div id="portal-root-help" class="form-text text-muted" i18n="@@root.help">Your account ID is on your invoice.</div>

    <form>
      <label for="portal-inline" class="col-form-label">Password</label>
      <input type="password" id="portal-inline" class="form-control mx-sm-3 d-inline w-auto"
        aria-describedby="portal-inline-help" />
      <div id="portal-inline-help" class="form-text d-inline text-muted mt-0">Must be 8-20 characters long.</div>
    </form>

    <div>
      <label class="form-label visually-hidden" for="portal-hidden" i18n="@@hidden.label">Hidden label</label>
      <input class="form-control" id="portal-hidden" />
    </div>

    <div>
      <label for="portal-unclassed">Inline label</label>
      <input class="form-control" id="portal-unclassed" />
    </div>

    <div class="form-sm">
      <div class="row mb-5">
        <label for="portal-horizontal" class="col-sm-2 col-form-label">Small first name</label>
        <div class="col-sm-10">
          <input type="text" class="form-control" id="portal-horizontal" placeholder="Small first name" />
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
