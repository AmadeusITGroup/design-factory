import { Component, signal } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';

@Component({
  selector: 'df-demo-collapse-deprecated-fixed',
  templateUrl: './collapse-fixed.html',
  imports: [NgbCollapse]
})
export class DfdCollapseDeprecatedFixed {
  readonly isCollapsed = signal(true);

  public toggleCollapse() {
    this.isCollapsed.update((v) => !v);
  }
}
