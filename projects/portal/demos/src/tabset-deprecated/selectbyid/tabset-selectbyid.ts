import { Component, signal } from '@angular/core';
import {
  NgbNavContent,
  NgbNav,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';
import { DfButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-tabset-deprecated-selectbyid',
  templateUrl: './tabset-selectbyid.html',
  imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkBase, NgbNavOutlet, DfButton]
})
export class NgbdTabsetSelectbyid {
  readonly active = signal(1);
}
