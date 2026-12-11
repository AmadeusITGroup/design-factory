import { Component, signal } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';

@Component({
  selector: 'df-demo-navbar-superheader',
  templateUrl: './navbar-superheader.html',
  imports: [NgbCollapse]
})
export class DfdNavbarSuperheader {
  readonly navbarCollapsed = signal(true);

  toggleCollapse() {
    this.navbarCollapsed.update((v) => !v);
  }
}
