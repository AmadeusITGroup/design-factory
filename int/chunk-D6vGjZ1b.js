import{n as h,r as z$1,t as Y$1}from"./chunk-BvJkyAXq.js";import{n as j$1,t as L$1}from"./chunk-C4-Qq48X.js";import{r as h$1,t as _}from"./chunk-Czec43G0.js";import{t as c}from"./chunk-Dcjsqjc-.js";import"./chunk-Dx5PD2W5.js";import"./chunk-B2nW6WAT.js";import"./chunk-D90IFDkX.js";import{Ai as en,Cs as lS,Fo as Zv,La as Od,Na as Np,Os as nE,Pa as Nv,Qi as EE,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zo as dS,ba as KS,eo as Sp,ga as JS,ha as JN,ho as WS,io as TS,ms as ib,pi as Lt$1,rs as fv,tc as wN,to as Sv,ua as I,wa as LN,ys as k$,za as P$}from"./main-B5FTZ3LU.js";var O=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-basic`]],decls:13,vars:0,consts:[[1,`row`,`g-3`],[1,`col-auto`],[`type`,`button`,`placement`,`top auto`,`ngbTooltip`,`Tooltip on top`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`placement`,`right auto`,`ngbTooltip`,`Tooltip on right`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`placement`,`bottom auto`,`ngbTooltip`,`Tooltip on bottom`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`placement`,`left auto`,`ngbTooltip`,`Tooltip on left`,1,`btn`,`btn-outline-neutral`]],template:function(t,l){t&1&&($s(0,`div`,0)(1,`div`,1)(2,`button`,2),wN(3,` Tooltip on top `),bd()(),$s(4,`div`,1)(5,`button`,3),wN(6,` Tooltip on right `),bd()(),$s(7,`div`,1)(8,`button`,4),wN(9,` Tooltip on bottom `),bd()(),$s(10,`div`,1)(11,`button`,5),wN(12,` Tooltip on left `),bd()()())},dependencies:[Y$1],encapsulation:2})}};function ft(e,a){e&1&&Nv(0,`df-demo-tooltip-deprecated-basic`)}function gt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function yt(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var L=class e{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`tooltip-basic.html`,code:`<div class="row g-3">
  <div class="col-auto">
    <button type="button" class="btn btn-outline-neutral" placement="top auto" ngbTooltip="Tooltip on top">
      Tooltip on top
    </button>
  </div>
  <div class="col-auto">
    <button type="button" class="btn btn-outline-neutral" placement="right auto" ngbTooltip="Tooltip on right">
      Tooltip on right
    </button>
  </div>
  <div class="col-auto">
    <button type="button" class="btn btn-outline-neutral" placement="bottom auto" ngbTooltip="Tooltip on bottom">
      Tooltip on bottom
    </button>
  </div>
  <div class="col-auto">
    <button type="button" class="btn btn-outline-neutral" placement="left auto" ngbTooltip="Tooltip on left">
      Tooltip on left
    </button>
  </div>
