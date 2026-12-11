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
  selector: 'df-demo-tabset-deprecated-justify',
  templateUrl: './tabset-justify.html',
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
export class NgbdTabsetJustify {
  readonly currentJustify = signal('justify-content-start');
  readonly currentJustifyForm = form(this.currentJustify);
}
