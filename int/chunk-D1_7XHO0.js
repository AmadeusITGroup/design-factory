import{d as se,l as ne$1,p as x,r as b,s as m}from"./chunk-DX4bsYhK.js";import"./chunk-BHvv0pw_.js";import{n as j$1,t as L}from"./chunk-D__95ORY.js";import"./chunk-CTVLccmi.js";import"./chunk-4kJm5gJJ.js";import"./chunk-D9UfYcs2.js";import{Ai as en,Cs as lS,Da as Md,Lo as _d,Pa as Nv,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zn as M$1,Zo as dS,ac as xv,ga as JS,ha as JN,ho as WS,ji as er,ms as ib,rs as fv,tc as wN,to as Sv,ys as k$}from"./main-GH3QNLNJ.js";import"./chunk-BmX2OQyj.js";var w=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-placeholder-deprecated-card`]],decls:24,vars:0,consts:[[1,`placeholders-card-grid`],[`dfCardMedia`,``,`ngSrc`,`assets/img/components/card.webp`,`width`,`329`,`height`,`180`,`alt`,`Card image cap`],[`dfButton`,``],[`aria-hidden`,`true`,1,`placeholder-glow`],[1,`placeholder`,`col-6`],[1,`placeholder`,`col-7`],[1,`placeholder`,`col-4`],[1,`placeholder`,`col-8`],[`dfButton`,``,`disabled`,``,1,`placeholder`,`col-3`]],template:function(e,n){e&1&&($s(0,`div`,0)(1,`df-card`),Nv(2,`img`,1),$s(3,`df-card-header`)(4,`h3`),wN(5,`Card title`),bd()(),$s(6,`df-card-body`)(7,`p`),wN(8,`Some quick example text to build on the card title and make up the bulk of the card's content.`),bd()(),$s(9,`df-card-actions`)(10,`button`,2),wN(11,`More`),bd()()(),$s(12,`df-card`,3),Nv(13,`img`,1),$s(14,`df-card-header`)(15,`h3`),Nv(16,`span`,4),bd()(),$s(17,`df-card-body`)(18,`p`),Nv(19,`span`,5)(20,`span`,6)(21,`span`,7),bd()(),$s(22,`df-card-actions`),Nv(23,`button`,8),bd()()())},dependencies:[er,M$1,x,se,m,b,ne$1],styles:[`.placeholders-card-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,min(100%,22rem));justify-content:center;gap:var(--%NS%df-spacing-6)}`]})}};function G(t,o){t&1&&Nv(0,`df-demo-placeholder-deprecated-card`)}function J(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function K(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var P=class t{constructor(){this.title=k$(`Card example`);this.layout=k$(`default`);this.files=[{name:`placeholder-card.html`,code:`<div class="placeholders-card-grid">
  <df-card>
    <img dfCardMedia ngSrc="assets/img/components/card.webp" width="329" height="180" alt="Card image cap" />
    <df-card-header>
      <h3>Card title</h3>
    </df-card-header>
    <df-card-body>
      <p>Some quick example text to build on the card title and make up the bulk of the card's content.</p>
    </df-card-body>
    <df-card-actions>
      <button dfButton>More</button>
    </df-card-actions>
  </df-card>

  <df-card aria-hidden="true" class="placeholder-glow">
    <img dfCardMedia ngSrc="assets/img/components/card.webp" width="329" height="180" alt="Card image cap" />
    <df-card-header>
      <h3><span class="placeholder col-6"></span></h3>
    </df-card-header>
    <df-card-body>
      <p>
        <span class="placeholder col-7"></span>
        <span class="placeholder col-4"></span>
        <span class="placeholder col-8"></span>
      </p>
    </df-card-body>
    <df-card-actions>
      <button dfButton class="placeholder col-3" disabled></button>
    </df-card-actions>
  </df-card>
