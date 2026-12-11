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
import { DfAlert } from '@design-factory/angular/alert';

@Component({
  selector: 'df-demo-tabset-deprecated-keep-content',
  templateUrl: './tabset-keep-content.html',
  imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkBase, NgbNavOutlet, DfAlert]
})
export class NgbdTabsetKeepContent {
  readonly active = signal(1);
}
