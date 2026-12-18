import{a as fe,c as me$1,d as se$1,f as ue,i as ce$1,l as ne$1,m as ye,n as Z$1,o as le$1,p as x,r as b,s as m,t as X$1,u as pe$1}from"./chunk-BistGZa2.js";import"./chunk-XKBCX3j1.js";import{n as j,t as L}from"./chunk-ByZEi2W2.js";import{t as P}from"./chunk-CDJBhZE0.js";import{t as r}from"./chunk-CW7T0nSm.js";import"./chunk-CoPErHRO.js";import"./chunk-CROnqnxf.js";import{t as I}from"./chunk-HOO3eTZS.js";import{A as M$1,Ai as en,Cs as lS,Fo as Zv,Io as _N,La as Od,N as g,Na as Np,Pa as Nv,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zn as M,Zo as dS,ec as wE,eo as Sp,fa as IE,ga as JS,gs as it,ha as JN,ho as WS,io as TS,ji as er,ms as ib,ro as TE,rs as fv,tc as wN,to as Sv,ys as k$}from"./main-2ZQIN4LY.js";import"./chunk-C5BkGr7J.js";var q=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-basic`]],decls:25,vars:0,consts:[[1,`card-demo-grid`],[`dfCardMedia`,``,`ngSrc`,`assets/img/components/card.webp`,`width`,`329`,`height`,`180`,`alt`,`Placeholder image`],[`dfCardMedia`,``,`withPadding`,``,`ngSrc`,`assets/img/components/card.webp`,`width`,`329`,`height`,`180`,`alt`,`Placeholder image`]],template:function(t,d){t&1&&($s(0,`div`,0)(1,`df-card`),Nv(2,`img`,1),$s(3,`df-card-header`)(4,`h3`),wN(5,`Santorini`),bd(),$s(6,`df-card-subtitle`),wN(7,`Cyclades, Greece`),bd()(),$s(8,`df-card-body`)(9,`p`),wN(10,` Whitewashed villages spill down the cliffs above a flooded volcanic caldera, with black-sand beaches below and some of the best sunsets in the Aegean. `),bd(),$s(11,`df-card-caption`),wN(12,`Best visited from April to October.`),bd()()(),$s(13,`df-card`),Nv(14,`img`,2),$s(15,`df-card-header`)(16,`h3`),wN(17,`Santorini`),bd(),$s(18,`df-card-subtitle`),wN(19,`Cyclades, Greece`),bd()(),$s(20,`df-card-body`)(21,`p`),wN(22,` Whitewashed villages spill down the cliffs above a flooded volcanic caldera, with black-sand beaches below and some of the best sunsets in the Aegean. `),bd(),$s(23,`df-card-caption`),wN(24,`Best visited from April to October.`),bd()()()())},dependencies:[er,x,m,fe,b,ne$1,ce$1],styles:[`.card-demo-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,min(100%,22rem));justify-content:center;gap:var(--%NS%df-spacing-6)}`]})}};function xe(o,m){o&1&&Nv(0,`df-demo-card-basic`)}function ve(o,m){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}function Se(o,m){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}var X=class o{constructor(){this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`card-basic.html`,code:`<div class="card-demo-grid">
  <df-card>
    <img dfCardMedia ngSrc="assets/img/components/card.webp" width="329" height="180" alt="Placeholder image" />
    <df-card-header>
      <h3>Santorini</h3>
      <df-card-subtitle>Cyclades, Greece</df-card-subtitle>
    </df-card-header>
    <df-card-body>
      <p>
        Whitewashed villages spill down the cliffs above a flooded volcanic caldera, with black-sand beaches below and
        some of the best sunsets in the Aegean.
      </p>
      <df-card-caption>Best visited from April to October.</df-card-caption>
    </df-card-body>
  </df-card>

  <df-card>
    <img
      dfCardMedia
      withPadding
      ngSrc="assets/img/components/card.webp"
      width="329"
      height="180"
      alt="Placeholder image"
    />
    <df-card-header>
      <h3>Santorini</h3>
      <df-card-subtitle>Cyclades, Greece</df-card-subtitle>
    </df-card-header>
    <df-card-body>
      <p>
        Whitewashed villages spill down the cliffs above a flooded volcanic caldera, with black-sand beaches below and
        some of the best sunsets in the Aegean.
      </p>
      <df-card-caption>Best visited from April to October.</df-card-caption>
    </df-card-body>
  </df-card>