</div>
`},{name:`tooltip-basic.ts`,code:`import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-basic',
  templateUrl: './tooltip-basic.html',
  imports: [NgbTooltip]
})
export class DfdTooltipBasic {}
`}];this.mainImport={name:`DfdTooltipBasic`,path:`tooltip-basic`,tag:`df-demo-tooltip-deprecated-basic`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,ft,1,0,`ng-template`,null,0,JN),lS(2,gt,2,4,`df-portal-common-demo-compact`,1)(3,yt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[O,j$1,L$1,en],encapsulation:2})}};var z=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-customclass`]],decls:6,vars:0,consts:[[`type`,`button`,`ngbTooltip`,`Nice class!`,`tooltipClass`,`my-custom-class`,1,`btn`,`btn-outline-neutral`]],template:function(t,l){t&1&&($s(0,`p`),wN(1,`You can optionally pass in a custom class via `),$s(2,`code`),wN(3,`tooltipClass`),bd()(),$s(4,`button`,0),wN(5,` Tooltip with custom class
`),bd())},dependencies:[Y$1],styles:[`.my-custom-class .tooltip-inner{background-color:var(--%NS%df-color-success-main-default-background);color:var(--%NS%df-color-success-main-default-foreground);font-size:125%}.my-custom-class.bs-tooltip-end .tooltip-arrow:before{border-right-color:var(--%NS%df-color-success-main-default-border)}.my-custom-class.bs-tooltip-start .tooltip-arrow:before{border-left-color:var(--%NS%df-color-success-main-default-border)}.my-custom-class.bs-tooltip-top .tooltip-arrow:before{border-top-color:var(--%NS%df-color-success-main-default-border)}.my-custom-class.bs-tooltip-bottom .tooltip-arrow:before{border-bottom-color:var(--%NS%df-color-success-main-default-border)}
`],encapsulation:2})}};function bt(e,a){e&1&&Nv(0,`df-demo-tooltip-deprecated-customclass`)}function Tt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function Ct(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var j=class e{constructor(){this.title=k$(`Custom style`);this.layout=k$(`default`);this.files=[{name:`tooltip-customclass.html`,code:`<p>You can optionally pass in a custom class via <code>tooltipClass</code></p>

<button type="button" class="btn btn-outline-neutral" ngbTooltip="Nice class!" tooltipClass="my-custom-class">
  Tooltip with custom class
</button>
`},{name:`tooltip-customclass.ts`,code:`import { Component, ViewEncapsulation } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-customclass',
  templateUrl: './tooltip-customclass.html',
  encapsulation: ViewEncapsulation.None,
  styles: [
    \`
      .my-custom-class .tooltip-inner {
        background-color: var(--df-color-success-main-default-background);
        color: var(--df-color-success-main-default-foreground);
        font-size: 125%;
      }
      .my-custom-class.bs-tooltip-end .tooltip-arrow::before {
        border-right-color: var(--df-color-success-main-default-border);
      }
      .my-custom-class.bs-tooltip-start .tooltip-arrow::before {
        border-left-color: var(--df-color-success-main-default-border);
      }
      .my-custom-class.bs-tooltip-top .tooltip-arrow::before {
        border-top-color: var(--df-color-success-main-default-border);
      }
      .my-custom-class.bs-tooltip-bottom .tooltip-arrow::before {
        border-bottom-color: var(--df-color-success-main-default-border);
      }
    \`
  ],
  imports: [NgbTooltip]
})
export class DfdTooltipCustomclass {}
`}];this.mainImport={name:`DfdTooltipCustomclass`,path:`tooltip-customclass`,tag:`df-demo-tooltip-deprecated-customclass`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-customclass-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,bt,1,0,`ng-template`,null,0,JN),lS(2,Tt,2,4,`df-portal-common-demo-compact`,1)(3,Ct,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[z,j$1,L$1,en],encapsulation:2})}};var F=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-sizes`]],decls:47,vars:0,consts:[[1,`df-font-sm`,`mb-5`],[1,`row`,`g-3`],[1,`col-auto`],[`type`,`button`,`ngbTooltip`,`Tooltip Top`,`placement`,`top auto`,`tooltipClass`,`tooltip-inner-sm`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`ngbTooltip`,`Tooltip Right`,`placement`,`right auto`,`tooltipClass`,`tooltip-inner-sm`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`ngbTooltip`,`Tooltip Bottom`,`placement`,`bottom auto`,`tooltipClass`,`tooltip-inner-sm`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`ngbTooltip`,`Tooltip Left`,`placement`,`left auto`,`tooltipClass`,`tooltip-inner-sm`,1,`btn`,`btn-outline-neutral`],[1,`row`,`g-3`,`mb-5`],[`type`,`button`,`ngbTooltip`,`Tooltip Top`,`placement`,`top auto`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`ngbTooltip`,`Tooltip Right`,`placement`,`right auto`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`ngbTooltip`,`Tooltip Bottom`,`placement`,`bottom auto`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`ngbTooltip`,`Tooltip Left`,`placement`,`left auto`,1,`btn`,`btn-outline-neutral`],[1,`df-font-lg`],[`type`,`button`,`ngbTooltip`,`Tooltip Top`,`placement`,`top auto`,`tooltipClass`,`tooltip-inner-lg`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`ngbTooltip`,`Tooltip Right`,`placement`,`right auto`,`tooltipClass`,`tooltip-inner-lg`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`ngbTooltip`,`Tooltip Bottom`,`placement`,`bottom auto`,`tooltipClass`,`tooltip-inner-lg`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`ngbTooltip`,`Tooltip Left`,`placement`,`left auto`,`tooltipClass`,`tooltip-inner-lg`,1,`btn`,`btn-outline-neutral`]],template:function(t,l){t&1&&($s(0,`h3`),wN(1,`Small Size`),bd(),$s(2,`div`,0)(3,`div`,1)(4,`div`,2)(5,`button`,3),wN(6,` Tooltip top `),bd()(),$s(7,`div`,2)(8,`button`,4),wN(9,` Tooltip right `),bd()(),$s(10,`div`,2)(11,`button`,5),wN(12,` Tooltip bottom `),bd()(),$s(13,`div`,2)(14,`button`,6),wN(15,` Tooltip left `),bd()()()(),$s(16,`h3`),wN(17,`Default Size`),bd(),$s(18,`div`,7)(19,`div`,2)(20,`button`,8),wN(21,` Tooltip top `),bd()(),$s(22,`div`,2)(23,`button`,9),wN(24,` Tooltip right `),bd()(),$s(25,`div`,2)(26,`button`,10),wN(27,` Tooltip bottom `),bd()(),$s(28,`div`,2)(29,`button`,11),wN(30,` Tooltip left `),bd()()(),$s(31,`h3`),wN(32,`Large Size`),bd(),$s(33,`div`,12)(34,`div`,1)(35,`div`,2)(36,`button`,13),wN(37,` Tooltip top `),bd()(),$s(38,`div`,2)(39,`button`,14),wN(40,` Tooltip right `),bd()(),$s(41,`div`,2)(42,`button`,15),wN(43,` Tooltip bottom `),bd()(),$s(44,`div`,2)(45,`button`,16),wN(46,` Tooltip left `),bd()()()())},dependencies:[Y$1],encapsulation:2})}};function xt(e,a){e&1&&Nv(0,`df-demo-tooltip-deprecated-sizes`)}function Dt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function vt(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var A=class e{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`tooltip-sizes.html`,code:`<h3>Small Size</h3>
<div class="df-font-sm mb-5">
  <div class="row g-3">
    <div class="col-auto">
      <button
        type="button"
        class="btn btn-outline-neutral"
        ngbTooltip="Tooltip Top"
        placement="top auto"
        tooltipClass="tooltip-inner-sm"
      >
        Tooltip top
      </button>
    </div>
    <div class="col-auto">
      <button
        type="button"
        class="btn btn-outline-neutral"
        ngbTooltip="Tooltip Right"
        placement="right auto"
        tooltipClass="tooltip-inner-sm"
      >
        Tooltip right
      </button>
    </div>
    <div class="col-auto">
      <button
        type="button"
        class="btn btn-outline-neutral"
        ngbTooltip="Tooltip Bottom"
        placement="bottom auto"
        tooltipClass="tooltip-inner-sm"
      >
        Tooltip bottom
      </button>
    </div>
    <div class="col-auto">
      <button
        type="button"
        class="btn btn-outline-neutral"
        ngbTooltip="Tooltip Left"
        placement="left auto"
        tooltipClass="tooltip-inner-sm"
      >
        Tooltip left
      </button>
    </div>
  </div>
