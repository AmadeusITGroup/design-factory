import { Component } from '@angular/core';

@Component({
  selector: 'app-projected-icon-button',
  template: `
    <button class="btn btn-danger df-btn-icononly" aria-label="Delete">
      <span class="custom-delete-icon" aria-hidden="true"></span>
    </button>
    <a class="btn btn-outline-primary df-btn-icononly" href="/icon" aria-label="Bluetooth">
      <i class="product-icon bluetooth"></i>
    </a>
    <button class="btn btn-primary df-btn-icononly">
      <span class="custom-close-icon"></span>
    </button>
    <button class="btn btn-neutral df-btn-icononly" [attr.aria-label]="settingsLabel">
      <span class="custom-settings-icon"></span>
    </button>
    <button class="btn btn-neutral df-btn-icononly" prefixAriaLabelledby="shortcutLabel">
      <span class="custom-shortcut-icon"></span>
    </button>
    <button class="btn btn-primary df-btn-icononly" aria-label="Dynamic icon">
      <span [class]="iconClass"></span>
    </button>
    <button class="btn btn-primary df-btn-icononly" aria-label="Complex icon">
      <span class="custom-main-icon"></span>
      <span class="custom-badge-icon"></span>
    </button>
  `
})
export class ProjectedIconButtonComponent {
  iconClass = 'custom-dynamic-icon';
  settingsLabel = 'Settings';
}
