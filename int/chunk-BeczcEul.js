import{n as j,r as le,t as L}from"./chunk-DNEN33Ki.js";import{r as h,t as _}from"./chunk-yPrjE5FI.js";import{t as c}from"./chunk-jlAQJaPo.js";import"./chunk-Db45OXOP.js";import"./chunk-Bfpe9sT-.js";import{Ai as en,Cs as lS,Fo as Zv,Go as cE,La as Od,Oa as Mv,Pa as Nv,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zo as dS,ga as JS,gs as it,ha as JN,ho as WS,ms as ib,rs as fv,tc as wN,to as Sv,ys as k$}from"./main-PDFMF4CF.js";import"./chunk-CGt43Ahn.js";var k=class o{constructor(){this.isCollapsed=it(!0)}toggleCollapse(){this.isCollapsed.update(i=>!i)}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-collapse-deprecated-basic`]],decls:8,vars:7,consts:[[1,`mb-0`],[`aria-controls`,`collapseExample-fixed`,1,`df-collapse`,`mt-5`,3,`click`],[1,`fa-light`],[`id`,`collapseExample-fixed`,1,`mt-5`,3,`ngbCollapse`]],template:function(e,l){e&1&&($s(0,`p`,0),wN(1,` Amadeus Selling Platform Connect is the next-generation booking and fullfilment for travel agencies that's designed to free you from technology constraints so you can put your passion to work. `),Nv(2,`br`),$s(3,`button`,1),Zv(`click`,function(){return l.toggleCollapse()}),wN(4),Nv(5,`span`,2),bd()(),$s(6,`div`,3),wN(7,` This new platform has been build with our customers, for our customers, following thousands of hours of in-depth user research, so it behaves in exactly the same way that travel professionals think.
`),bd()),e&2&&(ib(3),Mv(`aria-expanded`,!l.isCollapsed()),ib(),Od(` `,l.isCollapsed()?`Expand`:`Collapse`,` `),ib(),cE(`fa-chevron-down`,l.isCollapsed())(`fa-chevron-up`,!l.isCollapsed()),ib(),Sv(`ngbCollapse`,l.isCollapsed()))},dependencies:[le],encapsulation:2})}};function z(o,i){o&1&&Nv(0,`df-demo-collapse-deprecated-basic`)}function q(o,i){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),l=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function G(o,i){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),l=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var I=class o{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`collapse-basic.html`,code:`<p class="mb-0">
  Amadeus Selling Platform Connect is the next-generation booking and fullfilment for travel agencies that's designed to
  free you from technology constraints so you can put your passion to work.
  <br />
  <button
    class="df-collapse mt-5"
    (click)="toggleCollapse()"
    [attr.aria-expanded]="!isCollapsed()"
    aria-controls="collapseExample-fixed"
  >
    {{ isCollapsed() ? 'Expand' : 'Collapse' }}
    <span [class.fa-chevron-down]="isCollapsed()" [class.fa-chevron-up]="!isCollapsed()" class="fa-light"></span>
  </button>
</p>
<div [ngbCollapse]="isCollapsed()" id="collapseExample-fixed" class="mt-5">
  This new platform has been build with our customers, for our customers, following thousands of hours of in-depth user
  research, so it behaves in exactly the same way that travel professionals think.
</div>
`},{name:`collapse-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';

@Component({
  selector: 'df-demo-collapse-deprecated-basic',
  templateUrl: './collapse-basic.html',
  imports: [NgbCollapse]
})
export class DfdCollapseDeprecatedBasic {
  readonly isCollapsed = signal(true);

  toggleCollapse() {
    this.isCollapsed.update((v) => !v);
  }
}
`}];this.mainImport={name:`DfdCollapseDeprecatedBasic`,path:`collapse-basic`,tag:`df-demo-collapse-deprecated-basic`};this.componentName=`Collapse`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-collapse-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,l){e&1&&(fv(0,z,1,0,`ng-template`,null,0,JN),lS(2,q,2,4,`df-portal-common-demo-compact`,1)(3,G,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[k,j,L,en],encapsulation:2})}};var M=class o{constructor(){this.isCollapsed=it(!0)}toggleCollapse(){this.isCollapsed.update(i=>!i)}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-collapse-deprecated-fixed`]],decls:8,vars:3,consts:[[`aria-live`,`polite`],[`id`,`collapseExample-basic`,3,`ngbCollapse`],[`aria-controls`,`collapseExample-basic`,1,`df-collapse`,`mt-3`,3,`click`]],template:function(e,l){e&1&&(wN(0,`Amadeus Selling Platform Connect is the next-generation booking and fullfilment for travel agencies that's designed to
free you from technology constraints so you can put your passion to work.
`),Nv(1,`br`),$s(2,`div`,0)(3,`div`,1),wN(4,` This new platform has been built with our customers, for our customers, following thousands of hours of in-depth user research, so it behaves in exactly the same way that travel professionals think. `),Nv(5,`br`),bd()(),$s(6,`button`,2),Zv(`click`,function(){return l.toggleCollapse()}),wN(7),bd()),e&2&&(ib(3),Sv(`ngbCollapse`,l.isCollapsed()),ib(3),Mv(`aria-expanded`,!l.isCollapsed()),ib(),Od(` `,l.isCollapsed()?`Show more`:`Show less`,`
`))},dependencies:[le],encapsulation:2})}};function H(o,i){o&1&&Nv(0,`df-demo-collapse-deprecated-fixed`)}function J(o,i){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),l=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function K(o,i){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),l=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var F=class o{constructor(){this.title=k$(`See more`);this.layout=k$(`default`);this.files=[{name:`collapse-fixed.html`,code:`Amadeus Selling Platform Connect is the next-generation booking and fullfilment for travel agencies that's designed to
free you from technology constraints so you can put your passion to work.
<br />
<div aria-live="polite">
  <div [ngbCollapse]="isCollapsed()" id="collapseExample-basic">
    This new platform has been built with our customers, for our customers, following thousands of hours of in-depth
    user research, so it behaves in exactly the same way that travel professionals think.
    <br />
  </div>
</div>
<button
  class="df-collapse mt-3"
  (click)="toggleCollapse()"
  [attr.aria-expanded]="!isCollapsed()"
  aria-controls="collapseExample-basic"
>
  {{ isCollapsed() ? 'Show more' : 'Show less' }}
</button>
`},{name:`collapse-fixed.ts`,code:`import { Component, signal } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';

@Component({
  selector: 'df-demo-collapse-deprecated-fixed',
  templateUrl: './collapse-fixed.html',
  imports: [NgbCollapse]
})
export class DfdCollapseDeprecatedFixed {
  readonly isCollapsed = signal(true);

  public toggleCollapse() {
    this.isCollapsed.update((v) => !v);
  }
}
`}];this.mainImport={name:`DfdCollapseDeprecatedFixed`,path:`collapse-fixed`,tag:`df-demo-collapse-deprecated-fixed`};this.componentName=`Collapse`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-collapse-deprecated-fixed-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,l){e&1&&(fv(0,H,1,0,`ng-template`,null,0,JN),lS(2,J,2,4,`df-portal-common-demo-compact`,1)(3,K,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[M,j,L,en],encapsulation:2})}};var P=class o{constructor(){this.isDisabled=it(!0);this.isCollapsed=it(!0)}toggleCollapse(){this.isDisabled()||this.isCollapsed.update(i=>!i)}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-collapse-deprecated-disabled`]],decls:7,vars:4,consts:[[`aria-controls`,`collapseExample-disabled`,1,`df-collapse`,`mt-5`,3,`click`,`disabled`],[`id`,`collapseExample-disabled`,1,`mt-5`,3,`ngbCollapse`]],template:function(e,l){e&1&&($s(0,`p`),wN(1,` Amadeus Selling Platform Connect is the next-generation booking and fulfillment for travel agencies that's designed to free you from technology constraints so you can put your passion to work. `),Nv(2,`br`),$s(3,`button`,0),Zv(`click`,function(){return l.toggleCollapse()}),wN(4),bd()(),$s(5,`div`,1),wN(6,` This new platform has been build with our customers, for our customers, following thousands of hours of in-depth user research, so it behaves in exactly the same way that travel professionals think.
`),bd()),e&2&&(ib(3),Sv(`disabled`,l.isDisabled()),Mv(`aria-expanded`,!l.isCollapsed()),ib(),Od(` `,l.isCollapsed()?`See more`:`Collapse`,` `),ib(),Sv(`ngbCollapse`,l.isCollapsed()))},dependencies:[le],encapsulation:2})}};function Q(o,i){o&1&&Nv(0,`df-demo-collapse-deprecated-disabled`)}function V(o,i){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),l=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function W(o,i){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),l=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var O=class o{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`collapse-disabled.html`,code:`<p>
  Amadeus Selling Platform Connect is the next-generation booking and fulfillment for travel agencies that's designed to
  free you from technology constraints so you can put your passion to work.
  <br />
  <button
    class="df-collapse mt-5"
    (click)="toggleCollapse()"
    [attr.aria-expanded]="!isCollapsed()"
    aria-controls="collapseExample-disabled"
    [disabled]="isDisabled()"
  >
    {{ isCollapsed() ? 'See more' : 'Collapse' }}
  </button>
</p>
<div [ngbCollapse]="isCollapsed()" id="collapseExample-disabled" class="mt-5">
  This new platform has been build with our customers, for our customers, following thousands of hours of in-depth user
  research, so it behaves in exactly the same way that travel professionals think.
</div>
`},{name:`collapse-disabled.ts`,code:`import { Component, signal } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';

@Component({
  selector: 'df-demo-collapse-deprecated-disabled',
  templateUrl: './collapse-disabled.html',
  imports: [NgbCollapse]
})
export class DfdCollapseDeprecatedDisabled {
  readonly isDisabled = signal(true);
  readonly isCollapsed = signal(true);

  toggleCollapse() {
    if (!this.isDisabled()) {
      this.isCollapsed.update((v) => !v);
    }
  }
}
`}];this.mainImport={name:`DfdCollapseDeprecatedDisabled`,path:`collapse-disabled`,tag:`df-demo-collapse-deprecated-disabled`};this.componentName=`Collapse`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-collapse-deprecated-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,l){e&1&&(fv(0,Q,1,0,`ng-template`,null,0,JN),lS(2,V,2,4,`df-portal-common-demo-compact`,1)(3,W,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[P,j,L,en],encapsulation:2})}};var A=class o{static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`md-route-components-collapse-deprecated-examples`]],decls:66,vars:0,consts:[[1,`mb-5`]],template:function(e,l){e&1&&(Nv(0,`df-demo-collapse-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Use it to `),$s(8,`strong`),wN(9,`minimize scrolling`),bd(),wN(10,` when there is too much information`),bd(),wN(11,`
`),$s(12,`li`),wN(13,`Use it to help users have a `),$s(14,`strong`),wN(15,`general view of sections`),bd(),wN(16,`, so they can choose the relevant information directly`),bd(),wN(17,`
`),$s(18,`li`),wN(19,`Use labels related to the content of the section`),bd(),wN(20,`
`),bd(),wN(21,`
`),bd(),wN(22,`
`),$s(23,`df-md-donts`)(24,`ul`),wN(25,`
`),$s(26,`li`),wN(27,`Don't `),$s(28,`strong`),wN(29,`hide important information`),bd(),wN(30,` that is necessary to take a decision`),bd(),wN(31,`
`),$s(32,`li`),wN(33,`Don't use it if you have `),$s(34,`strong`),wN(35,`less than 3 sections`),bd()(),wN(36,`
`),$s(37,`li`),wN(38,`Don't use it for `),$s(39,`strong`),wN(40,`navigation`),bd()(),wN(41,`
`),$s(42,`li`),wN(43,`Don't use non-accessible labels (for example: "See more", "See less", "Read more" or "Read less")`),bd(),wN(44,`
`),bd(),wN(45,`
`),bd(),wN(46,`
`),bd(),Nv(47,`df-demo-collapse-deprecated-fixed-wrapped`),$s(48,`df-md-col-2`),wN(49,`
`),$s(50,`df-md-dos`)(51,`ul`),wN(52,`
`),$s(53,`li`),wN(54,`If `),$s(55,`strong`),wN(56,`text is too long`),bd(),wN(57,`, use a "See more" collapse to avoid scrolling the page`),bd(),wN(58,`
`),bd(),wN(59,`
`),bd(),wN(60,`
`),$s(61,`df-md-donts`)(62,`div`,0),wN(63,`N/A`),bd()(),wN(64,`
`),bd(),Nv(65,`df-demo-collapse-deprecated-disabled-wrapped`))},dependencies:[I,c,_,h,F,O],encapsulation:2})}};export{A as default};