import { Component, signal } from '@angular/core';
import { DfAmadeusLogoComponent } from '@design-factory/design-factory/amadeus-logo';
import { NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap/dropdown';

@Component({
  selector: 'e2e-footer-basic',
  host: { class: 'd-block p-6' },
  template: `
    <div><!-- The content of the page should go here --></div>
    <div class="df-app-footer pb-3">
      <hr class="my-7 my-md-5" />
      <div class="df-app-footer-line flex-md-row flex-column">
        <a class="df-footer-brand mb-3 mb-md-0" href="https://amadeus.com" target="_blank">
          <df-amadeus-logo svgClass="df-logo-dim" />
        </a>
        <div class="ms-5">© Amadeus IT Group SA</div>
        <div class="d-flex flex-row ms-md-auto column-gap-5 df-app-footer-links order-1">
          <!-- Remove spans when after PPI-4074 merged -->
          <span><a href="javascript:void(0);">Link 1</a></span>
          <span><a href="javascript:void(0);">Link 2</a></span>
          <span><a href="javascript:void(0);">Link 3</a></span>
        </div>
        <div class="ms-md-7 order-0 order-md-2 my-7 my-md-5 my-md-0" ngbDropdown placement="top-end">
          <button type="button" class="btn btn-outline-primary" ngbDropdownToggle>
            <span class="fa-light fa-globe me-2" aria-hidden="true"></span>
            {{ languageSelected() }}
          </button>
          <div ngbDropdownMenu>
            @for (label of languageOptions; track label) {
              <button
                ngbDropdownItem
                [class.active]="label === languageSelected()"
                (click)="languageSelected.set(label)"
              >
                {{ label }}
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, DfAmadeusLogoComponent]
})
export class LegacyFooterBasic {
  readonly languageOptions = ['English'];
  readonly languageSelected = signal('English');
}
