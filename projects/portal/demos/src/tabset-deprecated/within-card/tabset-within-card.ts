import { Component } from '@angular/core';
import {
  NgbNavContent,
  NgbNav,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  selector: 'df-demo-tabset-deprecated-within-card',
  templateUrl: './tabset-within-card.html',
  imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkBase, NgbNavOutlet]
})
export class NgbdTabsetWithinCard {}