</div>

<h3>Default Size</h3>
<div class="row g-3 mb-5">
  <div class="col-auto">
    <button type="button" class="btn btn-outline-neutral" ngbTooltip="Tooltip Top" placement="top auto">
      Tooltip top
    </button>
  </div>
  <div class="col-auto">
    <button type="button" class="btn btn-outline-neutral" ngbTooltip="Tooltip Right" placement="right auto">
      Tooltip right
    </button>
  </div>
  <div class="col-auto">
    <button type="button" class="btn btn-outline-neutral" ngbTooltip="Tooltip Bottom" placement="bottom auto">
      Tooltip bottom
    </button>
  </div>
  <div class="col-auto">
    <button type="button" class="btn btn-outline-neutral" ngbTooltip="Tooltip Left" placement="left auto">
      Tooltip left
    </button>
  </div>
</div>

<h3>Large Size</h3>
<div class="df-font-lg">
  <div class="row g-3">
    <div class="col-auto">
      <button
        type="button"
        class="btn btn-outline-neutral"
        ngbTooltip="Tooltip Top"
        placement="top auto"
        tooltipClass="tooltip-inner-lg"
      >
        Tooltip top
      </button>
    </div>
    <div class="col-auto">
      <button
        type="button"
        class="btn btn-outline-neutral"
        ngbTooltip="Tooltip Right"
        placement="right auto"
        tooltipClass="tooltip-inner-lg"
      >
        Tooltip right
      </button>
    </div>
    <div class="col-auto">
      <button
        type="button"
        class="btn btn-outline-neutral"
        ngbTooltip="Tooltip Bottom"
        placement="bottom auto"
        tooltipClass="tooltip-inner-lg"
      >
        Tooltip bottom
      </button>
    </div>
    <div class="col-auto">
      <button
        type="button"
        class="btn btn-outline-neutral"
        ngbTooltip="Tooltip Left"
        placement="left auto"
        tooltipClass="tooltip-inner-lg"
      >
        Tooltip left
      </button>
    </div>
  </div>
