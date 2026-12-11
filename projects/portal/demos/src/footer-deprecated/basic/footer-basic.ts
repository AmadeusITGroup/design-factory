import { Component, signal } from '@angular/core';
import { DfAmadeusLogoComponent } from '@design-factory/design-factory/amadeus-logo';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';

@Component({
  selector: 'df-demo-footer-deprecated-basic',
  templateUrl: './footer-basic.html',
  imports: [DfDropdown, DfDropdownToggle, DfDropdownItemButton, DfAmadeusLogoComponent, DfSeparator]
})
export class DfdFooterDeprecatedBasic {
  readonly languageOptions = ['English'];
  readonly languageSelected = signal('English');
}
