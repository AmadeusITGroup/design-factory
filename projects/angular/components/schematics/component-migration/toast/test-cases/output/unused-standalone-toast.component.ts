import { Component } from '@angular/core';
import { DfTooltipModule } from '@design-factory/design-factory';

@Component({
  selector: 'app-unused-standalone-toast',
  template: `<span dfTooltip="Copied">Copy</span>`,
  imports: [DfTooltipModule]
})
export class UnusedStandaloneToastComponent {}