</div>
`},{name:`tooltip-sizes.ts`,code:`import { Component, ViewEncapsulation } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-sizes',
  templateUrl: './tooltip-sizes.html',
  encapsulation: ViewEncapsulation.None,
  imports: [NgbTooltip]
})
export class DfdTooltipSizes {}
`}];this.mainImport={name:`DfdTooltipSizes`,path:`tooltip-sizes`,tag:`df-demo-tooltip-deprecated-sizes`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,xt,1,0,`ng-template`,null,0,JN),lS(2,Dt,2,4,`df-portal-common-demo-compact`,1)(3,vt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[F,j$1,L$1,en],encapsulation:2})}};var P=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-triggers`]],decls:21,vars:0,consts:[[`t`,`ngbTooltip`],[`type`,`button`,`ngbTooltip`,`You see, I show up on click!`,`triggers`,`click:blur`,1,`btn`,`btn-outline-neutral`],[1,`row`,`g-3`],[1,`col-auto`],[`type`,`button`,`ngbTooltip`,`What a great tip!`,`triggers`,`manual`,1,`btn`,`btn-outline-neutral`,`me-2`,3,`click`],[`type`,`button`,1,`btn`,`btn-outline-neutral`,`me-2`,3,`click`]],template:function(t,l){if(t&1){let _=TS();$s(0,`p`),wN(1,` You can easily override open and close triggers by specifying event names (separated by `),$s(2,`code`),wN(3,`:`),bd(),wN(4,`) in the `),$s(5,`code`),wN(6,`triggers`),bd(),wN(7,` property.
`),bd(),$s(8,`button`,1),wN(9,` Click me!
`),bd(),Nv(10,`hr`),$s(11,`p`),wN(12,`Alternatively you can take full manual control over tooltip opening / closing events.`),bd(),$s(13,`div`,2)(14,`div`,3)(15,`button`,4,0),Zv(`click`,function(){Sp(_);let S=JS(16);return Np(S.open())}),wN(17,` Click me to open a tooltip `),bd()(),$s(18,`div`,3)(19,`button`,5),Zv(`click`,function(){Sp(_);let S=JS(16);return Np(S.close())}),wN(20,`Click me to close a tooltip`),bd()()()}},dependencies:[Y$1],encapsulation:2})}};function ht(e,a){e&1&&Nv(0,`df-demo-tooltip-deprecated-triggers`)}function Nt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function _t(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var V=class e{constructor(){this.title=k$(`Custom triggers`);this.layout=k$(`default`);this.files=[{name:`tooltip-triggers.html`,code:`<p>
  You can easily override open and close triggers by specifying event names (separated by <code>:</code>) in the
  <code>triggers</code> property.
</p>

<button type="button" class="btn btn-outline-neutral" ngbTooltip="You see, I show up on click!" triggers="click:blur">
  Click me!
</button>

<hr />
<p>Alternatively you can take full manual control over tooltip opening / closing events.</p>

<div class="row g-3">
  <div class="col-auto">
    <button
      type="button"
      class="btn btn-outline-neutral me-2"
      ngbTooltip="What a great tip!"
      triggers="manual"
      #t="ngbTooltip"
      (click)="t.open()"
    >
      Click me to open a tooltip
    </button>
  </div>
  <div class="col-auto">
    <button type="button" class="btn btn-outline-neutral me-2" (click)="t.close()">Click me to close a tooltip</button>
  </div>
</div>
`},{name:`tooltip-triggers.ts`,code:`import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-triggers',
  templateUrl: './tooltip-triggers.html',
  imports: [NgbTooltip]
})
export class DfdTooltipTriggers {}
`}];this.mainImport={name:`DfdTooltipTriggers`,path:`tooltip-triggers`,tag:`df-demo-tooltip-deprecated-triggers`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-triggers-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,ht,1,0,`ng-template`,null,0,JN),lS(2,Nt,2,4,`df-portal-common-demo-compact`,1)(3,_t,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[P,j$1,L$1,en],encapsulation:2})}};var R=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-autoclose`]],decls:24,vars:3,consts:[[`tooltip3`,`ngbTooltip`],[1,`mb-2`],[`type`,`button`,`triggers`,`click`,`ngbTooltip`,`Click inside or press Escape to close`,1,`btn`,`btn-outline-neutral`,3,`autoClose`],[`type`,`button`,`triggers`,`click`,`ngbTooltip`,`Click outside or press Escape to close`,1,`btn`,`btn-outline-neutral`,3,`autoClose`],[`type`,`button`,`triggers`,`click`,`ngbTooltip`,`Click anywhere or press Escape to close (try the toggling element too)`,1,`btn`,`btn-outline-neutral`,3,`autoClose`],[`type`,`button`,1,`btn`,`btn-outline-neutral`,`me-2`,3,`click`]],template:function(t,l){if(t&1){let _=TS();$s(0,`p`),wN(1,`As for some other popup-based widgets, you can set the tooltip to close automatically upon some events.`),bd(),$s(2,`p`),wN(3,`In the following examples, they will all close on `),$s(4,`code`),wN(5,`Escape`),bd(),wN(6,` as well as:`),bd(),$s(7,`ul`)(8,`li`,1),wN(9,` click inside: `),$s(10,`button`,2),wN(11,` Click to toggle `),bd()(),$s(12,`li`,1),wN(13,` click outside: `),$s(14,`button`,3),wN(15,` Click to toggle `),bd()(),$s(16,`li`,1),wN(17,` all clicks: `),$s(18,`button`,4,0),wN(20,` Click to toggle `),bd(),wN(21,` \xA0 `),$s(22,`button`,5),Zv(`click`,function(){Sp(_);let S=JS(19);return Np(S.toggle())}),wN(23,` Click to toggle the external tooltip `),bd()()()}t&2&&(ib(10),Sv(`autoClose`,`inside`),ib(4),Sv(`autoClose`,`outside`),ib(4),Sv(`autoClose`,!0))},dependencies:[Y$1],encapsulation:2})}};function wt(e,a){e&1&&Nv(0,`df-demo-tooltip-deprecated-autoclose`)}function St(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function Et(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var B=class e{constructor(){this.title=k$(`Automatic closing`);this.layout=k$(`default`);this.files=[{name:`tooltip-autoclose.html`,code:`<p>As for some other popup-based widgets, you can set the tooltip to close automatically upon some events.</p>
<p>In the following examples, they will all close on <code>Escape</code> as well as:</p>

<ul>
  <li class="mb-2">
    click inside:
    <button
      type="button"
      class="btn btn-outline-neutral"
      triggers="click"
      [autoClose]="'inside'"
      ngbTooltip="Click inside or press Escape to close"
    >
      Click to toggle
    </button>
  </li>

  <li class="mb-2">
    click outside:
    <button
      type="button"
      class="btn btn-outline-neutral"
      triggers="click"
      [autoClose]="'outside'"
      ngbTooltip="Click outside or press Escape to close"
    >
      Click to toggle
    </button>
  </li>

  <li class="mb-2">
    all clicks:
    <button
      type="button"
      class="btn btn-outline-neutral"
      triggers="click"
      [autoClose]="true"
      ngbTooltip="Click anywhere or press Escape to close (try the toggling element too)"
      #tooltip3="ngbTooltip"
    >
      Click to toggle
    </button>

    &nbsp;

    <button type="button" class="btn btn-outline-neutral me-2" (click)="tooltip3.toggle()">
      Click to toggle the external tooltip
    </button>
  </li>