</div>
`},{name:`card-basic.ts`,code:`import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import {
  DfCard,
  DfCardBody,
  DfCardCaption,
  DfCardHeader,
  DfCardMedia,
  DfCardSubtitle
} from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-card-basic',
  templateUrl: './card-basic.html',
  styles: \`
    .card-demo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 22rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  \`,
  imports: [NgOptimizedImage, DfCard, DfCardBody, DfCardCaption, DfCardHeader, DfCardMedia, DfCardSubtitle]
})
export class DfDemoCardBasic {}
`}];this.mainImport={name:`DfDemoCardBasic`,path:`card-basic`,tag:`df-demo-card-basic`};this.componentName=`Card`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,d){t&1&&(fv(0,xe,1,0,`ng-template`,null,0,JN),lS(2,ve,2,4,`df-portal-common-demo-compact`,1)(3,Se,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(d.layout()===`compact`?2:3))},dependencies:[q,j,L,en],encapsulation:2})}};var Z=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-actions`]],decls:35,vars:0,consts:[[1,`card-demo-grid`],[`dfCardMedia`,``,`ngSrc`,`assets/img/components/card.webp`,`width`,`329`,`height`,`180`,`alt`,`Placeholder image`],[`dfButton`,``],[`dfButton`,``,`appearance`,`outline`],[`href`,`https://en.wikipedia.org/wiki/Santorini`],[`href`,`https://en.wikipedia.org/wiki/Cyclades`]],template:function(t,d){t&1&&($s(0,`div`,0)(1,`df-card`),Nv(2,`img`,1),$s(3,`df-card-header`)(4,`h3`),wN(5,`Santorini`),bd(),$s(6,`df-card-subtitle`),wN(7,`Cyclades, Greece`),bd()(),$s(8,`df-card-body`)(9,`p`),wN(10,` Whitewashed villages spill down the cliffs above a flooded volcanic caldera, with black-sand beaches below and some of the best sunsets in the Aegean. `),bd(),$s(11,`df-card-caption`),wN(12,`Best visited from April to October.`),bd()(),$s(13,`df-card-actions`)(14,`button`,2),wN(15,`Book a trip`),bd(),$s(16,`button`,3),wN(17,`Save for later`),bd()()(),$s(18,`df-card`),Nv(19,`img`,1),$s(20,`df-card-header`)(21,`h3`),wN(22,`Santorini`),bd(),$s(23,`df-card-subtitle`),wN(24,`Cyclades, Greece`),bd()(),$s(25,`df-card-body`)(26,`p`),wN(27,` Whitewashed villages spill down the cliffs above a flooded volcanic caldera, with black-sand beaches below and some of the best sunsets in the Aegean. `),bd(),$s(28,`df-card-caption`),wN(29,`Best visited from April to October.`),bd()(),$s(30,`df-card-actions`)(31,`a`,4),wN(32,`About Santorini`),bd(),$s(33,`a`,5),wN(34,`About the Cyclades`),bd()()()())},dependencies:[er,M,x,se$1,m,fe,b,ne$1,ce$1],styles:[`.card-demo-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,min(100%,22rem));justify-content:center;gap:var(--%NS%df-spacing-6)}`]})}};function ke(o,m){o&1&&Nv(0,`df-demo-card-actions`)}function we(o,m){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}function _e(o,m){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}var $=class o{constructor(){this.title=k$(`Call to action`);this.layout=k$(`default`);this.files=[{name:`card-actions.html`,code:`<div class="card-demo-grid">
  <df-card>
    <img dfCardMedia ngSrc="assets/img/components/card.webp" width="329" height="180" alt="Placeholder image" />
    <df-card-header>
      <h3>Santorini</h3>
      <df-card-subtitle>Cyclades, Greece</df-card-subtitle>
    </df-card-header>
    <df-card-body>
      <p>
        Whitewashed villages spill down the cliffs above a flooded volcanic caldera, with black-sand beaches below and
        some of the best sunsets in the Aegean.
      </p>
      <df-card-caption>Best visited from April to October.</df-card-caption>
    </df-card-body>
    <df-card-actions>
      <button dfButton>Book a trip</button>
      <button dfButton appearance="outline">Save for later</button>
    </df-card-actions>
  </df-card>

  <df-card>
    <img dfCardMedia ngSrc="assets/img/components/card.webp" width="329" height="180" alt="Placeholder image" />
    <df-card-header>
      <h3>Santorini</h3>
      <df-card-subtitle>Cyclades, Greece</df-card-subtitle>
    </df-card-header>
    <df-card-body>
      <p>
        Whitewashed villages spill down the cliffs above a flooded volcanic caldera, with black-sand beaches below and
        some of the best sunsets in the Aegean.
      </p>
      <df-card-caption>Best visited from April to October.</df-card-caption>
    </df-card-body>
    <df-card-actions>
      <a href="https://en.wikipedia.org/wiki/Santorini">About Santorini</a>
      <a href="https://en.wikipedia.org/wiki/Cyclades">About the Cyclades</a>
    </df-card-actions>
  </df-card>
