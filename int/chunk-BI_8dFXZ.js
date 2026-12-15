import{t as c}from"./chunk-DdU3vX_E.js";import{n as j,r as le,t as L$1}from"./chunk-BYjrM6Vd.js";import{r as h,t as _}from"./chunk-BbLZUlEj.js";import{t as c$1}from"./chunk-ku50nXHr.js";import"./chunk-D8AHBVe_.js";import{n as v,t as H$1}from"./chunk-D814rAT6.js";import{t as i}from"./chunk-DCnE1IR7.js";import"./chunk-DVRlXJ5W.js";import{$a as Sv,$s as wN,Ea as Mv,Fa as Od,Ho as bd,Ia as Ov,Ls as q$,Ma as Nv,Ms as pS,No as Zv,Oi as en,Qa as Sp,Ro as aE,Sa as LN,Uo as cE,Vi as $s,Vs as sM,Xi as EE,Yo as dS,_s as k$,ca as I,di as Lt,fs as ib,ja as Np,js as pN,ma as JS,ms as it,no as TS,ns as gS,pa as JN,po as WS,ss as hS,ts as fv,xs as lS}from"./main-QVZUXMDL.js";import"./chunk-CRxrZgbS.js";var W=class a{static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-basic`]],decls:16,vars:2,consts:[[`dfInsertAlertIcon`,``,3,`dismissible`]],template:function(e,r){e&1&&($s(0,`ngb-alert`,0)(1,`strong`),wN(2,`Warning!`),bd(),wN(3,` Better check yourself, you're not looking too good.
`),bd(),$s(4,`ngb-alert`,0),wN(5,` This alert can handle text on `),$s(6,`strong`),wN(7,`multiple lines`),bd(),wN(8,`! When this happens, the icon stays at the top left of the component and the text is automatically wrapped to the next line. `),Nv(9,`hr`),$s(10,`div`),wN(11,`This also works perfectly with all kind of contents!`),bd(),$s(12,`div`)(13,`strong`),wN(14,`Multiple divs`),bd(),wN(15,` do not break the display neither.`),bd()()),e&2&&(Sv(`dismissible`,!1),ib(4),Sv(`dismissible`,!1))},dependencies:[i,H$1],encapsulation:2})}};function ce(a,l){a&1&&Nv(0,`df-demo-alert-deprecated-basic`)}function fe(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function ge(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var L=class a{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`alert-basic.html`,code:`<ngb-alert dfInsertAlertIcon [dismissible]="false">
  <strong>Warning!</strong> Better check yourself, you're not looking too good.
</ngb-alert>
<ngb-alert dfInsertAlertIcon [dismissible]="false">
  This alert can handle text on <strong>multiple lines</strong>! When this happens, the icon stays at the top left of
  the component and the text is automatically wrapped to the next line.
  <hr />
  <div>This also works perfectly with all kind of contents!</div>
  <div><strong>Multiple divs</strong> do not break the display neither.</div>
</ngb-alert>
`},{name:`alert-basic.ts`,code:`import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'df-demo-alert-deprecated-basic',
  templateUrl: './alert-basic.html',
  imports: [DfInsertIconDirective, NgbAlert]
})
export class NgbdAlertBasic {}
`}];this.mainImport={name:`NgbdAlertBasic`,path:`alert-basic`,tag:`df-demo-alert-deprecated-basic`};this.componentName=`Alert`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,ce,1,0,`ng-template`,null,0,JN),lS(2,fe,2,4,`df-portal-common-demo-compact`,1)(3,ge,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[W,j,L$1,en],encapsulation:2})}};function ye(a,l){if(a&1&&wN(0),a&2){let e=WS().$implicit;Od(` `,e.message,` `)}}function ue(a,l){a&1&&(wN(0,` This alert can handle text on `),$s(1,`strong`),wN(2,`multiple lines`),bd(),wN(3,`! When this happens, the icon stays at the top left of the component and the text is automatically wrapped to the next line. `),Nv(4,`hr`),$s(5,`div`),wN(6,`This also works perfectly with all kind of contents!`),bd(),$s(7,`div`)(8,`strong`),wN(9,`Multiple divs`),bd(),wN(10,` do not break the display neither.`),bd())}function be(a,l){if(a&1){let e=TS();$s(0,`ngb-alert`,2),Zv(`closed`,function(){let b=Sp(e).$implicit,w=WS();return Np(w.closeAlert(b))}),lS(1,ye,1,1)(2,ue,11,0),bd()}if(a&2){let e=l.$implicit;Sv(`type`,e.type),ib(),dS(e.message?1:2)}}var B=class a{constructor(){this.alerts=it([{id:1,type:`success`,message:`This is a success alert`},{id:2,type:`info`,message:`This is an info alert`},{id:3,type:`warning`,message:`This is a warning alert`},{id:4,type:`danger`,message:`This is an error alert`},{id:5,type:`tip`,message:`This is a tip`},{id:6,type:`tip`}]);this.backup=this.alerts().map(l=>Object.assign({},l))}closeAlert(l){this.alerts.update(e=>(e.splice(e.indexOf(l),1),e))}reset(){this.alerts.set(this.backup.map(l=>Object.assign({},l)))}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-closeable`]],decls:4,vars:0,consts:[[`dfInsertAlertIcon`,``,3,`type`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`],[`dfInsertAlertIcon`,``,3,`closed`,`type`]],template:function(e,r){e&1&&(hS(0,be,3,2,`ngb-alert`,0,pS),$s(2,`button`,1),Zv(`click`,function(){return r.reset()}),wN(3,`Reset`),bd()),e&2&&gS(r.alerts())},dependencies:[i,H$1],encapsulation:2})}};function he(a,l){a&1&&Nv(0,`df-demo-alert-deprecated-closeable`)}function xe(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Ce(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var U=class a{constructor(){this.title=k$(`Closable`);this.layout=k$(`default`);this.files=[{name:`alert-closeable.html`,code:`@for (alert of alerts(); track alert) {
  <ngb-alert dfInsertAlertIcon [type]="alert.type" (closed)="closeAlert(alert)">
    @if (alert.message) {
      {{ alert.message }}
    } @else {
      This alert can handle text on <strong>multiple lines</strong>! When this happens, the icon stays at the top left
      of the component and the text is automatically wrapped to the next line.
      <hr />
      <div>This also works perfectly with all kind of contents!</div>
      <div><strong>Multiple divs</strong> do not break the display neither.</div>
    }
  </ngb-alert>
}
<button type="button" class="btn btn-primary" (click)="reset()">Reset</button>
`},{name:`alert-closeable.ts`,code:`import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

interface IAlert {
  id: number;
  type: string;
  message?: string;
}

@Component({
  selector: 'df-demo-alert-deprecated-closeable',
  templateUrl: './alert-closeable.html',
  imports: [DfInsertIconDirective, NgbAlert]
})
export class NgbdAlertCloseable {
  readonly alerts = signal<IAlert[]>([
    {
      id: 1,
      type: 'success',
      message: 'This is a success alert'
    },
    {
      id: 2,
      type: 'info',
      message: 'This is an info alert'
    },
    {
      id: 3,
      type: 'warning',
      message: 'This is a warning alert'
    },
    {
      id: 4,
      type: 'danger',
      message: 'This is an error alert'
    },
    {
      id: 5,
      type: 'tip',
      message: 'This is a tip'
    },
    {
      id: 6,
      type: 'tip'
    }
  ]);
  private readonly backup = this.alerts().map((alert: IAlert) => Object.assign({}, alert));

  public closeAlert(alert: IAlert) {
    this.alerts.update((alerts) => {
      alerts.splice(alerts.indexOf(alert), 1);
      return alerts;
    });
  }

  public reset() {
    this.alerts.set(this.backup.map((alert: IAlert) => Object.assign({}, alert)));
  }
}
`}];this.mainImport={name:`NgbdAlertCloseable`,path:`alert-closeable`,tag:`df-demo-alert-deprecated-closeable`};this.componentName=`Alert`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-closeable-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,he,1,0,`ng-template`,null,0,JN),lS(2,xe,2,4,`df-portal-common-demo-compact`,1)(3,Ce,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[B,j,L$1,en],encapsulation:2})}};var V=class a{constructor(){this.isCollapsed=it(!1)}toggleCollapse(){this.isCollapsed.update(l=>!l)}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-collapsible`]],decls:11,vars:8,consts:[[`dfInsertAlertIcon`,``,3,`dismissible`],[1,`df-alert-collapse-main-text`],[`aria-controls`,`alert-collapse-example`,1,`df-collapse`,3,`click`],[1,`fa-light`],[`id`,`alert-collapse-example`,1,`df-alert-collapsed-text`,3,`ngbCollapse`]],template:function(e,r){e&1&&($s(0,`ngb-alert`,0)(1,`div`,1)(2,`span`)(3,`strong`),wN(4,`Warning!`),bd(),wN(5,` check yourself, you're not looking too good.`),bd(),$s(6,`button`,2),Zv(`click`,function(){return r.toggleCollapse()}),wN(7),Nv(8,`span`,3),bd()(),$s(9,`div`,4),wN(10,` Amadeus Selling Platform Connect is the next-generation booking and fullfilment for travel agencies that's designed to free you from technology constraints so you can put your passion to work. `),bd()()),e&2&&(Sv(`dismissible`,!0),ib(6),Mv(`aria-expanded`,!r.isCollapsed()),ib(),Od(` `,r.isCollapsed()?`See more`:`See less`,` `),ib(),cE(`fa-chevron-down`,r.isCollapsed())(`fa-chevron-up`,!r.isCollapsed()),ib(),Sv(`ngbCollapse`,r.isCollapsed()))},dependencies:[i,H$1,le],encapsulation:2})}};function ve(a,l){a&1&&Nv(0,`df-demo-alert-deprecated-collapsible`)}function Ae(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function _e(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var $=class a{constructor(){this.title=k$(`Collapsible`);this.layout=k$(`default`);this.files=[{name:`alert-collapsible.html`,code:`<ngb-alert dfInsertAlertIcon [dismissible]="true">
  <div class="df-alert-collapse-main-text">
    <span><strong>Warning!</strong> check yourself, you're not looking too good.</span>
    <button
      class="df-collapse"
      (click)="toggleCollapse()"
      [attr.aria-expanded]="!isCollapsed()"
      aria-controls="alert-collapse-example"
    >
      {{ isCollapsed() ? 'See more' : 'See less' }}
      <span [class.fa-chevron-down]="isCollapsed()" [class.fa-chevron-up]="!isCollapsed()" class="fa-light"></span>
    </button>
  </div>
  <div [ngbCollapse]="isCollapsed()" id="alert-collapse-example" class="df-alert-collapsed-text">
    Amadeus Selling Platform Connect is the next-generation booking and fullfilment for travel agencies that's designed
    to free you from technology constraints so you can put your passion to work.
  </div>
</ngb-alert>
`},{name:`alert-collapsible.ts`,code:`import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';
@Component({
  selector: 'df-demo-alert-deprecated-collapsible',
  templateUrl: './alert-collapsible.html',
  imports: [DfInsertIconDirective, NgbAlert, NgbCollapse]
})
export class NgbdAlertCollapsible {
  readonly isCollapsed = signal(false);

  toggleCollapse() {
    this.isCollapsed.update((v) => !v);
  }
}
`}];this.mainImport={name:`NgbdAlertCollapsible`,path:`alert-collapsible`,tag:`df-demo-alert-deprecated-collapsible`};this.componentName=`Alert`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-collapsible-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,ve,1,0,`ng-template`,null,0,JN),lS(2,Ae,2,4,`df-portal-common-demo-compact`,1)(3,_e,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[V,j,L$1,en],encapsulation:2})}};function Te(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),a&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function Ie(a,l){if(a&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),a&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var G=class a{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Page alert`);this.layout=k$(`default`);this.files=[{name:`alert-page.html`,code:`<df-app-container>
  <df-topnav [superheader]="true">
    <df-topnav-brand product="Design Factory" />
    <df-topnav-navigation>
      <df-topnav-navigation-link label="Home" href="javascript:void(0);" />
      <df-topnav-navigation-link label="Features" href="javascript:void(0);" />
    </df-topnav-navigation>
  </df-topnav>
  <main class="p-4 p-md-7">
    <p>The page alert should be displayed at the top of the page, just below the topnav.</p>
    @for (alert of alerts(); track alert) {
      @if (alert.displayAlert) {
        <ngb-alert
          dfInsertAlertIcon
          class="df-page-alert df-superheader"
          [type]="alert.type"
          (closed)="closeAlert(alert)"
          >{{ alert.message }}</ngb-alert
        >
      }
    }
    <div class="row g-3">
      <div class="col-auto">
        <button
          type="button"
          class="btn btn-outline-primary me-2 mb-2 mb-md-0"
          (click)="displayAlertWithGivenType('success')"
        >
          Display success alert
        </button>
      </div>
      <div class="col-auto">
        <button
          type="button"
          class="btn btn-outline-primary me-2 mb-2 mb-md-0"
          (click)="displayAlertWithGivenType('warning')"
        >
          Display warning alert
        </button>
      </div>
      <div class="col-auto">
        <button
          type="button"
          class="btn btn-outline-primary me-2 mb-2 mb-md-0"
          (click)="displayAlertWithGivenType('info')"
        >
          Display info alert
        </button>
      </div>
      <div class="col-auto">
        <button
          type="button"
          class="btn btn-outline-primary me-2 mb-2 mb-md-0"
          (click)="displayAlertWithGivenType('danger')"
        >
          Display error alert
        </button>
      </div>
      <div class="col-auto">
        <button type="button" class="btn btn-primary me-2 mb-2 mb-md-0" (click)="reset()">Reset</button>
      </div>
    </div>
  </main>
</df-app-container>
`},{name:`alert-page.ts`,code:`import { Component, signal } from '@angular/core';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavNavigation,
  DfTopNavNavigationLink
} from '@design-factory/angular/topnav';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

interface IAlert {
  id: number;
  type: string;
  message: string;
  displayAlert: boolean;
}

@Component({
  selector: 'df-demo-alert-deprecated-page',
  templateUrl: './alert-page.html',
  imports: [
    DfInsertIconDirective,
    NgbAlert,
    DfAppContainer,
    DfTopNavBrand,
    DfTopNav,
    DfTopNavNavigation,
    DfTopNavNavigationLink
  ]
})
export class DfdAlertPage {
  readonly alerts = signal<IAlert[]>([
    {
      id: 1,
      type: 'success',
      message: 'Well done! You successfully read this important alert message.',
      displayAlert: false
    },
    {
      id: 2,
      type: 'info',
      message: \`Heads up! This alert needs your attention, but it's not super important.\`,
      displayAlert: false
    },
    {
      id: 3,
      type: 'warning',
      message: \`Warning! Better check yourself, you're no looking too good.\`,
      displayAlert: false
    },
    {
      id: 4,
      type: 'danger',
      message: 'Oh snap! Change a few things up and try submitting again.',
      displayAlert: false
    }
  ]);
  private readonly backup = this.alerts().map((alert: IAlert) => Object.assign({}, alert));

  public closeAlert(alert: IAlert) {
    this.alerts.update((alerts) => {
      alerts.splice(alerts.indexOf(alert), 1);
      return alerts;
    });
  }

  public reset() {
    this.alerts.set(this.backup.map((alert: IAlert) => Object.assign({}, alert)));
  }

  public displayAlertWithGivenType(type: string) {
    this.alerts.update((alerts) => alerts.map((alert) => ({ ...alert, displayAlert: alert.type === type })));
  }
}
`}];this.mainImport={name:`DfdAlertPage`,path:`alert-page`,tag:`df-demo-alert-deprecated-page`};this.componentName=`Alert`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-page-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,r){e&1&&lS(0,Te,3,9,`df-portal-common-demo-compact`,0)(1,Ie,3,10,`df-portal-common-demo`,1),e&2&&dS(r.layout()===`compact`?0:1)},dependencies:[j,L$1,c],encapsulation:2})}};var R=class a{constructor(){let l=I(v);l.type=`success`,l.dismissible=!1}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-config`]],features:[LN([v])],decls:2,vars:0,template:function(e,r){e&1&&($s(0,`ngb-alert`),wN(1,` This alert's type is success and it's not dismissible because the config has been customized `),bd())},dependencies:[H$1],encapsulation:2})}};function De(a,l){a&1&&Nv(0,`df-demo-alert-deprecated-config`)}function Ne(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Se(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var Y=class a{constructor(){this.title=k$(`Global configuration`);this.layout=k$(`default`);this.files=[{name:`alert-config.html`,code:`<ngb-alert> This alert's type is success and it's not dismissible because the config has been customized </ngb-alert>
`},{name:`alert-config.ts`,code:`import { Component, inject } from '@angular/core';
import { NgbAlert, NgbAlertConfig } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'df-demo-alert-deprecated-config',
  templateUrl: './alert-config.html',
  // add NgbAlertConfig  to the component providers
  providers: [NgbAlertConfig],
  imports: [NgbAlert]
})
export class NgbdAlertConfig {
  constructor() {
    const alertConfig = inject(NgbAlertConfig);
    // customize default values of alerts used by this component tree
    alertConfig.type = 'success';
    alertConfig.dismissible = false;
  }
}
`}];this.mainImport={name:`NgbdAlertConfig`,path:`alert-config`,tag:`df-demo-alert-deprecated-config`};this.componentName=`Alert`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-config-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,De,1,0,`ng-template`,null,0,JN),lS(2,Ne,2,4,`df-portal-common-demo-compact`,1)(3,Se,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[R,j,L$1,en],encapsulation:2})}};var q=class a{constructor(){this.alerts=[{id:1,type:`success`,message:`This is a success alert`},{id:2,type:`info`,message:`This is an info alert`},{id:3,type:`warning`,message:`This is a warning alert`},{id:4,type:`danger`,message:`This is an error alert`}]}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-card`]],decls:26,vars:12,consts:[[1,`card`],[1,`card-header`],[`dfInsertAlertIcon`,``,1,`df-card-alert`,3,`type`,`dismissible`],[1,`card-body`]],template:function(e,r){e&1&&($s(0,`div`,0)(1,`div`,1)(2,`p`),wN(3,`This is a 2-nd layer Card`),bd()(),$s(4,`ngb-alert`,2),wN(5),bd(),$s(6,`div`,3)(7,`div`,0)(8,`div`,1)(9,`p`),wN(10,`This is a 3-rd layer Card`),bd()(),$s(11,`ngb-alert`,2),wN(12),bd(),$s(13,`div`,3)(14,`div`,0)(15,`div`,1)(16,`p`),wN(17,`This is a 4-th layer Card`),bd()(),$s(18,`ngb-alert`,2),wN(19),bd()(),$s(20,`div`,0)(21,`div`,1)(22,`p`),wN(23,`This is a sibling of the 4-th layer Card`),bd()(),$s(24,`ngb-alert`,2),wN(25),bd()()()()()()),e&2&&(ib(4),Sv(`type`,r.alerts[0].type)(`dismissible`,!1),ib(),Od(` `,r.alerts[0].message,` , an example with alert inside a 2-nd layer card `),ib(6),Sv(`type`,r.alerts[1].type)(`dismissible`,!1),ib(),Od(` `,r.alerts[1].message,` , an example with alert inside card-body in 2-nd layer card `),ib(6),Sv(`type`,r.alerts[2].type)(`dismissible`,!1),ib(),Od(` `,r.alerts[2].message,` , an example with alert inside card in 3-rd layer card `),ib(5),Sv(`type`,r.alerts[3].type)(`dismissible`,!1),ib(),Od(` `,r.alerts[3].message,` , an example with alert inside card in 3-rd layer card `))},dependencies:[i,H$1],encapsulation:2})}};function we(a,l){a&1&&Nv(0,`df-demo-alert-deprecated-card`)}function Ee(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function ke(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var H=class a{constructor(){this.title=k$(`Card Alerts`);this.layout=k$(`default`);this.files=[{name:`card-alert.html`,code:`<div class="card">
  <div class="card-header">
    <p>This is a 2-nd layer Card</p>
  </div>
  <ngb-alert dfInsertAlertIcon class="df-card-alert" [type]="alerts[0].type" [dismissible]="false">
    {{ alerts[0].message }} , an example with alert inside a 2-nd layer card
  </ngb-alert>
  <div class="card-body">
    <div class="card">
      <div class="card-header">
        <p>This is a 3-rd layer Card</p>
      </div>
      <ngb-alert dfInsertAlertIcon class="df-card-alert" [type]="alerts[1].type" [dismissible]="false">
        {{ alerts[1].message }} , an example with alert inside card-body in 2-nd layer card
      </ngb-alert>
      <div class="card-body">
        <div class="card">
          <div class="card-header">
            <p>This is a 4-th layer Card</p>
          </div>
          <ngb-alert dfInsertAlertIcon class="df-card-alert" [type]="alerts[2].type" [dismissible]="false">
            {{ alerts[2].message }} , an example with alert inside card in 3-rd layer card
          </ngb-alert>
        </div>
        <div class="card">
          <div class="card-header">
            <p>This is a sibling of the 4-th layer Card</p>
          </div>
          <ngb-alert dfInsertAlertIcon class="df-card-alert" [type]="alerts[3].type" [dismissible]="false">
            {{ alerts[3].message }} , an example with alert inside card in 3-rd layer card
          </ngb-alert>
        </div>
      </div>
    </div>
  </div>
</div>
`},{name:`card-alert.ts`,code:`import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

interface IAlert {
  id: number;
  type: string;
  message: string;
}

@Component({
  selector: 'df-demo-alert-deprecated-card',
  templateUrl: './card-alert.html',
  imports: [DfInsertIconDirective, NgbAlert]
})
export class NgbdCardAlert {
  readonly alerts: IAlert[] = [
    {
      id: 1,
      type: 'success',
      message: 'This is a success alert'
    },
    {
      id: 2,
      type: 'info',
      message: 'This is an info alert'
    },
    {
      id: 3,
      type: 'warning',
      message: 'This is a warning alert'
    },
    {
      id: 4,
      type: 'danger',
      message: 'This is an error alert'
    }
  ];
}
`}];this.mainImport={name:`NgbdCardAlert`,path:`card-alert`,tag:`df-demo-alert-deprecated-card`};this.componentName=`Alert`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-card-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,we,1,0,`ng-template`,null,0,JN),lS(2,Ee,2,4,`df-portal-common-demo-compact`,1)(3,ke,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[q,j,L$1,en],encapsulation:2})}};function ze(a,l){if(a&1){let e=TS();$s(0,`ngb-alert`,3),Zv(`closed`,function(){Sp(e);let b=WS().$implicit,w=WS();return Np(w.closeAlert(b))}),wN(1),$s(2,`strong`),wN(3,`check it out!`),bd()()}if(a&2){let e=WS().$implicit;pN(e.class||``),Sv(`type`,e.type),ib(),Od(``,e.message,`—`)}}function Me(a,l){if(a&1&&lS(0,ze,4,4,`ngb-alert`,2),a&2){let e=l.$implicit;dS(e.size===`small`&&e.displayAlert?0:-1)}}function Pe(a,l){if(a&1){let e=TS();$s(0,`ngb-alert`,3),Zv(`closed`,function(){Sp(e);let b=WS().$implicit,w=WS();return Np(w.closeAlert(b))}),wN(1),$s(2,`strong`),wN(3,`check it out!`),bd()()}if(a&2){let e=WS().$implicit;Sv(`type`,e.type),ib(),Od(``,e.message,`—`)}}function Oe(a,l){if(a&1&&lS(0,Pe,4,2,`ngb-alert`,4),a&2){let e=l.$implicit;dS(e.size==="default"&&e.displayAlert?0:-1)}}function je(a,l){if(a&1){let e=TS();$s(0,`ngb-alert`,3),Zv(`closed`,function(){Sp(e);let b=WS().$implicit,w=WS();return Np(w.closeAlert(b))}),wN(1),$s(2,`strong`),wN(3,`check it out!`),bd()()}if(a&2){let e=WS().$implicit;pN(e.class||``),Sv(`type`,e.type),ib(),Od(``,e.message,`—`)}}function Fe(a,l){if(a&1&&lS(0,je,4,4,`ngb-alert`,2),a&2){let e=l.$implicit;dS(e.size===`large`&&e.displayAlert?0:-1)}}function We(a,l){if(a&1){let e=TS();$s(0,`ngb-alert`,6),Zv(`closed`,function(){Sp(e);let b=WS().$implicit,w=WS();return Np(w.closePageAlert(b))}),wN(1),bd()}if(a&2){let e=WS().$implicit;pN(e.class||``),Sv(`type`,e.type),ib(),EE(e.message)}}function Le(a,l){if(a&1&&lS(0,We,2,4,`ngb-alert`,5),a&2){let e=l.$implicit;dS(e.displayAlert?0:-1)}}var X=class a{constructor(){this.alerts=it([{id:1,type:`success`,size:`default`,message:`This is a success alert`,displayAlert:!0},{id:2,type:`warning`,size:`default`,message:`This is a warning alert`,displayAlert:!0},{id:3,type:`info`,size:`default`,message:`This is an info alert`,displayAlert:!0},{id:4,type:`danger`,size:`default`,message:`This is an error alert`,displayAlert:!0},{id:13,type:`tip`,size:`default`,message:`This is a tip`,displayAlert:!0},{id:5,type:`success`,size:`small`,class:`df-alert-sm`,message:`This is a success alert`,displayAlert:!0},{id:6,type:`warning`,size:`small`,class:`df-alert-sm`,message:`This is a warning alert`,displayAlert:!0},{id:7,type:`info`,size:`small`,class:`df-alert-sm`,message:`This is an info alert`,displayAlert:!0},{id:8,type:`danger`,size:`small`,class:`df-alert-sm`,message:`This is an error alert`,displayAlert:!0},{id:14,type:`tip`,size:`small`,class:`df-alert-sm`,message:`This is a tip`,displayAlert:!0},{id:9,type:`success`,size:`large`,class:`df-alert-lg`,message:`This is a success alert`,displayAlert:!0},{id:10,type:`warning`,size:`large`,class:`df-alert-lg`,message:`This is a warning alert`,displayAlert:!0},{id:11,type:`info`,size:`large`,class:`df-alert-lg`,message:`This is an info alert`,displayAlert:!0},{id:12,type:`danger`,size:`large`,class:`df-alert-lg`,message:`This is an error alert`,displayAlert:!0},{id:15,type:`tip`,size:`large`,class:`df-alert-lg`,message:`This is a tip`,displayAlert:!0}]);this.alertsPage=it([{id:1,type:`success`,size:`default`,message:`Well done! You successfully read this important alert message.`,displayAlert:!1},{id:2,type:`success`,size:`small`,class:`df-alert-sm`,message:`Well done! You successfully read this important alert message.`,displayAlert:!1},{id:3,type:`success`,size:`large`,class:`df-alert-lg`,message:`Well done! You successfully read this important alert message.`,displayAlert:!1}]);this.backup=it(this.alerts().map(l=>Object.assign({},l)));this.backupPage=it(this.alertsPage().map(l=>Object.assign({},l)))}closeAlert(l){this.alerts.update(e=>(e.splice(e.indexOf(l),1),e))}closePageAlert(l){this.alertsPage.update(e=>(e.splice(e.indexOf(l),1),e))}reset(){this.alertsPage.set(this.backupPage().map(l=>Object.assign({},l))),this.alerts.set(this.backup().map(l=>Object.assign({},l)))}displayAlertWithGivenSize(l){this.reset();let e=this.alertsPage().filter(r=>r.size===l);e.length>0&&(e[0].displayAlert=!0)}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-sizing`]],decls:24,vars:0,consts:[[`type`,`button`,1,`btn`,`btn-outline-primary`,`me-2`,`mb-2`,`mb-md-0`,3,`click`],[`type`,`button`,1,`btn`,`btn-primary`,`me-2`,`mb-2`,`mb-md-0`,3,`click`],[`dfInsertAlertIcon`,``,3,`class`,`type`],[`dfInsertAlertIcon`,``,3,`closed`,`type`],[`dfInsertAlertIcon`,``,3,`type`],[`dfInsertAlertIcon`,``,1,`df-page-alert`,`df-superheader`,3,`class`,`type`],[`dfInsertAlertIcon`,``,1,`df-page-alert`,`df-superheader`,3,`closed`,`type`]],template:function(e,r){e&1&&($s(0,`h3`),wN(1,`Small`),bd(),hS(2,Me,1,1,null,null,pS),$s(4,`h3`),wN(5,`Default`),bd(),hS(6,Oe,1,1,null,null,pS),$s(8,`h3`),wN(9,`Large`),bd(),hS(10,Fe,1,1,null,null,pS),$s(12,`h3`),wN(13,`Page alert`),bd(),hS(14,Le,1,1,null,null,pS),$s(16,`button`,0),Zv(`click`,function(){return r.displayAlertWithGivenSize(`default`)}),wN(17,` Display default alert
`),bd(),$s(18,`button`,0),Zv(`click`,function(){return r.displayAlertWithGivenSize(`small`)}),wN(19,` Display small alert
`),bd(),$s(20,`button`,0),Zv(`click`,function(){return r.displayAlertWithGivenSize(`large`)}),wN(21,` Display large alert
`),bd(),$s(22,`button`,1),Zv(`click`,function(){return r.reset()}),wN(23,`Reset`),bd()),e&2&&(ib(2),gS(r.alerts()),ib(4),gS(r.alerts()),ib(4),gS(r.alerts()),ib(4),gS(r.alertsPage()))},dependencies:[i,H$1],encapsulation:2})}};function Be(a,l){a&1&&Nv(0,`df-demo-alert-deprecated-sizing`)}function Ue(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Ve(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var J=class a{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`alert-sizing.html`,code:`<h3>Small</h3>
@for (alert of alerts(); track alert) {
  @if (alert.size === 'small' && alert.displayAlert) {
    <ngb-alert dfInsertAlertIcon [class]="alert.class || ''" [type]="alert.type" (closed)="closeAlert(alert)"
      >{{ alert.message }}\u2014<strong>check it out!</strong></ngb-alert
    >
  }
}
<h3>Default</h3>
@for (alert of alerts(); track alert) {
  @if (alert.size === 'default' && alert.displayAlert) {
    <ngb-alert dfInsertAlertIcon [type]="alert.type" (closed)="closeAlert(alert)"
      >{{ alert.message }}\u2014<strong>check it out!</strong></ngb-alert
    >
  }
}
<h3>Large</h3>
@for (alert of alerts(); track alert) {
  @if (alert.size === 'large' && alert.displayAlert) {
    <ngb-alert dfInsertAlertIcon [class]="alert.class || ''" [type]="alert.type" (closed)="closeAlert(alert)"
      >{{ alert.message }}\u2014<strong>check it out!</strong></ngb-alert
    >
  }
}

<h3>Page alert</h3>
@for (alert of alertsPage(); track alert) {
  @if (alert.displayAlert) {
    <ngb-alert
      [class]="alert.class || ''"
      dfInsertAlertIcon
      class="df-page-alert df-superheader"
      [type]="alert.type"
      (closed)="closePageAlert(alert)"
      >{{ alert.message }}</ngb-alert
    >
  }
}
<button type="button" class="btn btn-outline-primary me-2 mb-2 mb-md-0" (click)="displayAlertWithGivenSize('default')">
  Display default alert
</button>
<button type="button" class="btn btn-outline-primary me-2 mb-2 mb-md-0" (click)="displayAlertWithGivenSize('small')">
  Display small alert
</button>
<button type="button" class="btn btn-outline-primary me-2 mb-2 mb-md-0" (click)="displayAlertWithGivenSize('large')">
  Display large alert
</button>
<button type="button" class="btn btn-primary me-2 mb-2 mb-md-0" (click)="reset()">Reset</button>
`},{name:`alert-sizing.ts`,code:`import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'df-demo-alert-deprecated-sizing',
  templateUrl: './alert-sizing.html',
  imports: [DfInsertIconDirective, NgbAlert]
})
export class NgbdAlertSizes {
  readonly alerts = signal<Array<IAlert>>([
    {
      id: 1,
      type: 'success',
      size: 'default',
      message: 'This is a success alert',
      displayAlert: true
    },
    {
      id: 2,
      type: 'warning',
      size: 'default',
      message: 'This is a warning alert',
      displayAlert: true
    },
    {
      id: 3,
      type: 'info',
      size: 'default',
      message: 'This is an info alert',
      displayAlert: true
    },
    {
      id: 4,
      type: 'danger',
      size: 'default',
      message: 'This is an error alert',
      displayAlert: true
    },
    {
      id: 13,
      type: 'tip',
      size: 'default',
      message: 'This is a tip',
      displayAlert: true
    },
    {
      id: 5,
      type: 'success',
      size: 'small',
      class: 'df-alert-sm',
      message: 'This is a success alert',
      displayAlert: true
    },
    {
      id: 6,
      type: 'warning',
      size: 'small',
      class: 'df-alert-sm',
      message: 'This is a warning alert',
      displayAlert: true
    },
    {
      id: 7,
      type: 'info',
      size: 'small',
      class: 'df-alert-sm',
      message: 'This is an info alert',
      displayAlert: true
    },
    {
      id: 8,
      type: 'danger',
      size: 'small',
      class: 'df-alert-sm',
      message: 'This is an error alert',
      displayAlert: true
    },
    {
      id: 14,
      type: 'tip',
      size: 'small',
      class: 'df-alert-sm',
      message: 'This is a tip',
      displayAlert: true
    },
    {
      id: 9,
      type: 'success',
      size: 'large',
      class: 'df-alert-lg',
      message: 'This is a success alert',
      displayAlert: true
    },
    {
      id: 10,
      type: 'warning',
      size: 'large',
      class: 'df-alert-lg',
      message: 'This is a warning alert',
      displayAlert: true
    },
    {
      id: 11,
      type: 'info',
      size: 'large',
      class: 'df-alert-lg',
      message: 'This is an info alert',
      displayAlert: true
    },
    {
      id: 12,
      type: 'danger',
      size: 'large',
      class: 'df-alert-lg',
      message: 'This is an error alert',
      displayAlert: true
    },
    {
      id: 15,
      type: 'tip',
      size: 'large',
      class: 'df-alert-lg',
      message: 'This is a tip',
      displayAlert: true
    }
  ]);

