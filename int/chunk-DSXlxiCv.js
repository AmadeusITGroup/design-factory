import{i as de,n as Q$1,o as q$1,s as re,t as L}from"./chunk-BUGkqNqT.js";import{n as j,t as L$1}from"./chunk-D0B-WZGl.js";import{r as h,t as _}from"./chunk-DKvG3wK9.js";import{t as c}from"./chunk-CS-D1fMw.js";import"./chunk-BOx_ioIp.js";import"./chunk-BlxqUgW7.js";import{$a as Sv,$s as wN,At as hn,Ct as ar,Dt as et$1,Et as er,Fo as _d,Ho as bd,Ia as Ov,It as nr,Ma as Nv,Mi as ln,Ms as pS,Ns as p_,Oi as en,Rt as or,St as _n,Ta as Md,Vi as $s,Vs as sM,Xi as EE,Yo as dS,_s as k$,_t as Mn,ca as I,di as Lt$1,fs as ib,gt as Jn,lc as zN,ls as h_,ma as JS,ns as gS,pa as JN,po as WS,rc as xv,ss as hS,ts as fv,xs as lS,xt as X$1,yo as YN,yt as Ot$1}from"./main-MGELUJF5.js";import"./chunk-CFxr_YuU.js";function ht(a,l){if(a&1&&(_d(0,`button`,2),wN(1),Md()),a&2){let o=l.$implicit;ib(),EE(o)}}function xt(a,l){if(a&1&&(_d(0,`button`,2),wN(1),Md()),a&2){let o=l.$implicit;ib(),EE(o)}}var W=class a{constructor(){this.horizontal=[`Left`,`Middle`,`Right`];this.vertical=[`Top`,`Middle`,`Bottom`]}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-basic`]],decls:17,vars:0,consts:[[`role`,`group`,`aria-label`,`Basic example`,1,`btn-group`],[`type`,`button`,1,`btn`,`btn-primary`],[`type`,`button`,1,`btn`,`btn-outline-primary`],[`role`,`group`,`aria-label`,`Basic example`,1,`btn-group-vertical`]],template:function(o,i){o&1&&(wN(0,`Use the cursor to view the different states.
`),xv(1,`hr`),_d(2,`h3`),wN(3,`Horizontal`),Md(),_d(4,`div`,0)(5,`button`,1),wN(6,`Main Action`),Md(),hS(7,ht,2,1,`button`,2,pS),Md(),xv(9,`hr`),_d(10,`h3`),wN(11,`Vertical`),Md(),_d(12,`div`,3)(13,`button`,1),wN(14,`Main Action`),Md(),hS(15,xt,2,1,`button`,2,pS),Md()),o&2&&(ib(7),gS(i.horizontal),ib(8),gS(i.vertical))},encapsulation:2})}};function kt(a,l){a&1&&Nv(0,`df-demo-buttongroup-deprecated-basic`)}function Ct(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function vt(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var q=class a{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`buttongroup-basic.html`,code:`Use the cursor to view the different states.
<hr />

<h3>Horizontal</h3>
<div class="btn-group" role="group" aria-label="Basic example">
  <button type="button" class="btn btn-primary">Main Action</button>
  @for (b of horizontal; track b) {
    <button type="button" class="btn btn-outline-primary">{{ b }}</button>
  }
</div>
<hr />

<h3>Vertical</h3>
<div class="btn-group-vertical" role="group" aria-label="Basic example">
  <button type="button" class="btn btn-primary">Main Action</button>
  @for (b of vertical; track b) {
    <button type="button" class="btn btn-outline-primary">{{ b }}</button>
  }
</div>
`},{name:`buttongroup-basic.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-buttongroup-deprecated-basic',
  templateUrl: './buttongroup-basic.html'
})
export class NgbdButtongroupsBasic {
  readonly horizontal = ['Left', 'Middle', 'Right'];
  readonly vertical = ['Top', 'Middle', 'Bottom'];
}
`}];this.mainImport={name:`NgbdButtongroupsBasic`,path:`buttongroup-basic`,tag:`df-demo-buttongroup-deprecated-basic`};this.componentName=`Button group`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,kt,1,0,`ng-template`,null,0,JN),lS(2,Ct,2,4,`df-portal-common-demo-compact`,1)(3,vt,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[W,j,L$1,en],encapsulation:2})}};var K=class a{static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-disabled`]],decls:7,vars:0,consts:[[`role`,`group`,`aria-label`,`Basic example`,1,`btn-group`],[`type`,`button`,`disabled`,``,1,`btn`,`btn-outline-primary`,`disabled`]],template:function(o,i){o&1&&(_d(0,`div`,0)(1,`button`,1),wN(2,`Left`),Md(),_d(3,`button`,1),wN(4,`Middle`),Md(),_d(5,`button`,1),wN(6,`Right`),Md()())},encapsulation:2})}};function Bt(a,l){a&1&&Nv(0,`df-demo-buttongroup-deprecated-disabled`)}function Nt(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Et(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var Q=class a{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`buttongroup-disabled.html`,code:`<div class="btn-group" role="group" aria-label="Basic example">
  <button type="button" class="btn btn-outline-primary disabled" disabled>Left</button>
  <button type="button" class="btn btn-outline-primary disabled" disabled>Middle</button>
  <button type="button" class="btn btn-outline-primary disabled" disabled>Right</button>
</div>
`},{name:`buttongroup-disabled.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-buttongroup-deprecated-disabled',
  templateUrl: './buttongroup-disabled.html'
})
export class NgbdButtongroupsDisabled {}
`}];this.mainImport={name:`NgbdButtongroupsDisabled`,path:`buttongroup-disabled`,tag:`df-demo-buttongroup-deprecated-disabled`};this.componentName=`Button group`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,Bt,1,0,`ng-template`,null,0,JN),lS(2,Nt,2,4,`df-portal-common-demo-compact`,1)(3,Et,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[K,j,L$1,en],encapsulation:2})}};var X=class a{static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-dropdown`]],decls:16,vars:0,consts:[[`role`,`group`,`aria-label`,`Button group with nested dropdown`,1,`btn-group`],[`type`,`button`,1,`btn`,`btn-outline-primary`],[`ngbDropdown`,``,`role`,`group`,1,`btn-group`],[`id`,`btnDropdownNested1`,`ngbDropdownToggle`,``,1,`btn`,`btn-outline-primary`,`dropdown-toggle`],[`ngbDropdownMenu`,``,`aria-labelledby`,`btnDropdownNested1`],[`ngbDropdownItem`,``,1,`dropdown-item`]],template:function(o,i){o&1&&($s(0,`div`)(1,`div`,0)(2,`button`,1),wN(3,`1`),bd(),$s(4,`button`,1),wN(5,`2`),bd(),$s(6,`div`,2)(7,`button`,3),wN(8,` Toggle dropdown `),bd(),$s(9,`div`,4)(10,`button`,5),wN(11,`Action - 1`),bd(),$s(12,`button`,5),wN(13,`Another Action`),bd(),$s(14,`button`,5),wN(15,`Something else is here`),bd()()()()())},dependencies:[Q$1,de,q$1,L,re],encapsulation:2})}};function St(a,l){a&1&&Nv(0,`df-demo-buttongroup-deprecated-dropdown`)}function Dt(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function wt(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var Y=class a{constructor(){this.title=k$(`With dropdown`);this.layout=k$(`default`);this.files=[{name:`buttongroup-dropdown.html`,code:`<div>
  <div class="btn-group" role="group" aria-label="Button group with nested dropdown">
    <button type="button" class="btn btn-outline-primary">1</button>
    <button type="button" class="btn btn-outline-primary">2</button>

    <div ngbDropdown class="btn-group" role="group">
      <button class="btn btn-outline-primary dropdown-toggle" id="btnDropdownNested1" ngbDropdownToggle>
        Toggle dropdown
      </button>
      <div ngbDropdownMenu aria-labelledby="btnDropdownNested1">
        <button ngbDropdownItem class="dropdown-item">Action - 1</button>
        <button ngbDropdownItem class="dropdown-item">Another Action</button>
        <button ngbDropdownItem class="dropdown-item">Something else is here</button>
      </div>
    </div>
  </div>
</div>
`},{name:`buttongroup-dropdown.ts`,code:`import { Component } from '@angular/core';
import {
  NgbDropdown,
  NgbDropdownToggle,
  NgbDropdownMenu,
  NgbDropdownItem,
  NgbDropdownButtonItem
} from '@ng-bootstrap/ng-bootstrap/dropdown';

@Component({
  selector: 'df-demo-buttongroup-deprecated-dropdown',
  templateUrl: './buttongroup-dropdown.html',
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, NgbDropdownButtonItem]
})
export class NgbdButtongroupsDropdown {}
`}];this.mainImport={name:`NgbdButtongroupsDropdown`,path:`buttongroup-dropdown`,tag:`df-demo-buttongroup-deprecated-dropdown`};this.componentName=`Button group`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-dropdown-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,St,1,0,`ng-template`,null,0,JN),lS(2,Dt,2,4,`df-portal-common-demo-compact`,1)(3,wt,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[X,j,L$1,en],encapsulation:2})}};var Z=class a{static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-toolbar`]],decls:20,vars:0,consts:[[`role`,`toolbar`,`aria-label`,`Toolbar with button groups`,1,`btn-toolbar`],[`role`,`group`,`aria-label`,`First group`,1,`btn-group`,`me-2`],[`type`,`button`,1,`btn`,`btn-outline-primary`],[`role`,`group`,`aria-label`,`Second group`,1,`btn-group`,`me-2`],[`role`,`group`,`aria-label`,`Third group`,1,`btn-group`]],template:function(o,i){o&1&&(_d(0,`div`,0)(1,`div`,1)(2,`button`,2),wN(3,`1`),Md(),_d(4,`button`,2),wN(5,`2`),Md(),_d(6,`button`,2),wN(7,`3`),Md(),_d(8,`button`,2),wN(9,`4`),Md()(),_d(10,`div`,3)(11,`button`,2),wN(12,`5`),Md(),_d(13,`button`,2),wN(14,`6`),Md(),_d(15,`button`,2),wN(16,`7`),Md()(),_d(17,`div`,4)(18,`button`,2),wN(19,`8`),Md()()())},encapsulation:2})}};function Tt(a,l){a&1&&Nv(0,`df-demo-buttongroup-deprecated-toolbar`)}function _t(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function It(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var tt=class a{constructor(){this.title=k$(`Toolbar`);this.layout=k$(`default`);this.files=[{name:`buttongroup-toolbar.html`,code:`<div class="btn-toolbar" role="toolbar" aria-label="Toolbar with button groups">
  <div class="btn-group me-2" role="group" aria-label="First group">
    <button type="button" class="btn btn-outline-primary">1</button>
    <button type="button" class="btn btn-outline-primary">2</button>
    <button type="button" class="btn btn-outline-primary">3</button>
    <button type="button" class="btn btn-outline-primary">4</button>
  </div>
  <div class="btn-group me-2" role="group" aria-label="Second group">
    <button type="button" class="btn btn-outline-primary">5</button>
    <button type="button" class="btn btn-outline-primary">6</button>
    <button type="button" class="btn btn-outline-primary">7</button>
  </div>
  <div class="btn-group" role="group" aria-label="Third group">
    <button type="button" class="btn btn-outline-primary">8</button>
  </div>
</div>
`},{name:`buttongroup-toolbar.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-buttongroup-deprecated-toolbar',
  templateUrl: './buttongroup-toolbar.html'
})
export class NgbdButtongroupsToolbar {}
`}];this.mainImport={name:`NgbdButtongroupsToolbar`,path:`buttongroup-toolbar`,tag:`df-demo-buttongroup-deprecated-toolbar`};this.componentName=`Button group`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-toolbar-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,Tt,1,0,`ng-template`,null,0,JN),lS(2,_t,2,4,`df-portal-common-demo-compact`,1)(3,It,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[Z,j,L$1,en],encapsulation:2})}};function Mt(a,l){if(a&1&&($s(0,`button`,1),wN(1),bd()),a&2){let o=l.$implicit;ib(),EE(o)}}function Gt(a,l){if(a&1&&($s(0,`button`,1),wN(1),bd()),a&2){let o=l.$implicit;ib(),EE(o)}}function Ft(a,l){if(a&1&&($s(0,`button`,1),wN(1),bd()),a&2){let o=l.$implicit;ib(),EE(o)}}function zt(a,l){if(a&1&&($s(0,`button`,1),wN(1),bd()),a&2){let o=l.$implicit;ib(),EE(o)}}function Lt(a,l){if(a&1&&($s(0,`button`,1),wN(1),bd()),a&2){let o=l.$implicit;ib(),EE(o)}}function At(a,l){if(a&1&&($s(0,`button`,1),wN(1),bd()),a&2){let o=l.$implicit;ib(),EE(o)}}var et=class a{constructor(){this.horizontal=[`Left`,`Middle`,`Right`];this.vertical=[`Top`,`Middle`,`Bottom`]}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-sizing`]],decls:83,vars:0,consts:[[`role`,`group`,`aria-label`,`Basic example`,1,`btn-group`,`btn-group-sm`],[`type`,`button`,1,`btn`,`btn-outline-primary`],[`role`,`group`,`aria-label`,`Basic example`,1,`btn-group-vertical`,`btn-group-sm`],[`role`,`group`,`aria-label`,`Basic example with dropdown`,1,`btn-group`,`btn-group-sm`],[`ngbDropdown`,``,`role`,`group`,1,`btn-group`,`btn-group-sm`],[`id`,`btnDropdownNestedSmall1`,`ngbDropdownToggle`,``,1,`btn`,`btn-outline-primary`,`dropdown-toggle`],[`ngbDropdownMenu`,``,`aria-labelledby`,`btnDropdownNestedSmall1`,1,`df-dropdown-menu-sm`],[`ngbDropdownItem`,``,1,`dropdown-item`],[`role`,`group`,`aria-label`,`Basic example`,1,`btn-group`],[`role`,`group`,`aria-label`,`Basic example`,1,`btn-group-vertical`],[`role`,`group`,`aria-label`,`Basic example with dropdown`,1,`btn-group`],[`ngbDropdown`,``,`role`,`group`,1,`btn-group`],[`id`,`btnDropdownNestedDefault1`,`ngbDropdownToggle`,``,1,`btn`,`btn-outline-primary`,`dropdown-toggle`],[`ngbDropdownMenu`,``,`aria-labelledby`,`btnDropdownNestedDefault1`],[`role`,`group`,`aria-label`,`Basic example`,1,`btn-group`,`btn-group-lg`],[`role`,`group`,`aria-label`,`Basic example`,1,`btn-group-vertical`,`btn-group-lg`],[`role`,`group`,`aria-label`,`Basic example with dropdown`,1,`btn-group`,`btn-group-lg`],[`ngbDropdown`,``,`role`,`group`,1,`btn-group`,`btn-group-lg`],[`id`,`btnDropdownNestedLarge1`,`ngbDropdownToggle`,``,1,`btn`,`btn-outline-primary`,`dropdown-toggle`],[`ngbDropdownMenu`,``,`aria-labelledby`,`btnDropdownNestedLarge1`,1,`df-dropdown-menu-lg`]],template:function(o,i){o&1&&($s(0,`h3`),wN(1,`Small`),bd(),$s(2,`div`,0),hS(3,Mt,2,1,`button`,1,pS),bd(),Nv(5,`br`)(6,`br`),$s(7,`div`,2),hS(8,Gt,2,1,`button`,1,pS),bd(),Nv(10,`br`)(11,`br`),$s(12,`div`,3)(13,`button`,1),wN(14,`1`),bd(),$s(15,`button`,1),wN(16,`2`),bd(),$s(17,`div`,4)(18,`button`,5),wN(19,` Toggle dropdown `),bd(),$s(20,`div`,6)(21,`button`,7),wN(22,`Action - 1`),bd(),$s(23,`button`,7),wN(24,`Another Action`),bd(),$s(25,`button`,7),wN(26,`Something else is here`),bd()()()(),Nv(27,`hr`),$s(28,`h3`),wN(29,`Default`),bd(),$s(30,`div`,8),hS(31,Ft,2,1,`button`,1,pS),bd(),Nv(33,`br`)(34,`br`),$s(35,`div`,9),hS(36,zt,2,1,`button`,1,pS),bd(),Nv(38,`br`)(39,`br`),$s(40,`div`,10)(41,`button`,1),wN(42,`1`),bd(),$s(43,`button`,1),wN(44,`2`),bd(),$s(45,`div`,11)(46,`button`,12),wN(47,` Toggle dropdown `),bd(),$s(48,`div`,13)(49,`button`,7),wN(50,`Action - 1`),bd(),$s(51,`button`,7),wN(52,`Another Action`),bd(),$s(53,`button`,7),wN(54,`Something else is here`),bd()()()(),Nv(55,`hr`),$s(56,`h3`),wN(57,`Large`),bd(),$s(58,`div`,14),hS(59,Lt,2,1,`button`,1,pS),bd(),Nv(61,`br`)(62,`br`),$s(63,`div`,15),hS(64,At,2,1,`button`,1,pS),bd(),Nv(66,`br`)(67,`br`),$s(68,`div`,16)(69,`button`,1),wN(70,`1`),bd(),$s(71,`button`,1),wN(72,`2`),bd(),$s(73,`div`,17)(74,`button`,18),wN(75,` Toggle dropdown `),bd(),$s(76,`div`,19)(77,`button`,7),wN(78,`Action - 1`),bd(),$s(79,`button`,7),wN(80,`Another Action`),bd(),$s(81,`button`,7),wN(82,`Something else is here`),bd()()()()),o&2&&(ib(3),gS(i.horizontal),ib(5),gS(i.vertical),ib(23),gS(i.horizontal),ib(5),gS(i.vertical),ib(23),gS(i.horizontal),ib(5),gS(i.vertical))},dependencies:[Q$1,de,q$1,L,re],encapsulation:2})}};function Ot(a,l){a&1&&Nv(0,`df-demo-buttongroup-deprecated-sizing`)}function Rt(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function jt(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var nt=class a{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`buttongroup-sizing.html`,code:`<h3>Small</h3>
<div class="btn-group btn-group-sm" role="group" aria-label="Basic example">
  @for (b of horizontal; track b) {
    <button type="button" class="btn btn-outline-primary">{{ b }}</button>
  }
</div>
<br />
<br />
<div class="btn-group-vertical btn-group-sm" role="group" aria-label="Basic example">
  @for (b of vertical; track b) {
    <button type="button" class="btn btn-outline-primary">{{ b }}</button>
  }
</div>
<br />
<br />
<div class="btn-group btn-group-sm" role="group" aria-label="Basic example with dropdown">
  <button type="button" class="btn btn-outline-primary">1</button>
  <button type="button" class="btn btn-outline-primary">2</button>

  <div ngbDropdown class="btn-group btn-group-sm" role="group">
    <button class="btn btn-outline-primary dropdown-toggle" id="btnDropdownNestedSmall1" ngbDropdownToggle>
      Toggle dropdown
    </button>
    <div ngbDropdownMenu aria-labelledby="btnDropdownNestedSmall1" class="df-dropdown-menu-sm">
      <button ngbDropdownItem class="dropdown-item">Action - 1</button>
      <button ngbDropdownItem class="dropdown-item">Another Action</button>
      <button ngbDropdownItem class="dropdown-item">Something else is here</button>
    </div>
  </div>
</div>
<hr />

<h3>Default</h3>
<div class="btn-group" role="group" aria-label="Basic example">
  @for (b of horizontal; track b) {
    <button type="button" class="btn btn-outline-primary">{{ b }}</button>
  }
</div>
<br />
<br />
<div class="btn-group-vertical" role="group" aria-label="Basic example">
  @for (b of vertical; track b) {
    <button type="button" class="btn btn-outline-primary">{{ b }}</button>
  }
</div>
<br />
<br />
<div class="btn-group" role="group" aria-label="Basic example with dropdown">
  <button type="button" class="btn btn-outline-primary">1</button>
  <button type="button" class="btn btn-outline-primary">2</button>

  <div ngbDropdown class="btn-group" role="group">
    <button class="btn btn-outline-primary dropdown-toggle" id="btnDropdownNestedDefault1" ngbDropdownToggle>
      Toggle dropdown
    </button>
    <div ngbDropdownMenu aria-labelledby="btnDropdownNestedDefault1">
      <button ngbDropdownItem class="dropdown-item">Action - 1</button>
      <button ngbDropdownItem class="dropdown-item">Another Action</button>
      <button ngbDropdownItem class="dropdown-item">Something else is here</button>
    </div>
  </div>
</div>
<hr />

<h3>Large</h3>
<div class="btn-group btn-group-lg" role="group" aria-label="Basic example">
  @for (b of horizontal; track b) {
    <button type="button" class="btn btn-outline-primary">{{ b }}</button>
  }
</div>
<br />
<br />
<div class="btn-group-vertical btn-group-lg" role="group" aria-label="Basic example">
  @for (b of vertical; track b) {
    <button type="button" class="btn btn-outline-primary">{{ b }}</button>
  }
</div>
<br />
<br />
<div class="btn-group btn-group-lg" role="group" aria-label="Basic example with dropdown">
  <button type="button" class="btn btn-outline-primary">1</button>
  <button type="button" class="btn btn-outline-primary">2</button>

  <div ngbDropdown class="btn-group btn-group-lg" role="group">
    <button class="btn btn-outline-primary dropdown-toggle" id="btnDropdownNestedLarge1" ngbDropdownToggle>
      Toggle dropdown
    </button>
    <div ngbDropdownMenu aria-labelledby="btnDropdownNestedLarge1" class="df-dropdown-menu-lg">
      <button ngbDropdownItem class="dropdown-item">Action - 1</button>
      <button ngbDropdownItem class="dropdown-item">Another Action</button>
      <button ngbDropdownItem class="dropdown-item">Something else is here</button>
    </div>
  </div>
</div>
`},{name:`buttongroup-sizing.ts`,code:`import { Component } from '@angular/core';
import {
  NgbDropdown,
  NgbDropdownToggle,
  NgbDropdownMenu,
  NgbDropdownItem,
  NgbDropdownButtonItem
} from '@ng-bootstrap/ng-bootstrap/dropdown';

@Component({
  selector: 'df-demo-buttongroup-deprecated-sizing',
  templateUrl: './buttongroup-sizing.html',
  imports: [NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem, NgbDropdownButtonItem]
})
export class NgbdButtongroupsSizes {
  readonly horizontal = ['Left', 'Middle', 'Right'];
  readonly vertical = ['Top', 'Middle', 'Bottom'];
}
`}];this.mainImport={name:`NgbdButtongroupsSizes`,path:`buttongroup-sizing`,tag:`df-demo-buttongroup-deprecated-sizing`};this.componentName=`Button group`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-sizing-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,Ot,1,0,`ng-template`,null,0,JN),lS(2,Rt,2,4,`df-portal-common-demo-compact`,1)(3,jt,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[et,j,L$1,en],encapsulation:2})}};var ot=class a{constructor(){this.formBuilder=I(or);this.checkboxGroupForm1=this.formBuilder.group({left:!0,middle:!1,right:!1});this.checkboxGroupForm2=this.formBuilder.group({left:!0,middle:!1,right:!1});this.checkboxGroupForm3=this.formBuilder.group({1:!0,2:!1,3:new X$1({value:!1,disabled:!0}),4:!1,5:!1,6:!1,7:!1});this.checkboxGroupForm4=this.formBuilder.group({1:!0,2:!1,3:!1,4:!1,5:!1,6:!1,7:!1});this.checkboxGroupForm5=this.formBuilder.group({1:!0,2:!1,3:!1,4:!1,5:!1,6:!1,7:!1})}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-checkbox`]],decls:118,vars:21,consts:[[3,`formGroup`],[`aria-label`,`Basic checkbox group example`,`role`,`group`,1,`btn-group`],[`formControlName`,`left`,`id`,`checkbox-buttons-basic-group-left`,`name`,`checkboxButtons1`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-basic-group-left`,1,`btn`,`btn-primary`],[`formControlName`,`middle`,`id`,`checkbox-buttons-basic-group-middle`,`name`,`checkboxButtons1`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-basic-group-middle`,1,`btn`,`btn-primary`],[`formControlName`,`right`,`id`,`checkbox-buttons-basic-group-right`,`name`,`checkboxButtons1`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-basic-group-right`,1,`btn`,`btn-primary`],[`aria-label`,`Outlined checkbox group example`,`role`,`group`,1,`btn-group`],[`formControlName`,`left`,`id`,`checkbox-buttons-outlined-left`,`name`,`checkboxButtons2`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-outlined-left`,1,`btn`,`btn-outline-primary`],[`formControlName`,`middle`,`id`,`checkbox-buttons-outlined-middle`,`name`,`checkboxButtons2`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-outlined-middle`,1,`btn`,`btn-outline-primary`],[`formControlName`,`right`,`id`,`checkbox-buttons-outlined-right`,`name`,`checkboxButtons2`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-outlined-right`,1,`btn`,`btn-outline-primary`],[`aria-label`,`Default spaced checkbox group example`,`role`,`group`,1,`btn-group`,`df-btn-group-spaced`],[`formControlName`,`1`,`id`,`checkbox-buttons-default-spaced-1`,`name`,`checkboxButtons3`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-default-spaced-1`,1,`btn`,`btn-outline-primary`],[`formControlName`,`2`,`id`,`checkbox-buttons-default-spaced-2`,`name`,`checkboxButtons3`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-default-spaced-2`,1,`btn`,`btn-outline-primary`],[`formControlName`,`3`,`id`,`checkbox-buttons-default-spaced-3`,`name`,`checkboxButtons3`,`type`,`checkbox`,1,`btn-check`,3,`disabled`],[`for`,`checkbox-buttons-default-spaced-3`,1,`btn`,`btn-outline-primary`],[`formControlName`,`4`,`id`,`checkbox-buttons-default-spaced-4`,`name`,`checkboxButtons3`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-default-spaced-4`,1,`btn`,`btn-outline-primary`],[`formControlName`,`5`,`id`,`checkbox-buttons-default-spaced-5`,`name`,`checkboxButtons3`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-default-spaced-5`,1,`btn`,`btn-outline-primary`],[`formControlName`,`6`,`id`,`checkbox-buttons-default-spaced-6`,`name`,`checkboxButtons3`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-default-spaced-6`,1,`btn`,`btn-outline-primary`],[`formControlName`,`7`,`id`,`checkbox-buttons-default-spaced-7`,`name`,`checkboxButtons3`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-default-spaced-7`,1,`btn`,`btn-outline-primary`],[`aria-label`,`Small spaced checkbox group example`,`role`,`group`,1,`btn-group`,`btn-group-sm`,`df-btn-group-spaced`],[`formControlName`,`1`,`id`,`checkbox-buttons-small-spaced-1`,`name`,`checkboxButtons4`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-small-spaced-1`,1,`btn`,`btn-outline-primary`],[`formControlName`,`2`,`id`,`checkbox-buttons-small-spaced-2`,`name`,`checkboxButtons4`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-small-spaced-2`,1,`btn`,`btn-outline-primary`],[`formControlName`,`3`,`id`,`checkbox-buttons-small-spaced-3`,`name`,`checkboxButtons4`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-small-spaced-3`,1,`btn`,`btn-outline-primary`],[`formControlName`,`4`,`id`,`checkbox-buttons-small-spaced-4`,`name`,`checkboxButtons4`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-small-spaced-4`,1,`btn`,`btn-outline-primary`],[`formControlName`,`5`,`id`,`checkbox-buttons-small-spaced-5`,`name`,`checkboxButtons4`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-small-spaced-5`,1,`btn`,`btn-outline-primary`],[`formControlName`,`6`,`id`,`checkbox-buttons-small-spaced-6`,`name`,`checkboxButtons4`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-small-spaced-6`,1,`btn`,`btn-outline-primary`],[`formControlName`,`7`,`id`,`checkbox-buttons-small-spaced-7`,`name`,`checkboxButtons4`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-small-spaced-7`,1,`btn`,`btn-outline-primary`],[`aria-label`,`Large spaced checkbox group example`,`role`,`group`,1,`btn-group`,`btn-group-lg`,`df-btn-group-spaced`],[`formControlName`,`1`,`id`,`checkbox-buttons-large-spaced-1`,`name`,`checkboxButtons5`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-large-spaced-1`,1,`btn`,`btn-outline-primary`],[`formControlName`,`2`,`id`,`checkbox-buttons-large-spaced-2`,`name`,`checkboxButtons5`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-large-spaced-2`,1,`btn`,`btn-outline-primary`],[`formControlName`,`3`,`id`,`checkbox-buttons-large-spaced-3`,`name`,`checkboxButtons5`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-large-spaced-3`,1,`btn`,`btn-outline-primary`],[`formControlName`,`4`,`id`,`checkbox-buttons-large-spaced-4`,`name`,`checkboxButtons5`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-large-spaced-4`,1,`btn`,`btn-outline-primary`],[`formControlName`,`5`,`id`,`checkbox-buttons-large-spaced-5`,`name`,`checkboxButtons5`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-large-spaced-5`,1,`btn`,`btn-outline-primary`],[`formControlName`,`6`,`id`,`checkbox-buttons-large-spaced-6`,`name`,`checkboxButtons5`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-large-spaced-6`,1,`btn`,`btn-outline-primary`],[`formControlName`,`7`,`id`,`checkbox-buttons-large-spaced-7`,`name`,`checkboxButtons5`,`type`,`checkbox`,1,`btn-check`],[`for`,`checkbox-buttons-large-spaced-7`,1,`btn`,`btn-outline-primary`]],template:function(o,i){o&1&&($s(0,`h3`),wN(1,`Basic checkbox group`),bd(),$s(2,`form`,0)(3,`div`,1)(4,`input`,2),p_(),bd(),$s(5,`label`,3),wN(6,`Left (pre-checked)`),bd(),$s(7,`input`,4),p_(),bd(),$s(8,`label`,5),wN(9,`Middle`),bd(),$s(10,`input`,6),p_(),bd(),$s(11,`label`,7),wN(12,`Right`),bd()()(),$s(13,`pre`),wN(14),zN(15,`json`),bd(),$s(16,`h3`),wN(17,`Outlined checkbox group`),bd(),$s(18,`form`,0)(19,`div`,8)(20,`input`,9),p_(),bd(),$s(21,`label`,10),wN(22,`Left (pre-checked)`),bd(),$s(23,`input`,11),p_(),bd(),$s(24,`label`,12),wN(25,`Middle`),bd(),$s(26,`input`,13),p_(),bd(),$s(27,`label`,14),wN(28,`Right`),bd()()(),$s(29,`pre`),wN(30),zN(31,`json`),bd(),$s(32,`h3`),wN(33,`Spaced checkbox group`),bd(),$s(34,`h4`),wN(35,`Default size`),bd(),$s(36,`form`,0)(37,`div`,15)(38,`input`,16),p_(),bd(),$s(39,`label`,17),wN(40,`06:30`),bd(),$s(41,`input`,18),p_(),bd(),$s(42,`label`,19),wN(43,`07:30`),bd(),$s(44,`input`,20),p_(),bd(),$s(45,`label`,21),wN(46,`08:30`),bd(),$s(47,`input`,22),p_(),bd(),$s(48,`label`,23),wN(49,`09:30`),bd(),$s(50,`input`,24),p_(),bd(),$s(51,`label`,25),wN(52,`10:30`),bd(),$s(53,`input`,26),p_(),bd(),$s(54,`label`,27),wN(55,`11:30`),bd(),$s(56,`input`,28),p_(),bd(),$s(57,`label`,29),wN(58,`12:30`),bd()()(),$s(59,`pre`),wN(60),zN(61,`json`),bd(),$s(62,`h4`),wN(63,`Small size`),bd(),$s(64,`form`,0)(65,`div`,30)(66,`input`,31),p_(),bd(),$s(67,`label`,32),wN(68,`06:30`),bd(),$s(69,`input`,33),p_(),bd(),$s(70,`label`,34),wN(71,`07:30`),bd(),$s(72,`input`,35),p_(),bd(),$s(73,`label`,36),wN(74,`08:30`),bd(),$s(75,`input`,37),p_(),bd(),$s(76,`label`,38),wN(77,`09:30`),bd(),$s(78,`input`,39),p_(),bd(),$s(79,`label`,40),wN(80,`10:30`),bd(),$s(81,`input`,41),p_(),bd(),$s(82,`label`,42),wN(83,`11:30`),bd(),$s(84,`input`,43),p_(),bd(),$s(85,`label`,44),wN(86,`12:30`),bd()()(),$s(87,`pre`),wN(88),zN(89,`json`),bd(),$s(90,`h4`),wN(91,`Large size`),bd(),$s(92,`form`,0)(93,`div`,45)(94,`input`,46),p_(),bd(),$s(95,`label`,47),wN(96,`06:30`),bd(),$s(97,`input`,48),p_(),bd(),$s(98,`label`,49),wN(99,`07:30`),bd(),$s(100,`input`,50),p_(),bd(),$s(101,`label`,51),wN(102,`08:30`),bd(),$s(103,`input`,52),p_(),bd(),$s(104,`label`,53),wN(105,`09:30`),bd(),$s(106,`input`,54),p_(),bd(),$s(107,`label`,55),wN(108,`10:30`),bd(),$s(109,`input`,56),p_(),bd(),$s(110,`label`,57),wN(111,`11:30`),bd(),$s(112,`input`,58),p_(),bd(),$s(113,`label`,59),wN(114,`12:30`),bd()()(),$s(115,`pre`),wN(116),zN(117,`json`),bd()),o&2&&(ib(2),Sv(`formGroup`,i.checkboxGroupForm1),ib(2),h_(),ib(3),h_(),ib(3),h_(),ib(4),EE(YN(15,11,i.checkboxGroupForm1.value)),ib(4),Sv(`formGroup`,i.checkboxGroupForm2),ib(2),h_(),ib(3),h_(),ib(3),h_(),ib(4),EE(YN(31,13,i.checkboxGroupForm2.value)),ib(6),Sv(`formGroup`,i.checkboxGroupForm3),ib(2),h_(),ib(3),h_(),ib(3),Sv(`disabled`,!0),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(4),EE(YN(61,15,i.checkboxGroupForm3.value)),ib(4),Sv(`formGroup`,i.checkboxGroupForm4),ib(2),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(4),EE(YN(89,17,i.checkboxGroupForm4.value)),ib(4),Sv(`formGroup`,i.checkboxGroupForm5),ib(2),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(4),EE(YN(117,19,i.checkboxGroupForm5.value)))},dependencies:[ar,nr,Ot$1,Jn,er,hn,Mn,ln],encapsulation:2})}};function Ut(a,l){a&1&&Nv(0,`df-demo-buttongroup-deprecated-checkbox`)}function $t(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Vt(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var at=class a{constructor(){this.title=k$(`Checkbox example`);this.layout=k$(`default`);this.files=[{name:`checkbox-buttons.html`,code:`<h3>Basic checkbox group</h3>
<form [formGroup]="checkboxGroupForm1">
  <div aria-label="Basic checkbox group example" class="btn-group" role="group">
    <input
      class="btn-check"
      formControlName="left"
      id="checkbox-buttons-basic-group-left"
      name="checkboxButtons1"
      type="checkbox"
    />
    <label class="btn btn-primary" for="checkbox-buttons-basic-group-left">Left (pre-checked)</label>

    <input
      class="btn-check"
      formControlName="middle"
      id="checkbox-buttons-basic-group-middle"
      name="checkboxButtons1"
      type="checkbox"
    />
    <label class="btn btn-primary" for="checkbox-buttons-basic-group-middle">Middle</label>

    <input
      class="btn-check"
      formControlName="right"
      id="checkbox-buttons-basic-group-right"
      name="checkboxButtons1"
      type="checkbox"
    />
    <label class="btn btn-primary" for="checkbox-buttons-basic-group-right">Right</label>
  </div>
</form>
<pre>{{ checkboxGroupForm1.value | json }}</pre>
<h3>Outlined checkbox group</h3>
<form [formGroup]="checkboxGroupForm2">
  <div aria-label="Outlined checkbox group example" class="btn-group" role="group">
    <input
      class="btn-check"
      formControlName="left"
      id="checkbox-buttons-outlined-left"
      name="checkboxButtons2"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-outlined-left">Left (pre-checked)</label>

    <input
      class="btn-check"
      formControlName="middle"
      id="checkbox-buttons-outlined-middle"
      name="checkboxButtons2"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-outlined-middle">Middle</label>

    <input
      class="btn-check"
      formControlName="right"
      id="checkbox-buttons-outlined-right"
      name="checkboxButtons2"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-outlined-right">Right</label>
  </div>
</form>
<pre>{{ checkboxGroupForm2.value | json }}</pre>
<h3>Spaced checkbox group</h3>
<h4>Default size</h4>
<form [formGroup]="checkboxGroupForm3">
  <div aria-label="Default spaced checkbox group example" class="btn-group df-btn-group-spaced" role="group">
    <input
      class="btn-check"
      formControlName="1"
      id="checkbox-buttons-default-spaced-1"
      name="checkboxButtons3"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-default-spaced-1">06:30</label>

    <input
      class="btn-check"
      formControlName="2"
      id="checkbox-buttons-default-spaced-2"
      name="checkboxButtons3"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-default-spaced-2">07:30</label>

    <input
      [disabled]="true"
      class="btn-check"
      formControlName="3"
      id="checkbox-buttons-default-spaced-3"
      name="checkboxButtons3"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-default-spaced-3">08:30</label>

    <input
      class="btn-check"
      formControlName="4"
      id="checkbox-buttons-default-spaced-4"
      name="checkboxButtons3"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-default-spaced-4">09:30</label>

    <input
      class="btn-check"
      formControlName="5"
      id="checkbox-buttons-default-spaced-5"
      name="checkboxButtons3"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-default-spaced-5">10:30</label>

    <input
      class="btn-check"
      formControlName="6"
      id="checkbox-buttons-default-spaced-6"
      name="checkboxButtons3"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-default-spaced-6">11:30</label>

    <input
      class="btn-check"
      formControlName="7"
      id="checkbox-buttons-default-spaced-7"
      name="checkboxButtons3"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-default-spaced-7">12:30</label>
  </div>
</form>
<pre>{{ checkboxGroupForm3.value | json }}</pre>
<h4>Small size</h4>
<form [formGroup]="checkboxGroupForm4">
  <div aria-label="Small spaced checkbox group example" class="btn-group btn-group-sm df-btn-group-spaced" role="group">
    <input
      class="btn-check"
      formControlName="1"
      id="checkbox-buttons-small-spaced-1"
      name="checkboxButtons4"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-small-spaced-1">06:30</label>

    <input
      class="btn-check"
      formControlName="2"
      id="checkbox-buttons-small-spaced-2"
      name="checkboxButtons4"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-small-spaced-2">07:30</label>

    <input
      class="btn-check"
      formControlName="3"
      id="checkbox-buttons-small-spaced-3"
      name="checkboxButtons4"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-small-spaced-3">08:30</label>

    <input
      class="btn-check"
      formControlName="4"
      id="checkbox-buttons-small-spaced-4"
      name="checkboxButtons4"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-small-spaced-4">09:30</label>

    <input
      class="btn-check"
      formControlName="5"
      id="checkbox-buttons-small-spaced-5"
      name="checkboxButtons4"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-small-spaced-5">10:30</label>

    <input
      class="btn-check"
      formControlName="6"
      id="checkbox-buttons-small-spaced-6"
      name="checkboxButtons4"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-small-spaced-6">11:30</label>

    <input
      class="btn-check"
      formControlName="7"
      id="checkbox-buttons-small-spaced-7"
      name="checkboxButtons4"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-small-spaced-7">12:30</label>
  </div>
</form>
<pre>{{ checkboxGroupForm4.value | json }}</pre>
<h4>Large size</h4>
<form [formGroup]="checkboxGroupForm5">
  <div aria-label="Large spaced checkbox group example" class="btn-group btn-group-lg df-btn-group-spaced" role="group">
    <input
      class="btn-check"
      formControlName="1"
      id="checkbox-buttons-large-spaced-1"
      name="checkboxButtons5"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-large-spaced-1">06:30</label>

    <input
      class="btn-check"
      formControlName="2"
      id="checkbox-buttons-large-spaced-2"
      name="checkboxButtons5"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-large-spaced-2">07:30</label>

    <input
      class="btn-check"
      formControlName="3"
      id="checkbox-buttons-large-spaced-3"
      name="checkboxButtons5"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-large-spaced-3">08:30</label>

    <input
      class="btn-check"
      formControlName="4"
      id="checkbox-buttons-large-spaced-4"
      name="checkboxButtons5"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-large-spaced-4">09:30</label>

    <input
      class="btn-check"
      formControlName="5"
      id="checkbox-buttons-large-spaced-5"
      name="checkboxButtons5"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-large-spaced-5">10:30</label>

    <input
      class="btn-check"
      formControlName="6"
      id="checkbox-buttons-large-spaced-6"
      name="checkboxButtons5"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-large-spaced-6">11:30</label>

    <input
      class="btn-check"
      formControlName="7"
      id="checkbox-buttons-large-spaced-7"
      name="checkboxButtons5"
      type="checkbox"
    />
    <label class="btn btn-outline-primary" for="checkbox-buttons-large-spaced-7">12:30</label>
  </div>
</form>
<pre>{{ checkboxGroupForm5.value | json }}</pre>
`},{name:`checkbox-buttons.ts`,code:`import { Component, inject } from '@angular/core';
import { FormControl, NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'df-demo-buttongroup-deprecated-checkbox',
  templateUrl: './checkbox-buttons.html',
  imports: [ReactiveFormsModule, JsonPipe]
})
export class NgbdCheckboxButtons {
  private readonly formBuilder = inject(NonNullableFormBuilder);

  readonly checkboxGroupForm1 = this.formBuilder.group({
    left: true,
    middle: false,
    right: false
  });
  readonly checkboxGroupForm2 = this.formBuilder.group({
    left: true,
    middle: false,
    right: false
  });
  readonly checkboxGroupForm3 = this.formBuilder.group({
    1: true,
    2: false,
    3: new FormControl({ value: false, disabled: true }),
    4: false,
    5: false,
    6: false,
    7: false
  });
  readonly checkboxGroupForm4 = this.formBuilder.group({
    1: true,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false
  });
  readonly checkboxGroupForm5 = this.formBuilder.group({
    1: true,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false
  });
}
`}];this.mainImport={name:`NgbdCheckboxButtons`,path:`checkbox-buttons`,tag:`df-demo-buttongroup-deprecated-checkbox`};this.componentName=`Button group`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-checkbox-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,Ut,1,0,`ng-template`,null,0,JN),lS(2,$t,2,4,`df-portal-common-demo-compact`,1)(3,Vt,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[ot,j,L$1,en],encapsulation:2})}};var rt=class a{constructor(){this.formBuilder=I(or);this.radioButtonsGroup1=this.formBuilder.group({radioButtons1:`left`});this.radioButtonsGroup2=this.formBuilder.group({radioButtons2:`left`});this.radioButtonsGroup3=this.formBuilder.group({radioButtons3:1});this.radioButtonsGroup4=this.formBuilder.group({radioButtons4:1});this.radioButtonsGroup5=this.formBuilder.group({radioButtons5:1})}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-radio`]],decls:107,vars:8,consts:[[3,`formGroup`],[`aria-label`,`Basic radio group example`,`role`,`radiogroup`,1,`btn-group`],[`formControlName`,`radioButtons1`,`id`,`radio-buttons-basic-group-left`,`name`,`radioButtons1`,`type`,`radio`,`value`,`left`,1,`btn-check`],[`for`,`radio-buttons-basic-group-left`,1,`btn`,`btn-primary`],[`formControlName`,`radioButtons1`,`id`,`radio-buttons-basic-group-middle`,`name`,`radioButtons1`,`type`,`radio`,`value`,`middle`,1,`btn-check`],[`for`,`radio-buttons-basic-group-middle`,1,`btn`,`btn-primary`],[`formControlName`,`radioButtons1`,`id`,`radio-buttons-basic-group-right`,`name`,`radioButtons1`,`type`,`radio`,`value`,`right`,1,`btn-check`],[`for`,`radio-buttons-basic-group-right`,1,`btn`,`btn-primary`],[`aria-label`,`Outlined radio group example`,`role`,`radiogroup`,1,`btn-group`],[`formControlName`,`radioButtons2`,`id`,`radio-buttons-outlined-left`,`name`,`radioButtons2`,`type`,`radio`,`value`,`left`,1,`btn-check`],[`for`,`radio-buttons-outlined-left`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons2`,`id`,`radio-buttons-outlined-middle`,`name`,`radioButtons2`,`type`,`radio`,`value`,`middle`,1,`btn-check`],[`for`,`radio-buttons-outlined-middle`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons2`,`id`,`radio-buttons-outlined-right`,`name`,`radioButtons2`,`type`,`radio`,`value`,`right`,1,`btn-check`],[`for`,`radio-buttons-outlined-right`,1,`btn`,`btn-outline-primary`],[`aria-label`,`Default spaced radio group example`,`role`,`radiogroup`,1,`btn-group`,`df-btn-group-spaced`],[`formControlName`,`radioButtons3`,`id`,`radio-buttons-default-spaced-1`,`name`,`radioButtons3`,`type`,`radio`,`value`,`1`,1,`btn-check`],[`for`,`radio-buttons-default-spaced-1`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons3`,`id`,`radio-buttons-default-spaced-2`,`name`,`radioButtons3`,`type`,`radio`,`value`,`2`,1,`btn-check`],[`for`,`radio-buttons-default-spaced-2`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons3`,`id`,`radio-buttons-default-spaced-3`,`name`,`radioButtons3`,`type`,`radio`,`value`,`3`,1,`btn-check`,3,`disabled`],[`for`,`radio-buttons-default-spaced-3`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons3`,`id`,`radio-buttons-default-spaced-4`,`name`,`radioButtons3`,`type`,`radio`,`value`,`4`,1,`btn-check`],[`for`,`radio-buttons-default-spaced-4`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons3`,`id`,`radio-buttons-default-spaced-5`,`name`,`radioButtons3`,`type`,`radio`,`value`,`5`,1,`btn-check`],[`for`,`radio-buttons-default-spaced-5`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons3`,`id`,`radio-buttons-default-spaced-6`,`name`,`radioButtons3`,`type`,`radio`,`value`,`6`,1,`btn-check`],[`for`,`radio-buttons-default-spaced-6`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons3`,`id`,`radio-buttons-default-spaced-7`,`name`,`radioButtons3`,`type`,`radio`,`value`,`7`,1,`btn-check`],[`for`,`radio-buttons-default-spaced-7`,1,`btn`,`btn-outline-primary`],[`aria-label`,`Small spaced radio group example`,`role`,`radiogroup`,1,`btn-group`,`btn-group-sm`,`df-btn-group-spaced`],[`formControlName`,`radioButtons4`,`id`,`radio-buttons-small-spaced-1`,`name`,`radioButtons4`,`type`,`radio`,`value`,`1`,1,`btn-check`],[`for`,`radio-buttons-small-spaced-1`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons4`,`id`,`radio-buttons-small-spaced-2`,`name`,`radioButtons4`,`type`,`radio`,`value`,`2`,1,`btn-check`],[`for`,`radio-buttons-small-spaced-2`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons4`,`id`,`radio-buttons-small-spaced-3`,`name`,`radioButtons4`,`type`,`radio`,`value`,`3`,1,`btn-check`],[`for`,`radio-buttons-small-spaced-3`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons4`,`id`,`radio-buttons-small-spaced-4`,`name`,`radioButtons4`,`type`,`radio`,`value`,`4`,1,`btn-check`],[`for`,`radio-buttons-small-spaced-4`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons4`,`id`,`radio-buttons-small-spaced-5`,`name`,`radioButtons4`,`type`,`radio`,`value`,`5`,1,`btn-check`],[`for`,`radio-buttons-small-spaced-5`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons4`,`id`,`radio-buttons-small-spaced-6`,`name`,`radioButtons4`,`type`,`radio`,`value`,`6`,1,`btn-check`],[`for`,`radio-buttons-small-spaced-6`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons4`,`id`,`radio-buttons-small-spaced-7`,`name`,`radioButtons4`,`type`,`radio`,`value`,`7`,1,`btn-check`],[`for`,`radio-buttons-small-spaced-7`,1,`btn`,`btn-outline-primary`],[`aria-label`,`Large spaced radio group example`,`role`,`radiogroup`,1,`btn-group`,`btn-group-lg`,`df-btn-group-spaced`],[`formControlName`,`radioButtons5`,`id`,`radio-buttons-large-spaced-1`,`name`,`radioButtons5`,`type`,`radio`,`value`,`1`,1,`btn-check`],[`for`,`radio-buttons-large-spaced-1`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons5`,`id`,`radio-buttons-large-spaced-2`,`name`,`radioButtons5`,`type`,`radio`,`value`,`2`,1,`btn-check`],[`for`,`radio-buttons-large-spaced-2`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons5`,`id`,`radio-buttons-large-spaced-3`,`name`,`radioButtons5`,`type`,`radio`,`value`,`3`,1,`btn-check`],[`for`,`radio-buttons-large-spaced-3`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons5`,`id`,`radio-buttons-large-spaced-4`,`name`,`radioButtons5`,`type`,`radio`,`value`,`4`,1,`btn-check`],[`for`,`radio-buttons-large-spaced-4`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons5`,`id`,`radio-buttons-large-spaced-5`,`name`,`radioButtons5`,`type`,`radio`,`value`,`5`,1,`btn-check`],[`for`,`radio-buttons-large-spaced-5`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons5`,`id`,`radio-buttons-large-spaced-6`,`name`,`radioButtons5`,`type`,`radio`,`value`,`6`,1,`btn-check`],[`for`,`radio-buttons-large-spaced-6`,1,`btn`,`btn-outline-primary`],[`formControlName`,`radioButtons5`,`id`,`radio-buttons-large-spaced-7`,`name`,`radioButtons5`,`type`,`radio`,`value`,`7`,1,`btn-check`],[`for`,`radio-buttons-large-spaced-7`,1,`btn`,`btn-outline-primary`]],template:function(o,i){o&1&&($s(0,`h3`),wN(1,`Basic radio group`),bd(),$s(2,`form`,0)(3,`div`,1)(4,`input`,2),p_(),bd(),$s(5,`label`,3),wN(6,`Left (pre-checked)`),bd(),$s(7,`input`,4),p_(),bd(),$s(8,`label`,5),wN(9,`Middle`),bd(),$s(10,`input`,6),p_(),bd(),$s(11,`label`,7),wN(12,`Right`),bd()()(),$s(13,`pre`),wN(14),bd(),$s(15,`h3`),wN(16,`Button group outlined`),bd(),$s(17,`form`,0)(18,`div`,8)(19,`input`,9),p_(),bd(),$s(20,`label`,10),wN(21,`Left (pre-checked)`),bd(),$s(22,`input`,11),p_(),bd(),$s(23,`label`,12),wN(24,`Middle`),bd(),$s(25,`input`,13),p_(),bd(),$s(26,`label`,14),wN(27,`Right`),bd()()(),$s(28,`pre`),wN(29),bd(),$s(30,`h3`),wN(31,`Spaced radio group`),bd(),$s(32,`h4`),wN(33,`Default size`),bd(),$s(34,`form`,0)(35,`div`,15)(36,`input`,16),p_(),bd(),$s(37,`label`,17),wN(38,`06:30`),bd(),$s(39,`input`,18),p_(),bd(),$s(40,`label`,19),wN(41,`07:30`),bd(),$s(42,`input`,20),p_(),bd(),$s(43,`label`,21),wN(44,`08:30`),bd(),$s(45,`input`,22),p_(),bd(),$s(46,`label`,23),wN(47,`09:30`),bd(),$s(48,`input`,24),p_(),bd(),$s(49,`label`,25),wN(50,`10:30`),bd(),$s(51,`input`,26),p_(),bd(),$s(52,`label`,27),wN(53,`11:30`),bd(),$s(54,`input`,28),p_(),bd(),$s(55,`label`,29),wN(56,`12:30`),bd()()(),$s(57,`h4`),wN(58,`Small size`),bd(),$s(59,`form`,0)(60,`div`,30)(61,`input`,31),p_(),bd(),$s(62,`label`,32),wN(63,`06:30`),bd(),$s(64,`input`,33),p_(),bd(),$s(65,`label`,34),wN(66,`07:30`),bd(),$s(67,`input`,35),p_(),bd(),$s(68,`label`,36),wN(69,`08:30`),bd(),$s(70,`input`,37),p_(),bd(),$s(71,`label`,38),wN(72,`09:30`),bd(),$s(73,`input`,39),p_(),bd(),$s(74,`label`,40),wN(75,`10:30`),bd(),$s(76,`input`,41),p_(),bd(),$s(77,`label`,42),wN(78,`11:30`),bd(),$s(79,`input`,43),p_(),bd(),$s(80,`label`,44),wN(81,`12:30`),bd()()(),$s(82,`h4`),wN(83,`Large size`),bd(),$s(84,`form`,0)(85,`div`,45)(86,`input`,46),p_(),bd(),$s(87,`label`,47),wN(88,`06:30`),bd(),$s(89,`input`,48),p_(),bd(),$s(90,`label`,49),wN(91,`07:30`),bd(),$s(92,`input`,50),p_(),bd(),$s(93,`label`,51),wN(94,`08:30`),bd(),$s(95,`input`,52),p_(),bd(),$s(96,`label`,53),wN(97,`09:30`),bd(),$s(98,`input`,54),p_(),bd(),$s(99,`label`,55),wN(100,`10:30`),bd(),$s(101,`input`,56),p_(),bd(),$s(102,`label`,57),wN(103,`11:30`),bd(),$s(104,`input`,58),p_(),bd(),$s(105,`label`,59),wN(106,`12:30`),bd()()()),o&2&&(ib(2),Sv(`formGroup`,i.radioButtonsGroup1),ib(2),h_(),ib(3),h_(),ib(3),h_(),ib(4),EE(i.radioButtonsGroup1.value.radioButtons1),ib(3),Sv(`formGroup`,i.radioButtonsGroup2),ib(2),h_(),ib(3),h_(),ib(3),h_(),ib(4),EE(i.radioButtonsGroup2.value.radioButtons2),ib(5),Sv(`formGroup`,i.radioButtonsGroup3),ib(2),h_(),ib(3),h_(),ib(3),Sv(`disabled`,!0),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(5),Sv(`formGroup`,i.radioButtonsGroup4),ib(2),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(5),Sv(`formGroup`,i.radioButtonsGroup5),ib(2),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_(),ib(3),h_())},dependencies:[ar,nr,et$1,_n,Jn,er,hn,Mn],encapsulation:2})}};function Jt(a,l){a&1&&Nv(0,`df-demo-buttongroup-deprecated-radio`)}function Ht(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Wt(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var it=class a{constructor(){this.title=k$(`Radio button example`);this.layout=k$(`default`);this.files=[{name:`radio-buttons.html`,code:`<h3>Basic radio group</h3>
<form [formGroup]="radioButtonsGroup1">
  <div aria-label="Basic radio group example" class="btn-group" role="radiogroup">
    <input
      class="btn-check"
      formControlName="radioButtons1"
      id="radio-buttons-basic-group-left"
      name="radioButtons1"
      type="radio"
      value="left"
    />
    <label class="btn btn-primary" for="radio-buttons-basic-group-left">Left (pre-checked)</label>

    <input
      class="btn-check"
      formControlName="radioButtons1"
      id="radio-buttons-basic-group-middle"
      name="radioButtons1"
      type="radio"
      value="middle"
    />
    <label class="btn btn-primary" for="radio-buttons-basic-group-middle">Middle</label>

    <input
      class="btn-check"
      formControlName="radioButtons1"
      id="radio-buttons-basic-group-right"
      name="radioButtons1"
      type="radio"
      value="right"
    />
    <label class="btn btn-primary" for="radio-buttons-basic-group-right">Right</label>
  </div>
</form>
<pre>{{ radioButtonsGroup1.value.radioButtons1 }}</pre>
<h3>Button group outlined</h3>
<form [formGroup]="radioButtonsGroup2">
  <div aria-label="Outlined radio group example" class="btn-group" role="radiogroup">
    <input
      class="btn-check"
      formControlName="radioButtons2"
      id="radio-buttons-outlined-left"
      name="radioButtons2"
      type="radio"
      value="left"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-outlined-left">Left (pre-checked)</label>

    <input
      class="btn-check"
      formControlName="radioButtons2"
      id="radio-buttons-outlined-middle"
      name="radioButtons2"
      type="radio"
      value="middle"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-outlined-middle">Middle</label>

    <input
      class="btn-check"
      formControlName="radioButtons2"
      id="radio-buttons-outlined-right"
      name="radioButtons2"
      type="radio"
      value="right"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-outlined-right">Right</label>
  </div>
</form>
<pre>{{ radioButtonsGroup2.value.radioButtons2 }}</pre>
<h3>Spaced radio group</h3>
<h4>Default size</h4>
<form [formGroup]="radioButtonsGroup3">
  <div aria-label="Default spaced radio group example" class="btn-group df-btn-group-spaced" role="radiogroup">
    <input
      class="btn-check"
      formControlName="radioButtons3"
      id="radio-buttons-default-spaced-1"
      name="radioButtons3"
      type="radio"
      value="1"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-default-spaced-1">06:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons3"
      id="radio-buttons-default-spaced-2"
      name="radioButtons3"
      type="radio"
      value="2"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-default-spaced-2">07:30</label>

    <input
      [disabled]="true"
      class="btn-check"
      formControlName="radioButtons3"
      id="radio-buttons-default-spaced-3"
      name="radioButtons3"
      type="radio"
      value="3"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-default-spaced-3">08:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons3"
      id="radio-buttons-default-spaced-4"
      name="radioButtons3"
      type="radio"
      value="4"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-default-spaced-4">09:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons3"
      id="radio-buttons-default-spaced-5"
      name="radioButtons3"
      type="radio"
      value="5"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-default-spaced-5">10:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons3"
      id="radio-buttons-default-spaced-6"
      name="radioButtons3"
      type="radio"
      value="6"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-default-spaced-6">11:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons3"
      id="radio-buttons-default-spaced-7"
      name="radioButtons3"
      type="radio"
      value="7"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-default-spaced-7">12:30</label>
  </div>
</form>
<h4>Small size</h4>
<form [formGroup]="radioButtonsGroup4">
  <div
    aria-label="Small spaced radio group example"
    class="btn-group btn-group-sm df-btn-group-spaced"
    role="radiogroup"
  >
    <input
      class="btn-check"
      formControlName="radioButtons4"
      id="radio-buttons-small-spaced-1"
      name="radioButtons4"
      type="radio"
      value="1"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-small-spaced-1">06:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons4"
      id="radio-buttons-small-spaced-2"
      name="radioButtons4"
      type="radio"
      value="2"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-small-spaced-2">07:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons4"
      id="radio-buttons-small-spaced-3"
      name="radioButtons4"
      type="radio"
      value="3"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-small-spaced-3">08:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons4"
      id="radio-buttons-small-spaced-4"
      name="radioButtons4"
      type="radio"
      value="4"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-small-spaced-4">09:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons4"
      id="radio-buttons-small-spaced-5"
      name="radioButtons4"
      type="radio"
      value="5"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-small-spaced-5">10:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons4"
      id="radio-buttons-small-spaced-6"
      name="radioButtons4"
      type="radio"
      value="6"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-small-spaced-6">11:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons4"
      id="radio-buttons-small-spaced-7"
      name="radioButtons4"
      type="radio"
      value="7"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-small-spaced-7">12:30</label>
  </div>
</form>
<h4>Large size</h4>
<form [formGroup]="radioButtonsGroup5">
  <div
    aria-label="Large spaced radio group example"
    class="btn-group btn-group-lg df-btn-group-spaced"
    role="radiogroup"
  >
    <input
      class="btn-check"
      formControlName="radioButtons5"
      id="radio-buttons-large-spaced-1"
      name="radioButtons5"
      type="radio"
      value="1"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-large-spaced-1">06:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons5"
      id="radio-buttons-large-spaced-2"
      name="radioButtons5"
      type="radio"
      value="2"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-large-spaced-2">07:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons5"
      id="radio-buttons-large-spaced-3"
      name="radioButtons5"
      type="radio"
      value="3"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-large-spaced-3">08:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons5"
      id="radio-buttons-large-spaced-4"
      name="radioButtons5"
      type="radio"
      value="4"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-large-spaced-4">09:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons5"
      id="radio-buttons-large-spaced-5"
      name="radioButtons5"
      type="radio"
      value="5"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-large-spaced-5">10:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons5"
      id="radio-buttons-large-spaced-6"
      name="radioButtons5"
      type="radio"
      value="6"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-large-spaced-6">11:30</label>

    <input
      class="btn-check"
      formControlName="radioButtons5"
      id="radio-buttons-large-spaced-7"
      name="radioButtons5"
      type="radio"
      value="7"
    />
    <label class="btn btn-outline-primary" for="radio-buttons-large-spaced-7">12:30</label>
  </div>
</form>
`},{name:`radio-buttons.ts`,code:`import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'df-demo-buttongroup-deprecated-radio',
  templateUrl: './radio-buttons.html',
  imports: [ReactiveFormsModule]
})
export class NgbdsRadioButton {
  private readonly formBuilder = inject(NonNullableFormBuilder);

