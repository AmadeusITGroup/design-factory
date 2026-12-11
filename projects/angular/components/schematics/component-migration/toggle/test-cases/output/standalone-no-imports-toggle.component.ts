import { DfToggle } from '@design-factory/angular/toggle';
import { DfLabel } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';

@Component({
  selector: 'app-standalone-no-imports-toggle',
  template: `
    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle1">Active</df-label>
    <df-toggle #dfToggle1 disabled [checked]="true">On</df-toggle>
  `,
  imports: [DfToggle, DfLabel]
})
export class StandaloneNoImportsToggleComponent {}
