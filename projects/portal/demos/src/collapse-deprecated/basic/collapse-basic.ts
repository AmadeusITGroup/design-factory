import { Component, signal } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';

@Component({
  selector: 'df-demo-collapse-deprecated-basic',
  templateUrl: './collapse-basic.html',
  imports: [NgbCollapse]
})
export class DfdCollapseDeprecatedBasic {
  readonly isCollapsed = signal(true);

  toggleCollapse() {
    this.isCollapsed.update((v) => !v);
  }
}
