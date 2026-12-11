import { Component } from '@angular/core';
import { FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-canonical-toggle',
  template: `
    <a href="#dfToggle1">Connection details</a>

    <div class="form-check form-switch">
      <label class="form-check-label df-form-switch-name" title="{{ toggleTitle }}"
        >Connection
        <div class="df-form-switch-container">
          <input class="form-check-input" [formField]="connectionForm" type="checkbox" />
          <span class="form-check-label">{{ connected() ? 'On' : 'Off' }}</span>
        </div>
      </label>
    </div>

    <div class="form-check form-switch">
      <label class="form-check-label df-form-switch-name"
        >Notifications
        <div class="df-form-switch-container">
          <input class="form-check-input df-switch-success" [formField]="notificationsForm" type="checkbox" />
          <span class="form-check-label">{{ notifications() ? 'On' : 'Off' }}</span>
        </div>
      </label>
    </div>

    <div class="form-check form-switch">
      <label class="form-check-label df-form-switch-name df-form-switch-name-disabled"
        >Active
        <div class="df-form-switch-container">
          <input class="form-check-input" type="checkbox" disabled checked />
          <span class="form-check-label">On</span>
        </div>
      </label>
    </div>

    <form class="form-sm mb-5">
      <div class="form-check form-switch">
        <label class="form-check-label df-form-switch-name"
          >Small
          <div class="df-form-switch-container">
            <input class="form-check-input df-toggle-primary" [formField]="smallForm" type="checkbox" />
            <span class="form-check-label">{{ small() ? 'On' : 'Off' }}</span>
          </div>
        </label>
      </div>
    </form>

    <div class="form-lg">
      <div class="form-check form-switch">
        <label class="form-check-label df-form-switch-name"
          >Large
          <div class="df-form-switch-container">
            <input class="form-check-input" [formField]="largeForm" type="checkbox" />
            <span class="form-check-label">{{ large() ? 'On' : 'Off' }}</span>
          </div>
        </label>
      </div>
    </div>

    <div class="form-check form-switch">
      <label class="form-check-label df-form-switch-name" for="basic1"
        >Connection
        <div class="df-form-switch-container">
          <input
            class="form-check-input"
            [(ngModel)]="basicToggle"
            name="basic1"
            type="checkbox"
            id="basic1"
            [disabled]="disabled"
          />
          <span class="form-check-label">{{ basicToggle ? 'On' : 'Off' }}</span>
        </div>
      </label>
    </div>

    <div class="form-check form-switch form-switch-sm">
      <label class="form-check-label df-form-switch-name d-inline-block" prefixFor="customer-view">
        <span class="customer-view-label text-nowrap" [class.invisible]="connected()" i18n>Customer view</span>
        <div class="flex flex-nowrap df-form-switch-container">
          <input
            class="form-check-input"
            analyticEvent="CustomerView"
            [ngModel]="basicToggle"
            (ngModelChange)="basicToggle = $event"
            name="customer-view"
            type="checkbox"
            prefixId="customer-view"
          />
          @if (connected()) {
            <span class="form-check-label"></span>
          } @else {
            <span class="form-check-label" i18n>Off</span>
          }
        </div>
      </label>
    </div>
  `,
  styleUrl: './canonical-toggle.component.scss',
  imports: [FormField]
})
export class CanonicalToggleComponent {
  connectionForm = null;
  notificationsForm = null;
  smallForm = null;
  largeForm = null;
  connected = () => true;
  notifications = () => true;
  small = () => true;
  large = () => true;
  basicToggle = false;
  disabled = false;
}