</div>
`},{name:`card-actions.ts`,code:`import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfCard,
  DfCardActions,
  DfCardBody,
  DfCardCaption,
  DfCardHeader,
  DfCardMedia,
  DfCardSubtitle
} from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-card-actions',
  templateUrl: './card-actions.html',
  styles: \`
    .card-demo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 22rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  \`,
  imports: [
    NgOptimizedImage,
    DfButton,
    DfCard,
    DfCardActions,
    DfCardBody,
    DfCardCaption,
    DfCardHeader,
    DfCardMedia,
    DfCardSubtitle
  ]
})
export class DfDemoCardActions {}
`}];this.mainImport={name:`DfDemoCardActions`,path:`card-actions`,tag:`df-demo-card-actions`};this.componentName=`Card`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-actions-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,d){t&1&&(fv(0,ke,1,0,`ng-template`,null,0,JN),lS(2,we,2,4,`df-portal-common-demo-compact`,1)(3,_e,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(d.layout()===`compact`?2:3))},dependencies:[Z,j,L,en],encapsulation:2})}};var ee=class o{constructor(){this.clicks=it(0)}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-button`]],decls:31,vars:1,consts:[[1,`card-demo-grid`],[1,`h6`],[`dfCardButton`,``,`aria-label`,`View the Santorini trip`,3,`click`],[`dfCardLink`,``,`href`,`https://en.wikipedia.org/wiki/Santorini`,`aria-label`,`Read about Santorini`],[`aria-live`,`polite`,1,`mt-5`,`mb-0`]],template:function(t,d){t&1&&($s(0,`div`,0)(1,`div`)(2,`h3`,1),wN(3,`Button card`),bd(),$s(4,`button`,2),Zv(`click`,function(){return d.clicks.update(g=>g+1)}),$s(5,`df-card-header`)(6,`h3`),wN(7,`Santorini`),bd(),$s(8,`df-card-subtitle`),wN(9,`Cyclades, Greece`),bd()(),$s(10,`df-card-body`)(11,`p`),wN(12,` Whitewashed villages spill down the cliffs above a flooded volcanic caldera, with black-sand beaches below and some of the best sunsets in the Aegean. `),bd(),$s(13,`df-card-caption`),wN(14,`Best visited from April to October.`),bd()()()(),$s(15,`div`)(16,`h3`,1),wN(17,`Link card`),bd(),$s(18,`a`,3)(19,`df-card-header`)(20,`h3`),wN(21,`Santorini`),bd(),$s(22,`df-card-subtitle`),wN(23,`Cyclades, Greece`),bd()(),$s(24,`df-card-body`)(25,`p`),wN(26,` Whitewashed villages spill down the cliffs above a flooded volcanic caldera, with black-sand beaches below and some of the best sunsets in the Aegean. `),bd(),$s(27,`df-card-caption`),wN(28,`Opens the Santorini travel guide.`),bd()()()()(),$s(29,`p`,4),wN(30),bd()),t&2&&(ib(30),Od(`Card clicks: `,d.clicks()))},dependencies:[m,le$1,fe,b,ue,ce$1],styles:[`.card-demo-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,min(100%,22rem));justify-content:center;gap:var(--%NS%df-spacing-6)}`]})}};function Te(o,m){o&1&&Nv(0,`df-demo-card-button`)}function Ee(o,m){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}function Ne(o,m){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}var te=class o{constructor(){this.title=k$(`Card Button`);this.layout=k$(`default`);this.files=[{name:`card-button.html`,code:`<div class="card-demo-grid">
  <div>
    <h3 class="h6">Button card</h3>
    <button dfCardButton aria-label="View the Santorini trip" (click)="clicks.update((count) => count + 1)">
      <df-card-header>
        <h3>Santorini</h3>
        <df-card-subtitle>Cyclades, Greece</df-card-subtitle>
      </df-card-header>
      <df-card-body>
        <p>
          Whitewashed villages spill down the cliffs above a flooded volcanic caldera, with black-sand beaches below and
          some of the best sunsets in the Aegean.
        </p>
        <df-card-caption>Best visited from April to October.</df-card-caption>
      </df-card-body>
    </button>
  </div>

  <div>
    <h3 class="h6">Link card</h3>
    <a dfCardLink href="https://en.wikipedia.org/wiki/Santorini" aria-label="Read about Santorini">
      <df-card-header>
        <h3>Santorini</h3>
        <df-card-subtitle>Cyclades, Greece</df-card-subtitle>
      </df-card-header>
      <df-card-body>
        <p>
          Whitewashed villages spill down the cliffs above a flooded volcanic caldera, with black-sand beaches below and
          some of the best sunsets in the Aegean.
        </p>
        <df-card-caption>Opens the Santorini travel guide.</df-card-caption>
      </df-card-body>
    </a>
  </div>
</div>

<p class="mt-5 mb-0" aria-live="polite">Card clicks: {{ clicks() }}</p>
`},{name:`card-button.ts`,code:`import { Component, signal } from '@angular/core';
import {
  DfCardBody,
  DfCardButton,
  DfCardCaption,
  DfCardHeader,
  DfCardLink,
  DfCardSubtitle
} from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-card-button',
  templateUrl: './card-button.html',
  styles: \`
    .card-demo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 22rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  \`,
  imports: [DfCardBody, DfCardButton, DfCardCaption, DfCardHeader, DfCardLink, DfCardSubtitle]
})
export class DfDemoCardButton {
  readonly clicks = signal(0);
}
`}];this.mainImport={name:`DfDemoCardButton`,path:`card-button`,tag:`df-demo-card-button`};this.componentName=`Card`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-button-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,d){t&1&&(fv(0,Te,1,0,`ng-template`,null,0,JN),lS(2,Ee,2,4,`df-portal-common-demo-compact`,1)(3,Ne,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(d.layout()===`compact`?2:3))},dependencies:[ee,j,L,en],encapsulation:2})}};var ne=class o{constructor(){this.showIndicators=it(!0);this.insurance=it(!0);this.lounge=it(!1)}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-checkbox`]],decls:34,vars:7,consts:[[`indicatorToggle`,``],[3,`hideCheckboxButton`],[1,`card-demo-grid`],[3,`checkedChange`,`checked`],[1,`mt-5`,`d-flex`,`align-items-center`,`gap-3`],[3,`for`],[`aria-live`,`polite`,1,`mt-5`,`mb-0`]],template:function(t,d){if(t&1){let N=TS();$s(0,`df-form-field`)(1,`df-label`),wN(2,`Choose your travel extras`),bd(),$s(3,`df-card-checkbox-group`,1)(4,`div`,2)(5,`df-card-checkbox`,3),wE(`checkedChange`,function(y){return Sp(N),_N(d.insurance,y)||(d.insurance=y),Np(y)}),$s(6,`df-card-header`)(7,`h3`),wN(8,`Travel insurance`),bd(),$s(9,`df-card-subtitle`),wN(10,`Cover for the unexpected`),bd()(),$s(11,`df-card-body`)(12,`p`),wN(13,`Protection for cancellations, delays and medical costs throughout your trip.`),bd(),$s(14,`df-card-caption`),wN(15,`Covers the whole journey.`),bd()()(),$s(16,`df-card-checkbox`,3),wE(`checkedChange`,function(y){return Sp(N),_N(d.lounge,y)||(d.lounge=y),Np(y)}),$s(17,`df-card-header`)(18,`h3`),wN(19,`Airport lounge`),bd(),$s(20,`df-card-subtitle`),wN(21,`Relax before you fly`),bd()(),$s(22,`df-card-body`)(23,`p`),wN(24,`Quiet seating, snacks and fast wifi while you wait for your departure.`),bd(),$s(25,`df-card-caption`),wN(26,`Access on the outbound flight.`),bd()()()()()(),$s(27,`div`,4)(28,`df-label`,5),wN(29,`Show checkbox indicators`),bd(),$s(30,`df-toggle`,3,0),wE(`checkedChange`,function(y){return Sp(N),_N(d.showIndicators,y)||(d.showIndicators=y),Np(y)}),bd()(),$s(32,`p`,6),wN(33),bd()}if(t&2){let N=JS(31);ib(3),Sv(`hideCheckboxButton`,!d.showIndicators()),ib(2),TE(`checked`,d.insurance),ib(11),TE(`checked`,d.lounge),ib(12),Sv(`for`,N),ib(2),TE(`checked`,d.showIndicators),ib(3),IE(`Insurance: `,d.insurance(),`; Lounge: `,d.lounge())}},dependencies:[m,fe,me$1,X$1,b,ce$1,I,g,M$1],styles:[`.card-demo-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,min(100%,22rem));justify-content:center;gap:var(--%NS%df-spacing-6)}`]})}};function Ie(o,m){o&1&&Nv(0,`df-demo-card-checkbox`)}function Be(o,m){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}function Me(o,m){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}var ae=class o{constructor(){this.title=k$(`Checkbox Cards`);this.layout=k$(`default`);this.files=[{name:`card-checkbox.html`,code:`<df-form-field>
  <df-label>Choose your travel extras</df-label>
  <df-card-checkbox-group [hideCheckboxButton]="!showIndicators()">
    <div class="card-demo-grid">
      <df-card-checkbox [(checked)]="insurance">
        <df-card-header>
          <h3>Travel insurance</h3>
          <df-card-subtitle>Cover for the unexpected</df-card-subtitle>
        </df-card-header>
        <df-card-body>
          <p>Protection for cancellations, delays and medical costs throughout your trip.</p>
          <df-card-caption>Covers the whole journey.</df-card-caption>
        </df-card-body>
      </df-card-checkbox>

      <df-card-checkbox [(checked)]="lounge">
        <df-card-header>
          <h3>Airport lounge</h3>
          <df-card-subtitle>Relax before you fly</df-card-subtitle>
        </df-card-header>
        <df-card-body>
          <p>Quiet seating, snacks and fast wifi while you wait for your departure.</p>
          <df-card-caption>Access on the outbound flight.</df-card-caption>
        </df-card-body>
      </df-card-checkbox>
    </div>
  </df-card-checkbox-group>
