import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';

const COMPONENT_IMPORTS = [DfButton];

@Component({
  selector: 'app-indirect-imports-buttongroup',
  template: `
    <div class="btn-group" aria-label="Indirect import actions">
      <button dfButton appearance="outline">One</button>
      <button dfButton appearance="outline">Two</button>
    </div>
  `,
  imports: COMPONENT_IMPORTS
})
export class IndirectImportsButtongroupComponent {}
