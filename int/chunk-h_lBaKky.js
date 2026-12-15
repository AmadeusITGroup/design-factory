import{p as x,r as b,s as m}from"./chunk--1lTN1FF.js";import"./chunk-DW3Jm5f5.js";import{t as c}from"./chunk-DdU3vX_E.js";import{n as j$1,t as L$1}from"./chunk-BYjrM6Vd.js";import{t as p}from"./chunk-C7fLrJap.js";import{t as r}from"./chunk-D8AHBVe_.js";import"./chunk-CDy5Ow4Y.js";import"./chunk-DVRlXJ5W.js";import{$a as Sv,$s as wN,Fa as Od,Ho as bd,Ia as Ov,Ls as q$,Ma as Nv,No as Zv,Oi as en,Po as _N,Qa as Sp,Qs as wE,Ro as aE,Vi as $s,Vs as sM,Xi as EE,Yo as dS,Zn as M$1,_s as k$,fs as ib,ja as Np,ma as JS,ms as it,n as Te,no as TS,ns as gS,pa as JN,po as WS,r as _,ss as hS,t as $,to as TE,ts as fv,xs as lS}from"./main-QVZUXMDL.js";import"./chunk-CRxrZgbS.js";var S=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-alert-basic`]],decls:7,vars:0,consts:[[1,`mb-5`],[`type`,`tip`,`size`,`lg`,`dismissible`,``]],template:function(e,n){e&1&&($s(0,`df-alert`,0),wN(1,`Default alert with default settings.`),bd(),$s(2,`df-alert`,1)(3,`df-alert-title`),wN(4,`Large dismissible tip alert.`),bd(),$s(5,`df-alert-details`),wN(6,`It also has the matching secondary description.`),bd()())},dependencies:[Te,_,$],encapsulation:2})}};function le(t,l){t&1&&Nv(0,`df-demo-alert-basic`)}function me(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function de(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var I=class t{constructor(){this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`alert-basic.html`,code:`<df-alert class="mb-5">Default alert with default settings.</df-alert>

<df-alert type="tip" size="lg" dismissible>
  <df-alert-title>Large dismissible tip alert.</df-alert-title>
  <df-alert-details>It also has the matching secondary description.</df-alert-details>
</df-alert>
`},{name:`alert-basic.ts`,code:`import { Component } from '@angular/core';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';