</div>
`},{name:`placeholder-card.ts`,code:`import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { DfButton } from '@design-factory/angular/button';
import { DfCard, DfCardActions, DfCardBody, DfCardHeader, DfCardMedia } from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-placeholder-deprecated-card',
  templateUrl: './placeholder-card.html',
  styles: \`
    .placeholders-card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 22rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  \`,
  imports: [NgOptimizedImage, DfButton, DfCard, DfCardActions, DfCardBody, DfCardHeader, DfCardMedia]
})
export class DfdPlaceholderDeprecatedCard {}
`}];this.mainImport={name:`DfdPlaceholderDeprecatedCard`,path:`placeholder-card`,tag:`df-demo-placeholder-deprecated-card`};this.componentName=`Placeholder`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-placeholder-deprecated-card-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,G,1,0,`ng-template`,null,0,JN),lS(2,J,2,4,`df-portal-common-demo-compact`,1)(3,K,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[w,j$1,L,en],encapsulation:2})}};var M=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-placeholder-deprecated-width`]],decls:4,vars:0,consts:[[1,`placeholder`,`col-6`],[1,`placeholder`,`w-75`]],template:function(e,n){e&1&&(_d(0,`div`),xv(1,`span`,0),Md(),_d(2,`div`),xv(3,`span`,1),Md())},encapsulation:2})}};function Q(t,o){t&1&&Nv(0,`df-demo-placeholder-deprecated-width`)}function V(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function X(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var E=class t{constructor(){this.title=k$(`Width`);this.layout=k$(`default`);this.files=[{name:`placeholder-width.html`,code:`<div>
  <span class="placeholder col-6"></span>
</div>
<div>
  <span class="placeholder w-75"></span>
