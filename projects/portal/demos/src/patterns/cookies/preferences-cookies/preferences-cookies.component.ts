import { Component, input } from '@angular/core';
import { FieldTree, FormField, FormRoot } from '@angular/forms/signals';
import { CookiesPreferences } from '../shared-cookies/cookies.preferences';
import {
  DfAccordion,
  DfAccordionItemBody,
  DfAccordionItemInteractive,
  DfAccordionItemInteractiveSection,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-cookies-preferences-example',
  imports: [
    FormField,
    FormRoot,
    DfAccordionItemTitle,
    DfAccordionItemBody,
    DfAccordion,
    DfAccordionItemInteractive,
    DfAccordionItemInteractiveSection,
    DfSeparator,
    DfToggle
  ],
  styles: `
    @media (max-width: 767px) {
      .font-size-mobile {
        font-size: 14px;
      }
    }
  `,
  template: `
    <form [formRoot]="form()">
      <div class="pb-5">
        <p>
          Cookies are very small text files that are stored on your computer when you visit a website. We use cookies
          for a variety of purposes and to enhance your online experience on our website.
          <br />
          <br />
          Read more about the <a href="javascript:void(0);">Amadeus Privacy Policy</a> and the
          <a href="javascript:void(0);">Cookies policy</a>
        </p>
      </div>
      <df-accordion [itemHeadingLevel]="2" [arrowPosition]="'start'">
        <df-accordion-item-interactive>
          <ng-template dfAccordionItemTitle>Essential cookies</ng-template>
          <ng-template dfAccordionItemInteractiveSection>Always active</ng-template>
          <ng-template dfAccordionItemBody
            >These cookies are essential for the website to work correctly, to provide the services you use, to save
            your cookie preferences, and to create anonymous traffic reports.
            <br />
            <p class="text-warning">They are mandatory for our site and cannot be turned off.</p>
            <div class="d-flex flex-column col-12 mt-5 font-size-mobile">
              <div class="d-flex col-12 ">
                <p class="m-0 col-4 p-3"><strong>Cookie</strong></p>
                <p class="p-3">prxCookie</p>
              </div>
              <div class="d-inline-flex col-12">
                <p class="m-0 col-4 p-3"><strong>Duration</strong></p>
                <p class="p-3">6 months</p>
              </div>
              <div class="d-inline-flex col-12">
                <p class="m-0 col-4 p-3"><strong>Description</strong></p>
                <p class="p-3">LoreAnim pariatur cliche reprehenderit, enim eiusmod</p>
              </div>
              <df-separator class="my-2" />
              <div class="d-inline-flex col-12">
                <p class="m-0 col-4 p-3"><strong>Cookie</strong></p>
                <p class="p-3">um_jst</p>
              </div>
              <div class="d-inline-flex col-12">
                <p class="m-0 col-4 p-3"><strong>Duration</strong></p>
                <p class="p-3">12 months</p>
              </div>
              <div class="d-inline-flex col-12">
                <p class="m-0 col-4 p-3"><strong>Description</strong></p>
                <p class="p-3">LoreAnim pariatur cliche reprehenderit, enim eiusmod</p>
              </div>
            </div>
          </ng-template>
        </df-accordion-item-interactive>
        <df-accordion-item-interactive>
          <ng-template dfAccordionItemTitle>Performance cookies</ng-template>
          <ng-template dfAccordionItemInteractiveSection>
            <df-toggle #toggle [formField]="form().performance" aria-label="Performance cookies">
              {{ toggle.checked() ? 'Active' : 'Inactive' }}
            </df-toggle>
          </ng-template>
          <ng-template dfAccordionItemBody
            >Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.
          </ng-template>
        </df-accordion-item-interactive>
        <df-accordion-item-interactive>
          <ng-template dfAccordionItemTitle>Functionality cookies</ng-template>
          <ng-template dfAccordionItemInteractiveSection>
            <df-toggle #toggle [formField]="form().functionality" aria-label="Functionality cookies">
              {{ toggle.checked() ? 'Active' : 'Inactive' }}
            </df-toggle>
          </ng-template>
          <ng-template dfAccordionItemBody
            >Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.
          </ng-template>
        </df-accordion-item-interactive>
        <df-accordion-item-interactive>
          <ng-template dfAccordionItemTitle>Targeting cookies</ng-template>
          <ng-template dfAccordionItemInteractiveSection>
            <df-toggle #toggle [formField]="form().targeting" aria-label="Targeting cookies">
              {{ toggle.checked() ? 'Active' : 'Inactive' }}
            </df-toggle>
          </ng-template>
          <ng-template dfAccordionItemBody
            >Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.
          </ng-template>
        </df-accordion-item-interactive>
      </df-accordion>
    </form>
  `
})
export default class CookiesPreferencesComponent {
  readonly form = input.required<FieldTree<CookiesPreferences>>();
}
