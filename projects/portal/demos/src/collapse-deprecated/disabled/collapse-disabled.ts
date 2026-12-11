import { Component, signal } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';

@Component({
  selector: 'df-demo-collapse-deprecated-disabled',
  templateUrl: './collapse-disabled.html',
  imports: [NgbCollapse]
})
export class DfdCollapseDeprecatedDisabled {
  readonly isDisabled = signal(true);
  readonly isCollapsed = signal(true);

  toggleCollapse() {
    if (!this.isDisabled()) {
      this.isCollapsed.update((v) => !v);
    }
  }
}
