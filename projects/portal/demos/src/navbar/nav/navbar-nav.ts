import { Component, signal } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';

@Component({
  selector: 'df-demo-navbar-nav',
  templateUrl: './navbar-nav.html',
  imports: [NgbCollapse]
})
export class DfdNavbarNav {
  readonly navbarCollapsed = signal(true);
  readonly navbarCollapsed2 = signal(true);

  toggleFirstCollapse() {
    this.navbarCollapsed.update((v) => !v);
  }
  toggleSecondCollapse() {
    this.navbarCollapsed2.update((v) => !v);
  }
}
