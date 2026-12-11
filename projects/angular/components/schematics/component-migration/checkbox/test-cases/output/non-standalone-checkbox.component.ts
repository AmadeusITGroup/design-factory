import { Component } from '@angular/core';

@Component({
  selector: 'app-non-standalone-checkbox',
  template: `
    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox id="module-updates" formControlName="updates">Receive updates</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-checkbox-button-group role="group" aria-label="Module content types" appearance="outline">
  <df-checkbox-button id="module-images" formControlName="images">Images</df-checkbox-button>
  <df-checkbox-button id="module-videos" formControlName="videos">Videos</df-checkbox-button>
</df-checkbox-button-group>
  `,
  standalone: false
})
export class NonStandaloneCheckboxComponent {}