</df-form-field>

<div class="mt-5 d-flex align-items-center gap-3">
  <df-label [for]="indicatorToggle">Show checkbox indicators</df-label>
  <df-toggle #indicatorToggle [(checked)]="showIndicators" />
</div>

<p class="mt-5 mb-0" aria-live="polite">Insurance: {{ insurance() }}; Lounge: {{ lounge() }}</p>
`},{name:`card-checkbox.ts`,code:`import { Component, signal } from '@angular/core';
import {
  DfCardBody,
  DfCardCaption,
  DfCardCheckbox,
  DfCardCheckboxGroup,
  DfCardHeader,
  DfCardSubtitle
} from '@design-factory/angular/card';
import { DfToggle } from '@design-factory/angular/toggle';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-card-checkbox',
  templateUrl: './card-checkbox.html',
  styles: \`
    .card-demo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 22rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  \`,
  imports: [
    DfCardBody,
    DfCardCaption,
    DfCardCheckbox,
    DfCardCheckboxGroup,
    DfCardHeader,
    DfCardSubtitle,
    DfToggle,
    DfFormField,
    DfLabel
  ]
})
export class DfDemoCardCheckbox {
  readonly showIndicators = signal(true);
  readonly insurance = signal(true);
  readonly lounge = signal(false);
}
`}];this.mainImport={name:`DfDemoCardCheckbox`,path:`card-checkbox`,tag:`df-demo-card-checkbox`};this.componentName=`Card`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-checkbox-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,d){t&1&&(fv(0,Ie,1,0,`ng-template`,null,0,JN),lS(2,Be,2,4,`df-portal-common-demo-compact`,1)(3,Me,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(d.layout()===`compact`?2:3))},dependencies:[ne,j,L,en],encapsulation:2})}};var oe=class o{constructor(){this.showIndicators=it(!0);this.selectedCabin=it(`economy`)}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-radio`]],decls:34,vars:5,consts:[[`indicatorToggle`,``],[3,`valueChange`,`value`,`hideRadioButton`],[1,`card-demo-grid`],[`value`,`economy`],[`value`,`business`],[1,`mt-5`,`d-flex`,`align-items-center`,`gap-3`],[3,`for`],[3,`checkedChange`,`checked`],[`aria-live`,`polite`,1,`mt-5`,`mb-0`]],template:function(t,d){if(t&1){let N=TS();$s(0,`df-form-field`)(1,`df-label`),wN(2,`Choose your cabin`),bd(),$s(3,`df-card-radio-group`,1),wE(`valueChange`,function(y){return Sp(N),_N(d.selectedCabin,y)||(d.selectedCabin=y),Np(y)}),$s(4,`div`,2)(5,`df-card-radio`,3)(6,`df-card-header`)(7,`h3`),wN(8,`Economy`),bd(),$s(9,`df-card-subtitle`),wN(10,`Everyday value`),bd()(),$s(11,`df-card-body`)(12,`p`),wN(13,`A comfortable seat, a cabin bag and an in-flight meal on longer routes.`),bd(),$s(14,`df-card-caption`),wN(15,`Cabin bag included.`),bd()()(),$s(16,`df-card-radio`,4)(17,`df-card-header`)(18,`h3`),wN(19,`Business`),bd(),$s(20,`df-card-subtitle`),wN(21,`Room to rest and work`),bd()(),$s(22,`df-card-body`)(23,`p`),wN(24,`A lie-flat seat, priority boarding and a checked bag for the journey.`),bd(),$s(25,`df-card-caption`),wN(26,`Lounge access included.`),bd()()()()()(),$s(27,`div`,5)(28,`df-label`,6),wN(29,`Show radio indicators`),bd(),$s(30,`df-toggle`,7,0),wE(`checkedChange`,function(y){return Sp(N),_N(d.showIndicators,y)||(d.showIndicators=y),Np(y)}),bd()(),$s(32,`p`,8),wN(33),bd()}if(t&2){let N=JS(31);ib(3),TE(`value`,d.selectedCabin),Sv(`hideRadioButton`,!d.showIndicators()),ib(25),Sv(`for`,N),ib(2),TE(`checked`,d.showIndicators),ib(3),Od(`Selected cabin: `,d.selectedCabin())}},dependencies:[m,fe,b,ye,Z$1,ce$1,I,g,M$1],styles:[`.card-demo-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,min(100%,22rem));justify-content:center;gap:var(--%NS%df-spacing-6)}`]})}};function Ae(o,m){o&1&&Nv(0,`df-demo-card-radio`)}function Ge(o,m){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}function Oe(o,m){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}var de=class o{constructor(){this.title=k$(`Radio Cards`);this.layout=k$(`default`);this.files=[{name:`card-radio.html`,code:`<df-form-field>
  <df-label>Choose your cabin</df-label>
  <df-card-radio-group [(value)]="selectedCabin" [hideRadioButton]="!showIndicators()">
    <div class="card-demo-grid">
      <df-card-radio value="economy">
        <df-card-header>
          <h3>Economy</h3>
          <df-card-subtitle>Everyday value</df-card-subtitle>
        </df-card-header>
        <df-card-body>
          <p>A comfortable seat, a cabin bag and an in-flight meal on longer routes.</p>
          <df-card-caption>Cabin bag included.</df-card-caption>
        </df-card-body>
      </df-card-radio>

      <df-card-radio value="business">
        <df-card-header>
          <h3>Business</h3>
          <df-card-subtitle>Room to rest and work</df-card-subtitle>
        </df-card-header>
        <df-card-body>
          <p>A lie-flat seat, priority boarding and a checked bag for the journey.</p>
          <df-card-caption>Lounge access included.</df-card-caption>
        </df-card-body>
      </df-card-radio>
    </div>
  </df-card-radio-group>
