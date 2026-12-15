import{n as j$1,t as L$1}from"./chunk-Cm9LYJln.js";import{t as P$1}from"./chunk-Dr0dbyN0.js";import{t as r}from"./chunk-bKv5zsFQ.js";import"./chunk-nbDyqapC.js";import{$a as Sv,$s as wN,C as b,D as re,E as ne,Ho as bd,Ia as Ov,Ma as Nv,No as Zv,O as te,Oi as en,Po as _N,Qa as Sp,Qs as wE,S as W,Sn as te$1,T as ie,Vi as $s,Vs as sM,Xi as EE,Xs as vm,Yo as dS,_s as k$,ca as I,di as Lt,fs as ib,ja as Np,ma as JS,ms as it,no as TS,ns as gS,pa as JN,po as WS,ss as hS,to as TE,ts as fv,ua as IE,w as ee,x as U$1,xi as wn,xn as ne$1,xs as lS,yn as H}from"./main-WZZTA22C.js";import"./chunk-jfgWq12I.js";var L=class i{static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-input-basic`]],decls:4,vars:0,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`300px`],[`dfInput`,``,`aria-label`,`Name`,`placeholder`,`Name`],[`dfInput`,``,`type`,`email`,`aria-label`,`Email`,`placeholder`,`john.doe@email.com`],[`dfInput`,``,`type`,`password`,`aria-label`,`Password`,`placeholder`,`Password`]],template:function(t,a){t&1&&($s(0,`div`,0),Nv(1,`input`,1)(2,`input`,2)(3,`input`,3),bd())},dependencies:[U$1],encapsulation:2})}};function ce(i,r){i&1&&Nv(0,`df-demo-input-basic`)}function ue(i,r){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function fe(i,r){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var V=class i{constructor(){this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`input-basic.ts`,code:`import { Component } from '@angular/core';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-input-basic',
  template: \`
    <div class="d-flex flex-column gap-5" style="max-width: 300px">
      <input dfInput aria-label="Name" placeholder="Name" />
      <input dfInput type="email" aria-label="Email" placeholder="john.doe@email.com" />
      <input dfInput type="password" aria-label="Password" placeholder="Password" />
    </div>
  \`,
  imports: [DfInput]
})
export class DfDemoInputBasic {}
`}];this.mainImport={name:`DfDemoInputBasic`,path:`input-basic`,tag:`df-demo-input-basic`};this.componentName=`Input`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-input-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,ce,1,0,`ng-template`,null,0,JN),lS(2,ue,2,4,`df-portal-common-demo-compact`,1)(3,fe,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[L,j$1,L$1,en],encapsulation:2})}};var A=class i{static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-input-states`]],decls:4,vars:0,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`300px`],[`dfInput`,``,`dfSize`,`sm`,`aria-label`,`Small input`,`placeholder`,`Small`],[`dfInput`,``,`aria-label`,`Readonly input`,`value`,`Readonly`,`readonly`,``],[`dfInput`,``,`dfSize`,`lg`,`aria-label`,`Disabled input`,`value`,`Disabled`,`disabled`,``]],template:function(t,a){t&1&&($s(0,`div`,0),Nv(1,`input`,1)(2,`input`,2)(3,`input`,3),bd())},dependencies:[U$1],encapsulation:2})}};function ye(i,r){i&1&&Nv(0,`df-demo-input-states`)}function ge(i,r){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function he(i,r){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var B=class i{constructor(){this.title=k$(`States and Sizes`);this.layout=k$(`default`);this.files=[{name:`input-states.ts`,code:`import { Component } from '@angular/core';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-input-states',
  template: \`
    <div class="d-flex flex-column gap-5" style="max-width: 300px">
      <input dfInput dfSize="sm" aria-label="Small input" placeholder="Small" />
      <input dfInput aria-label="Readonly input" value="Readonly" readonly />
      <input dfInput dfSize="lg" aria-label="Disabled input" value="Disabled" disabled />
    </div>
  \`,
  imports: [DfInput]
})
export class DfDemoInputStates {}
`}];this.mainImport={name:`DfDemoInputStates`,path:`input-states`,tag:`df-demo-input-states`};this.componentName=`Input`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-input-states-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,ye,1,0,`ng-template`,null,0,JN),lS(2,ge,2,4,`df-portal-common-demo-compact`,1)(3,he,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[A,j$1,L$1,en],encapsulation:2})}};var se=[{name:`France`,code:`+33`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#FFF" d="M0 0h513v342H0z"/><path fill="#00318A" d="M0 0h171v342H0z"/><path fill="#D80027" d="M342 0h171v342H342z"/></svg>`},{name:`United Kingdom`,code:`+44`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><g fill="#FFF"><path d="M0 0h513v341.3H0V0z"/><path d="M311.7 230 513 341.3v-31.5L369.3 230h-57.6zM200.3 111.3 0 0v31.5l143.7 79.8h56.6z"/></g><g fill="#012169"><path d="M393.8 230 513 295.7V230H393.8zm-82.1 0L513 341.3v-31.5L369.3 230h-57.6zm146.9 111.3-147-81.7v81.7h147zM90.3 230 0 280.2V230h90.3zm110 14.2v97.2H25.5l174.8-97.2zM118.2 111.3 0 45.6v65.7h118.2zm82.1 0L0 0v31.5l143.7 79.8h56.6zM53.4 0l147 81.7V0h-147zM421.7 111.3 513 61.1v50.2h-91.3zm-110-14.2V0h174.9L311.7 97.1z"/></g><g fill="#c8102e"><path d="M288 0h-64v138.7H0v64h224v138.7h64V202.7h224v-64H288V0z"/><path d="M311.7 230 513 341.3v-31.5L369.3 230h-57.6zM143.7 230 0 309.9v31.5L200.3 230h-56.6zM200.3 111.3 0 0v31.5l143.7 79.8h56.6zM368.3 111.3 513 31.5V0L311.7 111.3h56.6z"/></g></svg>`},{name:`United States`,code:`+1`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#FFF" d="M0 0h513v342H0z"/><g fill="#D80027"><path d="M0 0h513v26.3H0zM0 52.6h513v26.3H0zM0 105.2h513v26.3H0zM0 157.8h513v26.3H0zM0 210.5h513v26.3H0zM0 263.1h513v26.3H0zM0 315.7h513V342H0z"/></g><path fill="#2E52B2" d="M0 0h256.5v184.1H0z"/><g fill="#FFF"><path d="m47.8 138.9-4-12.8-4.4 12.8H26.2l10.7 7.7-4 12.8 10.9-7.9 10.6 7.9-4.1-12.8 10.9-7.7zM104.1 138.9l-4.1-12.8-4.2 12.8H82.6l10.7 7.7-4 12.8 10.7-7.9 10.8 7.9-4-12.8 10.7-7.7zM160.6 138.9l-4.3-12.8-4 12.8h-13.5l11 7.7-4.2 12.8 10.7-7.9 11 7.9-4.2-12.8 10.7-7.7zM216.8 138.9l-4-12.8-4.2 12.8h-13.3l10.8 7.7-4 12.8 10.7-7.9 10.8 7.9-4.3-12.8 11-7.7zM100 75.3l-4.2 12.8H82.6L93.3 96l-4 12.6 10.7-7.8 10.8 7.8-4-12.6 10.7-7.9h-13.4zM43.8 75.3l-4.4 12.8H26.2L36.9 96l-4 12.6 10.9-7.8 10.6 7.8L50.3 96l10.9-7.9H47.8zM156.3 75.3l-4 12.8h-13.5l11 7.9-4.2 12.6 10.7-7.8 11 7.8-4.2-12.6 10.7-7.9h-13.2zM212.8 75.3l-4.2 12.8h-13.3l10.8 7.9-4 12.6 10.7-7.8 10.8 7.8-4.3-12.6 11-7.9h-13.5zM43.8 24.7l-4.4 12.6H26.2l10.7 7.9-4 12.7L43.8 50l10.6 7.9-4.1-12.7 10.9-7.9H47.8zM100 24.7l-4.2 12.6H82.6l10.7 7.9-4 12.7L100 50l10.8 7.9-4-12.7 10.7-7.9h-13.4zM156.3 24.7l-4 12.6h-13.5l11 7.9-4.2 12.7 10.7-7.9 11 7.9-4.2-12.7 10.7-7.9h-13.2zM212.8 24.7l-4.2 12.6h-13.3l10.8 7.9-4 12.7 10.7-7.9 10.8 7.9-4.3-12.7 11-7.9h-13.5z"/></g></svg>`},{name:`Spain`,code:`+34`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22.5 15"><path fill="#FFF" d="M0 0h22.5v15H0V0z"/><path fill="#D03433" d="M0 0h22.5v4H0V0zm0 11h22.5v4H0v-4z"/><path fill="#FBCA46" d="M0 4h22.5v7H0V4z"/><path fill="#FFF" d="M7.8 7h1v.5h-1V7z"/><path fill="#A41517" d="M7.2 8.5c0 .3.3.5.6.5s.6-.2.6-.5L8.5 7H7.1l.1 1.5zM6.6 7c0-.3.2-.5.4-.5h1.5c.3 0 .5.2.5.4V7l-.1 1.5c-.1.6-.5 1-1.1 1-.6 0-1-.4-1.1-1L6.6 7z"/><path fill="#A41517" d="M6.8 7.5h2V8h-.5l-.5 1-.5-1h-.5v-.5zM5.3 6h1v3.5h-1V6zm4 0h1v3.5h-1V6zm-2.5-.5c0-.3.2-.5.5-.5h1c.3 0 .5.2.5.5v.2c0 .2-.1.3-.3.3H7c-.1 0-.2-.1-.2-.2v-.3z"/></svg>`},{name:`Italy`,code:`+39`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#F4F5F0" d="M342 0H0v341.3h512V0z"/><path fill="#008C45" d="M0 0h171v342H0z"/><path fill="#CD212A" d="M342 0h171v342H342z"/></svg>`}];var ve=(i,r)=>r.name;function De(i,r){if(i&1){let t=TS();$s(0,`button`,10),Zv(`click`,function(){let g=Sp(t).$implicit,h=WS();return Np(h.selectedCountry.set(g))}),Nv(1,`span`,11),$s(2,`span`,12),wN(3),bd()()}if(i&2){let t=r.$implicit,a=WS();Sv(`active`,a.selectedCountry()===t),ib(),Sv(`innerHTML`,a.domSanitizer.bypassSecurityTrustHtml(t.flag),vm),ib(2),IE(``,t.name,` (`,t.code,`)`)}}var P=class i{constructor(){this.search=it(`London`);this.price=it(null);this.phone=it(``);this.countries=se;this.selectedCountry=it(this.countries[0]);this.domSanitizer=I(wn)}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-input-group`]],decls:18,vars:5,consts:[[`countryCodeMenu`,``],[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`300px`],[`dfInput`,``,`type`,`search`,`aria-label`,`Airport search`,`placeholder`,`City`,3,`valueChange`,`value`],[`dfAddonStart`,``,`aria-hidden`,`true`],[`dfNumberInput`,``,`inputmode`,`numeric`,`aria-label`,`Price in euros`,`placeholder`,`0`,1,`text-end`,3,`valueChange`,`value`],[`dfAddonEnd`,``,`aria-hidden`,`true`],[`dfAddonStart`,``,`appearance`,`outline`,3,`dfDropdownToggle`],[`dfAddonStart`,``],[`dfDropdownItem`,``,3,`active`],[`dfInput`,``,`type`,`tel`,`aria-label`,`Telephone`,`placeholder`,`Phone number`,3,`valueChange`,`value`],[`dfDropdownItem`,``,3,`click`,`active`],[1,`flag`,3,`innerHTML`],[1,`ms-3`]],template:function(t,a){if(t&1){let g=TS();$s(0,`div`,1)(1,`df-input-group`)(2,`input`,2),wE(`valueChange`,function(y){return Sp(g),_N(a.search,y)||(a.search=y),Np(y)}),bd(),Nv(3,`df-input-clear`),bd(),$s(4,`df-input-group`)(5,`df-addon-text`,3),wN(6,`€`),bd(),$s(7,`input`,4),wE(`valueChange`,function(y){return Sp(g),_N(a.price,y)||(a.price=y),Np(y)}),bd(),$s(8,`df-addon-text`,5),wN(9,`.00`),bd()(),$s(10,`df-input-group`)(11,`button`,6),wN(12),bd(),$s(13,`df-dropdown`,7,0),hS(15,De,4,4,`button`,8,ve),bd(),$s(17,`input`,9),wE(`valueChange`,function(y){return Sp(g),_N(a.phone,y)||(a.phone=y),Np(y)}),bd()()()}if(t&2){let g=JS(14);ib(2),TE(`value`,a.search),ib(5),TE(`value`,a.price),ib(4),Sv(`dfDropdownToggle`,g),ib(),EE(a.selectedCountry().code),ib(3),gS(a.countries),ib(2),TE(`value`,a.phone)}},dependencies:[ne,ee,te,H,te$1,ne$1,U$1,ie,b,W],styles:[`.flag svg{width:1.875rem;height:1.25rem}
`],encapsulation:2})}};function xe(i,r){i&1&&Nv(0,`df-demo-input-group`)}function Ce(i,r){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Me(i,r){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var O=class i{constructor(){this.title=k$(`Input Group`);this.layout=k$(`default`);this.files=[{name:`input-group.html`,code:`<div class="d-flex flex-column gap-5" style="max-width: 300px">
  <df-input-group>
    <input dfInput type="search" aria-label="Airport search" placeholder="City" [(value)]="search" />
    <df-input-clear />
  </df-input-group>

  <df-input-group>
    <df-addon-text dfAddonStart aria-hidden="true">\u20AC</df-addon-text>
    <input
      dfNumberInput
      inputmode="numeric"
      aria-label="Price in euros"
      placeholder="0"
      [(value)]="price"
      class="text-end"
    />
    <df-addon-text dfAddonEnd aria-hidden="true">.00</df-addon-text>
  </df-input-group>

  <df-input-group>
    <button dfAddonStart [dfDropdownToggle]="countryCodeMenu" appearance="outline">{{ selectedCountry().code }}</button>
    <df-dropdown dfAddonStart #countryCodeMenu>
      @for (country of countries; track country.name) {
        <button dfDropdownItem (click)="selectedCountry.set(country)" [active]="selectedCountry() === country">
          <span class="flag" [innerHTML]="domSanitizer.bypassSecurityTrustHtml(country.flag)"></span>
          <span class="ms-3">{{ country.name }} ({{ country.code }})</span>
        </button>
      }
    </df-dropdown>
    <input dfInput type="tel" aria-label="Telephone" placeholder="Phone number" [(value)]="phone" />
  </df-input-group>
</div>
`},{name:`input-group.ts`,code:`import { Component, inject, signal, ViewEncapsulation } from '@angular/core';
import { COUNTRIES } from './option-countries';
import {
  DfAddonEnd,
  DfAddonStart,
  DfAddonText,
  DfInput,
  DfInputClear,
  DfInputGroup,
  DfNumberInput
} from '@design-factory/angular/input';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'df-demo-input-group',
  templateUrl: './input-group.html',
  imports: [
    DfAddonEnd,
    DfAddonStart,
    DfAddonText,
    DfDropdown,
    DfDropdownItemButton,
    DfDropdownToggle,
    DfInput,
    DfInputClear,
    DfInputGroup,
    DfNumberInput
  ],
  styles: \`
    .flag svg {
      width: 1.875rem;
      height: 1.25rem;
    }
  \`,
  encapsulation: ViewEncapsulation.None
})
export class DfDemoInputGroup {
  readonly search = signal('London');
  readonly price = signal<number | null>(null);
  readonly phone = signal('');

  readonly countries = COUNTRIES;
  readonly selectedCountry = signal(this.countries[0]);
  readonly domSanitizer = inject(DomSanitizer);
}
`},{name:`option-countries.ts`,code:`export const COUNTRIES = [
  {
    name: 'France',
    code: '+33',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#FFF" d="M0 0h513v342H0z"/><path fill="#00318A" d="M0 0h171v342H0z"/><path fill="#D80027" d="M342 0h171v342H342z"/></svg>'
  },
  {
    name: 'United Kingdom',
    code: '+44',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><g fill="#FFF"><path d="M0 0h513v341.3H0V0z"/><path d="M311.7 230 513 341.3v-31.5L369.3 230h-57.6zM200.3 111.3 0 0v31.5l143.7 79.8h56.6z"/></g><g fill="#012169"><path d="M393.8 230 513 295.7V230H393.8zm-82.1 0L513 341.3v-31.5L369.3 230h-57.6zm146.9 111.3-147-81.7v81.7h147zM90.3 230 0 280.2V230h90.3zm110 14.2v97.2H25.5l174.8-97.2zM118.2 111.3 0 45.6v65.7h118.2zm82.1 0L0 0v31.5l143.7 79.8h56.6zM53.4 0l147 81.7V0h-147zM421.7 111.3 513 61.1v50.2h-91.3zm-110-14.2V0h174.9L311.7 97.1z"/></g><g fill="#c8102e"><path d="M288 0h-64v138.7H0v64h224v138.7h64V202.7h224v-64H288V0z"/><path d="M311.7 230 513 341.3v-31.5L369.3 230h-57.6zM143.7 230 0 309.9v31.5L200.3 230h-56.6zM200.3 111.3 0 0v31.5l143.7 79.8h56.6zM368.3 111.3 513 31.5V0L311.7 111.3h56.6z"/></g></svg>'
  },
  {
    name: 'United States',
    code: '+1',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#FFF" d="M0 0h513v342H0z"/><g fill="#D80027"><path d="M0 0h513v26.3H0zM0 52.6h513v26.3H0zM0 105.2h513v26.3H0zM0 157.8h513v26.3H0zM0 210.5h513v26.3H0zM0 263.1h513v26.3H0zM0 315.7h513V342H0z"/></g><path fill="#2E52B2" d="M0 0h256.5v184.1H0z"/><g fill="#FFF"><path d="m47.8 138.9-4-12.8-4.4 12.8H26.2l10.7 7.7-4 12.8 10.9-7.9 10.6 7.9-4.1-12.8 10.9-7.7zM104.1 138.9l-4.1-12.8-4.2 12.8H82.6l10.7 7.7-4 12.8 10.7-7.9 10.8 7.9-4-12.8 10.7-7.7zM160.6 138.9l-4.3-12.8-4 12.8h-13.5l11 7.7-4.2 12.8 10.7-7.9 11 7.9-4.2-12.8 10.7-7.7zM216.8 138.9l-4-12.8-4.2 12.8h-13.3l10.8 7.7-4 12.8 10.7-7.9 10.8 7.9-4.3-12.8 11-7.7zM100 75.3l-4.2 12.8H82.6L93.3 96l-4 12.6 10.7-7.8 10.8 7.8-4-12.6 10.7-7.9h-13.4zM43.8 75.3l-4.4 12.8H26.2L36.9 96l-4 12.6 10.9-7.8 10.6 7.8L50.3 96l10.9-7.9H47.8zM156.3 75.3l-4 12.8h-13.5l11 7.9-4.2 12.6 10.7-7.8 11 7.8-4.2-12.6 10.7-7.9h-13.2zM212.8 75.3l-4.2 12.8h-13.3l10.8 7.9-4 12.6 10.7-7.8 10.8 7.8-4.3-12.6 11-7.9h-13.5zM43.8 24.7l-4.4 12.6H26.2l10.7 7.9-4 12.7L43.8 50l10.6 7.9-4.1-12.7 10.9-7.9H47.8zM100 24.7l-4.2 12.6H82.6l10.7 7.9-4 12.7L100 50l10.8 7.9-4-12.7 10.7-7.9h-13.4zM156.3 24.7l-4 12.6h-13.5l11 7.9-4.2 12.7 10.7-7.9 11 7.9-4.2-12.7 10.7-7.9h-13.2zM212.8 24.7l-4.2 12.6h-13.3l10.8 7.9-4 12.7 10.7-7.9 10.8 7.9-4.3-12.7 11-7.9h-13.5z"/></g></svg>'
  },
  {
    name: 'Spain',
    code: '+34',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22.5 15"><path fill="#FFF" d="M0 0h22.5v15H0V0z"/><path fill="#D03433" d="M0 0h22.5v4H0V0zm0 11h22.5v4H0v-4z"/><path fill="#FBCA46" d="M0 4h22.5v7H0V4z"/><path fill="#FFF" d="M7.8 7h1v.5h-1V7z"/><path fill="#A41517" d="M7.2 8.5c0 .3.3.5.6.5s.6-.2.6-.5L8.5 7H7.1l.1 1.5zM6.6 7c0-.3.2-.5.4-.5h1.5c.3 0 .5.2.5.4V7l-.1 1.5c-.1.6-.5 1-1.1 1-.6 0-1-.4-1.1-1L6.6 7z"/><path fill="#A41517" d="M6.8 7.5h2V8h-.5l-.5 1-.5-1h-.5v-.5zM5.3 6h1v3.5h-1V6zm4 0h1v3.5h-1V6zm-2.5-.5c0-.3.2-.5.5-.5h1c.3 0 .5.2.5.5v.2c0 .2-.1.3-.3.3H7c-.1 0-.2-.1-.2-.2v-.3z"/></svg>'
  },
  {
    name: 'Italy',
    code: '+39',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 513 342"><path fill="#F4F5F0" d="M342 0H0v341.3h512V0z"/><path fill="#008C45" d="M0 0h171v342H0z"/><path fill="#CD212A" d="M342 0h171v342H342z"/></svg>'
  }
];
`}];this.mainImport={name:`DfDemoInputGroup`,path:`input-group`,tag:`df-demo-input-group`};this.componentName=`Input`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-input-group-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,xe,1,0,`ng-template`,null,0,JN),lS(2,Ce,2,4,`df-portal-common-demo-compact`,1)(3,Me,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[P,j$1,L$1,en],encapsulation:2})}};var k=class i{constructor(){this.preferences=it(`Window seat, vegetarian meal`)}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-input-multiline`]],decls:1,vars:1,consts:[[`dfTextArea`,``,`rows`,`4`,`aria-label`,`Travel preferences`,`placeholder`,`Add your preferences`,3,`valueChange`,`value`]],template:function(t,a){t&1&&($s(0,`textarea`,0),wE(`valueChange`,function(h){return _N(a.preferences,h)||(a.preferences=h),h}),bd()),t&2&&TE(`value`,a.preferences)},dependencies:[re],encapsulation:2})}};function we(i,r){i&1&&Nv(0,`df-demo-input-multiline`)}function be(i,r){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Ie(i,r){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var U=class i{constructor(){this.title=k$(`Multiline`);this.layout=k$(`default`);this.files=[{name:`input-multiline.ts`,code:`import { Component, signal } from '@angular/core';
import { DfTextArea } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-input-multiline',
  template: \`
    <textarea
      dfTextArea
      rows="4"
      aria-label="Travel preferences"
      placeholder="Add your preferences"
      [(value)]="preferences"
    ></textarea>
  \`,
  imports: [DfTextArea]
})
export class DfDemoInputMultiline {
  readonly preferences = signal('Window seat, vegetarian meal');
}
`}];this.mainImport={name:`DfDemoInputMultiline`,path:`input-multiline`,tag:`df-demo-input-multiline`};this.componentName=`Input`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-input-multiline-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,we,1,0,`ng-template`,null,0,JN),lS(2,be,2,4,`df-portal-common-demo-compact`,1)(3,Ie,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[k,j$1,L$1,en],encapsulation:2})}};var j=class i{constructor(){this.f1=`Basic Usage`;this.f2=`States and Sizes`;this.f3=`Form Field`;this.f4=`Input Group`;this.f5=`Multiline`;this.f6=`compact`;this.f7=`warning`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`md-route-components-input-developer`]],decls:140,vars:10,consts:[[3,`title`],[1,`mb-5`],[3,`layout`],[`routerLink`,`/components/form-field/developer`],[3,`type`]],template:function(t,a){t&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Apply `),$s(3,`code`),wN(4,`dfInput`),bd(),wN(5,` to a native textual `),$s(6,`code`),wN(7,`<input>`),bd(),wN(8,`. Native input attributes such as `),$s(9,`code`),wN(10,`type`),bd(),wN(11,`, `),$s(12,`code`),wN(13,`placeholder`),bd(),wN(14,`, `),$s(15,`code`),wN(16,`autocomplete`),bd(),wN(17,`, `),$s(18,`code`),wN(19,`readonly`),bd(),wN(20,`,
and `),$s(21,`code`),wN(22,`disabled`),bd(),wN(23,` remain available.`),bd(),Nv(24,`df-demo-input-basic-wrapped`,2),$s(25,`div`,1),wN(26,`Use `),$s(27,`code`),wN(28,`[(value)]`),bd(),wN(29,` to bind the input value. `),$s(30,`code`),wN(31,`dfInput`),bd(),wN(32,` also supports Angular Signal Forms through `),$s(33,`code`),wN(34,`[formField]`),bd(),wN(35,`, reactive
forms through `),$s(36,`code`),wN(37,`[formControl]`),bd(),wN(38,` or `),$s(39,`code`),wN(40,`formControlName`),bd(),wN(41,`, and template-driven forms through `),$s(42,`code`),wN(43,`[(ngModel)]`),bd(),wN(44,`.`),bd(),$s(45,`div`,1)(46,`code`),wN(47,`dfInput`),bd(),wN(48,` binds to a `),$s(49,`code`),wN(50,`string`),bd(),wN(51,` value. Use `),$s(52,`code`),wN(53,`dfNumberInput`),bd(),wN(54,` instead for an input that should be binded to a `),$s(55,`code`),wN(56,`number`),bd(),wN(57,` value.`),bd(),Nv(58,`df-portal-common-title`,0),$s(59,`div`,1),wN(60,`Use the native `),$s(61,`code`),wN(62,`readonly`),bd(),wN(63,` and `),$s(64,`code`),wN(65,`disabled`),bd(),wN(66,` attributes for non-editable inputs. Set `),$s(67,`code`),wN(68,`dfSize`),bd(),wN(69,` to `),$s(70,`code`),wN(71,`sm`),bd(),wN(72,`, `),$s(73,`code`),wN(74,`md`),bd(),wN(75,`, or `),$s(76,`code`),wN(77,`lg`),bd(),wN(78,`; when
omitted, the input inherits the size of its input group or form field and otherwise defaults to `),$s(79,`code`),wN(80,`md`),bd(),wN(81,`.`),bd(),Nv(82,`df-demo-input-states-wrapped`,2)(83,`df-portal-common-title`,0),$s(84,`div`,1),wN(85,`Combine the input with a label, hints, and validation messages using `),$s(86,`code`),wN(87,`df-form-field`),bd(),wN(88,`. See the
`),$s(89,`a`,3),wN(90,`Form Field developer documentation`),bd(),wN(91,` for the recommended composition and validation
examples.`),bd(),Nv(92,`df-portal-common-title`,0),$s(93,`div`,1),wN(94,`Use `),$s(95,`code`),wN(96,`df-input-group`),bd(),wN(97,` to combine one `),$s(98,`code`),wN(99,`dfInput`),bd(),wN(100,` with text, icons, buttons, dropdowns, or a clear action. Use
`),$s(101,`code`),wN(102,`dfAddonStart`),bd(),wN(103,` or `),$s(104,`code`),wN(105,`dfAddonEnd`),bd(),wN(106,` for addons outside the input container, and `),$s(107,`code`),wN(108,`df-addon-text`),bd(),wN(109,` for separately bordered
text prefixes and suffixes. Place inline icons and `),$s(110,`code`),wN(111,`df-input-clear`),bd(),wN(112,` directly alongside `),$s(113,`code`),wN(114,`dfInput`),bd(),wN(115,`, without addon
directives or a text-addon wrapper.`),bd(),Nv(116,`df-demo-input-group-wrapped`,2),$s(117,`div`,1)(118,`code`),wN(119,`df-input-clear`),bd(),wN(120,` clears the input and returns focus to it. The clear button is only displayed when the input has a value,
and it inherits the disabled, readonly, and size states of the input group.`),bd(),Nv(121,`df-portal-common-title`,0),$s(122,`div`,1),wN(123,`Use the Multiline control for text that can span several lines. Apply `),$s(124,`code`),wN(125,`dfTextArea`),bd(),wN(126,` to a native `),$s(127,`code`),wN(128,`<textarea>`),bd(),wN(129,`; it supports
the same value binding, form integrations, states, and sizes as `),$s(130,`code`),wN(131,`dfInput`),bd(),wN(132,`.`),bd(),$s(133,`df-md-alert`,4)(134,`div`,1),wN(135,`Multiline is not supported inside `),$s(136,`code`),wN(137,`df-input-group`),bd(),wN(138,`.`),bd()(),Nv(139,`df-demo-input-multiline-wrapped`,2)),t&2&&(Sv(`title`,a.f1),ib(24),Sv(`layout`,a.f6),ib(34),Sv(`title`,a.f2),ib(24),Sv(`layout`,a.f6),ib(),Sv(`title`,a.f3),ib(9),Sv(`title`,a.f4),ib(24),Sv(`layout`,a.f6),ib(5),Sv(`title`,a.f5),ib(12),Sv(`type`,a.f7),ib(6),Sv(`layout`,a.f6))},dependencies:[r,V,B,Lt,O,P$1,U],encapsulation:2})}};export{j as default};