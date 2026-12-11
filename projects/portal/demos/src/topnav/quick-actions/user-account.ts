import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-user-account',
  template: `
    <div class="d-flex align-items-center gap-2">
      <span class="fal fa-user"></span>
      <strong>JSMITH</strong>
    </div>
    <df-separator class="my-3" />
    <button dfButton appearance="text">
      <span class="fal fa-sign-out"></span>
      <span>Sign out</span>
    </button>
  `,
  host: {
    '[style.display]': "'block'",
    '[style.min-width.px]': '180'
  },
  imports: [DfButton, DfSeparator]
})
export class DfDemoUserAccount {}