</df-form-field>

<div class="mt-5 d-flex align-items-center gap-3">
  <df-label [for]="indicatorToggle">Show radio indicators</df-label>
  <df-toggle #indicatorToggle [(checked)]="showIndicators" />
</div>

<p class="mt-5 mb-0" aria-live="polite">Selected cabin: {{ selectedCabin() }}</p>
`},{name:`card-radio.ts`,code:`import { Component, signal } from '@angular/core';
import {
  DfCardBody,
  DfCardCaption,
  DfCardHeader,
  DfCardRadio,
  DfCardRadioGroup,
  DfCardSubtitle
} from '@design-factory/angular/card';
import { DfToggle } from '@design-factory/angular/toggle';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-card-radio',
  templateUrl: './card-radio.html',
  styles: \`
    .card-demo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 22rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  \`,
  imports: [
    DfCardBody,
    DfCardCaption,
    DfCardHeader,
    DfCardRadio,
    DfCardRadioGroup,
    DfCardSubtitle,
    DfToggle,
    DfFormField,
    DfLabel
  ]
})
export class DfDemoCardRadio {
  readonly showIndicators = signal(true);
  readonly selectedCabin = signal('economy');
}
`}];this.mainImport={name:`DfDemoCardRadio`,path:`card-radio`,tag:`df-demo-card-radio`};this.componentName=`Card`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-radio-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,d){t&1&&(fv(0,Ae,1,0,`ng-template`,null,0,JN),lS(2,Ge,2,4,`df-portal-common-demo-compact`,1)(3,Oe,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(d.layout()===`compact`?2:3))},dependencies:[oe,j,L,en],encapsulation:2})}};var re=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-group`]],decls:37,vars:0,consts:[[`dfCardMedia`,``,`ngSrc`,`assets/img/components/card.webp`,`width`,`329`,`height`,`180`,`alt`,`Placeholder image`]],template:function(t,d){t&1&&($s(0,`df-card-group`)(1,`df-card`),Nv(2,`img`,0),$s(3,`df-card-header`)(4,`h3`),wN(5,`Santorini`),bd(),$s(6,`df-card-subtitle`),wN(7,`Cyclades, Greece`),bd()(),$s(8,`df-card-body`)(9,`p`),wN(10,`Whitewashed villages, a flooded caldera and famous Aegean sunsets.`),bd(),$s(11,`df-card-caption`),wN(12,`Best from April to October.`),bd()()(),$s(13,`df-card`),Nv(14,`img`,0),$s(15,`df-card-header`)(16,`h3`),wN(17,`Kyoto`),bd(),$s(18,`df-card-subtitle`),wN(19,`Kansai, Japan`),bd()(),$s(20,`df-card-body`)(21,`p`),wN(22,`Temples, tea houses and bamboo groves across Japan's old imperial capital.`),bd(),$s(23,`df-card-caption`),wN(24,`Best in spring and autumn.`),bd()()(),$s(25,`df-card`),Nv(26,`img`,0),$s(27,`df-card-header`)(28,`h3`),wN(29,`Reykjavík`),bd(),$s(30,`df-card-subtitle`),wN(31,`Capital Region, Iceland`),bd()(),$s(32,`df-card-body`)(33,`p`),wN(34,`A base for geysers, waterfalls and the northern lights on the edge of the Arctic.`),bd(),$s(35,`df-card-caption`),wN(36,`Best from September to March for auroras.`),bd()()()())},dependencies:[er,x,m,fe,pe$1,b,ne$1,ce$1],encapsulation:2})}};function Re(o,m){o&1&&Nv(0,`df-demo-card-group`)}function Pe(o,m){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}function Le(o,m){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}var ie=class o{constructor(){this.title=k$(`Card Group`);this.layout=k$(`default`);this.files=[{name:`card-group.html`,code:`<df-card-group>
  <df-card>
    <img dfCardMedia ngSrc="assets/img/components/card.webp" width="329" height="180" alt="Placeholder image" />
    <df-card-header>
      <h3>Santorini</h3>
      <df-card-subtitle>Cyclades, Greece</df-card-subtitle>
    </df-card-header>
    <df-card-body>
      <p>Whitewashed villages, a flooded caldera and famous Aegean sunsets.</p>
      <df-card-caption>Best from April to October.</df-card-caption>
    </df-card-body>
  </df-card>

  <df-card>
    <img dfCardMedia ngSrc="assets/img/components/card.webp" width="329" height="180" alt="Placeholder image" />
    <df-card-header>
      <h3>Kyoto</h3>
      <df-card-subtitle>Kansai, Japan</df-card-subtitle>
    </df-card-header>
    <df-card-body>
      <p>Temples, tea houses and bamboo groves across Japan's old imperial capital.</p>
      <df-card-caption>Best in spring and autumn.</df-card-caption>
    </df-card-body>
  </df-card>

  <df-card>
    <img dfCardMedia ngSrc="assets/img/components/card.webp" width="329" height="180" alt="Placeholder image" />
    <df-card-header>
      <h3>Reykjav\xEDk</h3>
      <df-card-subtitle>Capital Region, Iceland</df-card-subtitle>
    </df-card-header>
    <df-card-body>
      <p>A base for geysers, waterfalls and the northern lights on the edge of the Arctic.</p>
      <df-card-caption>Best from September to March for auroras.</df-card-caption>
    </df-card-body>
  </df-card>