</ul>
`},{name:`tooltip-autoclose.ts`,code:`import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-autoclose',
  templateUrl: './tooltip-autoclose.html',
  imports: [NgbTooltip]
})
export class DfdTooltipAutoclose {}
`}];this.mainImport={name:`DfdTooltipAutoclose`,path:`tooltip-autoclose`,tag:`df-demo-tooltip-deprecated-autoclose`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-autoclose-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,wt,1,0,`ng-template`,null,0,JN),lS(2,St,2,4,`df-portal-common-demo-compact`,1)(3,Et,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[R,j$1,L$1,en],encapsulation:2})}};function It(e,a){if(e&1&&(wN(0,`Hello, `),$s(1,`strong`),wN(2),bd(),wN(3,`!`)),e&2){let t=WS();ib(2),EE(t.name)}}var U=class e{constructor(){this.name=`World`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-tplcontent`]],decls:9,vars:1,consts:[[`tipContent`,``],[`type`,`button`,1,`btn`,`btn-outline-neutral`,3,`ngbTooltip`]],template:function(t,l){if(t&1&&($s(0,`p`),wN(1,` Tooltips can contain any arbitrary HTML, Angular bindings and even directives! Simply enclose desired content in a `),$s(2,`code`),wN(3,`<ng-template>`),bd(),wN(4,` element.
`),bd(),fv(5,It,4,1,`ng-template`,null,0,JN),$s(7,`button`,1),wN(8,` I've got markup and bindings in my tooltip!
`),bd()),t&2){let _=JS(6);ib(7),Sv(`ngbTooltip`,_)}},dependencies:[Y$1],encapsulation:2})}};function kt(e,a){e&1&&Nv(0,`df-demo-tooltip-deprecated-tplcontent`)}function Mt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function Ot(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var G=class e{constructor(){this.title=k$(`HTML and bindings`);this.layout=k$(`default`);this.files=[{name:`tooltip-tplcontent.html`,code:`<p>
  Tooltips can contain any arbitrary HTML, Angular bindings and even directives! Simply enclose desired content in a
  <code>&lt;ng-template&gt;</code> element.
</p>

<ng-template #tipContent
  >Hello, <strong>{{ name }}</strong>!</ng-template
>
<button type="button" class="btn btn-outline-neutral" [ngbTooltip]="tipContent">
  I've got markup and bindings in my tooltip!
</button>
`},{name:`tooltip-tplcontent.ts`,code:`import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-tplcontent',
  templateUrl: './tooltip-tplcontent.html',
  imports: [NgbTooltip]
})
export class DfdTooltipTplcontent {
  name = 'World';
}
`}];this.mainImport={name:`DfdTooltipTplcontent`,path:`tooltip-tplcontent`,tag:`df-demo-tooltip-deprecated-tplcontent`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-tplcontent-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,kt,1,0,`ng-template`,null,0,JN),lS(2,Mt,2,4,`df-portal-common-demo-compact`,1)(3,Ot,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[U,j$1,L$1,en],encapsulation:2})}};function Lt(e,a){if(e&1&&(wN(0),$s(1,`strong`),wN(2),bd(),wN(3,`!`)),e&2){let t=a.greeting,l=WS();Od(``,t,`, `),ib(2),EE(l.name)}}var q=class e{constructor(){this.greeting=``;this.name=`World`;this.tooltip=P$.required(Y$1)}changeGreeting(a){this.greeting!==a?(this.greeting=a,this.tooltip().close(!1),this.tooltip().open({greeting:a})):this.tooltip().isOpen()?this.tooltip().close():this.tooltip().open({greeting:a})}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-tplwithcontext`]],viewQuery:function(t,l){t&1&&nE(l.tooltip,Y$1,5),t&2&&KS()},decls:19,vars:1,consts:[[`tipContent`,``],[`triggers`,`manual`,3,`ngbTooltip`],[1,`row`,`g-3`],[1,`col-auto`],[`type`,`button`,1,`btn`,`btn-outline-neutral`,3,`click`]],template:function(t,l){if(t&1&&($s(0,`p`),wN(1,`You can optionally pass in a context when manually triggering a popover.`),bd(),fv(2,Lt,4,2,`ng-template`,null,0,JN),$s(4,`p`),wN(5,`How would you like to greet `),$s(6,`strong`,1),wN(7,`me`),bd(),wN(8,`?`),bd(),$s(9,`div`,2)(10,`div`,3)(11,`button`,4),Zv(`click`,function(){return l.changeGreeting(`Bonjour`)}),wN(12,`French`),bd()(),$s(13,`div`,3)(14,`button`,4),Zv(`click`,function(){return l.changeGreeting(`Guten Tag`)}),wN(15,`German`),bd()(),$s(16,`div`,3)(17,`button`,4),Zv(`click`,function(){return l.changeGreeting(`Hello`)}),wN(18,`English`),bd()()()),t&2){let _=JS(3);ib(6),Sv(`ngbTooltip`,_)}},dependencies:[Y$1],encapsulation:2})}};function zt(e,a){e&1&&Nv(0,`df-demo-tooltip-deprecated-tplwithcontext`)}function jt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function Ft(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var H=class e{constructor(){this.title=k$(`Depending on contect`);this.layout=k$(`default`);this.files=[{name:`tooltip-tplwithcontext.html`,code:`<p>You can optionally pass in a context when manually triggering a popover.</p>

<ng-template #tipContent let-greeting="greeting"
  >{{ greeting }}, <strong>{{ name }}</strong>!</ng-template
>
<p>How would you like to greet <strong [ngbTooltip]="tipContent" triggers="manual">me</strong>?</p>
<div class="row g-3">
  <div class="col-auto">
    <button type="button" class="btn btn-outline-neutral" (click)="changeGreeting('Bonjour')">French</button>
  </div>
  <div class="col-auto">
    <button type="button" class="btn btn-outline-neutral" (click)="changeGreeting('Guten Tag')">German</button>
  </div>
  <div class="col-auto">
    <button type="button" class="btn btn-outline-neutral" (click)="changeGreeting('Hello')">English</button>
  </div>
</div>
`},{name:`tooltip-tplwithcontext.ts`,code:`import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { Component, viewChild } from '@angular/core';

@Component({
  selector: 'df-demo-tooltip-deprecated-tplwithcontext',
  templateUrl: './tooltip-tplwithcontext.html',
  imports: [NgbTooltip]
})
export class DfdTooltipTplwithcontext {
  private greeting = '';
  readonly name = 'World';

  readonly tooltip = viewChild.required(NgbTooltip);

  public changeGreeting(greeting: string): void {
    if (this.greeting !== greeting) {
      this.greeting = greeting;
      this.tooltip().close(false);
      this.tooltip().open({ greeting });
    } else if (this.tooltip().isOpen()) {
      this.tooltip().close();
    } else {
      this.tooltip().open({ greeting });
    }
  }
}
`}];this.mainImport={name:`DfdTooltipTplwithcontext`,path:`tooltip-tplwithcontext`,tag:`df-demo-tooltip-deprecated-tplwithcontext`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-tplwithcontext-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,zt,1,0,`ng-template`,null,0,JN),lS(2,jt,2,4,`df-portal-common-demo-compact`,1)(3,Ft,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[q,j$1,L$1,en],encapsulation:2})}};var Y=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-container`]],decls:14,vars:0,consts:[[1,`row`],[1,`card`,`col-auto`],[`type`,`button`,`ngbTooltip`,`Vivamus sagittis lacus vel augue laoreet rutrum faucibus.`,1,`btn`,`btn-outline-neutral`],[`type`,`button`,`ngbTooltip`,`Vivamus sagittis lacus vel augue laoreet rutrum faucibus.`,`container`,`body`,1,`btn`,`btn-outline-neutral`]],template:function(t,l){t&1&&($s(0,`p`),wN(1,` Set the `),$s(2,`code`),wN(3,`container`),bd(),wN(4,` property to "body" to have the tooltip be appended to the body instead of the triggering element's parent. This option is useful if the element triggering the tooltip is inside an element that clips its contents (i.e. `),$s(5,`code`),wN(6,`overflow: hidden`),bd(),wN(7,`).
`),bd(),$s(8,`div`,0)(9,`div`,1)(10,`button`,2),wN(11,` Default tooltip `),bd(),$s(12,`button`,3),wN(13,` Tooltip appended to body `),bd()()())},dependencies:[Y$1],styles:[`.card[_ngcontent-%COMP%]{padding:50px 0;text-align:center;overflow:hidden}`]})}};function At(e,a){e&1&&Nv(0,`df-demo-tooltip-deprecated-container`)}function Pt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function Vt(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var W=class e{constructor(){this.title=k$(`Not limited by container`);this.layout=k$(`default`);this.files=[{name:`tooltip-container.html`,code:`<p>
  Set the <code>container</code> property to "body" to have the tooltip be appended to the body instead of the
  triggering element's parent. This option is useful if the element triggering the tooltip is inside an element that
  clips its contents (i.e. <code>overflow: hidden</code>).
</p>

<div class="row">
  <div class="card col-auto">
    <button
      type="button"
      class="btn btn-outline-neutral"
      ngbTooltip="Vivamus sagittis lacus vel augue laoreet rutrum faucibus."
    >
      Default tooltip
    </button>
    <button
      type="button"
      class="btn btn-outline-neutral"
      ngbTooltip="Vivamus sagittis lacus vel augue laoreet rutrum faucibus."
      container="body"
    >
      Tooltip appended to body
    </button>
  </div>
</div>
`},{name:`tooltip-container.ts`,code:`import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-container',
  templateUrl: './tooltip-container.html',
  styles: ['.card { padding: 50px 0; text-align: center; overflow:hidden }'],
  imports: [NgbTooltip]
})
export class DfdTooltipContainer {}
`}];this.mainImport={name:`DfdTooltipContainer`,path:`tooltip-container`,tag:`df-demo-tooltip-deprecated-container`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-container-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,At,1,0,`ng-template`,null,0,JN),lS(2,Pt,2,4,`df-portal-common-demo-compact`,1)(3,Vt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[Y,j$1,L$1,en],encapsulation:2})}};var Q=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-icononly`]],decls:6,vars:0,consts:[[`tabindex`,`0`,`placement`,`top auto`,`ngbTooltip`,`Tooltip on round icon`,1,`fa-light`,`fa-info-circle`,`df-rond-icon-only-focusable`],[1,`mt-3`],[`tabindex`,`0`,`placement`,`top auto`,`ngbTooltip`,`Tooltip on square icon`,1,`fa-light`,`fa-align-justify`,`df-square-icon-only-focusable`]],template:function(t,l){t&1&&($s(0,`h3`),wN(1,`For round icon`),bd(),Nv(2,`span`,0),$s(3,`h3`,1),wN(4,`For square icon`),bd(),Nv(5,`span`,2))},dependencies:[Y$1],encapsulation:2})}};function Rt(e,a){e&1&&Nv(0,`df-demo-tooltip-deprecated-icononly`)}function Bt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function Ut(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var J=class e{constructor(){this.title=k$(`Icon only`);this.layout=k$(`default`);this.files=[{name:`tooltip-icononly.html`,code:`<h3>For round icon</h3>
<span
  class="fa-light fa-info-circle df-rond-icon-only-focusable"
  tabindex="0"
  placement="top auto"
  ngbTooltip="Tooltip on round icon"
