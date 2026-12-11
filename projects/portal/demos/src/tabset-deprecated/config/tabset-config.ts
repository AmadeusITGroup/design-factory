import { Component, inject } from '@angular/core';
import {
  NgbNavConfig,
  NgbNavContent,
  NgbNav,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  selector: 'df-demo-tabset-deprecated-config',
  templateUrl: './tabset-config.html',
  providers: [NgbNavConfig],
  imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkBase, NgbNavOutlet]
})
export class NgbdTabsetConfig {
  constructor() {
    // customize default values of navs used by this component tree
    const config = inject(NgbNavConfig);
    config.destroyOnHide = false;
    config.roles = false;
  }
}
