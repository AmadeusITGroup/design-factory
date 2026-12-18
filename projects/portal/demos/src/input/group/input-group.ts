import { Component, signal } from '@angular/core';
import { COUNTRIES } from './option-countries';
import { DfIconButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import {
  DfAddonEnd,
  DfAddonStart,
  DfAddonText,
  DfInput,
  DfInputClear,
  DfInputGroup,
  DfNumberInput
} from '@design-factory/angular/input';
import { DfSelect, DfSelectOptionTemplate, DfSelectValueTemplate } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-input-group',
  templateUrl: './input-group.html',
  imports: [
    DfAddonEnd,
    DfAddonStart,
    DfAddonText,
    DfIcon,
    DfIconButton,
    DfInput,
    DfInputClear,
    DfInputGroup,
    DfNumberInput,
    DfSelect,
    DfSelectOptionTemplate,
    DfSelectValueTemplate
  ],
  styles: `
    .flag {
      width: 1.5rem;
      height: 1rem;
      outline: 1px solid var(--df-color-inert-neutral-main-border);
      outline-offset: -1px;
    }
  `
})
export class DfDemoInputGroup {
  readonly search = signal('London');
  readonly showPassword = signal(false);
  readonly price = signal<number | null>(null);
  readonly phone = signal('');

  readonly countries = COUNTRIES.map((country) => ({
    value: { name: country.name, code: country.code, flag: `data:image/svg+xml,${encodeURIComponent(country.flag)}` },
    label: `${country.name} (${country.code})`
  }));
  readonly country = signal(this.countries.find(({ value }) => value.code === '+33')?.value ?? null);
}
