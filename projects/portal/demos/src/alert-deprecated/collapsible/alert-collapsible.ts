import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';
@Component({
  selector: 'df-demo-alert-deprecated-collapsible',
  templateUrl: './alert-collapsible.html',
  imports: [DfInsertIconDirective, NgbAlert, NgbCollapse]
})
export class NgbdAlertCollapsible {
  readonly isCollapsed = signal(false);

  toggleCollapse() {
    this.isCollapsed.update((v) => !v);
  }
}
