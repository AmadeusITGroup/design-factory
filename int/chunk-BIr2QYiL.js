import{t as c}from"./chunk-C_9TpnPO.js";import{n as j,t as L}from"./chunk-BWSpLIur.js";import"./chunk-DTZ9i6Vn.js";import"./chunk-CFo_ZR7g.js";import"./chunk-Qetc0F35.js";import{Bo as aE,Cs as lS,Pa as Nv,Ui as $s,Us as sM,Wo as bd,Zo as dS,ho as WS,ms as ib,to as Sv,ys as k$,zs as q$}from"./main-SGWUJFZ6.js";function x(n,r){if(n&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),n&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function w(n,r){if(n&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),n&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var l=class n{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Cookies pattern`);this.layout=k$(`default`);this.files=[{name:`cookies.ts`,code:`import { afterNextRender, Component, inject } from '@angular/core';
import { CookiesFooterPatternComponent } from './shared-cookies/footer.component';
import { CookieService } from './shared-cookies/cookies.service';
import { NgOptimizedImage } from '@angular/common';
import { DfTopNav, DfTopNavBrand } from '@design-factory/angular/topnav';

@Component({
  selector: 'df-demo-pattern-cookies',
  imports: [DfTopNav, DfTopNavBrand, CookiesFooterPatternComponent, NgOptimizedImage],
  template: \`
    <div class="vh-100 d-flex flex-column">
      <df-topnav>
        <df-topnav-brand product="Design Factory" />
      </df-topnav>
      <div class="position-relative h-100 overflow-hidden">
        <img
          ngSrc="assets/img/patterns/cookies/examples/background_amadeus.webp"
          fill
          alt="Responsive image"
          class="object-fit-cover"
        />
      </div>
      <df-demo-cookies-footer />
    </div>
  \`
})
export class DfdPatternCookies {
  constructor() {
    const cookieService = inject(CookieService);
    afterNextRender(() => cookieService.openModal('default'));
  }
}
`},{name:`default-cookies.component.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-cookies-default-example',
  template: \`
    <div>
      <p>[Product name] uses cookies to give you a better browsing experience.</p>
      <p>
        Selecting "<strong>Reject All</strong>" will activate only the essential cookies required for the website's
        operation, which cannot be turned off.
        <br />
        <br />
        By choosing "<strong>Accept all</strong>" you enable all cookies, enhancing your user experience and allowing us
        to promote our services to you. Alternatively, you can specify your cookie preferences by clicking on "<strong
          >Cookie preferences</strong
        >".
      </p>
      <p>
        Read more about the <a href="javascript:void(0);">Amadeus Privacy Policy</a> and the
        <a href="javascript:void(0);">Cookies policy</a>
      </p>
    </div>
  \`
})
export default class CookiesDefaultComponent {}
`},{name:`preferences-cookies.component.ts`,code:`import { Component, input } from '@angular/core';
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
  styles: \`
    @media (max-width: 767px) {
      .font-size-mobile {
        font-size: 14px;
      }
    }
  \`,
  template: \`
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
  \`
})
export default class CookiesPreferencesComponent {
  readonly form = input.required<FieldTree<CookiesPreferences>>();
}
`},{name:`cookies-modal.component.ts`,code:`import { Component, inject } from '@angular/core';
import { CookieService } from './cookies.service';
import CookiesDefaultComponent from '../default-cookies/default-cookies.component';
import CookiesPreferencesComponent from '../preferences-cookies/preferences-cookies.component';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import {
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalHeader,
  DfModalSecondaryActions
} from '@design-factory/angular/modal';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'df-demo-cookies-modal-example',
  imports: [
    CookiesDefaultComponent,
    CookiesPreferencesComponent,
    DfIconButton,
    DfModalBody,
    DfModalHeader,
    DfButton,
    DfModalActions,
    DfModalClose,
    DfIcon,
    DfModalSecondaryActions
  ],
  template: \`
    @switch (cookies.page()) {
      @case ('default') {
        <df-modal-header>
          <df-icon class="fa-solid fa-cookie-bite" />
          We use cookies
        </df-modal-header>

        <df-modal-body>
          <df-demo-cookies-default-example />
        </df-modal-body>

        <df-modal-actions>
          <df-modal-secondary-actions>
            <button dfButton appearance="text" (click)="cookies.page.set('preferences')">Cookie preferences</button>
          </df-modal-secondary-actions>
          <button dfButton dfModalClose="dismiss-all">Reject all</button>
          <button dfButton dfModalClose="accept-all" autofocus>Accept all</button>
        </df-modal-actions>
      }
      @case ('preferences') {
        <df-modal-header>
          <button
            dfIconButton
            appearance="text"
            class="fa-arrow-left"
            (click)="cookies.page.set('default')"
            aria-label="Back to cookies overview"
          ></button>
          Cookie preferences
        </df-modal-header>
        <df-modal-body>
          <df-demo-cookies-preferences-example [form]="cookies.preferences" />
        </df-modal-body>
        <df-modal-actions>
          <button dfButton dfModalClose="dismiss-all">Reject all</button>
          <button dfButton dfModalClose="accept-all" autofocus>Accept all</button>
          <button dfButton dfModalClose="save-preferences">Save preferences</button>
        </df-modal-actions>
      }
    }
  \`
})
export class CookiesModalComponent {
  protected readonly cookies = inject(CookieService);
}
`},{name:`cookies.preferences.ts`,code:`export interface CookiesPreferences {
  performance: boolean;
  functionality: boolean;
  targeting: boolean;
}
`},{name:`cookies.service.spec.ts`,code:`import { beforeEach, describe, expect, it } from 'vitest';
import { CookieService } from './cookies.service';
import { TestBed } from '@angular/core/testing';

describe('CookieService', () => {
  let service: CookieService;

  beforeEach(() => {
    service = TestBed.inject(CookieService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('rejectAll', () => {
    it('should set all preferences to false', () => {
      service.preferences().value.set({
        performance: false,
        functionality: true,
        targeting: false
      });
      service.rejectAll();
      expect(service.preferences().value()).toEqual({
        performance: false,
        functionality: false,
        targeting: false
      });
      service.preferences().value.set({
        performance: true,
        functionality: true,
        targeting: true
      });
      service.rejectAll();
      expect(service.preferences().value()).toEqual({
        performance: false,
        functionality: false,
        targeting: false
      });
    });
  });
  describe('acceptAll', () => {
    it('should set all preferences to true', () => {
      service.preferences().value.set({
        performance: false,
        functionality: false,
        targeting: false
      });
      service.acceptAll();
      expect(service.preferences().value()).toEqual({
        performance: true,
        functionality: true,
        targeting: true
      });
      service.preferences().value.set({
        performance: false,
        functionality: true,
        targeting: false
      });
      service.acceptAll();
      expect(service.preferences().value()).toEqual({
        performance: true,
        functionality: true,
        targeting: true
      });
    });
  });
});
`},{name:`cookies.service.ts`,code:`import { inject, Service, signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { DfModalService } from '@design-factory/angular/modal';
import { CookiesModalComponent } from './cookies-modal.component';
import { CookiesPreferences } from './cookies.preferences';

export type Page = 'default' | 'preferences';
export type CookiesModalResult = 'accept-all' | 'dismiss-all' | 'save-preferences';

@Service()
export class CookieService {
  readonly #modalService = inject(DfModalService);

  readonly page = signal<Page>('default');

  readonly #preferencesModel = signal<CookiesPreferences>({
    performance: false,
    functionality: false,
    targeting: false
  });

  readonly preferences = form(this.#preferencesModel);

  openModal(page: Page = 'preferences'): void {
    this.page.set(page);
    const modal = this.#modalService.open<CookiesModalResult>(CookiesModalComponent, {
      centered: true,
      disableUserDismissal: true,
      width: 'lg'
    });

    void modal.outcome.then((outcome) => {
      if (outcome.status === 'closed') {
        switch (outcome.result) {
          case 'accept-all':
            this.acceptAll();
            break;
          case 'dismiss-all':
            this.rejectAll();
            break;
          case 'save-preferences':
            this.save();
            break;
        }
      }
    });
  }

  rejectAll() {
    this.#preferencesModel.set({
      performance: false,
      functionality: false,
      targeting: false
    });
    //custom logic for cookies selection
  }

  acceptAll() {
    this.#preferencesModel.set({
      performance: true,
      functionality: true,
      targeting: true
    });
    //custom logic for cookies selection
  }

  save() {
    //custom logic for cookies selection
    // this.preferences().value() has the current value
  }
}
`},{name:`footer.component.ts`,code:`import { Component, signal, inject } from '@angular/core';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DfIcon } from '@design-factory/angular/icon';
import { DfAmadeusLogoComponent } from '@design-factory/design-factory/amadeus-logo';
import { CookieService } from './cookies.service';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-cookies-footer',
  imports: [DfDropdown, DfDropdownToggle, DfDropdownItemButton, DfIcon, DfAmadeusLogoComponent, DfSeparator],
  template: \` <df-separator class="mb-7 mb-md-5 mt-0" />
    <div class="df-app-footer pb-3 p-5">
      <div class="df-app-footer-line flex-md-row flex-column">
        <a class="df-footer-brand mb-3 mb-md-0" href="https://amadeus.com" target="_blank">
          <df-amadeus-logo svgClass="df-logo-dim" />
        </a>
        <div class="ms-5">\xA9 Amadeus IT Group SA</div>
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
    </div>\`
})
export class CookiesFooterPatternComponent {
  readonly cookieService = inject(CookieService);
  readonly languageOptions = ['English'];
  readonly languageSelected = signal('English');
}
`}];this.mainImport={name:`DfdPatternCookies`,path:`cookies`,tag:`df-demo-pattern-cookies`};this.componentName=`Pattern`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-pattern-cookies-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,c){e&1&&lS(0,x,3,9,`df-portal-common-demo-compact`,0)(1,w,3,10,`df-portal-common-demo`,1),e&2&&dS(c.layout()===`compact`?0:1)},dependencies:[j,L,c],encapsulation:2})}};var u=class n{constructor(){this.f1=`demos/cookies`;this.f2=`750`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`md-route-patterns-cookies-pattern-example`]],decls:1,vars:2,consts:[[3,`url`,`height`]],template:function(e,c){e&1&&Nv(0,`df-demo-pattern-cookies-wrapped`,0),e&2&&Sv(`url`,c.f1)(`height`,c.f2)},dependencies:[l],encapsulation:2})}};export{u as default};