></span>

<h3 class="mt-3">For square icon</h3>
<span
  class="fa-light fa-align-justify df-square-icon-only-focusable"
  tabindex="0"
  placement="top auto"
  ngbTooltip="Tooltip on square icon"
></span>
`},{name:`tooltip-icononly.ts`,code:`import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-icononly',
  templateUrl: './tooltip-icononly.html',
  imports: [NgbTooltip]
})
export class DfdTooltipIcononly {}
`}];this.mainImport={name:`DfdTooltipIcononly`,path:`tooltip-icononly`,tag:`df-demo-tooltip-deprecated-icononly`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-icononly-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,Rt,1,0,`ng-template`,null,0,JN),lS(2,Bt,2,4,`df-portal-common-demo-compact`,1)(3,Ut,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[Q,j$1,L$1,en],encapsulation:2})}};var K=class e{constructor(){let a=I(z$1);a.placement=`right auto`,a.triggers=`click`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-config`]],features:[LN([z$1])],decls:2,vars:0,consts:[[`type`,`button`,`ngbTooltip`,`This tooltip gets its inputs from the customized configuration`,1,`btn`,`btn-outline-neutral`]],template:function(t,l){t&1&&($s(0,`button`,0),wN(1,` Customized tooltip
`),bd())},dependencies:[Y$1],encapsulation:2})}};function Gt(e,a){e&1&&Nv(0,`df-demo-tooltip-deprecated-config`)}function qt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function Ht(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var X=class e{constructor(){this.title=k$(`Global configuration`);this.layout=k$(`default`);this.files=[{name:`tooltip-config.html`,code:`<button
  type="button"
  class="btn btn-outline-neutral"
  ngbTooltip="This tooltip gets its inputs from the customized configuration"
>
  Customized tooltip
</button>
`},{name:`tooltip-config.ts`,code:`import { Component, inject } from '@angular/core';
import { NgbTooltip, NgbTooltipConfig } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-config',
  templateUrl: './tooltip-config.html',
  providers: [NgbTooltipConfig],
  imports: [NgbTooltip]
})
export class DfdTooltipConfig {
  constructor() {
    // customize default values of tooltips used by this component tree
    const config = inject(NgbTooltipConfig);
    config.placement = 'right auto';
    config.triggers = 'click';
  }
}
`}];this.mainImport={name:`DfdTooltipConfig`,path:`tooltip-config`,tag:`df-demo-tooltip-deprecated-config`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-config-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,Gt,1,0,`ng-template`,null,0,JN),lS(2,qt,2,4,`df-portal-common-demo-compact`,1)(3,Ht,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[K,j$1,L$1,en],encapsulation:2})}};var Z=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-texttruncate`]],decls:16,vars:0,consts:[[1,`w-50`,`border`],[`ngbTooltip`,`Very very long text that would need a tooltip for displaying the full text when the text container is too small`,`dfTooltipTruncate`,``],[`ngbTooltip`,`Short text that doesn't need a tooltip`,`dfTooltipTruncate`,``],[`ngbTooltip`,`Medium text that truncates on smaller screens and displays tooltip`,`dfTooltipTruncate`,``]],template:function(t,l){t&1&&($s(0,`div`,0)(1,`p`,1),wN(2,` Very very long text that would need a tooltip for displaying the full text when the text container is too small `),bd(),$s(3,`p`,2),wN(4,`Short text that doesn't need a tooltip`),bd(),$s(5,`p`,3),wN(6,` Medium text that truncates on smaller screens and displays tooltip `),bd()(),Nv(7,`br`),$s(8,`p`),wN(9,` Note: The class `),$s(10,`code`),wN(11,`"text-truncate"`),bd(),wN(12,` is automatically added to the element containing the ngbTooltip when using `),$s(13,`code`),wN(14,`dfTooltipTruncate`),bd(),wN(15,`.
`),bd())},dependencies:[Y$1,h],encapsulation:2})}};function Yt(e,a){e&1&&Nv(0,`df-demo-tooltip-deprecated-texttruncate`)}function Wt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function Qt(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var $=class e{constructor(){this.title=k$(`When text is truncated`);this.layout=k$(`default`);this.files=[{name:`tooltip-texttruncate.html`,code:`<div class="w-50 border">
  <p
    ngbTooltip="Very very long text that would need a tooltip for displaying the full text when the text container is too small"
    dfTooltipTruncate
  >
    Very very long text that would need a tooltip for displaying the full text when the text container is too small
  </p>

  <p ngbTooltip="Short text that doesn't need a tooltip" dfTooltipTruncate>Short text that doesn't need a tooltip</p>

  <p ngbTooltip="Medium text that truncates on smaller screens and displays tooltip" dfTooltipTruncate>
    Medium text that truncates on smaller screens and displays tooltip
  </p>