  readonly alertsPage = signal<Array<IAlert>>([
    {
      id: 1,
      type: 'success',
      size: 'default',
      message: 'Well done! You successfully read this important alert message.',
      displayAlert: false
    },
    {
      id: 2,
      type: 'success',
      size: 'small',
      class: 'df-alert-sm',
      message: 'Well done! You successfully read this important alert message.',
      displayAlert: false
    },
    {
      id: 3,
      type: 'success',
      size: 'large',
      class: 'df-alert-lg',
      message: 'Well done! You successfully read this important alert message.',
      displayAlert: false
    }
  ]);

  readonly backup = signal<Array<IAlert>>(this.alerts().map((alert: IAlert) => Object.assign({}, alert)));
  readonly backupPage = signal<Array<IAlert>>(this.alertsPage().map((alert: IAlert) => Object.assign({}, alert)));

  public closeAlert(alert: IAlert) {
    this.alerts.update((alerts) => {
      alerts.splice(alerts.indexOf(alert), 1);
      return alerts;
    });
  }

  public closePageAlert(alert: IAlert) {
    this.alertsPage.update((alertsPage) => {
      alertsPage.splice(alertsPage.indexOf(alert), 1);
      return alertsPage;
    });
  }

  public reset() {
    this.alertsPage.set(this.backupPage().map((alert: IAlert) => Object.assign({}, alert)));
    this.alerts.set(this.backup().map((alert: IAlert) => Object.assign({}, alert)));
  }

