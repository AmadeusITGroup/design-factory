import { Component, inject, signal, ViewEncapsulation } from '@angular/core';
import { COUNTRIES } from './option-countries';
import {
  DfAddonEnd,
  DfAddonStart,
  DfAddonText,
  DfInput,
  DfInputClear,
  DfInputGroup,
  DfNumberInput
} from '@design-factory/angular/input';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'df-demo-input-group',
  templateUrl: './input-group.html',
  imports: [
    DfAddonEnd,
    DfAddonStart,
    DfAddonText,
    DfDropdown,
    DfDropdownItemButton,
    DfDropdownToggle,
    DfInput,
    DfInputClear,
    DfInputGroup,
    DfNumberInput
  ],
  styles: `
    .flag svg {
      width: 1.875rem;
      height: 1.25rem;
    }
  `,
  encapsulation: ViewEncapsulation.None
})
export class DfDemoInputGroup {
  readonly search = signal('London');
  readonly price = signal<number | null>(null);
  readonly phone = signal('');

  readonly countries = COUNTRIES;
  readonly selectedCountry = signal(this.countries[0]);
  readonly domSanitizer = inject(DomSanitizer);
}