</df-card-group>
`},{name:`card-group.ts`,code:`import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import {
  DfCard,
  DfCardBody,
  DfCardCaption,
  DfCardGroup,
  DfCardHeader,
  DfCardMedia,
  DfCardSubtitle
} from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-card-group',
  templateUrl: './card-group.html',
  imports: [NgOptimizedImage, DfCard, DfCardBody, DfCardCaption, DfCardGroup, DfCardHeader, DfCardMedia, DfCardSubtitle]
})
export class DfDemoCardGroup {}
`}];this.mainImport={name:`DfDemoCardGroup`,path:`card-group`,tag:`df-demo-card-group`};this.componentName=`Card`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-group-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,d){t&1&&(fv(0,Re,1,0,`ng-template`,null,0,JN),lS(2,Pe,2,4,`df-portal-common-demo-compact`,1)(3,Le,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(d.layout()===`compact`?2:3))},dependencies:[re,j,L,en],encapsulation:2})}};var me=class o{constructor(){this.insurance=it(!0);this.lounge=it(!1);this.transfer=it(!1)}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-group-checkbox`]],decls:20,vars:3,consts:[[3,`checkedChange`,`checked`]],template:function(t,d){t&1&&($s(0,`df-card-checkbox-group`)(1,`df-card-group`)(2,`df-card-checkbox`,0),wE(`checkedChange`,function(g){return _N(d.insurance,g)||(d.insurance=g),g}),$s(3,`df-card-header`),wN(4,`Travel insurance`),bd(),$s(5,`df-card-body`)(6,`df-card-caption`),wN(7,`Cover for cancellations, delays and medical costs.`),bd()()(),$s(8,`df-card-checkbox`,0),wE(`checkedChange`,function(g){return _N(d.lounge,g)||(d.lounge=g),g}),$s(9,`df-card-header`),wN(10,`Airport lounge`),bd(),$s(11,`df-card-body`)(12,`df-card-caption`),wN(13,`Quiet seating and snacks before you fly.`),bd()()(),$s(14,`df-card-checkbox`,0),wE(`checkedChange`,function(g){return _N(d.transfer,g)||(d.transfer=g),g}),$s(15,`df-card-header`),wN(16,`Airport transfer`),bd(),$s(17,`df-card-body`)(18,`df-card-caption`),wN(19,`A private ride between the airport and your hotel.`),bd()()()()()),t&2&&(ib(2),TE(`checked`,d.insurance),ib(6),TE(`checked`,d.lounge),ib(6),TE(`checked`,d.transfer))},dependencies:[m,fe,me$1,X$1,pe$1,b],encapsulation:2})}};function We(o,m){o&1&&Nv(0,`df-demo-card-group-checkbox`)}function je(o,m){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}function Fe(o,m){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}var ce=class o{constructor(){this.title=k$(`Card Group Checkbox`);this.layout=k$(`default`);this.files=[{name:`card-group-checkbox.html`,code:`<df-card-checkbox-group>
  <df-card-group>
    <df-card-checkbox [(checked)]="insurance">
      <df-card-header>Travel insurance</df-card-header>
      <df-card-body>
        <df-card-caption>Cover for cancellations, delays and medical costs.</df-card-caption>
      </df-card-body>
    </df-card-checkbox>
    <df-card-checkbox [(checked)]="lounge">
      <df-card-header>Airport lounge</df-card-header>
      <df-card-body>
        <df-card-caption>Quiet seating and snacks before you fly.</df-card-caption>
      </df-card-body>
    </df-card-checkbox>
    <df-card-checkbox [(checked)]="transfer">
      <df-card-header>Airport transfer</df-card-header>
      <df-card-body>
        <df-card-caption>A private ride between the airport and your hotel.</df-card-caption>
      </df-card-body>
    </df-card-checkbox>
  </df-card-group>
</df-card-checkbox-group>
`},{name:`card-group-checkbox.ts`,code:`import { Component, signal } from '@angular/core';
import {
  DfCardBody,
  DfCardCaption,
  DfCardCheckbox,
  DfCardCheckboxGroup,
  DfCardGroup,
  DfCardHeader
} from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-card-group-checkbox',
  templateUrl: './card-group-checkbox.html',
  imports: [DfCardBody, DfCardCaption, DfCardCheckbox, DfCardCheckboxGroup, DfCardGroup, DfCardHeader]
})
export class DfDemoCardGroupCheckbox {
  readonly insurance = signal(true);
  readonly lounge = signal(false);
  readonly transfer = signal(false);
}
`}];this.mainImport={name:`DfDemoCardGroupCheckbox`,path:`card-group-checkbox`,tag:`df-demo-card-group-checkbox`};this.componentName=`Card`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-group-checkbox-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,d){t&1&&(fv(0,We,1,0,`ng-template`,null,0,JN),lS(2,je,2,4,`df-portal-common-demo-compact`,1)(3,Fe,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(d.layout()===`compact`?2:3))},dependencies:[me,j,L,en],encapsulation:2})}};var le=class o{constructor(){this.selectedCabin=it(`economy`)}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-group-radio`]],decls:20,vars:1,consts:[[3,`valueChange`,`value`],[`value`,`economy`],[`value`,`premium`],[`value`,`business`]],template:function(t,d){t&1&&($s(0,`df-card-radio-group`,0),wE(`valueChange`,function(g){return _N(d.selectedCabin,g)||(d.selectedCabin=g),g}),$s(1,`df-card-group`)(2,`df-card-radio`,1)(3,`df-card-header`),wN(4,`Economy`),bd(),$s(5,`df-card-body`)(6,`df-card-caption`),wN(7,`A comfortable seat and a cabin bag.`),bd()()(),$s(8,`df-card-radio`,2)(9,`df-card-header`),wN(10,`Premium`),bd(),$s(11,`df-card-body`)(12,`df-card-caption`),wN(13,`More legroom and an extra checked bag.`),bd()()(),$s(14,`df-card-radio`,3)(15,`df-card-header`),wN(16,`Business`),bd(),$s(17,`df-card-body`)(18,`df-card-caption`),wN(19,`A lie-flat seat and lounge access.`),bd()()()()()),t&2&&TE(`value`,d.selectedCabin)},dependencies:[m,fe,pe$1,b,ye,Z$1],encapsulation:2})}};function He(o,m){o&1&&Nv(0,`df-demo-card-group-radio`)}function Ve(o,m){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}function Ue(o,m){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),d=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,d)}}var pe=class o{constructor(){this.title=k$(`Card Group Radio`);this.layout=k$(`default`);this.files=[{name:`card-group-radio.html`,code:`<df-card-radio-group [(value)]="selectedCabin">
  <df-card-group>
    <df-card-radio value="economy">
      <df-card-header>Economy</df-card-header>
      <df-card-body>
        <df-card-caption>A comfortable seat and a cabin bag.</df-card-caption>
      </df-card-body>
    </df-card-radio>
    <df-card-radio value="premium">
      <df-card-header>Premium</df-card-header>
      <df-card-body>
        <df-card-caption>More legroom and an extra checked bag.</df-card-caption>
      </df-card-body>
    </df-card-radio>
    <df-card-radio value="business">
      <df-card-header>Business</df-card-header>
      <df-card-body>
        <df-card-caption>A lie-flat seat and lounge access.</df-card-caption>
      </df-card-body>
    </df-card-radio>
  </df-card-group>
</df-card-radio-group>
`},{name:`card-group-radio.ts`,code:`import { Component, signal } from '@angular/core';
import {
  DfCardBody,
  DfCardCaption,
  DfCardGroup,
  DfCardHeader,
  DfCardRadio,
  DfCardRadioGroup
} from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-card-group-radio',
  templateUrl: './card-group-radio.html',
  imports: [DfCardBody, DfCardCaption, DfCardGroup, DfCardHeader, DfCardRadio, DfCardRadioGroup]
})
export class DfDemoCardGroupRadio {
  readonly selectedCabin = signal('economy');
}
`}];this.mainImport={name:`DfDemoCardGroupRadio`,path:`card-group-radio`,tag:`df-demo-card-group-radio`};this.componentName=`Card`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-card-group-radio-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,d){t&1&&(fv(0,He,1,0,`ng-template`,null,0,JN),lS(2,Ve,2,4,`df-portal-common-demo-compact`,1)(3,Ue,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(d.layout()===`compact`?2:3))},dependencies:[le,j,L,en],encapsulation:2})}};var se=class o{constructor(){this.f1=`Basic usage`;this.f2=`Call to action`;this.f3=`Cards as buttons and links`;this.f4=`Cards as checkboxes and radio buttons`;this.f5=`Card group`;this.f6=`compact`;this.f7=`warning`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`md-route-components-card-developer`]],decls:119,vars:14,consts:[[3,`title`],[1,`mb-5`],[3,`layout`],[3,`type`]],template:function(t,d){t&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`You can have a basic card starting with `),$s(3,`code`),wN(4,`<df-card>`),bd(),wN(5,` as the container. Inside you can put an image with `),$s(6,`code`),wN(7,`dfCardMedia`),bd(),wN(8,`,
a `),$s(9,`code`),wN(10,`<df-card-header>`),bd(),wN(11,` for the title and its `),$s(12,`code`),wN(13,`<df-card-subtitle>`),bd(),wN(14,`, a `),$s(15,`code`),wN(16,`<df-card-body>`),bd(),wN(17,` for the main content, and a
`),$s(18,`code`),wN(19,`<df-card-caption>`),bd(),wN(20,` for supporting text.`),bd(),$s(21,`div`,1),wN(22,`The image can be flush with the card edges or padded with `),$s(23,`code`),wN(24,`withPadding`),bd(),wN(25,`, which insets it by the card spacing and
rounds its corners.`),bd(),Nv(26,`df-demo-card-basic-wrapped`,2)(27,`df-portal-common-title`,0),$s(28,`div`,1),wN(29,`For separate actions, put buttons or links in `),$s(30,`code`),wN(31,`<df-card-actions>`),bd(),wN(32,` after `),$s(33,`code`),wN(34,`<df-card-body>`),bd(),wN(35,`.`),bd(),Nv(36,`df-demo-card-actions-wrapped`,2)(37,`df-portal-common-title`,0),$s(38,`div`,1),wN(39,`Use `),$s(40,`code`),wN(41,`<button dfCardButton>`),bd(),wN(42,` when the whole card triggers an action, or `),$s(43,`code`),wN(44,`<a dfCardLink>`),bd(),wN(45,` when it navigates somewhere. Each one's
content names it unless you set `),$s(46,`code`),wN(47,`aria-label`),bd(),wN(48,` or `),$s(49,`code`),wN(50,`aria-labelledby`),bd(),wN(51,`.`),bd(),$s(52,`df-md-alert`,3),wN(53,`Do not put interactive elements (buttons, links, inputs...) inside a button or link card.`),bd(),Nv(54,`df-demo-card-button-wrapped`,2)(55,`df-portal-common-title`,0),$s(56,`div`,1),wN(57,`For independent selections, put `),$s(58,`code`),wN(59,`<df-card-checkbox>`),bd(),wN(60,` cards in a `),$s(61,`code`),wN(62,`<df-card-checkbox-group>`),bd(),wN(63,` and bind `),$s(64,`code`),wN(65,`[(checked)]`),bd(),wN(66,`
on each card. The group's `),$s(67,`code`),wN(68,`hideCheckboxButton`),bd(),wN(69,` input hides all checkbox indicators.`),bd(),Nv(70,`df-demo-card-checkbox-wrapped`,2),$s(71,`div`,1),wN(72,`For a single selection, put `),$s(73,`code`),wN(74,`<df-card-radio>`),bd(),wN(75,` cards in a `),$s(76,`code`),wN(77,`<df-card-radio-group>`),bd(),wN(78,`. Bind `),$s(79,`code`),wN(80,`[(value)]`),bd(),wN(81,` on the group and
give each card a distinct `),$s(82,`code`),wN(83,`value`),bd(),wN(84,`. The group's `),$s(85,`code`),wN(86,`hideRadioButton`),bd(),wN(87,` input hides all radio indicators.`),bd(),Nv(88,`df-demo-card-radio-wrapped`,2)(89,`df-portal-common-title`,0),$s(90,`div`,1)(91,`code`),wN(92,`<df-card-group>`),bd(),wN(93,` joins plain `),$s(94,`code`),wN(95,`<df-card>`),bd(),wN(96,` components side by side. Put the cards directly inside the group.
Below the `),$s(97,`code`),wN(98,`sm`),bd(),wN(99,` breakpoint, they stack with gaps between them and keep their individual rounded corners.`),bd(),Nv(100,`df-demo-card-group-wrapped`,2),$s(101,`div`,1),wN(102,`You can put `),$s(103,`code`),wN(104,`<df-card-checkbox>`),bd(),wN(105,` cards in a `),$s(106,`code`),wN(107,`<df-card-checkbox-group>`),bd(),wN(108,`.`),bd(),Nv(109,`df-demo-card-group-checkbox-wrapped`,2),$s(110,`div`,1),wN(111,`Use `),$s(112,`code`),wN(113,`<df-card-radio>`),bd(),wN(114,` cards in a `),$s(115,`code`),wN(116,`<df-card-radio-group>`),bd(),wN(117,` for a single selection.`),bd(),Nv(118,`df-demo-card-group-radio-wrapped`,2)),t&2&&(Sv(`title`,d.f1),ib(26),Sv(`layout`,d.f6),ib(),Sv(`title`,d.f2),ib(9),Sv(`layout`,d.f6),ib(),Sv(`title`,d.f3),ib(15),Sv(`type`,d.f7),ib(2),Sv(`layout`,d.f6),ib(),Sv(`title`,d.f4),ib(15),Sv(`layout`,d.f6),ib(18),Sv(`layout`,d.f6),ib(),Sv(`title`,d.f5),ib(11),Sv(`layout`,d.f6),ib(9),Sv(`layout`,d.f6),ib(9),Sv(`layout`,d.f6))},dependencies:[r,X,$,P,te,ae,de,ie,ce,pe],encapsulation:2})}};export{se as default};