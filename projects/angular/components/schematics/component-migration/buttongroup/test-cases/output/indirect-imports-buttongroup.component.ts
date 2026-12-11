import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';

const COMPONENT_IMPORTS = [DfButton];

@Component({
  selector: 'app-indirect-imports-buttongroup',
  template: `
    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-button-group aria-label="Indirect import actions">
      <button dfButton>One</button>
      <button dfButton>Two</button>
    </df-button-group>
  `,
  // TODO(df-migration buttongroup.indirect-component-imports): Component imports use an indirect value. Add DfButtonGroup after verifying its shape.
  imports: COMPONENT_IMPORTS
})
export class IndirectImportsButtongroupComponent {}
