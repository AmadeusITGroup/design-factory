import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/angular/buttongroup/radiobutton';
import {
  NgbNav,
  NgbNavContent,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  selector: 'df-demo-tabset-deprecated-orientation',
  templateUrl: './tabset-orientation.html',
  imports: [
    NgbNavContent,
    NgbNav,
    NgbNavItem,
    NgbNavItemRole,
    NgbNavLink,
    NgbNavLinkBase,
    NgbNavOutlet,
    FormField,
    DfRadioButton,
    DfRadioButtonGroup
  ]
})
export class NgbdTabsetOrientation {
  readonly currentOrientation = signal('horizontal');
  readonly currentOrientationForm = form(this.currentOrientation);
}
