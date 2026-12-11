import { Component } from '@angular/core';
import { DfToastModule, DfTooltipModule } from '@design-factory/design-factory';

@Component({
  selector: 'app-unused-standalone-toast',
  template: `<span dfTooltip="Copied">Copy</span>`,
  imports: [DfToastModule, DfTooltipModule]
})
export class UnusedStandaloneToastComponent {}