</div>
<br />
<p>
  Note: The class <code>"text-truncate"</code> is automatically added to the element containing the ngbTooltip when
  using <code>dfTooltipTruncate</code>.
</p>
`},{name:`tooltip-texttruncate.ts`,code:`import { Component } from '@angular/core';
import { DfTooltipTruncateDirective } from '@design-factory/design-factory/tooltip';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-texttruncate',
  templateUrl: './tooltip-texttruncate.html',
  imports: [NgbTooltip, DfTooltipTruncateDirective]
})
export class DfdTooltipTextTruncate {}
`}];this.mainImport={name:`DfdTooltipTextTruncate`,path:`tooltip-texttruncate`,tag:`df-demo-tooltip-deprecated-texttruncate`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tooltip-deprecated-texttruncate-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,Yt,1,0,`ng-template`,null,0,JN),lS(2,Wt,2,4,`df-portal-common-demo-compact`,1)(3,Qt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[Z,j$1,L$1,en],encapsulation:2})}};var et=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`md-route-components-tooltip-deprecated-examples`]],decls:77,vars:0,consts:[[`routerLink`,`/components/popover`],[`routerLink`,`/components/icon`]],template:function(t,l){t&1&&(Nv(0,`df-demo-tooltip-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Include `),$s(8,`strong`),wN(9,`brief and helpful`),bd(),wN(10,` content (to display more information, use a `),$s(11,`a`,0),wN(12,`popover`),bd(),wN(13,`)`),bd(),wN(14,`
`),$s(15,`li`),wN(16,`Use `),$s(17,`strong`),wN(18,`tooltip arrows`),bd(),wN(19,` to indicate which element the tip is for`),bd(),wN(20,`
`),$s(21,`li`)(22,`strong`),wN(23,`Use tooltips consistently`),bd(),wN(24,` throughout your product`),bd(),wN(25,`
`),$s(26,`li`),wN(27,`Include tooltips for `),$s(28,`strong`),wN(29,`unlabelled `),$s(30,`a`,1),wN(31,`icons`),bd()()(),wN(32,`
`),$s(33,`li`),wN(34,`Use `),$s(35,`strong`),wN(36,`same size`),bd(),wN(37,` tooltips throughout your product`),bd(),wN(38,`
`),$s(39,`li`),wN(40,`Support both `),$s(41,`strong`),wN(42,`mouse and keyboard hover`),bd(),wN(43,` to open the tooltip`),bd(),wN(44,`
`),bd(),wN(45,`
`),bd(),wN(46,`
`),$s(47,`df-md-donts`)(48,`ul`),wN(49,`
`),$s(50,`li`),wN(51,`Don't include `),$s(52,`strong`),wN(53,`vital information`),bd(),wN(54,` to complete a task`),bd(),wN(55,`
`),$s(56,`li`),wN(57,`Don't use tooltip when `),$s(58,`strong`),wN(59,`an action is needed`),bd(),wN(60,` (use a `),$s(61,`a`,0),wN(62,`popover`),bd(),wN(63,` when you have an action to display)`),bd(),wN(64,`
`),bd(),wN(65,`
`),bd(),wN(66,`
`),bd(),Nv(67,`df-demo-tooltip-deprecated-customclass-wrapped`)(68,`df-demo-tooltip-deprecated-sizes-wrapped`)(69,`df-demo-tooltip-deprecated-triggers-wrapped`)(70,`df-demo-tooltip-deprecated-autoclose-wrapped`)(71,`df-demo-tooltip-deprecated-tplcontent-wrapped`)(72,`df-demo-tooltip-deprecated-tplwithcontext-wrapped`)(73,`df-demo-tooltip-deprecated-container-wrapped`)(74,`df-demo-tooltip-deprecated-icononly-wrapped`)(75,`df-demo-tooltip-deprecated-config-wrapped`)(76,`df-demo-tooltip-deprecated-texttruncate-wrapped`))},dependencies:[L,c,_,Lt$1,h$1,j,A,V,B,G,H,W,J,X,$],encapsulation:2})}};export{et as default};