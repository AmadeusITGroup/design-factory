import{t as c}from"./chunk-DdU3vX_E.js";import{n as j$1,t as L$1}from"./chunk-BYjrM6Vd.js";import{t as r}from"./chunk-D8AHBVe_.js";import"./chunk-DVRlXJ5W.js";import{$a as Sv,$s as wN,Ho as bd,Ls as q$,Ma as Nv,Ro as aE,Vi as $s,Vs as sM,Yo as dS,_s as k$,fs as ib,po as WS,xs as lS}from"./main-QVZUXMDL.js";import"./chunk-CRxrZgbS.js";function M(n,p){if(n&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),n&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function T(n,p){if(n&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),n&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var b=class n{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`scrollspy-basic.html`,code:`<div class="d-flex gap-4 p-5">
  <df-scrollspy-menu class="scrollspy-menu" [scrollSpy]="spy" aria-label="On this page">
    <df-scrollspy-item fragment="basic-overview">Overview</df-scrollspy-item>
    <df-scrollspy-item fragment="basic-features">Features</df-scrollspy-item>
    <df-scrollspy-item fragment="basic-configuration" nested>Configuration</df-scrollspy-item>
    <df-scrollspy-item fragment="basic-accessibility">Accessibility</df-scrollspy-item>
  </df-scrollspy-menu>

  <div dfScrollSpy #spy="dfScrollSpy" class="p-3 rounded-2 scrollspy-content">
    <h3 dfScrollSpyFragment="basic-overview">Overview</h3>
    <p>
      Scrollspy provides in-page navigation for long content. The active menu item follows the section currently visible
      in the scrollable container.
    </p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis.</p>

    <h3 dfScrollSpyFragment="basic-features">Features</h3>
    <p>
      Each item links to a fragment and keeps the URL in sync. Use nested items to represent subsections with a second
      visual level.
    </p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis.</p>

    <h4 dfScrollSpyFragment="basic-configuration">Configuration</h4>
    <p>
      Configure the observer with the root margin and threshold inputs. You can also choose smooth or automatic
      scrolling.
    </p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis.</p>

    <h3 dfScrollSpyFragment="basic-accessibility">Accessibility</h3>
    <p>
      Give every menu a descriptive accessible name and keep each item label consistent with the corresponding section
      heading.
    </p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis.</p>
  </div>
</div>
`},{name:`scrollspy-basic.scss`,code:`.scrollspy-menu {
  flex: 1 1 0;
  min-width: 0;
}

.scrollspy-content {
  flex: 2 1 0;
  min-width: 0;
  max-height: min(400px, calc(100vh - 2 * var(--df-spacing-5)));
  scrollbar-color: var(--df-color-primary-soft-default-foreground) var(--df-color-inert-neutral-main-background);
}
`},{name:`scrollspy-basic.ts`,code:`import { Component } from '@angular/core';
import { DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu } from '@design-factory/angular/scrollspy';

@Component({
  selector: 'df-demo-scrollspy-basic',
  templateUrl: './scrollspy-basic.html',
  styleUrls: ['./scrollspy-basic.scss'],
  imports: [DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu]
})
export class DfDemoScrollSpyBasic {}
`}];this.mainImport={name:`DfDemoScrollSpyBasic`,path:`scrollspy-basic`,tag:`df-demo-scrollspy-basic`};this.componentName=`Scrollspy`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-scrollspy-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,l){e&1&&lS(0,M,3,9,`df-portal-common-demo-compact`,0)(1,T,3,10,`df-portal-common-demo`,1),e&2&&dS(l.layout()===`compact`?0:1)},dependencies:[j$1,L$1,c],encapsulation:2})}};function E(n,p){if(n&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),n&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function _(n,p){if(n&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),n&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var D=class n{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Status Indicators`);this.layout=k$(`default`);this.files=[{name:`scrollspy-status.html`,code:`<div class="d-flex gap-4 p-5">
  <df-scrollspy-menu class="scrollspy-menu" [scrollSpy]="spy" aria-label="Booking sections">
    <df-scrollspy-item fragment="status-trip">Trip details</df-scrollspy-item>
    <df-scrollspy-item fragment="status-passengers" status="warning">Passengers</df-scrollspy-item>
    <df-scrollspy-item fragment="status-payment" status="error" statusLabel="2 invalid fields">
      Payment
    </df-scrollspy-item>
    <df-scrollspy-item fragment="status-confirmation">Confirmation</df-scrollspy-item>
  </df-scrollspy-menu>

  <div dfScrollSpy #spy="dfScrollSpy" class="p-3 rounded-2 scrollspy-content">
    <h3 dfScrollSpyFragment="status-trip">Trip details</h3>
    <p>Review the selected itinerary, departure time, arrival time, and fare conditions.</p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis.</p>

    <h3 dfScrollSpyFragment="status-passengers">Passengers</h3>
    <p>Some passenger information may require attention before the booking can be completed.</p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis.</p>

    <h3 dfScrollSpyFragment="status-payment">Payment</h3>
    <p>Correct the invalid payment fields indicated in the form before continuing.</p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis.</p>

    <h3 dfScrollSpyFragment="status-confirmation">Confirmation</h3>
    <p>Confirm the itinerary and passenger details, then submit the booking.</p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis.</p>
  </div>
</div>
`},{name:`scrollspy-status.scss`,code:`.scrollspy-menu {
  flex: 1 1 0;
  min-width: 0;
}

.scrollspy-content {
  flex: 2 1 0;
  min-width: 0;
  max-height: min(400px, calc(100vh - 2 * var(--df-spacing-5)));
  scrollbar-color: var(--df-color-primary-soft-default-foreground) var(--df-color-inert-neutral-main-background);
}
`},{name:`scrollspy-status.ts`,code:`import { Component } from '@angular/core';
import { DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu } from '@design-factory/angular/scrollspy';

@Component({
  selector: 'df-demo-scrollspy-status',
  templateUrl: './scrollspy-status.html',
  styleUrls: ['./scrollspy-status.scss'],
  imports: [DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu]
})
export class DfDemoScrollSpyStatus {}
`}];this.mainImport={name:`DfDemoScrollSpyStatus`,path:`scrollspy-status`,tag:`df-demo-scrollspy-status`};this.componentName=`Scrollspy`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-scrollspy-status-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,l){e&1&&lS(0,E,3,9,`df-portal-common-demo-compact`,0)(1,_,3,10,`df-portal-common-demo`,1),e&2&&dS(l.layout()===`compact`?0:1)},dependencies:[j$1,L$1,c],encapsulation:2})}};function L(n,p){if(n&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),n&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function j(n,p){if(n&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),n&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var w=class n{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Using the Service`);this.layout=k$(`default`);this.files=[{name:`scrollspy-service.html`,code:`<div class="d-flex gap-4 p-5">
  <div class="scrollspy-menu">
    <df-scrollspy-menu aria-label="Service example sections">
      <df-scrollspy-item fragment="service-overview">Overview</df-scrollspy-item>
      <df-scrollspy-item fragment="service-registration">Registration</df-scrollspy-item>
      <df-scrollspy-item fragment="service-navigation">Navigation</df-scrollspy-item>
      <df-scrollspy-item fragment="service-cleanup">Cleanup</df-scrollspy-item>
    </df-scrollspy-menu>

    <p class="mt-4 mb-0">
      Active section: <strong>{{ scrollSpy.active() || 'None' }}</strong>
    </p>
  </div>

  <div #scrollContainer class="p-3 rounded-2 scrollspy-content" tabindex="0">
    <h3 id="service-overview">Overview</h3>
    <p>Inject the service directly when the scrollspy directive does not manage the content container.</p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis.</p>

    <h3 id="service-registration">Registration</h3>
    <p>Start the service after rendering and pass the root element together with the fragment IDs to observe.</p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis.</p>

    <h3 id="service-navigation">Navigation</h3>
    <p>The menu uses the same injected service to navigate and highlight the active fragment.</p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis.</p>

    <h3 id="service-cleanup">Cleanup</h3>
    <p>A component-level provider keeps this service instance scoped to the example and cleans it up on destruction.</p>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis.</p>
  </div>
</div>
`},{name:`scrollspy-service.scss`,code:`.scrollspy-menu {
  flex: 1 1 0;
  min-width: 0;
}

.scrollspy-content {
  flex: 2 1 0;
  min-width: 0;
  max-height: min(400px, calc(100vh - 2 * var(--df-spacing-5)));
  overflow-y: auto;
  scrollbar-color: var(--df-color-primary-soft-default-foreground) var(--df-color-inert-neutral-main-background);
}
`},{name:`scrollspy-service.ts`,code:`import { afterNextRender, Component, ElementRef, inject, viewChild } from '@angular/core';
import { DfScrollSpyItem, DfScrollSpyMenu, DfScrollSpyService } from '@design-factory/angular/scrollspy';

@Component({
  selector: 'df-demo-scrollspy-service',
  templateUrl: './scrollspy-service.html',
  styleUrls: ['./scrollspy-service.scss'],
  imports: [DfScrollSpyItem, DfScrollSpyMenu],
  providers: [DfScrollSpyService]
})
export class DfDemoScrollSpyService {
  readonly scrollSpy = inject(DfScrollSpyService);
  private readonly scrollContainer = viewChild.required<ElementRef<HTMLElement>>('scrollContainer');

  constructor() {
    afterNextRender(() => {
      this.scrollSpy.start({
        root: this.scrollContainer().nativeElement,
        fragments: ['service-overview', 'service-registration', 'service-navigation', 'service-cleanup']
      });
    });
  }
}
`}];this.mainImport={name:`DfDemoScrollSpyService`,path:`scrollspy-service`,tag:`df-demo-scrollspy-service`};this.componentName=`Scrollspy`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-scrollspy-service-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,l){e&1&&lS(0,L,3,9,`df-portal-common-demo-compact`,0)(1,j,3,10,`df-portal-common-demo`,1),e&2&&dS(l.layout()===`compact`?0:1)},dependencies:[j$1,L$1,c],encapsulation:2})}};var I=class n{constructor(){this.f1=`Basic Usage`;this.f2=`Status Indicators`;this.f3=`Using the Service`;this.f4=`compact`;this.f5=`/demos/scrollspy-basic`;this.f6=`340`;this.f7=`/demos/scrollspy-status`;this.f8=`/demos/scrollspy-service`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`md-route-components-scrollspy-developer`]],decls:54,vars:12,consts:[[3,`title`],[1,`mb-5`],[3,`layout`,`url`,`height`]],template:function(e,l){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Apply `),$s(3,`code`),wN(4,`dfScrollSpy`),bd(),wN(5,` to the scrollable content container and `),$s(6,`code`),wN(7,`dfScrollSpyFragment`),bd(),wN(8,` to each section heading. Bind the
container's exported reference to `),$s(9,`code`),wN(10,`df-scrollspy-menu`),bd(),wN(11,`, then match every item's `),$s(12,`code`),wN(13,`fragment`),bd(),wN(14,` with a section ID. Add `),$s(15,`code`),wN(16,`nested`),bd(),wN(17,`
to visually indent a subsection.`),bd(),Nv(18,`df-demo-scrollspy-basic-wrapped`,2)(19,`df-portal-common-title`,0),$s(20,`div`,1),wN(21,`Set `),$s(22,`code`),wN(23,`status`),bd(),wN(24,` to `),$s(25,`code`),wN(26,`warning`),bd(),wN(27,` or `),$s(28,`code`),wN(29,`error`),bd(),wN(30,` to highlight sections that need attention. The default status is included in the
item's accessible name; use `),$s(31,`code`),wN(32,`statusLabel`),bd(),wN(33,` when a more specific description is useful.`),bd(),Nv(34,`df-demo-scrollspy-status-wrapped`,2)(35,`df-portal-common-title`,0),$s(36,`div`,1),wN(37,`Use `),$s(38,`code`),wN(39,`DfScrollSpyService`),bd(),wN(40,` directly when the content cannot use the `),$s(41,`code`),wN(42,`dfScrollSpy`),bd(),wN(43,` and `),$s(44,`code`),wN(45,`dfScrollSpyFragment`),bd(),wN(46,` directives.
Provide the service at the component level, call `),$s(47,`code`),wN(48,`start()`),bd(),wN(49,` after rendering with the root and fragments, and read its
`),$s(50,`code`),wN(51,`active`),bd(),wN(52,` signal for the current section. A menu in the same injector hierarchy uses that service automatically.`),bd(),Nv(53,`df-demo-scrollspy-service-wrapped`,2)),e&2&&(Sv(`title`,l.f1),ib(18),Sv(`layout`,l.f4)(`url`,l.f5)(`height`,l.f6),ib(),Sv(`title`,l.f2),ib(15),Sv(`layout`,l.f4)(`url`,l.f7)(`height`,l.f6),ib(),Sv(`title`,l.f3),ib(18),Sv(`layout`,l.f4)(`url`,l.f8)(`height`,l.f6))},dependencies:[r,b,D,w],encapsulation:2})}};export{I as default};