@Component({
  selector: 'df-demo-alert-basic',
  templateUrl: './alert-basic.html',
  imports: [DfAlert, DfAlertTitle, DfAlertDetails]
})
export class DfDemoAlertBasic {}
`}];this.mainImport={name:`DfDemoAlertBasic`,path:`alert-basic`,tag:`df-demo-alert-basic`};this.componentName=`Alert`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-alert-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,le,1,0,`ng-template`,null,0,JN),lS(2,me,2,4,`df-portal-common-demo-compact`,1)(3,de,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[S,j$1,L$1,en],encapsulation:2})}};var pe=(t,l)=>l.type;function se(t,l){if(t&1){let e=TS();$s(0,`df-alert`,2),Zv(`closed`,function(){let R=Sp(e).$implicit,N=WS();return Np(N.close(R.type))}),wN(1),bd()}if(t&2){let e=l.$implicit;Sv(`type`,e.type),ib(),EE(e.message)}}var re=[{type:`success`,message:`Profile saved successfully.`},{type:`info`,message:`A new fare is available for this itinerary.`},{type:`warning`,message:`Some traveler details still need review.`},{type:`danger`,message:`Ticketing failed. Please try again.`}];var M=class t{constructor(){this.alerts=it([...re])}close(l){this.alerts.update(e=>e.filter(n=>n.type!==l))}reset(){this.alerts.set([...re])}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-alert-dismissal`]],decls:4,vars:0,consts:[[`dismissible`,``,1,`mb-5`,3,`type`],[`dfButton`,``,`appearance`,`outline`,3,`click`],[`dismissible`,``,1,`mb-5`,3,`closed`,`type`]],template:function(e,n){e&1&&(hS(0,se,2,2,`df-alert`,0,pe),$s(2,`button`,1),Zv(`click`,function(){return n.reset()}),wN(3,`Reset`),bd()),e&2&&gS(n.alerts())},dependencies:[Te,M$1],encapsulation:2})}};function ce(t,l){t&1&&Nv(0,`df-demo-alert-dismissal`)}function fe(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function ye(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var k=class t{constructor(){this.title=k$(`Dismissal`);this.layout=k$(`default`);this.files=[{name:`alert-dismissal.html`,code:`@for (alert of alerts(); track alert.type) {
  <df-alert class="mb-5" [type]="alert.type" dismissible (closed)="close(alert.type)">{{ alert.message }}</df-alert>
}

<button dfButton appearance="outline" (click)="reset()">Reset</button>
`},{name:`alert-dismissal.ts`,code:`import { Component, signal } from '@angular/core';
import { DfAlert, type DfAlertType } from '@design-factory/angular/alert';
import { DfButton } from '@design-factory/angular/button';

const ALERTS: { type: DfAlertType; message: string }[] = [
  { type: 'success', message: 'Profile saved successfully.' },
  { type: 'info', message: 'A new fare is available for this itinerary.' },
  { type: 'warning', message: 'Some traveler details still need review.' },
  { type: 'danger', message: 'Ticketing failed. Please try again.' }
];

@Component({
  selector: 'df-demo-alert-dismissal',
  templateUrl: './alert-dismissal.html',
  imports: [DfAlert, DfButton]
})
export class DfDemoAlertDismissal {
  readonly alerts = signal([...ALERTS]);

  close(type: DfAlertType) {
    this.alerts.update((alerts) => alerts.filter((alert) => alert.type !== type));
  }

  reset() {
    this.alerts.set([...ALERTS]);
  }
}
`}];this.mainImport={name:`DfDemoAlertDismissal`,path:`alert-dismissal`,tag:`df-demo-alert-dismissal`};this.componentName=`Alert`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-alert-dismissal-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,ce,1,0,`ng-template`,null,0,JN),lS(2,fe,2,4,`df-portal-common-demo-compact`,1)(3,ye,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[M,j$1,L$1,en],encapsulation:2})}};var B=class t{constructor(){this.expanded=it(!1)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-alert-expandable`]],decls:7,vars:2,consts:[[`expandable`,``,1,`mb-5`,3,`expandedChange`,`expanded`]],template:function(e,n){e&1&&($s(0,`df-alert`,0),wE(`expandedChange`,function(N){return _N(n.expanded,N)||(n.expanded=N),N}),$s(1,`df-alert-title`),wN(2,`Warning! Check the booking details before you continue.`),bd(),$s(3,`df-alert-details`),wN(4,` The traveler profile was updated after the itinerary was created. Review passenger data, SSRs and contact information before issuing the ticket. `),bd()(),$s(5,`pre`),wN(6),bd()),e&2&&(TE(`expanded`,n.expanded),ib(6),Od(`Expanded: `,n.expanded()))},dependencies:[Te,_,$],encapsulation:2})}};function ue(t,l){t&1&&Nv(0,`df-demo-alert-expandable`)}function ge(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function De(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var L=class t{constructor(){this.title=k$(`Expandable Version`);this.layout=k$(`default`);this.files=[{name:`alert-expandable.html`,code:`<df-alert class="mb-5" expandable [(expanded)]="expanded">
  <df-alert-title>Warning! Check the booking details before you continue.</df-alert-title>
  <df-alert-details>
    The traveler profile was updated after the itinerary was created. Review passenger data, SSRs and contact
    information before issuing the ticket.
  </df-alert-details>
</df-alert>

<pre>Expanded: {{ expanded() }}</pre>
`},{name:`alert-expandable.ts`,code:`import { Component, signal } from '@angular/core';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';

@Component({
  selector: 'df-demo-alert-expandable',
  templateUrl: './alert-expandable.html',
  imports: [DfAlert, DfAlertTitle, DfAlertDetails]
})
export class DfDemoAlertExpandable {
  readonly expanded = signal(false);
}
`}];this.mainImport={name:`DfDemoAlertExpandable`,path:`alert-expandable`,tag:`df-demo-alert-expandable`};this.componentName=`Alert`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-alert-expandable-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,ue,1,0,`ng-template`,null,0,JN),lS(2,ge,2,4,`df-portal-common-demo-compact`,1)(3,De,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[B,j$1,L$1,en],encapsulation:2})}};var P=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-alert-card`]],decls:13,vars:0,consts:[[`appearance`,`banner`,`type`,`info`],[`appearance`,`banner`,`type`,`warning`]],template:function(e,n){e&1&&($s(0,`df-card`)(1,`df-card-header`),wN(2,`Parent card`),bd(),$s(3,`df-alert`,0),wN(4,` Banner alert inside the parent card.`),bd(),$s(5,`df-card-body`)(6,`df-card`)(7,`df-card-header`),wN(8,`Nested card`),bd(),$s(9,`df-alert`,1),wN(10,` Banner alert inside a nested card.`),bd(),$s(11,`df-card-body`),wN(12,`Some content`),bd()()()())},dependencies:[Te,x,m,b],encapsulation:2})}};function be(t,l){t&1&&Nv(0,`df-demo-alert-card`)}function Ce(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function he(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var O=class t{constructor(){this.title=k$(`Banner Version`);this.layout=k$(`default`);this.files=[{name:`alert-card.html`,code:`<df-card>
  <df-card-header>Parent card</df-card-header>
  <df-alert appearance="banner" type="info"> Banner alert inside the parent card.</df-alert>
  <df-card-body>
    <df-card>
      <df-card-header>Nested card</df-card-header>
      <df-alert appearance="banner" type="warning"> Banner alert inside a nested card.</df-alert>
      <df-card-body>Some content</df-card-body>
    </df-card>
  </df-card-body>
</df-card>
`},{name:`alert-card.ts`,code:`import { Component } from '@angular/core';
import { DfAlert } from '@design-factory/angular/alert';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-alert-card',
  templateUrl: './alert-card.html',
  imports: [DfAlert, DfCard, DfCardBody, DfCardHeader]
})
export class DfDemoAlertCard {}
`}];this.mainImport={name:`DfDemoAlertCard`,path:`alert-card`,tag:`df-demo-alert-card`};this.componentName=`Alert`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-alert-card-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,be,1,0,`ng-template`,null,0,JN),lS(2,Ce,2,4,`df-portal-common-demo-compact`,1)(3,he,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[P,j$1,L$1,en],encapsulation:2})}};function xe(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),t&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function ve(t,l){if(t&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),t&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var j=class t{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Banner alert`);this.layout=k$(`default`);this.files=[{name:`alert-banner.html`,code:`<df-app-container>
  <df-topnav superheader>
    <df-topnav-brand product="Design Factory" />
    <df-topnav-navigation>
      <df-topnav-navigation-link label="Home" href="javascript:void(0);" />
    </df-topnav-navigation>
  </df-topnav>
  <main>
    <div>
      <df-alert appearance="banner" type="success" dismissible
        >Well done! You successfully read this important alert message.</df-alert
      >
    </div>
  </main>
</df-app-container>
`},{name:`alert-banner.ts`,code:`import { Component } from '@angular/core';
import { DfAlert } from '@design-factory/angular/alert';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavNavigation,
  DfTopNavNavigationLink
} from '@design-factory/angular/topnav';

@Component({
  selector: 'df-demo-alert-banner',
  templateUrl: './alert-banner.html',
  imports: [DfAlert, DfAppContainer, DfTopNav, DfTopNavBrand, DfTopNavNavigation, DfTopNavNavigationLink]
})
export class DfDemoAlertBanner {}
`}];this.mainImport={name:`DfDemoAlertBanner`,path:`alert-banner`,tag:`df-demo-alert-banner`};this.componentName=`Alert`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-alert-banner-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,n){e&1&&lS(0,xe,3,9,`df-portal-common-demo-compact`,0)(1,ve,3,10,`df-portal-common-demo`,1),e&2&&dS(n.layout()===`compact`?0:1)},dependencies:[j$1,L$1,c],encapsulation:2})}};var V=class t{constructor(){this.f1=`Basic Usage`;this.f2=`Title and Details`;this.f3=`<!-- short version -->
<df-alert>Short description</df-alert>

<!-- preferred -->
<df-alert>
  <df-alert-title>Short description</df-alert-title>
  <df-alert-details>
    More detailed content can include longer text, formatting and additional guidance.
  </df-alert-details>
</df-alert>

<!-- possible -->
<df-alert>
  Short description
  <df-alert-details>More details go here.</df-alert-details>
</df-alert>`;this.f4=`angular-html`;this.f5=`Dismissal`;this.f6=`@if (!closed()) {
  <df-alert dismissible (closed)="closed.set(true)">Dismissible alert</df-alert>
}`;this.f7=`Expandable Version`;this.f8=`<df-alert expandable [(expanded)]="expanded">
  <df-alert-title>Short description</df-alert-title>
  <df-alert-details>More details go here</df-alert-details>
</df-alert>`;this.f9=`Banner Version`;this.f10=`compact`;this.f11=`/demos/alert-banner`;this.f12=`200`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-alert-developer`]],decls:66,vars:18,consts:[[3,`title`],[1,`mb-5`],[3,`layout`],[3,`code`,`language`],[3,`url`,`height`,`layout`]],template:function(e,n){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use the default alert when the standard appearance is enough. Adjust `),$s(3,`code`),wN(4,`type`),bd(),wN(5,` and `),$s(6,`code`),wN(7,`size`),bd(),wN(8,` when the message needs a
different semantic meaning or more visual emphasis.`),bd(),Nv(9,`df-demo-alert-basic-wrapped`,2)(10,`df-portal-common-title`,0),$s(11,`div`,1),wN(12,`Use the title for the short summary that should stay easy to scan. Use details for supporting information, longer
descriptions or follow-up instructions. `),$s(13,`code`),wN(14,`<df-alert-title>`),bd(),wN(15,` is optional. When there is no explicit title slot, direct
content projected into `),$s(16,`code`),wN(17,`<df-alert>`),bd(),wN(18,` is used as the title.`),bd(),Nv(19,`df-portal-common-code`,3),$s(20,`div`,1),wN(21,`By default, details are visible immediately. Add the `),$s(22,`code`),wN(23,`expandable`),bd(),wN(24,` attribute only when the details should be collapsible.`),bd(),Nv(25,`df-portal-common-title`,0),$s(26,`div`,1),wN(27,`Alerts are not dismissible by default. Add `),$s(28,`code`),wN(29,`dismissible`),bd(),wN(30,` when the user should be able to close the alert. Treat
dismissal as parent-owned state: listen to `),$s(31,`code`),wN(32,`(closed)`),bd(),wN(33,` and remove the alert from your own state, either with conditional
rendering or by updating a collection.`),bd(),Nv(34,`df-portal-common-code`,3)(35,`df-demo-alert-dismissal-wrapped`,2)(36,`df-portal-common-title`,0),$s(37,`div`,1),wN(38,`Use `),$s(39,`code`),wN(40,`<df-alert-details>`),bd(),wN(41,` for the secondary content. Add `),$s(42,`code`),wN(43,`expandable`),bd(),wN(44,` when the "See more" control should be
rendered, and use `),$s(45,`code`),wN(46,`[(expanded)]`),bd(),wN(47,` when that state must be controlled.`),bd(),Nv(48,`df-portal-common-code`,3),$s(49,`div`,1),wN(50,`If no explicit `),$s(51,`code`),wN(52,`<df-alert-title>`),bd(),wN(53,` is provided, any projected content outside of `),$s(54,`code`),wN(55,`<df-alert-details>`),bd(),wN(56,` is treated as the
title.`),bd(),Nv(57,`df-demo-alert-expandable-wrapped`,2)(58,`df-portal-common-title`,0),$s(59,`div`,1),wN(60,`Use `),$s(61,`code`),wN(62,`appearance="banner"`),bd(),wN(63,` when the alert should use banner styling. It can be used inside nested layouts, or positioned
at page level when it should span the full content width.`),bd(),Nv(64,`df-demo-alert-card-wrapped`,2)(65,`df-demo-alert-banner-wrapped`,4)),e&2&&(Sv(`title`,n.f1),ib(9),Sv(`layout`,n.f10),ib(),Sv(`title`,n.f2),ib(9),Sv(`code`,n.f3)(`language`,n.f4),ib(6),Sv(`title`,n.f5),ib(9),Sv(`code`,n.f6)(`language`,n.f4),ib(),Sv(`layout`,n.f10),ib(),Sv(`title`,n.f7),ib(12),Sv(`code`,n.f8)(`language`,n.f4),ib(9),Sv(`layout`,n.f10),ib(),Sv(`title`,n.f9),ib(6),Sv(`layout`,n.f10),ib(),Sv(`url`,n.f11)(`height`,n.f12)(`layout`,n.f10))},dependencies:[r,p,I,k,L,O,j],encapsulation:2})}};export{V as default};