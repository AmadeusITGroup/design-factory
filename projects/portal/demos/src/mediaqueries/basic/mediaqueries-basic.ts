import { Component } from '@angular/core';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-mediaqueries-basic',
  imports: [DfButton],
  template: `
    <button dfButton [appearance]="isMd() ? 'solid' : 'outline'">Apply</button>
    @if (isMd()) {
      <button dfButton appearance="outline" class="ms-2">Cancel</button>
    }
  `
})
export class DfDemoMediaqueriesBasic {
  readonly isMd = trackWindow('md');
}