  readonly radioButtonsGroup1 = this.formBuilder.group({
    radioButtons1: 'left'
  });
  readonly radioButtonsGroup2 = this.formBuilder.group({
    radioButtons2: 'left'
  });
  readonly radioButtonsGroup3 = this.formBuilder.group({
    radioButtons3: 1
  });
  readonly radioButtonsGroup4 = this.formBuilder.group({
    radioButtons4: 1
  });
  readonly radioButtonsGroup5 = this.formBuilder.group({
    radioButtons5: 1
  });
}
`}];this.mainImport={name:`NgbdsRadioButton`,path:`radio-buttons`,tag:`df-demo-buttongroup-deprecated-radio`};this.componentName=`Button group`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-buttongroup-deprecated-radio-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,Jt,1,0,`ng-template`,null,0,JN),lS(2,Ht,2,4,`df-portal-common-demo-compact`,1)(3,Wt,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[rt,j,L$1,en],encapsulation:2})}};var mt=class a{static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-buttongroup-deprecated-examples`]],decls:131,vars:0,consts:[[`routerLink`,`/components/button`],[`routerLink`,`/components/radio`],[1,`mb-5`]],template:function(o,i){o&1&&(Nv(0,`df-demo-buttongroup-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`)(7,`strong`),wN(8,`Follow the `),$s(9,`a`,0),wN(10,`button`),bd(),wN(11,` guidelines`),bd(),wN(12,`.`),bd(),wN(13,`
`),$s(14,`li`),wN(15,`Use when you want `),$s(16,`strong`),wN(17,`similar actions`),bd(),wN(18,` to be grouped together and separated from others.`),bd(),wN(19,`
`),$s(20,`li`),wN(21,`Use when selecting `),$s(22,`strong`),wN(23,`one option`),bd(),wN(24,` from a small list (similar to radio button component).`),bd(),wN(25,`
`),$s(26,`li`)(27,`strong`),wN(28,`Group buttons logically`),bd(),wN(29,` into sets based on usage and importance (and keep a consistent order throughout your application).`),bd(),wN(30,`
`),$s(31,`li`),wN(32,`Make sure that button group actions are `),$s(33,`strong`),wN(34,`clearly labelled and consistent`),bd(),wN(35,`.`),bd(),wN(36,`
`),$s(37,`li`),wN(38,`The main action of a group set can be `),$s(39,`strong`),wN(40,`styled as a primary button`),bd(),wN(41,`.`),bd(),wN(42,`
`),$s(43,`li`),wN(44,`Always use `),$s(45,`strong`),wN(46,`at least two buttons`),bd(),wN(47,`. It doesn't make sense to use only one.`),bd(),wN(48,`
`),bd(),wN(49,`
`),bd(),wN(50,`
`),$s(51,`df-md-donts`)(52,`ul`),wN(53,`
`),$s(54,`li`),wN(55,`Don't use `),$s(56,`strong`),wN(57,`button group next to `),$s(58,`a`,1),wN(59,`radio button`),bd()(),wN(60,`, to avoid confusing users.`),bd(),wN(61,`
`),bd(),wN(62,`
`),bd(),wN(63,`
`),bd(),Nv(64,`df-demo-buttongroup-deprecated-disabled-wrapped`)(65,`df-demo-buttongroup-deprecated-dropdown-wrapped`)(66,`df-demo-buttongroup-deprecated-toolbar-wrapped`),$s(67,`df-md-col-2`),wN(68,`
`),$s(69,`df-md-dos`)(70,`ul`),wN(71,`
`),$s(72,`li`),wN(73,`Toolbar can be used `),$s(74,`strong`),wN(75,`to group related options`),bd(),wN(76,`. To emphasise groups of related toggle buttons, a group should share a common container.`),bd(),wN(77,`
`),$s(78,`li`)(79,`strong`),wN(80,`Only one option`),bd(),wN(81,` in a group of toggle buttons can be `),$s(82,`strong`),wN(83,`selected`),bd(),wN(84,` and active at a time.`),bd(),wN(85,`
`),bd(),wN(86,`
`),bd(),wN(87,`
`),$s(88,`df-md-donts`)(89,`div`,2),wN(90,`N/A`),bd()(),wN(91,`
`),bd(),Nv(92,`df-demo-buttongroup-deprecated-sizing-wrapped`)(93,`df-demo-buttongroup-deprecated-checkbox-wrapped`)(94,`df-demo-buttongroup-deprecated-radio-wrapped`),$s(95,`df-md-col-2`),wN(96,`
`),$s(97,`df-md-dos`)(98,`ul`),wN(99,`
`),$s(100,`li`),wN(101,`Use button group variant with `),$s(102,`strong`),wN(103,`at least two options`),bd(),wN(104,`.`),bd(),wN(105,`
`),$s(106,`li`),wN(107,`Button group can be used to group related options. To emphasise groups of related toggle buttons, a group should share a common container.`),bd(),wN(108,`
`),$s(109,`li`),wN(110,`Only one option in a group of toggle buttons can be selected and active at a time.`),bd(),wN(111,`
`),bd(),wN(112,`
`),bd(),wN(113,`
`),$s(114,`df-md-donts`)(115,`ul`),wN(116,`
`),$s(117,`li`),wN(118,`Don't `),$s(119,`strong`),wN(120,`mix differently styled classes`),bd(),wN(121,` together.`),bd(),wN(122,`
`),$s(123,`li`),wN(124,`Don't use `),$s(125,`strong`),wN(126,`radio buttons and button groups next to each other`),bd(),wN(127,`, to avoid confusing users.`),bd(),wN(128,`
`),bd(),wN(129,`
`),bd(),wN(130,`
`),bd())},dependencies:[q,c,_,Lt$1,h,Q,Y,tt,nt,at,it],encapsulation:2})}};export{mt as default};