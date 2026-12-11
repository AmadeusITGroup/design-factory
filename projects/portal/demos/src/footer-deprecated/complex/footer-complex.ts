import { NgTemplateOutlet } from '@angular/common';
import { Component, signal } from '@angular/core';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { DfAmadeusLogoComponent } from '@design-factory/design-factory/amadeus-logo';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-footer-deprecated-complex',
  templateUrl: './footer-complex.html',
  imports: [
    NgTemplateOutlet,
    DfAccordion,
    DfAccordionItem,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfDropdown,
    DfDropdownToggle,
    DfDropdownItemButton,
    DfAmadeusLogoComponent,
    DfButton,
    DfIconButton,
    DfSeparator
  ]
})
export class DfdFooterDeprecatedComplex {
  readonly languageOptions = ['English'];
  readonly languageSelected = signal('English');
  readonly isMd = trackWindow('md');
}