</div>
`},{name:`placeholder-width.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-placeholder-deprecated-width',
  templateUrl: './placeholder-width.html'
})
export class DfdPlaceholderDeprecatedWidth {}
`}];this.mainImport={name:`DfdPlaceholderDeprecatedWidth`,path:`placeholder-width`,tag:`df-demo-placeholder-deprecated-width`};this.componentName=`Placeholder`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-placeholder-deprecated-width-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,Q,1,0,`ng-template`,null,0,JN),lS(2,V,2,4,`df-portal-common-demo-compact`,1)(3,X,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[M,j$1,L,en],encapsulation:2})}};var S=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-placeholder-deprecated-color`]],decls:7,vars:0,consts:[[1,`placeholder`,`col-12`],[1,`placeholder`,`col-12`,`bg-primary`],[1,`placeholder`,`col-12`,`bg-neutral`],[1,`placeholder`,`col-12`,`bg-success`],[1,`placeholder`,`col-12`,`bg-danger`],[1,`placeholder`,`col-12`,`bg-warning`],[1,`placeholder`,`col-12`,`bg-info`]],template:function(e,n){e&1&&xv(0,`span`,0)(1,`span`,1)(2,`span`,2)(3,`span`,3)(4,`span`,4)(5,`span`,5)(6,`span`,6)},encapsulation:2})}};function Y(t,o){t&1&&Nv(0,`df-demo-placeholder-deprecated-color`)}function Z(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function $(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var O=class t{constructor(){this.title=k$(`Color`);this.layout=k$(`default`);this.files=[{name:`placeholder-color.html`,code:`<span class="placeholder col-12"></span>

<span class="placeholder col-12 bg-primary"></span>
<span class="placeholder col-12 bg-neutral"></span>
<span class="placeholder col-12 bg-success"></span>
<span class="placeholder col-12 bg-danger"></span>
<span class="placeholder col-12 bg-warning"></span>
<span class="placeholder col-12 bg-info"></span>
`},{name:`placeholder-color.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-placeholder-deprecated-color',
  templateUrl: './placeholder-color.html'
})
export class DfdPlaceholderDeprecatedColor {}
`}];this.mainImport={name:`DfdPlaceholderDeprecatedColor`,path:`placeholder-color`,tag:`df-demo-placeholder-deprecated-color`};this.componentName=`Placeholder`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-placeholder-deprecated-color-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,Y,1,0,`ng-template`,null,0,JN),lS(2,Z,2,4,`df-portal-common-demo-compact`,1)(3,$,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[S,j$1,L,en],encapsulation:2})}};var z=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-placeholder-deprecated-sizing`]],decls:4,vars:0,consts:[[1,`placeholder`,`col-12`,`placeholder-xs`],[1,`placeholder`,`col-12`,`placeholder-sm`],[1,`placeholder`,`col-12`],[1,`placeholder`,`col-12`,`placeholder-lg`]],template:function(e,n){e&1&&xv(0,`span`,0)(1,`span`,1)(2,`span`,2)(3,`span`,3)},encapsulation:2})}};function ee(t,o){t&1&&Nv(0,`df-demo-placeholder-deprecated-sizing`)}function te(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function oe(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var k=class t{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`placeholder-sizing.html`,code:`<span class="placeholder col-12 placeholder-xs"></span>
<span class="placeholder col-12 placeholder-sm"></span>
<span class="placeholder col-12"></span>
<span class="placeholder col-12 placeholder-lg"></span>
`},{name:`placeholder-sizing.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-placeholder-deprecated-sizing',
  templateUrl: './placeholder-sizing.html'
})
export class DfdPlaceholderDeprecatedSizes {}
`}];this.mainImport={name:`DfdPlaceholderDeprecatedSizes`,path:`placeholder-sizing`,tag:`df-demo-placeholder-deprecated-sizing`};this.componentName=`Placeholder`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-placeholder-deprecated-sizing-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,ee,1,0,`ng-template`,null,0,JN),lS(2,te,2,4,`df-portal-common-demo-compact`,1)(3,oe,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[z,j$1,L,en],encapsulation:2})}};var A=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-placeholder-deprecated-animation`]],decls:4,vars:0,consts:[[1,`placeholder-glow`],[1,`placeholder`,`col-12`],[1,`placeholder-wave`]],template:function(e,n){e&1&&(_d(0,`p`,0),xv(1,`span`,1),Md(),_d(2,`p`,2),xv(3,`span`,1),Md())},encapsulation:2})}};function ne(t,o){t&1&&Nv(0,`df-demo-placeholder-deprecated-animation`)}function ae(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function le(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var j=class t{constructor(){this.title=k$(`Animation`);this.layout=k$(`default`);this.files=[{name:`placeholder-animation.html`,code:`<p class="placeholder-glow">
  <span class="placeholder col-12"></span>
</p>

<p class="placeholder-wave">
  <span class="placeholder col-12"></span>
</p>
`},{name:`placeholder-animation.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-placeholder-deprecated-animation',
  templateUrl: './placeholder-animation.html'
})
export class DfdPlaceholderDeprecatedAnimation {}
`}];this.mainImport={name:`DfdPlaceholderDeprecatedAnimation`,path:`placeholder-animation`,tag:`df-demo-placeholder-deprecated-animation`};this.componentName=`Placeholder`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-placeholder-deprecated-animation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,ne,1,0,`ng-template`,null,0,JN),lS(2,ae,2,4,`df-portal-common-demo-compact`,1)(3,le,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[A,j$1,L,en],encapsulation:2})}};var F=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-placeholder-deprecated-examples`]],decls:5,vars:0,template:function(e,n){e&1&&Nv(0,`df-demo-placeholder-deprecated-card-wrapped`)(1,`df-demo-placeholder-deprecated-width-wrapped`)(2,`df-demo-placeholder-deprecated-color-wrapped`)(3,`df-demo-placeholder-deprecated-sizing-wrapped`)(4,`df-demo-placeholder-deprecated-animation-wrapped`)},dependencies:[P,E,O,k,j],encapsulation:2})}};export{F as default};