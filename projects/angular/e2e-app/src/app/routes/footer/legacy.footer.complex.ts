import { NgTemplateOutlet } from '@angular/common';
import { Component, signal } from '@angular/core';
import { DfAmadeusLogoComponent } from '@design-factory/design-factory/amadeus-logo';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap/accordion';
import { NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap/dropdown';
import { matchesMediaQuery } from '../../shared/matches-media-query';

@Component({
  selector: 'e2e-footer-complex',
  host: { class: 'd-block p-6' },
  template: `
    <ng-template #sectionLinks>
      <div class="df-app-footer-links">
        <div><a href="javascript:void(0);">Link 1</a></div>
        <div><a href="javascript:void(0);">Link 2</a></div>
        <div><a href="javascript:void(0);">Link 3</a></div>
        <div><a href="javascript:void(0);">Link 4</a></div>
      </div>
    </ng-template>

    <div><!-- The content of the page should go here --></div>
    <div class="df-app-footer pt-3 pb-3">
      <hr class="my-8" />
      <div class="df-app-footer-line flex-md-row flex-column justify-content-between mb-8">
        <a class="df-footer-brand mb-3 mb-md-0" href="https://amadeus.com" target="_blank">
          <df-amadeus-logo svgClass="df-logo-dim" />
        </a>
        <div class="mt-7 mt-md-0" ngbDropdown placement="top-end">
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
      @if (isMd()) {
        <div class="df-app-footer-line align-items-stretch">
          <div class="col-2">
            <h5 class="text-nowrap"><strong>Section 1</strong></h5>
            <ng-container *ngTemplateOutlet="sectionLinks" />
          </div>
          <div class="col-2">
            <h5 class="text-nowrap"><strong>Section 2</strong></h5>
            <ng-container *ngTemplateOutlet="sectionLinks" />
          </div>
          <div class="col-2">
            <h5 class="text-nowrap"><strong>Section 3</strong></h5>
            <ng-container *ngTemplateOutlet="sectionLinks" />
          </div>
          <div class="col-2">
            <h5 class="text-nowrap"><strong>Section 4</strong></h5>
            <ng-container *ngTemplateOutlet="sectionLinks" />
          </div>
          <div class="col-2">
            <h5 class="text-nowrap"><strong>Section 5</strong></h5>
            <ng-container *ngTemplateOutlet="sectionLinks" />
          </div>
          <div class="col-2">
            <h5 class="text-nowrap"><strong>Section 6</strong></h5>
            <ng-container *ngTemplateOutlet="sectionLinks" />
          </div>
        </div>
      } @else {
        <div ngbAccordion>
          @for (section of [1, 2, 3, 4, 5, 6]; track section) {
            <div ngbAccordionItem>
              <h2 ngbAccordionHeader>
                <button ngbAccordionButton>
                  <strong>Section {{ section }}</strong>
                </button>
              </h2>
              <div ngbAccordionCollapse>
                <div ngbAccordionBody>
                  <ng-template><ng-container *ngTemplateOutlet="sectionLinks" /></ng-template>
                </div>
              </div>
            </div>
          }
        </div>
      }
      <div class="df-app-footer-line flex-md-row flex-column mt-8">
        <strong class="h4 mb-0">Keep up to date on news, trends and updates</strong>
        <button type="button" class="btn btn-outline-primary ms-0 ms-md-7 mt-4 mt-md-0">Subscribe now</button>
      </div>
      <hr class="my-8" />
      <div class="df-app-footer-line flex-column flex-md-row">
        <div class="ms-2 mb-4 mb-md-0">© Amadeus IT Group SA</div>
        <div class="d-flex flex-row ms-7 column-gap-5 mb-4 mb-md-0 df-app-footer-links">
          <!-- Remove spans when after PPI-4074 merged -->
          <span><a href="javascript:void(0);">Link 1</a></span>
          <span><a href="javascript:void(0);">Link 2</a></span>
          <span><a href="javascript:void(0);">Link 3</a></span>
        </div>
        <div class="ms-md-auto mb-4 mb-md-0 order-0 order-md-2 d-flex flex-nowrap column-gap-3">
          <a
            href="https://www.facebook.com/AmadeusITGroup/"
            target="_blank"
            aria-label="Facebook"
            class="btn btn-outline-neutral df-btn-tertiary btn-lg df-btn-icononly df-link-icononly fa-brands fa-facebook-f"
          ></a>
          <a
            href="https://www.instagram.com/amadeusitgroup/"
            target="_blank"
            aria-label="Instagram"
            class="btn btn-outline-neutral df-btn-tertiary btn-lg df-btn-icononly df-link-icononly fa-brands fa-instagram"
          ></a>
          <a
            href="https://twitter.com/AmadeusITGroup"
            target="_blank"
            aria-label="Twitter"
            class="btn btn-outline-neutral df-btn-tertiary btn-lg df-btn-icononly df-link-icononly fa-brands fa-x-twitter"
          ></a>
          <a
            href="https://www.youtube.com/user/AmadeusITGroup"
            target="_blank"
            aria-label="Youtube"
            class="btn btn-outline-neutral df-btn-tertiary btn-lg df-btn-icononly df-link-icononly fa-brands fa-youtube"
          ></a>
          <a
            href="https://www.linkedin.com/company/amadeus"
            target="_blank"
            aria-label="LinkedIn"
            class="btn btn-outline-neutral df-btn-tertiary btn-lg df-btn-icononly df-link-icononly fa-brands fa-linkedin-in"
          ></a>
        </div>
      </div>
    </div>
  `,
  imports: [
    NgTemplateOutlet,
    NgbAccordionModule,
    NgbDropdown,
    NgbDropdownToggle,
    NgbDropdownMenu,
    NgbDropdownItem,
    DfAmadeusLogoComponent
  ]
})
export class LegacyFooterComplex {
  readonly languageOptions = ['English'];
  readonly languageSelected = signal('English');
  readonly isMd = matchesMediaQuery('(min-width: 768px)');
}
