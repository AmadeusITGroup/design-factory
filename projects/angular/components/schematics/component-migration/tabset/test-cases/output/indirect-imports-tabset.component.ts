import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export const TabsetImports = [CommonModule];

@Component({
  selector: 'app-indirect-imports-tabset',
  template: `
    <df-tabset aria-label="Indirect">
      <df-tab id="a" label="A">
        <ng-template dfTabContent>A content</ng-template>
      </df-tab>
    </df-tabset>
  `,
  // TODO(df-migration tabset.indirect-component-imports): Component imports use an indirect value. Add the required DF tabset imports after verifying its shape.
  imports: TabsetImports
})
export class IndirectImportsTabsetComponent {}
