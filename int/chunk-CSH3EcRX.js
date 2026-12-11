import{n as j$1,t as L}from"./chunk-CgQpYPvy.js";import{r as h,t as _}from"./chunk-D2KhwLYk.js";import{t as c}from"./chunk-CBBob1H3.js";import"./chunk-B_nwdTiF.js";import{t}from"./chunk-Cu8-qqVo.js";import{a as Xe,i as P$1,n as L$1,r as O}from"./chunk-BaNqqiZZ.js";import"./chunk-B1717pHL.js";import{$a as Sv,$s as wN,$t as h$1,Fa as Od,Ho as bd,Ia as Ov,Ma as Nv,Ms as pS,No as Zv,Oi as en,Qa as Sp,Sn as te,Vi as $s,Vs as sM,Xn as I,Yo as dS,Zn as M,_s as k$,di as Lt,fs as ib,ja as Np,ma as JS,ms as it,no as TS,ns as gS,pa as JN,po as WS,ss as hS,ts as fv,vn as p,xn as ne$1,xs as lS,yn as H}from"./main-ICBTC4J6.js";import"./chunk-BD6xlsd3.js";function ne(n,i){if(n&1){let a=TS();$s(0,`button`,14),Zv(`click`,function(){let u=Sp(a).$implicit,V=WS();return Np(V.languageSelected.set(u))}),wN(1),bd()}if(n&2){let a=i.$implicit,m=WS();Sv(`active`,a===m.languageSelected()),ib(),Od(` `,a,` `)}}var j=class n{constructor(){this.languageOptions=[`English`];this.languageSelected=it(`English`)}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-footer-deprecated-basic`]],decls:26,vars:2,consts:[[`footerLanguageMenu`,``],[1,`df-app-footer`,`pb-3`],[1,`my-7`,`my-md-5`],[1,`df-app-footer-line`,`flex-md-row`,`flex-column`],[`href`,`https://amadeus.com`,`target`,`_blank`,1,`df-footer-brand`,`mb-3`,`mb-md-0`],[`svgClass`,`df-logo-dim`],[1,`ms-5`],[1,`d-flex`,`flex-row`,`ms-md-auto`,`column-gap-5`,`df-app-footer-links`,`order-1`],[`href`,`javascript:void(0);`],[1,`ms-md-7`,`order-0`,`order-md-2`,`my-7`,`my-md-5`,`my-md-0`],[`appearance`,`outline`,3,`dfDropdownToggle`],[`aria-hidden`,`true`,1,`fa-light`,`fa-globe`,`me-2`],[`placement`,`top-end`],[`dfDropdownItem`,``,3,`active`],[`dfDropdownItem`,``,3,`click`,`active`]],template:function(a,m){if(a&1&&(Nv(0,`div`),$s(1,`div`,1),Nv(2,`df-separator`,2),$s(3,`div`,3)(4,`a`,4),Nv(5,`df-amadeus-logo`,5),bd(),$s(6,`div`,6),wN(7,`© Amadeus IT Group SA`),bd(),$s(8,`div`,7)(9,`span`)(10,`a`,8),wN(11,`Link 1`),bd()(),$s(12,`span`)(13,`a`,8),wN(14,`Link 2`),bd()(),$s(15,`span`)(16,`a`,8),wN(17,`Link 3`),bd()()(),$s(18,`div`,9)(19,`button`,10),Nv(20,`span`,11),wN(21),bd(),$s(22,`df-dropdown`,12,0),hS(24,ne,2,2,`button`,13,pS),bd()()()()),a&2){let u=JS(23);ib(19),Sv(`dfDropdownToggle`,u),ib(2),Od(` `,m.languageSelected(),` `),ib(3),gS(m.languageOptions)}},dependencies:[H,ne$1,te,t,p],encapsulation:2})}};function oe(n,i){n&1&&Nv(0,`df-demo-footer-deprecated-basic`)}function ae(n,i){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let a=WS(),m=JS(1);Sv(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,m)}}function ie(n,i){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let a=WS(),m=JS(1);Sv(`title`,a.title())(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,m)}}var P=class n{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`footer-basic.html`,code:`<div><!-- The content of the page should go here --></div>
<div class="df-app-footer pb-3">
  <df-separator class="my-7 my-md-5" />
  <div class="df-app-footer-line flex-md-row flex-column">
    <a class="df-footer-brand mb-3 mb-md-0" href="https://amadeus.com" target="_blank">
      <df-amadeus-logo svgClass="df-logo-dim" />
    </a>
    <div class="ms-5">\xA9 Amadeus IT Group SA</div>
    <div class="d-flex flex-row ms-md-auto column-gap-5 df-app-footer-links order-1">
      <!-- Remove spans when after PPI-4074 merged -->
      <span><a href="javascript:void(0);">Link 1</a></span>
      <span><a href="javascript:void(0);">Link 2</a></span>
      <span><a href="javascript:void(0);">Link 3</a></span>
    </div>
    <div class="ms-md-7 order-0 order-md-2 my-7 my-md-5 my-md-0">
      <button [dfDropdownToggle]="footerLanguageMenu" appearance="outline">
        <span class="fa-light fa-globe me-2" aria-hidden="true"></span>
        {{ languageSelected() }}
      </button>
      <df-dropdown #footerLanguageMenu placement="top-end">
        @for (label of languageOptions; track label) {
          <button dfDropdownItem [active]="label === languageSelected()" (click)="languageSelected.set(label)">
            {{ label }}
          </button>
        }
      </df-dropdown>
    </div>
  </div>
</div>
`},{name:`footer-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { DfAmadeusLogoComponent } from '@design-factory/design-factory/amadeus-logo';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';

@Component({
  selector: 'df-demo-footer-deprecated-basic',
  templateUrl: './footer-basic.html',
  imports: [DfDropdown, DfDropdownToggle, DfDropdownItemButton, DfAmadeusLogoComponent, DfSeparator]
})
export class DfdFooterDeprecatedBasic {
  readonly languageOptions = ['English'];
  readonly languageSelected = signal('English');
}
`}];this.mainImport={name:`DfdFooterDeprecatedBasic`,path:`footer-basic`,tag:`df-demo-footer-deprecated-basic`};this.componentName=`Footer`}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-footer-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(a,m){a&1&&(fv(0,oe,1,0,`ng-template`,null,0,JN),lS(2,ae,2,4,`df-portal-common-demo-compact`,1)(3,ie,2,5,`df-portal-common-demo`,2)),a&2&&(ib(2),dS(m.layout()===`compact`?2:3))},dependencies:[j,j$1,L,en],encapsulation:2})}};function re(n,i){n&1&&($s(0,`div`,27)(1,`div`)(2,`a`,20),wN(3,`Link 1`),bd()(),$s(4,`div`)(5,`a`,20),wN(6,`Link 2`),bd()(),$s(7,`div`)(8,`a`,20),wN(9,`Link 3`),bd()(),$s(10,`div`)(11,`a`,20),wN(12,`Link 4`),bd()()())}function me(n,i){if(n&1){let a=TS();$s(0,`button`,28),Zv(`click`,function(){let u=Sp(a).$implicit,V=WS();return Np(V.languageSelected.set(u))}),wN(1),bd()}if(n&2){let a=i.$implicit,m=WS();Sv(`active`,a===m.languageSelected()),ib(),Od(` `,a,` `)}}function le(n,i){n&1&&Ov(0)}function de(n,i){n&1&&Ov(0)}function pe(n,i){n&1&&Ov(0)}function ce(n,i){n&1&&Ov(0)}function se(n,i){n&1&&Ov(0)}function fe(n,i){n&1&&Ov(0)}function ge(n,i){if(n&1&&($s(0,`div`,12)(1,`div`,29)(2,`h5`,30)(3,`strong`),wN(4,`Section 1`),bd()(),fv(5,le,1,0,`ng-container`,31),bd(),$s(6,`div`,29)(7,`h5`,30)(8,`strong`),wN(9,`Section 2`),bd()(),fv(10,de,1,0,`ng-container`,31),bd(),$s(11,`div`,29)(12,`h5`,30)(13,`strong`),wN(14,`Section 3`),bd()(),fv(15,pe,1,0,`ng-container`,31),bd(),$s(16,`div`,29)(17,`h5`,30)(18,`strong`),wN(19,`Section 4`),bd()(),fv(20,ce,1,0,`ng-container`,31),bd(),$s(21,`div`,29)(22,`h5`,30)(23,`strong`),wN(24,`Section 5`),bd()(),fv(25,se,1,0,`ng-container`,31),bd(),$s(26,`div`,29)(27,`h5`,30)(28,`strong`),wN(29,`Section 6`),bd()(),fv(30,fe,1,0,`ng-container`,31),bd()()),n&2){WS();let a=JS(1);ib(5),Sv(`ngTemplateOutlet`,a),ib(5),Sv(`ngTemplateOutlet`,a),ib(5),Sv(`ngTemplateOutlet`,a),ib(5),Sv(`ngTemplateOutlet`,a),ib(5),Sv(`ngTemplateOutlet`,a),ib(5),Sv(`ngTemplateOutlet`,a)}}function ue(n,i){n&1&&($s(0,`strong`),wN(1,`Section 1`),bd())}function xe(n,i){n&1&&Ov(0)}function ye(n,i){if(n&1&&fv(0,xe,1,0,`ng-container`,31),n&2){WS(2);let a=JS(1);Sv(`ngTemplateOutlet`,a)}}function _e(n,i){n&1&&($s(0,`strong`),wN(1,`Section 2`),bd())}function De(n,i){n&1&&Ov(0)}function be(n,i){if(n&1&&fv(0,De,1,0,`ng-container`,31),n&2){WS(2);let a=JS(1);Sv(`ngTemplateOutlet`,a)}}function ve(n,i){n&1&&($s(0,`strong`),wN(1,`Section 3`),bd())}function Ce(n,i){n&1&&Ov(0)}function Se(n,i){if(n&1&&fv(0,Ce,1,0,`ng-container`,31),n&2){WS(2);let a=JS(1);Sv(`ngTemplateOutlet`,a)}}function he(n,i){n&1&&($s(0,`strong`),wN(1,`Section 4`),bd())}function Te(n,i){n&1&&Ov(0)}function we(n,i){if(n&1&&fv(0,Te,1,0,`ng-container`,31),n&2){WS(2);let a=JS(1);Sv(`ngTemplateOutlet`,a)}}function ke(n,i){n&1&&($s(0,`strong`),wN(1,`Section 5`),bd())}function Ee(n,i){n&1&&Ov(0)}function Ie(n,i){if(n&1&&fv(0,Ee,1,0,`ng-container`,31),n&2){WS(2);let a=JS(1);Sv(`ngTemplateOutlet`,a)}}function Le(n,i){n&1&&($s(0,`strong`),wN(1,`Section 6`),bd())}function Fe(n,i){n&1&&Ov(0)}function Ae(n,i){if(n&1&&fv(0,Fe,1,0,`ng-container`,31),n&2){WS(2);let a=JS(1);Sv(`ngTemplateOutlet`,a)}}function Be(n,i){n&1&&($s(0,`df-accordion`,13)(1,`df-accordion-item`),fv(2,ue,2,0,`ng-template`,32)(3,ye,1,1,`ng-template`,33),bd(),$s(4,`df-accordion-item`),fv(5,_e,2,0,`ng-template`,32)(6,be,1,1,`ng-template`,33),bd(),$s(7,`df-accordion-item`),fv(8,ve,2,0,`ng-template`,32)(9,Se,1,1,`ng-template`,33),bd(),$s(10,`df-accordion-item`),fv(11,he,2,0,`ng-template`,32)(12,we,1,1,`ng-template`,33),bd(),$s(13,`df-accordion-item`),fv(14,ke,2,0,`ng-template`,32)(15,Ie,1,1,`ng-template`,33),bd(),$s(16,`df-accordion-item`),fv(17,Le,2,0,`ng-template`,32)(18,Ae,1,1,`ng-template`,33),bd()())}var R=class n{constructor(){this.languageOptions=[`English`];this.languageSelected=it(`English`);this.isMd=h$1(`md`)}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-footer-deprecated-complex`]],decls:43,vars:3,consts:[[`sectionLinks`,``],[`footerComplexLanguageMenu`,``],[1,`df-app-footer`,`pt-3`,`pb-3`],[1,`my-8`],[1,`df-app-footer-line`,`flex-md-row`,`flex-column`,`justify-content-between`,`mb-8`],[`href`,`https://amadeus.com`,`target`,`_blank`,1,`df-footer-brand`,`mb-3`,`mb-md-0`],[`svgClass`,`df-logo-dim`],[1,`mt-7`,`mt-md-0`],[`appearance`,`outline`,3,`dfDropdownToggle`],[`aria-hidden`,`true`,1,`fa-light`,`fa-globe`,`me-2`],[`placement`,`top-end`],[`dfDropdownItem`,``,3,`active`],[1,`df-app-footer-line`,`align-items-stretch`],[`itemHeadingLevel`,`2`],[1,`df-app-footer-line`,`flex-md-row`,`flex-column`,`mt-8`],[1,`h4`,`mb-0`],[`dfButton`,``,`appearance`,`outline`,1,`ms-0`,`ms-md-7`,`mt-4`,`mt-md-0`],[1,`df-app-footer-line`,`flex-column`,`flex-md-row`],[1,`ms-2`,`mb-4`,`mb-md-0`],[1,`d-flex`,`flex-row`,`ms-7`,`column-gap-5`,`mb-4`,`mb-md-0`,`df-app-footer-links`],[`href`,`javascript:void(0);`],[1,`ms-md-auto`,`mb-4`,`mb-md-0`,`order-0`,`order-md-2`,`d-flex`,`flex-nowrap`,`column-gap-3`],[`dfIconButton`,``,`size`,`lg`,`appearance`,`text`,`variant`,`neutral`,`href`,`https://www.facebook.com/AmadeusITGroup/`,`target`,`_blank`,`aria-label`,`Facebook`,1,`fa-brands`,`fa-facebook-f`],[`dfIconButton`,``,`size`,`lg`,`appearance`,`text`,`variant`,`neutral`,`href`,`https://www.instagram.com/amadeusitgroup/`,`target`,`_blank`,`aria-label`,`Instagram`,1,`fa-brands`,`fa-instagram`],[`dfIconButton`,``,`size`,`lg`,`appearance`,`text`,`variant`,`neutral`,`href`,`https://twitter.com/AmadeusITGroup`,`target`,`_blank`,`aria-label`,`Twitter`,1,`fa-brands`,`fa-x-twitter`],[`dfIconButton`,``,`size`,`lg`,`appearance`,`text`,`variant`,`neutral`,`href`,`https://www.youtube.com/user/AmadeusITGroup`,`target`,`_blank`,`aria-label`,`Youtube`,1,`fa-brands`,`fa-youtube`],[`dfIconButton`,``,`size`,`lg`,`appearance`,`text`,`variant`,`neutral`,`href`,`https://www.linkedin.com/company/amadeus`,`target`,`_blank`,`aria-label`,`LinkedIn`,1,`fa-brands`,`fa-linkedin-in`],[1,`df-app-footer-links`],[`dfDropdownItem`,``,3,`click`,`active`],[1,`col-2`],[1,`text-nowrap`],[4,`ngTemplateOutlet`],[`dfAccordionItemTitle`,``],[`dfAccordionItemBody`,``]],template:function(a,m){if(a&1&&(fv(0,re,13,0,`ng-template`,null,0,JN),Nv(2,`div`),$s(3,`div`,2),Nv(4,`df-separator`,3),$s(5,`div`,4)(6,`a`,5),Nv(7,`df-amadeus-logo`,6),bd(),$s(8,`div`,7)(9,`button`,8),Nv(10,`span`,9),wN(11),bd(),$s(12,`df-dropdown`,10,1),hS(14,me,2,2,`button`,11,pS),bd()()(),lS(16,ge,31,6,`div`,12)(17,Be,19,0,`df-accordion`,13),$s(18,`div`,14)(19,`strong`,15),wN(20,`Keep up to date on news, trends and updates`),bd(),$s(21,`button`,16),wN(22,`Subscribe now`),bd()(),Nv(23,`df-separator`,3),$s(24,`div`,17)(25,`div`,18),wN(26,`© Amadeus IT Group SA`),bd(),$s(27,`div`,19)(28,`span`)(29,`a`,20),wN(30,`Link 1`),bd()(),$s(31,`span`)(32,`a`,20),wN(33,`Link 2`),bd()(),$s(34,`span`)(35,`a`,20),wN(36,`Link 3`),bd()()(),$s(37,`div`,21),Nv(38,`a`,22)(39,`a`,23)(40,`a`,24)(41,`a`,25)(42,`a`,26),bd()()()),a&2){let u=JS(13);ib(9),Sv(`dfDropdownToggle`,u),ib(2),Od(` `,m.languageSelected(),` `),ib(3),gS(m.languageOptions),ib(2),dS(m.isMd()?16:17)}},dependencies:[en,L$1,Xe,P$1,O,H,ne$1,te,t,M,I,p],encapsulation:2})}};function Oe(n,i){n&1&&Nv(0,`df-demo-footer-deprecated-complex`)}function Ne(n,i){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let a=WS(),m=JS(1);Sv(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,m)}}function Me(n,i){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let a=WS(),m=JS(1);Sv(`title`,a.title())(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,m)}}var U=class n{constructor(){this.title=k$(`Complex`);this.layout=k$(`default`);this.files=[{name:`footer-complex.html`,code:`<ng-template #sectionLinks>
  <div class="df-app-footer-links">
    <div><a href="javascript:void(0);">Link 1</a></div>
    <div><a href="javascript:void(0);">Link 2</a></div>
    <div><a href="javascript:void(0);">Link 3</a></div>
    <div><a href="javascript:void(0);">Link 4</a></div>
  </div>
</ng-template>

<div><!-- The content of the page should go here --></div>
<div class="df-app-footer pt-3 pb-3">
  <df-separator class="my-8" />
  <div class="df-app-footer-line flex-md-row flex-column justify-content-between mb-8">
    <a class="df-footer-brand mb-3 mb-md-0" href="https://amadeus.com" target="_blank">
      <df-amadeus-logo svgClass="df-logo-dim" />
    </a>
    <div class="mt-7 mt-md-0">
      <button [dfDropdownToggle]="footerComplexLanguageMenu" appearance="outline">
        <span class="fa-light fa-globe me-2" aria-hidden="true"></span>
        {{ languageSelected() }}
      </button>
      <df-dropdown #footerComplexLanguageMenu placement="top-end">
        @for (label of languageOptions; track label) {
          <button dfDropdownItem [active]="label === languageSelected()" (click)="languageSelected.set(label)">
            {{ label }}
          </button>
        }
      </df-dropdown>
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
    <df-accordion itemHeadingLevel="2">
      <df-accordion-item>
        <ng-template dfAccordionItemTitle><strong>Section 1</strong></ng-template>
        <ng-template dfAccordionItemBody>
          <ng-container *ngTemplateOutlet="sectionLinks" />
        </ng-template>
      </df-accordion-item>
      <df-accordion-item>
        <ng-template dfAccordionItemTitle><strong>Section 2</strong></ng-template>
        <ng-template dfAccordionItemBody>
          <ng-container *ngTemplateOutlet="sectionLinks" />
        </ng-template>
      </df-accordion-item>
      <df-accordion-item>
        <ng-template dfAccordionItemTitle><strong>Section 3</strong></ng-template>
        <ng-template dfAccordionItemBody>
          <ng-container *ngTemplateOutlet="sectionLinks" />
        </ng-template>
      </df-accordion-item>
      <df-accordion-item>
        <ng-template dfAccordionItemTitle><strong>Section 4</strong></ng-template>
        <ng-template dfAccordionItemBody>
          <ng-container *ngTemplateOutlet="sectionLinks" />
        </ng-template>
      </df-accordion-item>
      <df-accordion-item>
        <ng-template dfAccordionItemTitle><strong>Section 5</strong></ng-template>
        <ng-template dfAccordionItemBody>
          <ng-container *ngTemplateOutlet="sectionLinks" />
        </ng-template>
      </df-accordion-item>
      <df-accordion-item>
        <ng-template dfAccordionItemTitle><strong>Section 6</strong></ng-template>
        <ng-template dfAccordionItemBody>
          <ng-container *ngTemplateOutlet="sectionLinks" />
        </ng-template>
      </df-accordion-item>
    </df-accordion>
  }
  <div class="df-app-footer-line flex-md-row flex-column mt-8">
    <strong class="h4 mb-0">Keep up to date on news, trends and updates</strong>
    <button dfButton appearance="outline" class="ms-0 ms-md-7 mt-4 mt-md-0">Subscribe now</button>
  </div>
  <df-separator class="my-8" />
  <div class="df-app-footer-line flex-column flex-md-row">
    <div class="ms-2 mb-4 mb-md-0">\xA9 Amadeus IT Group SA</div>
    <div class="d-flex flex-row ms-7 column-gap-5 mb-4 mb-md-0 df-app-footer-links">
      <!-- Remove spans when after PPI-4074 merged -->
      <span><a href="javascript:void(0);">Link 1</a></span>
      <span><a href="javascript:void(0);">Link 2</a></span>
      <span><a href="javascript:void(0);">Link 3</a></span>
    </div>
    <div class="ms-md-auto mb-4 mb-md-0 order-0 order-md-2 d-flex flex-nowrap column-gap-3">
      <a
        dfIconButton
        size="lg"
        appearance="text"
        variant="neutral"
        href="https://www.facebook.com/AmadeusITGroup/"
        target="_blank"
        aria-label="Facebook"
        class="fa-brands fa-facebook-f"
      ></a>
      <a
        dfIconButton
        size="lg"
        appearance="text"
        variant="neutral"
        href="https://www.instagram.com/amadeusitgroup/"
        target="_blank"
        aria-label="Instagram"
        class="fa-brands fa-instagram"
      ></a>
      <a
        dfIconButton
        size="lg"
        appearance="text"
        variant="neutral"
        href="https://twitter.com/AmadeusITGroup"
        target="_blank"
        aria-label="Twitter"
        class="fa-brands fa-x-twitter"
      ></a>
      <a
        dfIconButton
        size="lg"
        appearance="text"
        variant="neutral"
        href="https://www.youtube.com/user/AmadeusITGroup"
        target="_blank"
        aria-label="Youtube"
        class="fa-brands fa-youtube"
      ></a>
      <a
        dfIconButton
        size="lg"
        appearance="text"
        variant="neutral"
        href="https://www.linkedin.com/company/amadeus"
        target="_blank"
        aria-label="LinkedIn"
        class="fa-brands fa-linkedin-in"
      ></a>
    </div>
  </div>
</div>
`},{name:`footer-complex.ts`,code:`import { NgTemplateOutlet } from '@angular/common';
import { Component, signal } from '@angular/core';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { DfAmadeusLogoComponent } from '@design-factory/design-factory/amadeus-logo';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-footer-deprecated-complex',
  templateUrl: './footer-complex.html',
  imports: [
    NgTemplateOutlet,
    DfAccordion,
    DfAccordionItem,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfDropdown,
    DfDropdownToggle,
    DfDropdownItemButton,
    DfAmadeusLogoComponent,
    DfButton,
    DfIconButton,
    DfSeparator
  ]
})
export class DfdFooterDeprecatedComplex {
  readonly languageOptions = ['English'];
  readonly languageSelected = signal('English');
  readonly isMd = trackWindow('md');
}
`}];this.mainImport={name:`DfdFooterDeprecatedComplex`,path:`footer-complex`,tag:`df-demo-footer-deprecated-complex`};this.componentName=`Footer`}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-footer-deprecated-complex-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(a,m){a&1&&(fv(0,Oe,1,0,`ng-template`,null,0,JN),lS(2,Ne,2,4,`df-portal-common-demo-compact`,1)(3,Me,2,5,`df-portal-common-demo`,2)),a&2&&(ib(2),dS(m.layout()===`compact`?2:3))},dependencies:[R,j$1,L,en],encapsulation:2})}};var $=class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`md-route-components-footer-deprecated-examples`]],decls:133,vars:0,consts:[[`routerLink`,`/components/link`],[`routerLink`,`/foundations/grid`],[`href`,`https://amadeus.com`,`target`,`_blank`],[`href`,`https://amadeus.atlassian.net/wiki/spaces/UFSCD/pages/1691032255/Page+navigation`,`target`,`_blank`],[`routerLink`,`/components/icon`],[1,`mb-5`]],template:function(a,m){a&1&&(Nv(0,`df-demo-footer-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Use `),$s(8,`strong`),wN(9,`"basic" footer`),bd(),wN(10,` to offer a few footer `),$s(11,`a`,0),wN(12,`links`),bd(),wN(13,` and nothing else`),bd(),wN(14,`
`),$s(15,`li`)(16,`strong`)(17,`a`,0),wN(18,`Links`),bd(),wN(19,` to disclaimers, terms and conditions`),bd(),wN(20,` and legal content need to be in the footer, for legal reasons`),bd(),wN(21,`
`),$s(22,`li`)(23,`strong`),wN(24,`Footer `),$s(25,`a`,0),wN(26,`links`),bd(),wN(27,` should point to popular content`),bd(),wN(28,` that answers remaining questions to visitors`),bd(),wN(29,`
`),$s(30,`li`),wN(31,`If you have `),$s(32,`strong`),wN(33,`more or less sections`),bd(),wN(34,`, work with the `),$s(35,`a`,1),wN(36,`grid`),bd(),wN(37,` to align them. Allow for ample space to reduce clutter`),bd(),wN(38,`
`),$s(39,`li`)(40,`strong`),wN(41,`Amadeus logo`),bd(),wN(42,` is clickable and redirects the user to `),$s(43,`a`,2),wN(44,`Amadeus.com`),bd()(),wN(45,`
`),bd(),wN(46,`
`),bd(),wN(47,`
`),$s(48,`df-md-donts`)(49,`ul`),wN(50,`
`),$s(51,`li`),wN(52,`Do not `),$s(53,`strong`),wN(54,`dock the footer to the screen`),bd()(),wN(55,`
`),$s(56,`li`),wN(57,`Do not include `),$s(58,`strong`),wN(59,`too much information`),bd()(),wN(60,`
`),$s(61,`li`),wN(62,`Don't use the basic footer when your `),$s(63,`strong`),wN(64,`footer has more than 5 `),$s(65,`a`,0),wN(66,`links`),bd()()(),wN(67,`
`),bd(),wN(68,`
`),bd(),wN(69,`
`),bd(),Nv(70,`df-demo-footer-deprecated-complex-wrapped`),$s(71,`df-md-col-2`),wN(72,`
`),$s(73,`df-md-dos`)(74,`ul`),wN(75,`
`),$s(76,`li`),wN(77,`Footers can have 4 zones that can be mixed (from 1 up to 4):`),$s(78,`ul`),wN(79,`
`),$s(80,`li`)(81,`strong`),wN(82,`1-Brand and language`),bd(),wN(83,`: includes Amadeus brand and language section (if available)`),bd(),wN(84,`
`),$s(85,`li`)(86,`strong`),wN(87,`2-Navigation`),bd(),wN(88,`: replicates `),$s(89,`a`,3),wN(90,`navigation`),bd(),wN(91,` scheme in the footer, you can have maximum 6 sections`),bd(),wN(92,`
`),$s(93,`li`)(94,`strong`),wN(95,`3-Other features`),bd(),wN(96,`: you can display other features, such as newsletter sign-ups`),bd(),wN(97,`
`),$s(98,`li`)(99,`strong`),wN(100,`4-Legal information and social media`),bd(),wN(101,`: includes Amadeus copyright and legal information. If needed you can display social media `),$s(102,`a`,0),wN(103,`links`),bd(),wN(104,` through `),$s(105,`a`,4),wN(106,`icons`),bd()(),wN(107,`
`),bd(),wN(108,`
`),bd(),wN(109,`
`),$s(110,`li`),wN(111,`Use `),$s(112,`strong`),wN(113,`"complex" footer`),bd(),wN(114,` to replicate your site’s `),$s(115,`a`,3),wN(116,`navigation`),bd(),wN(117,` scheme in the footer and offer newsletter sign-ups`),bd(),wN(118,`
`),$s(119,`li`),wN(120,`Use `),$s(121,`strong`),wN(122,`collapsible sections`),bd(),wN(123,` (like the mobile view) if you have many `),$s(124,`a`,0),wN(125,`links`),bd()(),wN(126,`
`),bd(),wN(127,`
`),bd(),wN(128,`
`),$s(129,`df-md-donts`)(130,`div`,5),wN(131,`N/A`),bd()(),wN(132,`
`),bd())},dependencies:[P,c,_,Lt,h,U],encapsulation:2})}};export{$ as default};