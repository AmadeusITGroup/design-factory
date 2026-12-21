import { Component, signal, inject } from '@angular/core';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DfIcon } from '@design-factory/angular/icon';
import { DfAmadeusLogoComponent } from '@design-factory/design-factory/amadeus-logo';
import { CookieService } from './cookies.service';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-cookies-footer',
  imports: [DfDropdown, DfDropdownToggle, DfDropdownItemButton, DfIcon, DfAmadeusLogoComponent, DfSeparator],
  template: ` <df-separator class="mb-7 mb-md-5 mt-0" />
    <div class="df-app-footer pb-3 p-5">
      <div class="df-app-footer-line flex-md-row flex-column">
        <a class="df-footer-brand mb-3 mb-md-0" href="https://amadeus.com" target="_blank">
          <df-amadeus-logo svgClass="df-logo-dim" />
        </a>
        <div class="ms-5">© Amadeus IT Group SA</div>
        <div class="d-flex flex-row ms-md-auto column-gap-5 df-app-footer-links order-1">
          <span><a href="javascript:void(0);" (click)="cookieService.openModal()">Cookies preferences</a></span>
        </div>
        <div class="ms-md-7 order-0 order-md-2 my-7 my-md-5 my-md-0">
          <button [dfDropdownToggle]="cookiesFooterLanguageMenu" appearance="outline">
            <df-icon class="fal fa-globe" />
            {{ languageSelected() }}
          </button>
          <df-dropdown #cookiesFooterLanguageMenu>
            @for (label of languageOptions; track label) {
              <button dfDropdownItem [active]="label === languageSelected()" (click)="languageSelected.set(label)">
                {{ label }}
              </button>
            }
          </df-dropdown>
        </div>
      </div>
    </div>`
})
export class CookiesFooterPatternComponent {
  readonly cookieService = inject(CookieService);
  readonly languageOptions = ['English'];
  readonly languageSelected = signal('English');
}
