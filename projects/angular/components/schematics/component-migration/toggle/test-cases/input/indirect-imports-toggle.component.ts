import { Component } from '@angular/core';
import { FormField } from '@angular/forms/signals';

const MIGRATION_IMPORTS = [FormField];

@Component({
  selector: 'app-indirect-imports-toggle',
  template: `
    <div class="form-check form-switch">
      <label class="form-check-label df-form-switch-name"
        >Connection
        <div class="df-form-switch-container">
          <input class="form-check-input" [formField]="connectionForm" type="checkbox" />
          <span class="form-check-label">On</span>
        </div>
      </label>
    </div>
  `,
  imports: MIGRATION_IMPORTS
})
export class IndirectImportsToggleComponent {
  connectionForm = null;
}
