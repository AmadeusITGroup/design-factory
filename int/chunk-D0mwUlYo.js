import{n as j,t as L$1}from"./chunk-BODXFXG6.js";import{t as P$1}from"./chunk-BwJ247_I.js";import{t as r}from"./chunk-CQHrLq16.js";import{a as fe$1,o as me$1,t as Ye}from"./chunk-B06irzvg.js";import"./chunk-sIz7dQsg.js";import"./chunk-DNyeoRB4.js";import"./chunk-Bhxf_zFb.js";import"./chunk-CWXu9lN4.js";import{Ai as en,C as b,Cr as Ut,Cs as lS,D as re$1,E as oe,Fo as Zv,Go as cE,Io as _N,La as Od,O as te,Oa as Mv,Pa as Nv,Qi as EE,Ra as Ov,S as X,T as ne,Ui as $s,Us as sM,Wo as bd,Xn as I,Zo as dS,ec as wE,ga as JS,gs as it,ha as JN,ho as WS,ms as ib,pi as Lt,ro as TE,rs as fv,tc as wN,to as Sv,w as ie,x as W,ys as k$}from"./main-WIK64QJT.js";var _=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-input-basic`]],decls:4,vars:0,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`300px`],[`dfInput`,``,`aria-label`,`Name`,`placeholder`,`Name`],[`dfInput`,``,`type`,`email`,`aria-label`,`Email`,`placeholder`,`john.doe@email.com`],[`dfInput`,``,`type`,`password`,`aria-label`,`Password`,`placeholder`,`Password`]],template:function(t,a){t&1&&($s(0,`div`,0),Nv(1,`input`,1)(2,`input`,2)(3,`input`,3),bd())},dependencies:[W],encapsulation:2})}};function re(o,l){o&1&&Nv(0,`df-demo-input-basic`)}function me(o,l){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function de(o,l){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var N=class o{constructor(){this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`input-basic.ts`,code:`import { Component } from '@angular/core';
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
`}];this.mainImport={name:`DfDemoInputBasic`,path:`input-basic`,tag:`df-demo-input-basic`};this.componentName=`Input`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-input-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,re,1,0,`ng-template`,null,0,JN),lS(2,me,2,4,`df-portal-common-demo-compact`,1)(3,de,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[_,j,L$1,en],encapsulation:2})}};var A=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-input-states`]],decls:4,vars:0,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`300px`],[`dfInput`,``,`dfSize`,`sm`,`aria-label`,`Small input`,`placeholder`,`Small`],[`dfInput`,``,`aria-label`,`Readonly input`,`value`,`Readonly`,`readonly`,``],[`dfInput`,``,`dfSize`,`lg`,`aria-label`,`Disabled input`,`value`,`Disabled`,`disabled`,``]],template:function(t,a){t&1&&($s(0,`div`,0),Nv(1,`input`,1)(2,`input`,2)(3,`input`,3),bd())},dependencies:[W],encapsulation:2})}};function pe(o,l){o&1&&Nv(0,`df-demo-input-states`)}function se(o,l){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function ce(o,l){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var z=class o{constructor(){this.title=k$(`States and Sizes`);this.layout=k$(`default`);this.files=[{name:`input-states.ts`,code:`import { Component } from '@angular/core';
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
`}];this.mainImport={name:`DfDemoInputStates`,path:`input-states`,tag:`df-demo-input-states`};this.componentName=`Input`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-input-states-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,pe,1,0,`ng-template`,null,0,JN),lS(2,se,2,4,`df-portal-common-demo-compact`,1)(3,ce,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[A,j,L$1,en],encapsulation:2})}};var le=[{name:`Austria`,code:`+43`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#C8102E"/><rect y="1" width="4.5" height="1" fill="#FFF"/><rect y="2" width="4.5" height="1" fill="#C8102E"/></svg>`},{name:`Belgium`,code:`+32`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#000"/><rect x="1" width="1" height="2" fill="#FDDA24"/><rect x="2" width="1" height="2" fill="#EF3340"/></svg>`},{name:`Bolivia`,code:`+591`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#D52B1E"/><rect y="1" width="4.5" height="1" fill="#F9E300"/><rect y="2" width="4.5" height="1" fill="#007934"/></svg>`},{name:`Bulgaria`,code:`+359`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#FFF"/><rect y="1" width="4.5" height="1" fill="#00966E"/><rect y="2" width="4.5" height="1" fill="#D62612"/></svg>`},{name:`Chad`,code:`+235`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#002664"/><rect x="1" width="1" height="2" fill="#FECB00"/><rect x="2" width="1" height="2" fill="#C60C30"/></svg>`},{name:`Côte d'Ivoire`,code:`+225`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#F77F00"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#009E60"/></svg>`},{name:`Denmark`,code:`+45`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12"><rect width="18" height="12" fill="#C8102E"/><path fill="#FFF" d="M5 0h2v12h-2zM0 5h18v2H0z"/></svg>`},{name:`Estonia`,code:`+372`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#0072CE"/><rect y="1" width="4.5" height="1" fill="#000"/><rect y="2" width="4.5" height="1" fill="#FFF"/></svg>`},{name:`Finland`,code:`+358`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12"><rect width="18" height="12" fill="#FFF"/><path fill="#002F6C" d="M5 0h2v12h-2zM0 5h18v2H0z"/></svg>`},{name:`France`,code:`+33`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#002654"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>`},{name:`Gabon`,code:`+241`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#009E60"/><rect y="1" width="4.5" height="1" fill="#FCD116"/><rect y="2" width="4.5" height="1" fill="#3A75C4"/></svg>`},{name:`Germany`,code:`+49`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#000"/><rect y="1" width="4.5" height="1" fill="#DD0000"/><rect y="2" width="4.5" height="1" fill="#FFCE00"/></svg>`},{name:`Guinea`,code:`+224`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#CE1126"/><rect x="1" width="1" height="2" fill="#FCD116"/><rect x="2" width="1" height="2" fill="#009460"/></svg>`},{name:`Hungary`,code:`+36`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#CD2A3E"/><rect y="1" width="4.5" height="1" fill="#FFF"/><rect y="2" width="4.5" height="1" fill="#436F4D"/></svg>`},{name:`Iceland`,code:`+354`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12"><rect width="18" height="12" fill="#02529C"/><path fill="#FFF" d="M4 0h4v12h-4zM0 4h18v4H0z"/><path fill="#DC1E35" d="M5 0h2v12h-2zM0 5h18v2H0z"/></svg>`},{name:`Indonesia`,code:`+62`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect y="0" width="3" height="1" fill="#CE1126"/><rect y="1" width="3" height="1" fill="#FFF"/></svg>`},{name:`Ireland`,code:`+353`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#169B62"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#FF883E"/></svg>`},{name:`Italy`,code:`+39`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#CE2B37"/></svg>`},{name:`Japan`,code:`+81`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect width="3" height="2" fill="#FFF"/><circle cx="1.5" cy="1" r=".6" fill="#BC002D"/></svg>`},{name:`Lithuania`,code:`+370`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#FDB913"/><rect y="1" width="4.5" height="1" fill="#006A44"/><rect y="2" width="4.5" height="1" fill="#C1272D"/></svg>`},{name:`Luxembourg`,code:`+352`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#EF3340"/><rect y="1" width="4.5" height="1" fill="#FFF"/><rect y="2" width="4.5" height="1" fill="#00A3E0"/></svg>`},{name:`Mali`,code:`+223`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#14B53A"/><rect x="1" width="1" height="2" fill="#FCD116"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>`},{name:`Monaco`,code:`+377`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect y="0" width="3" height="1" fill="#CE1126"/><rect y="1" width="3" height="1" fill="#FFF"/></svg>`},{name:`Netherlands`,code:`+31`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#AE1C28"/><rect y="1" width="4.5" height="1" fill="#FFF"/><rect y="2" width="4.5" height="1" fill="#21468B"/></svg>`},{name:`Nigeria`,code:`+234`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#008751"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#008751"/></svg>`},{name:`Norway`,code:`+47`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12"><rect width="18" height="12" fill="#BA0C2F"/><path fill="#FFF" d="M4 0h4v12h-4zM0 4h18v4H0z"/><path fill="#00205B" d="M5 0h2v12h-2zM0 5h18v2H0z"/></svg>`},{name:`Peru`,code:`+51`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#D91023"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#D91023"/></svg>`},{name:`Poland`,code:`+48`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect y="0" width="3" height="1" fill="#FFF"/><rect y="1" width="3" height="1" fill="#DC143C"/></svg>`},{name:`Romania`,code:`+40`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#002B7F"/><rect x="1" width="1" height="2" fill="#FCD116"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>`},{name:`Sierra Leone`,code:`+232`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#1EB53A"/><rect y="1" width="4.5" height="1" fill="#FFF"/><rect y="2" width="4.5" height="1" fill="#0072C6"/></svg>`},{name:`Spain`,code:`+34`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 4"><rect y="0" width="6" height="1" fill="#AA151B"/><rect y="1" width="6" height="1" fill="#F1BF00"/><rect y="2" width="6" height="1" fill="#F1BF00"/><rect y="3" width="6" height="1" fill="#AA151B"/></svg>`},{name:`Sweden`,code:`+46`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12"><rect width="18" height="12" fill="#006AA7"/><path fill="#FECC00" d="M5 0h2v12h-2zM0 5h18v2H0z"/></svg>`},{name:`Switzerland`,code:`+41`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect width="3" height="2" fill="#D52B1E"/><path fill="#FFF" d="M1.35.4h.3v.45h.45v.3h-.45v.45h-.3v-.45H.9v-.3h.45z"/></svg>`},{name:`Ukraine`,code:`+380`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect y="0" width="3" height="1" fill="#0057B7"/><rect y="1" width="3" height="1" fill="#FFD700"/></svg>`},{name:`United Kingdom`,code:`+44`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30" preserveAspectRatio="none"><rect width="60" height="30" fill="#012169"/><path stroke="#FFF" stroke-width="6" d="M0 0l60 30M60 0L0 30"/><path stroke="#C8102E" stroke-width="2" d="M0 0l60 30M60 0L0 30"/><path stroke="#FFF" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#C8102E" stroke-width="6" d="M30 0v30M0 15h60"/></svg>`},{name:`United States`,code:`+1`,flag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19.5 13"><rect width="19.5" height="13" fill="#FFF"/><path fill="#B31942" d="M0 0h19.5v1H0zM0 2h19.5v1H0zM0 4h19.5v1H0zM0 6h19.5v1H0zM0 8h19.5v1H0zM0 10h19.5v1H0zM0 12h19.5v1H0z"/><rect width="7.8" height="7" fill="#0A3161"/></svg>`}];function he(o,l){if(o&1&&($s(0,`span`,13),Nv(1,`img`,14),$s(2,`bdi`),wN(3),bd()()),o&2){let t=l.$implicit;ib(),Sv(`src`,t.value.flag)(`alt`,t.value.name),ib(2),EE(t.value.code)}}function fe(o,l){if(o&1&&($s(0,`span`,13),Nv(1,`img`,15),$s(2,`span`),wN(3),$s(4,`bdi`),wN(5),bd()()()),o&2){let t=l.$implicit;ib(),Sv(`src`,t.value.flag),ib(2),Od(``,t.value.name,` `),ib(2),Od(`(`,t.value.code,`)`)}}var P=class o{constructor(){this.search=it(`London`);this.showPassword=it(!1);this.price=it(null);this.phone=it(``);this.countries=le.map(l=>({value:{name:l.name,code:l.code,flag:`data:image/svg+xml,${encodeURIComponent(l.flag)}`},label:`${l.name} (${l.code})`}));this.country=it(this.countries.find(({value:l})=>l.code===`+33`)?.value??null)}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-input-group`]],decls:20,vars:11,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`300px`],[1,`fal`,`fa-search`],[`dfInput`,``,`type`,`search`,`aria-label`,`Airport search`,`placeholder`,`City`,3,`valueChange`,`value`],[1,`fal`,`fa-lock`],[`dfInput`,``,`aria-label`,`Password`,`placeholder`,`Password`,`autocomplete`,`current-password`,3,`type`],[`dfIconButton`,``,`variant`,`neutral`,`appearance`,`text`,3,`click`],[`dfAddonStart`,``,`aria-hidden`,`true`],[`dfNumberInput`,``,`inputmode`,`numeric`,`aria-label`,`Price in euros`,`placeholder`,`0`,1,`text-end`,3,`valueChange`,`value`],[`dfAddonEnd`,``,`aria-hidden`,`true`],[`dfAddonStart`,``,`aria-label`,`Country code`,`popupWidth`,`content`,3,`valueChange`,`options`,`value`],[`dfSelectValue`,``],[`dfSelectOption`,``],[`dfInput`,``,`type`,`tel`,`aria-label`,`Telephone`,`placeholder`,`Phone number`,3,`valueChange`,`value`],[1,`d-flex`,`align-items-center`,`gap-3`],[1,`flag`,3,`src`,`alt`],[`alt`,``,1,`flag`,3,`src`]],template:function(t,a){t&1&&($s(0,`div`,0)(1,`df-input-group`),Nv(2,`df-icon`,1),$s(3,`input`,2),wE(`valueChange`,function(p){return _N(a.search,p)||(a.search=p),p}),bd(),Nv(4,`df-input-clear`),bd(),$s(5,`df-input-group`),Nv(6,`df-icon`,3)(7,`input`,4),$s(8,`button`,5),Zv(`click`,function(p){return p.stopPropagation(),a.showPassword.set(!a.showPassword())}),bd()(),$s(9,`df-input-group`)(10,`df-addon-text`,6),wN(11,`€`),bd(),$s(12,`input`,7),wE(`valueChange`,function(p){return _N(a.price,p)||(a.price=p),p}),bd(),$s(13,`df-addon-text`,8),wN(14,`.00`),bd()(),$s(15,`df-input-group`)(16,`df-select`,9),wE(`valueChange`,function(p){return _N(a.country,p)||(a.country=p),p}),fv(17,he,4,3,`ng-template`,10)(18,fe,6,3,`ng-template`,11),bd(),$s(19,`input`,12),wE(`valueChange`,function(p){return _N(a.phone,p)||(a.phone=p),p}),bd()()()),t&2&&(ib(3),TE(`value`,a.search),ib(4),Sv(`type`,a.showPassword()?`text`:`password`),ib(),cE(`fa-eye`,!a.showPassword())(`fa-eye-slash`,a.showPassword()),Mv(`aria-label`,a.showPassword()?`Hide password`:`Show password`),ib(4),TE(`value`,a.price),ib(4),Sv(`options`,a.countries),TE(`value`,a.country),ib(3),TE(`value`,a.phone))},dependencies:[te,ne,ie,Ut,I,W,re$1,b,X,Ye,fe$1,me$1],styles:[`.flag[_ngcontent-%COMP%]{width:1.5rem;height:1rem;outline:1px solid var(--%NS%df-color-inert-neutral-main-border);outline-offset:-1px}`]})}};function ge(o,l){o&1&&Nv(0,`df-demo-input-group`)}function ue(o,l){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function we(o,l){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var k=class o{constructor(){this.title=k$(`Input Group`);this.layout=k$(`default`);this.files=[{name:`input-group.html`,code:`<div class="d-flex flex-column gap-5" style="max-width: 300px">
  <df-input-group>
    <df-icon class="fal fa-search" />
    <input dfInput type="search" aria-label="Airport search" placeholder="City" [(value)]="search" />
    <df-input-clear />
  </df-input-group>

  <df-input-group>
    <df-icon class="fal fa-lock" />
    <input
      dfInput
      [type]="showPassword() ? 'text' : 'password'"
      aria-label="Password"
      placeholder="Password"
      autocomplete="current-password"
    />
    <button
      dfIconButton
      variant="neutral"
      appearance="text"
      [class.fa-eye]="!showPassword()"
      [class.fa-eye-slash]="showPassword()"
      [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
      (click)="$event.stopPropagation(); showPassword.set(!showPassword())"
    ></button>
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
    <df-select dfAddonStart aria-label="Country code" popupWidth="content" [options]="countries" [(value)]="country">
      <ng-template dfSelectValue let-option>
        <span class="d-flex align-items-center gap-3">
          <img class="flag" [src]="option.value.flag" [alt]="option.value.name" />
          <bdi>{{ option.value.code }}</bdi>
        </span>
      </ng-template>
      <ng-template dfSelectOption let-option>
        <span class="d-flex align-items-center gap-3">
          <img class="flag" [src]="option.value.flag" alt="" />
          <span
            >{{ option.value.name }} <bdi>({{ option.value.code }})</bdi></span
          >
        </span>
      </ng-template>
    </df-select>
    <input dfInput type="tel" aria-label="Telephone" placeholder="Phone number" [(value)]="phone" />
  </df-input-group>
</div>
`},{name:`input-group.ts`,code:`import { Component, signal } from '@angular/core';
import { COUNTRIES } from './option-countries';
import { DfIconButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import {
  DfAddonEnd,
  DfAddonStart,
  DfAddonText,
  DfInput,
  DfInputClear,
  DfInputGroup,
  DfNumberInput
} from '@design-factory/angular/input';
import { DfSelect, DfSelectOptionTemplate, DfSelectValueTemplate } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-input-group',
  templateUrl: './input-group.html',
  imports: [
    DfAddonEnd,
    DfAddonStart,
    DfAddonText,
    DfIcon,
    DfIconButton,
    DfInput,
    DfInputClear,
    DfInputGroup,
    DfNumberInput,
    DfSelect,
    DfSelectOptionTemplate,
    DfSelectValueTemplate
  ],
  styles: \`
    .flag {
      width: 1.5rem;
      height: 1rem;
      outline: 1px solid var(--df-color-inert-neutral-main-border);
      outline-offset: -1px;
    }
  \`
})
export class DfDemoInputGroup {
  readonly search = signal('London');
  readonly showPassword = signal(false);
  readonly price = signal<number | null>(null);
  readonly phone = signal('');

  readonly countries = COUNTRIES.map((country) => ({
    value: { name: country.name, code: country.code, flag: \`data:image/svg+xml,\${encodeURIComponent(country.flag)}\` },
    label: \`\${country.name} (\${country.code})\`
  }));
  readonly country = signal(this.countries.find(({ value }) => value.code === '+33')?.value ?? null);
}
`},{name:`option-countries.ts`,code:`/*
 * DEMO ONLY: DO NOT USE FLAGS LIKE THIS IN A REAL APPLICATION.
 *
 * These are rough, hand-simplified flag drawings inlined as SVG strings to keep the demo self-contained.
 * They are not accurate (no coats of arms, stars or exact proportions) and are not maintained.
 * In a real application, use a proper flag icon set instead.
 */
export const COUNTRIES = [
  {
    name: 'Austria',
    code: '+43',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#C8102E"/><rect y="1" width="4.5" height="1" fill="#FFF"/><rect y="2" width="4.5" height="1" fill="#C8102E"/></svg>'
  },
  {
    name: 'Belgium',
    code: '+32',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#000"/><rect x="1" width="1" height="2" fill="#FDDA24"/><rect x="2" width="1" height="2" fill="#EF3340"/></svg>'
  },
  {
    name: 'Bolivia',
    code: '+591',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#D52B1E"/><rect y="1" width="4.5" height="1" fill="#F9E300"/><rect y="2" width="4.5" height="1" fill="#007934"/></svg>'
  },
  {
    name: 'Bulgaria',
    code: '+359',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#FFF"/><rect y="1" width="4.5" height="1" fill="#00966E"/><rect y="2" width="4.5" height="1" fill="#D62612"/></svg>'
  },
  {
    name: 'Chad',
    code: '+235',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#002664"/><rect x="1" width="1" height="2" fill="#FECB00"/><rect x="2" width="1" height="2" fill="#C60C30"/></svg>'
  },
  {
    name: "C\xF4te d'Ivoire",
    code: '+225',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#F77F00"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#009E60"/></svg>'
  },
  {
    name: 'Denmark',
    code: '+45',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12"><rect width="18" height="12" fill="#C8102E"/><path fill="#FFF" d="M5 0h2v12h-2zM0 5h18v2H0z"/></svg>'
  },
  {
    name: 'Estonia',
    code: '+372',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#0072CE"/><rect y="1" width="4.5" height="1" fill="#000"/><rect y="2" width="4.5" height="1" fill="#FFF"/></svg>'
  },
  {
    name: 'Finland',
    code: '+358',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12"><rect width="18" height="12" fill="#FFF"/><path fill="#002F6C" d="M5 0h2v12h-2zM0 5h18v2H0z"/></svg>'
  },
  {
    name: 'France',
    code: '+33',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#002654"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>'
  },
  {
    name: 'Gabon',
    code: '+241',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#009E60"/><rect y="1" width="4.5" height="1" fill="#FCD116"/><rect y="2" width="4.5" height="1" fill="#3A75C4"/></svg>'
  },
  {
    name: 'Germany',
    code: '+49',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#000"/><rect y="1" width="4.5" height="1" fill="#DD0000"/><rect y="2" width="4.5" height="1" fill="#FFCE00"/></svg>'
  },
  {
    name: 'Guinea',
    code: '+224',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#CE1126"/><rect x="1" width="1" height="2" fill="#FCD116"/><rect x="2" width="1" height="2" fill="#009460"/></svg>'
  },
  {
    name: 'Hungary',
    code: '+36',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#CD2A3E"/><rect y="1" width="4.5" height="1" fill="#FFF"/><rect y="2" width="4.5" height="1" fill="#436F4D"/></svg>'
  },
  {
    name: 'Iceland',
    code: '+354',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12"><rect width="18" height="12" fill="#02529C"/><path fill="#FFF" d="M4 0h4v12h-4zM0 4h18v4H0z"/><path fill="#DC1E35" d="M5 0h2v12h-2zM0 5h18v2H0z"/></svg>'
  },
  {
    name: 'Indonesia',
    code: '+62',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect y="0" width="3" height="1" fill="#CE1126"/><rect y="1" width="3" height="1" fill="#FFF"/></svg>'
  },
  {
    name: 'Ireland',
    code: '+353',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#169B62"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#FF883E"/></svg>'
  },
  {
    name: 'Italy',
    code: '+39',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#CE2B37"/></svg>'
  },
  {
    name: 'Japan',
    code: '+81',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect width="3" height="2" fill="#FFF"/><circle cx="1.5" cy="1" r=".6" fill="#BC002D"/></svg>'
  },
  {
    name: 'Lithuania',
    code: '+370',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#FDB913"/><rect y="1" width="4.5" height="1" fill="#006A44"/><rect y="2" width="4.5" height="1" fill="#C1272D"/></svg>'
  },
  {
    name: 'Luxembourg',
    code: '+352',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#EF3340"/><rect y="1" width="4.5" height="1" fill="#FFF"/><rect y="2" width="4.5" height="1" fill="#00A3E0"/></svg>'
  },
  {
    name: 'Mali',
    code: '+223',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#14B53A"/><rect x="1" width="1" height="2" fill="#FCD116"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>'
  },
  {
    name: 'Monaco',
    code: '+377',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect y="0" width="3" height="1" fill="#CE1126"/><rect y="1" width="3" height="1" fill="#FFF"/></svg>'
  },
  {
    name: 'Netherlands',
    code: '+31',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#AE1C28"/><rect y="1" width="4.5" height="1" fill="#FFF"/><rect y="2" width="4.5" height="1" fill="#21468B"/></svg>'
  },
  {
    name: 'Nigeria',
    code: '+234',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#008751"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#008751"/></svg>'
  },
  {
    name: 'Norway',
    code: '+47',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12"><rect width="18" height="12" fill="#BA0C2F"/><path fill="#FFF" d="M4 0h4v12h-4zM0 4h18v4H0z"/><path fill="#00205B" d="M5 0h2v12h-2zM0 5h18v2H0z"/></svg>'
  },
  {
    name: 'Peru',
    code: '+51',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#D91023"/><rect x="1" width="1" height="2" fill="#FFF"/><rect x="2" width="1" height="2" fill="#D91023"/></svg>'
  },
  {
    name: 'Poland',
    code: '+48',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect y="0" width="3" height="1" fill="#FFF"/><rect y="1" width="3" height="1" fill="#DC143C"/></svg>'
  },
  {
    name: 'Romania',
    code: '+40',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect x="0" width="1" height="2" fill="#002B7F"/><rect x="1" width="1" height="2" fill="#FCD116"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>'
  },
  {
    name: 'Sierra Leone',
    code: '+232',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4.5 3"><rect y="0" width="4.5" height="1" fill="#1EB53A"/><rect y="1" width="4.5" height="1" fill="#FFF"/><rect y="2" width="4.5" height="1" fill="#0072C6"/></svg>'
  },
  {
    name: 'Spain',
    code: '+34',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 4"><rect y="0" width="6" height="1" fill="#AA151B"/><rect y="1" width="6" height="1" fill="#F1BF00"/><rect y="2" width="6" height="1" fill="#F1BF00"/><rect y="3" width="6" height="1" fill="#AA151B"/></svg>'
  },
  {
    name: 'Sweden',
    code: '+46',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12"><rect width="18" height="12" fill="#006AA7"/><path fill="#FECC00" d="M5 0h2v12h-2zM0 5h18v2H0z"/></svg>'
  },
  {
    name: 'Switzerland',
    code: '+41',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect width="3" height="2" fill="#D52B1E"/><path fill="#FFF" d="M1.35.4h.3v.45h.45v.3h-.45v.45h-.3v-.45H.9v-.3h.45z"/></svg>'
  },
  {
    name: 'Ukraine',
    code: '+380',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect y="0" width="3" height="1" fill="#0057B7"/><rect y="1" width="3" height="1" fill="#FFD700"/></svg>'
  },
  {
    name: 'United Kingdom',
    code: '+44',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30" preserveAspectRatio="none"><rect width="60" height="30" fill="#012169"/><path stroke="#FFF" stroke-width="6" d="M0 0l60 30M60 0L0 30"/><path stroke="#C8102E" stroke-width="2" d="M0 0l60 30M60 0L0 30"/><path stroke="#FFF" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#C8102E" stroke-width="6" d="M30 0v30M0 15h60"/></svg>'
  },
  {
    name: 'United States',
    code: '+1',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19.5 13"><rect width="19.5" height="13" fill="#FFF"/><path fill="#B31942" d="M0 0h19.5v1H0zM0 2h19.5v1H0zM0 4h19.5v1H0zM0 6h19.5v1H0zM0 8h19.5v1H0zM0 10h19.5v1H0zM0 12h19.5v1H0z"/><rect width="7.8" height="7" fill="#0A3161"/></svg>'
  }
];
`}];this.mainImport={name:`DfDemoInputGroup`,path:`input-group`,tag:`df-demo-input-group`};this.componentName=`Input`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-input-group-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,ge,1,0,`ng-template`,null,0,JN),lS(2,ue,2,4,`df-portal-common-demo-compact`,1)(3,we,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[P,j,L$1,en],encapsulation:2})}};var H=class o{constructor(){this.preferences=it(`Window seat, vegetarian meal`)}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-input-multiline`]],decls:1,vars:1,consts:[[`dfTextArea`,``,`rows`,`4`,`aria-label`,`Travel preferences`,`placeholder`,`Add your preferences`,3,`valueChange`,`value`]],template:function(t,a){t&1&&($s(0,`textarea`,0),wE(`valueChange`,function(p){return _N(a.preferences,p)||(a.preferences=p),p}),bd()),t&2&&TE(`value`,a.preferences)},dependencies:[oe],encapsulation:2})}};function ve(o,l){o&1&&Nv(0,`df-demo-input-multiline`)}function ye(o,l){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function xe(o,l){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var L=class o{constructor(){this.title=k$(`Multiline`);this.layout=k$(`default`);this.files=[{name:`input-multiline.ts`,code:`import { Component, signal } from '@angular/core';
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
`}];this.mainImport={name:`DfDemoInputMultiline`,path:`input-multiline`,tag:`df-demo-input-multiline`};this.componentName=`Input`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-input-multiline-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,ve,1,0,`ng-template`,null,0,JN),lS(2,ye,2,4,`df-portal-common-demo-compact`,1)(3,xe,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[H,j,L$1,en],encapsulation:2})}};var G=class o{constructor(){this.f1=`Basic Usage`;this.f2=`States and Sizes`;this.f3=`Form Field`;this.f4=`Input Group`;this.f5=`Multiline`;this.f6=`compact`;this.f7=`warning`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`md-route-components-input-developer`]],decls:155,vars:10,consts:[[3,`title`],[1,`mb-5`],[3,`layout`],[`routerLink`,`/components/form-field/developer`],[3,`type`]],template:function(t,a){t&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Apply `),$s(3,`code`),wN(4,`dfInput`),bd(),wN(5,` to a native textual `),$s(6,`code`),wN(7,`<input>`),bd(),wN(8,`. Native input attributes such as `),$s(9,`code`),wN(10,`type`),bd(),wN(11,`, `),$s(12,`code`),wN(13,`placeholder`),bd(),wN(14,`, `),$s(15,`code`),wN(16,`autocomplete`),bd(),wN(17,`, `),$s(18,`code`),wN(19,`readonly`),bd(),wN(20,`,
and `),$s(21,`code`),wN(22,`disabled`),bd(),wN(23,` remain available.`),bd(),Nv(24,`df-demo-input-basic-wrapped`,2),$s(25,`div`,1),wN(26,`Use `),$s(27,`code`),wN(28,`[(value)]`),bd(),wN(29,` to bind the input value. `),$s(30,`code`),wN(31,`dfInput`),bd(),wN(32,` also supports Angular Signal Forms through `),$s(33,`code`),wN(34,`[formField]`),bd(),wN(35,`, reactive
forms through `),$s(36,`code`),wN(37,`[formControl]`),bd(),wN(38,` or `),$s(39,`code`),wN(40,`formControlName`),bd(),wN(41,`, and template-driven forms through `),$s(42,`code`),wN(43,`[(ngModel)]`),bd(),wN(44,`.`),bd(),$s(45,`div`,1)(46,`code`),wN(47,`dfInput`),bd(),wN(48,` binds to a `),$s(49,`code`),wN(50,`string`),bd(),wN(51,` value. Use `),$s(52,`code`),wN(53,`dfNumberInput`),bd(),wN(54,` instead for an input that should be binded to a `),$s(55,`code`),wN(56,`number`),bd(),wN(57,` value.`),bd(),Nv(58,`df-portal-common-title`,0),$s(59,`div`,1),wN(60,`Use the native `),$s(61,`code`),wN(62,`readonly`),bd(),wN(63,` and `),$s(64,`code`),wN(65,`disabled`),bd(),wN(66,` attributes for non-editable inputs. Set `),$s(67,`code`),wN(68,`dfSize`),bd(),wN(69,` to `),$s(70,`code`),wN(71,`sm`),bd(),wN(72,`, `),$s(73,`code`),wN(74,`md`),bd(),wN(75,`, or `),$s(76,`code`),wN(77,`lg`),bd(),wN(78,`; when
omitted, the input inherits the size of its input group or form field and otherwise defaults to `),$s(79,`code`),wN(80,`md`),bd(),wN(81,`.`),bd(),Nv(82,`df-demo-input-states-wrapped`,2)(83,`df-portal-common-title`,0),$s(84,`div`,1),wN(85,`Combine the input with a label, hints, and validation messages using `),$s(86,`code`),wN(87,`df-form-field`),bd(),wN(88,`. See the
`),$s(89,`a`,3),wN(90,`Form Field developer documentation`),bd(),wN(91,` for the recommended composition and validation
examples.`),bd(),Nv(92,`df-portal-common-title`,0),$s(93,`div`,1),wN(94,`Use `),$s(95,`code`),wN(96,`df-input-group`),bd(),wN(97,` to combine one `),$s(98,`code`),wN(99,`dfInput`),bd(),wN(100,` or `),$s(101,`code`),wN(102,`dfNumberInput`),bd(),wN(103,` with icons, actions, or addons.`),bd(),$s(104,`ul`),wN(105,`
`),$s(106,`li`),wN(107,`Place `),$s(108,`code`),wN(109,`df-icon`),bd(),wN(110,`, `),$s(111,`code`),wN(112,`df-input-clear`),bd(),wN(113,`, or a `),$s(114,`code`),wN(115,`dfIconButton`),bd(),wN(116,` directly beside the input for inline icons and actions such as
toggling password visibility.`),bd(),wN(117,`
`),$s(118,`li`),wN(119,`Use `),$s(120,`code`),wN(121,`dfAddonStart`),bd(),wN(122,` or `),$s(123,`code`),wN(124,`dfAddonEnd`),bd(),wN(125,` for addons outside the input container, and `),$s(126,`code`),wN(127,`df-addon-text`),bd(),wN(128,` for separately bordered
text prefixes and suffixes.`),bd(),wN(129,`
`),bd(),wN(130,`
`),Nv(131,`df-demo-input-group-wrapped`,2),$s(132,`div`,1)(133,`code`),wN(134,`df-input-clear`),bd(),wN(135,` clears the input and returns focus to it. The clear button is only displayed when the input has a value,
and it inherits the disabled, readonly, and size states of the input group.`),bd(),Nv(136,`df-portal-common-title`,0),$s(137,`div`,1),wN(138,`Use the Multiline control for text that can span several lines. Apply `),$s(139,`code`),wN(140,`dfTextArea`),bd(),wN(141,` to a native `),$s(142,`code`),wN(143,`<textarea>`),bd(),wN(144,`; it supports
the same value binding, form integrations, states, and sizes as `),$s(145,`code`),wN(146,`dfInput`),bd(),wN(147,`.`),bd(),$s(148,`df-md-alert`,4)(149,`div`,1),wN(150,`Multiline is not supported inside `),$s(151,`code`),wN(152,`df-input-group`),bd(),wN(153,`.`),bd()(),Nv(154,`df-demo-input-multiline-wrapped`,2)),t&2&&(Sv(`title`,a.f1),ib(24),Sv(`layout`,a.f6),ib(34),Sv(`title`,a.f2),ib(24),Sv(`layout`,a.f6),ib(),Sv(`title`,a.f3),ib(9),Sv(`title`,a.f4),ib(39),Sv(`layout`,a.f6),ib(5),Sv(`title`,a.f5),ib(12),Sv(`type`,a.f7),ib(6),Sv(`layout`,a.f6))},dependencies:[r,N,z,Lt,k,P$1,L],encapsulation:2})}};export{G as default};