  public displayAlertWithGivenSize(size: string) {
    this.reset();
    const filteredAlerts: IAlert[] = this.alertsPage().filter((alert) => alert.size === size);
    if (filteredAlerts.length > 0) {
      filteredAlerts[0].displayAlert = true;
    }
  }
}

export interface IAlert {
  id: number;
  type: string;
  size: string;
  class?: string;
  message: string;
  displayAlert: boolean;
}
`}];this.mainImport={name:`NgbdAlertSizes`,path:`alert-sizing`,tag:`df-demo-alert-deprecated-sizing`};this.componentName=`Alert`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-alert-deprecated-sizing-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,Be,1,0,`ng-template`,null,0,JN),lS(2,Ue,2,4,`df-portal-common-demo-compact`,1)(3,Ve,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[X,j,L$1,en],encapsulation:2})}};var Z=class a{constructor(){this.f1=`/demos/alert-page`;this.f2=`400`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-alert-deprecated-examples`]],decls:203,vars:2,consts:[[`routerLink`,`/components/modal`],[3,`url`,`height`],[`routerLink`,`/components/topnav`]],template:function(e,r){e&1&&(Nv(0,`df-demo-alert-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Text must be `),$s(8,`strong`),wN(9,`aligned to the left`),bd()(),wN(10,`
`),$s(11,`li`),wN(12,`Basic alert appears `),$s(13,`strong`),wN(14,`without any animation`),bd()(),wN(15,`
`),$s(16,`li`),wN(17,`For tip alert, use a maximum of `),$s(18,`strong`),wN(19,`1 tip per module/session`),bd()(),wN(20,`
`),$s(21,`li`)(22,`strong`),wN(23,`Success:`),bd(),wN(24,` used to confirm that a user's action has successfully been taken into account`),bd(),wN(25,`
`),$s(26,`li`)(27,`strong`),wN(28,`Information:`),bd(),wN(29,` used to provide users with neutral information, or a change that has occurred in their current context`),bd(),wN(30,`
`),$s(31,`li`)(32,`strong`),wN(33,`Warning:`),bd(),wN(34,` used to warn users that something requires their attention or action within their current context`),bd(),wN(35,`
`),$s(36,`li`)(37,`strong`),wN(38,`Error:`),bd(),wN(39,` used to warn users that something went wrong. A potential negative action`),bd(),wN(40,`
`),$s(41,`li`)(42,`strong`),wN(43,`Tip:`),bd(),wN(44,` used to help users and teach them how to use the system`),bd(),wN(45,`
`),bd(),wN(46,`
`),bd(),wN(47,`
`),$s(48,`df-md-donts`)(49,`ul`),wN(50,`
`),$s(51,`li`),wN(52,`Avoid using `),$s(53,`strong`),wN(54,`multiple alert messages`),bd(),wN(55,` on a page, as they will overwhelm or annoy the user and are likely to be ignored`),bd(),wN(56,`
`),$s(57,`li`),wN(58,`Avoid using alert messages if the users'`),$s(59,`strong`),wN(60,`action will result in destroying a user’s work`),bd(),wN(61,`(for example: deleting an application). Use a `),$s(62,`a`,0),wN(63,`modal`),bd(),wN(64,` instead`),bd(),wN(65,`
`),$s(66,`li`),wN(67,`Avoid including `),$s(68,`strong`),wN(69,`alert messages that aren’t related to the user’s current goal`),bd()(),wN(70,`
`),bd(),wN(71,`
`),bd(),wN(72,`
`),bd(),Nv(73,`df-demo-alert-deprecated-closeable-wrapped`),$s(74,`df-md-col-2`),wN(75,`
`),$s(76,`df-md-dos`)(77,`ul`),wN(78,`
`),$s(79,`li`),wN(80,`Use it when a task isn’t blocked if no action is taken`),bd(),wN(81,`
`),$s(82,`li`),wN(83,`Include a `),$s(84,`strong`),wN(85,`closing "X" button`),bd(),wN(86,`. It provides users with contextual feedback, that may not necessarily be relevant once they have seen it. The `),$s(87,`strong`),wN(88,`clearance icon`),bd(),wN(89,` is added to give users the ability to free up some space on their interface`),bd(),wN(90,`
`),$s(91,`li`),wN(92,`Closing button is always `),$s(93,`strong`),wN(94,`on the right`),bd(),wN(95,`-`),bd(),wN(96,`
`),bd(),wN(97,`
`),bd(),wN(98,`
`),$s(99,`df-md-donts`)(100,`ul`),wN(101,`
`),$s(102,`li`),wN(103,`Avoid using it when the user is prevented from completing a task until a system condition is met. Use the basic alert instead`),bd(),wN(104,`
`),bd(),wN(105,`
`),bd(),wN(106,`
`),bd(),Nv(107,`df-demo-alert-deprecated-collapsible-wrapped`),$s(108,`df-md-col-2`),wN(109,`
`),$s(110,`df-md-dos`)(111,`ul`),wN(112,`
`),$s(113,`li`),wN(114,`Use when you want to inform the user with a short message, and give more information in the collapse.`),bd(),wN(115,`
`),$s(116,`li`),wN(117,`Use when you have multiple alerts of the same category on the same page you can all include them in the same collapsed alert.`),bd(),wN(118,`
`),bd(),wN(119,`
`),bd(),wN(120,`
`),$s(121,`df-md-donts`)(122,`ul`),wN(123,`
`),$s(124,`li`),wN(125,`Avoid inserting anything else but text (1 or 2 links accepted)`),bd(),wN(126,`
`),$s(127,`li`),wN(128,`Avoid more than 3 lines of text in the collapsed alert, the user will probably not read it all.`),bd(),wN(129,`
`),$s(130,`li`),wN(131,`Cannot be a timed alert.`),bd(),wN(132,`
`),bd(),wN(133,`
`),bd(),wN(134,`
`),bd(),Nv(135,`df-demo-alert-deprecated-page-wrapped`,1),$s(136,`df-md-col-2`),wN(137,`
`),$s(138,`df-md-dos`)(139,`ul`),wN(140,`
`),$s(141,`li`),wN(142,`Use it when it is in a global context, and impacts the whole screen`),bd(),wN(143,`
`),$s(144,`li`),wN(145,`Page alert spans the `),$s(146,`strong`),wN(147,`entire width`),bd(),wN(148,` of the screen, and is placed `),$s(149,`strong`),wN(150,`on the top of the page`),bd(),wN(151,` beneath the `),$s(152,`a`,2),wN(153,`topnav`),bd()(),wN(154,`
`),$s(155,`li`),wN(156,`Page alert `),$s(157,`strong`),wN(158,`sticks to the top`),bd(),wN(159,` of the page even when scrolling`),bd(),wN(160,`
`),bd(),wN(161,`
`),bd(),wN(162,`
`),$s(163,`df-md-donts`)(164,`ul`),wN(165,`
`),$s(166,`li`),wN(167,`Don't use it when alert is specific to a certain part of the screen. Use basic alert instead`),bd(),wN(168,`
`),bd(),wN(169,`
`),bd(),wN(170,`
`),bd(),Nv(171,`df-demo-alert-deprecated-config-wrapped`)(172,`df-demo-alert-deprecated-card-wrapped`),$s(173,`df-md-col-2`),wN(174,`
`),$s(175,`df-md-dos`)(176,`ul`),wN(177,`
`),$s(178,`li`),wN(179,`Use the card alert that is adapted to the format by taking `),$s(180,`strong`),wN(181,`full width`),bd(),wN(182,`, and can be positioned `),$s(183,`strong`),wN(184,`under the header`),bd(),wN(185,` (either dismissible or fixed)`),bd(),wN(186,`
`),$s(187,`li`),wN(188,`The card alert is `),$s(189,`strong`),wN(190,`attached to its header`),bd()(),wN(191,`
`),bd(),wN(192,`
`),bd(),wN(193,`
`),$s(194,`df-md-donts`)(195,`ul`),wN(196,`
`),$s(197,`li`),wN(198,`Don't use card alert if it is related to a specific content inside the card. Use basic alert in the card instead`),bd(),wN(199,`
`),bd(),wN(200,`
`),bd(),wN(201,`
`),bd(),Nv(202,`df-demo-alert-deprecated-sizing-wrapped`)),e&2&&(ib(135),Sv(`url`,r.f1)(`height`,r.f2))},dependencies:[L,c$1,_,h,Lt,U,$,G,Y,H,J],encapsulation:2})}};export{Z as default};