import { Component } from '@angular/core';
import { FormField } from '@angular/forms/signals';

const MIGRATION_IMPORTS = [FormField];

@Component({
  selector: 'app-indirect-imports-toggle',
  template: `
    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle1">Connection</df-label>
    <df-toggle #dfToggle1 [formField]="connectionForm">On</df-toggle>
  `,
  // TODO(df-migration toggle.indirect-component-imports): Component imports use an indirect value. Add DfLabel and DfToggle after verifying its shape.
  imports: MIGRATION_IMPORTS
})
export class IndirectImportsToggleComponent {
  connectionForm = null;
}
