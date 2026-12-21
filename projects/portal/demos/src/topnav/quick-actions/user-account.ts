import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-user-account',
  template: `
    <div class="d-flex align-items-center gap-2">
      <df-icon class="fal fa-user" />
      <strong>JSMITH</strong>
    </div>
    <df-separator class="my-3" />
    <button dfButton appearance="text">
      <df-icon class="fal fa-sign-out" />
      <span>Sign out</span>
    </button>
  `,
  host: {
    '[style.display]': "'block'",
    '[style.min-width.px]': '180'
  },
  imports: [DfButton, DfIcon, DfSeparator]
})
export class DfDemoUserAccount {}
