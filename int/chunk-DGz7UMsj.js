import{p as x,r as b,s as m}from"./chunk-BistGZa2.js";import"./chunk-XKBCX3j1.js";import{n as j,t as L}from"./chunk-ByZEi2W2.js";import{t as r}from"./chunk-CW7T0nSm.js";import"./chunk-CoPErHRO.js";import"./chunk-CROnqnxf.js";import{t as I$1}from"./chunk-HOO3eTZS.js";import{A as M$1,Ai as en,Bo as aE,Cs as lS,Ds as me,Go as cE,Io as _N,Na as Np,Ns as pN,Pa as Nv,Ps as pS,Qi as EE,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zo as dS,ac as xv,ec as wE,eo as Sp,ga as JS,gs as it,ha as JN,ho as WS,ia as G$,io as TS,is as gS,ls as hS,ms as ib,ro as TE,rs as fv,tc as wN,to as Sv,vn as p,ys as k$,zs as q$}from"./main-2ZQIN4LY.js";import"./chunk-C5BkGr7J.js";function le(t,m){if(t&1&&xv(0,`span`,1),t&2){let e=WS(2);aE(`height`,e.height())}}function re(t,m){if(t&1&&hS(0,le,1,2,`span`,0,pS),t&2){let e=WS();gS(e.lines())}}var de=[`sm`,`md`,`lg`];var h=class t{constructor(){this.variant=k$(`text`);this.width=k$();this.height=k$();this.rows=k$(1,{transform:m=>Math.max(1,Math.floor(q$(m,1)))});this.animated=k$(!0,{transform:G$});this.size=me(()=>{let m=this.variant();if(m!==`form-field`&&m!==`button`)return;let e=this.height();return e&&de.includes(e)?e:void 0});this.lines=me(()=>Array.from({length:this.rows()},(m,e)=>e))}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-skeleton`]],hostAttrs:[`aria-hidden`,`true`,1,`df-skeleton`],hostVars:14,hostBindings:function(e,i){e&2&&(pN(`df-skeleton-`+i.variant()),aE(`width`,i.width())(`height`,i.variant()===`text`||i.size()?null:i.height()),cE(`df-skeleton-shape`,i.variant()!==`text`)(`df-skeleton-animated`,i.animated())(`df-skeleton-sm`,i.size()===`sm`)(`df-skeleton-lg`,i.size()===`lg`))},inputs:{variant:[1,`variant`],width:[1,`width`],height:[1,`height`],rows:[1,`rows`],animated:[1,`animated`]},decls:1,vars:1,consts:[[1,`df-skeleton-line`,`df-skeleton-shape`,3,`height`],[1,`df-skeleton-line`,`df-skeleton-shape`]],template:function(e,i){e&1&&lS(0,re,2,0),e&2&&dS(i.variant()===`text`?0:-1)},styles:[`.df-skeleton{display:block;cursor:wait}:where(.df-skeleton){width:100%}.df-skeleton-shape{background-color:var(--%NS%df-color-neutral-soft-default-background);border-radius:var(--%NS%df-borderRadius-main-small)}.df-skeleton-text{display:flex;flex-direction:column}.df-skeleton-text .df-skeleton-line{height:1em;margin-block:calc((1lh - 1em)/2)}.df-skeleton-text .df-skeleton-line:last-child:not(:first-child){width:75%}.df-skeleton-rectangle{height:5rem}.df-skeleton-circle{aspect-ratio:1;border-radius:50%}:where(.df-skeleton-circle){width:3rem}:is(.df-skeleton-form-field,.df-skeleton-button){height:2.25rem;border-radius:var(--%NS%df-borderRadius-main-medium)}:is(.df-skeleton-form-field,.df-skeleton-button).df-skeleton-sm{height:1.875rem;border-radius:var(--%NS%df-borderRadius-main-small)}:is(.df-skeleton-form-field,.df-skeleton-button).df-skeleton-lg{height:3rem;border-radius:var(--%NS%df-borderRadius-main-large)}:where(.df-skeleton-button){width:10ch}.df-skeleton-animated.df-skeleton-shape,.df-skeleton-animated .df-skeleton-shape{animation:df-skeleton-pulse 2s ease-in-out infinite}@media(prefers-reduced-motion:reduce){.df-skeleton-animated.df-skeleton-shape,.df-skeleton-animated .df-skeleton-shape{animation:none}}@keyframes df-skeleton-pulse{50%{opacity:.5}}
`],encapsulation:2})}};var T=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-skeleton-basic`]],decls:5,vars:0,consts:[[1,`col-sm-6`],[`width`,`12ch`],[`rows`,`3`]],template:function(e,i){e&1&&($s(0,`div`,0)(1,`h3`),Nv(2,`df-skeleton`,1),bd(),$s(3,`p`),Nv(4,`df-skeleton`,2),bd()())},dependencies:[h],encapsulation:2})}};function se(t,m){t&1&&Nv(0,`df-demo-skeleton-basic`)}function pe(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function fe(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var _=class t{constructor(){this.title=k$(`Basic usage`);this.layout=k$(`default`);this.files=[{name:`skeleton-basic.ts`,code:`import { Component } from '@angular/core';
import { DfSkeleton } from '@design-factory/angular/skeleton';

@Component({
  selector: 'df-demo-skeleton-basic',
  template: \`
    <div class="col-sm-6">
      <h3><df-skeleton width="12ch" /></h3>
      <p><df-skeleton rows="3" /></p>
    </div>
  \`,
  imports: [DfSkeleton]
})
export class DfDemoSkeletonBasic {}
`}];this.mainImport={name:`DfDemoSkeletonBasic`,path:`skeleton-basic`,tag:`df-demo-skeleton-basic`};this.componentName=`Skeleton`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-skeleton-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,se,1,0,`ng-template`,null,0,JN),lS(2,pe,2,4,`df-portal-common-demo-compact`,1)(3,fe,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[T,j,L,en],encapsulation:2})}};var N=class t{constructor(){this.animated=it(!0)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-skeleton-shapes`]],decls:24,vars:7,consts:[[`animationToggle`,``],[1,`d-flex`,`flex-column`,`gap-6`,2,`max-width`,`24rem`],[1,`mb-2`],[`variant`,`circle`,`width`,`4rem`,3,`animated`],[`variant`,`rectangle`,`height`,`8rem`,3,`animated`],[`variant`,`form-field`,`height`,`lg`,3,`animated`],[`variant`,`button`,`height`,`sm`,3,`animated`],[1,`mb-2`,3,`for`],[3,`checkedChange`,`checked`]],template:function(e,i){if(e&1){let L=TS();$s(0,`div`,1)(1,`div`)(2,`p`,2),wN(3,`Circle`),bd(),Nv(4,`df-skeleton`,3),bd(),$s(5,`div`)(6,`p`,2),wN(7,`Rectangle`),bd(),Nv(8,`df-skeleton`,4),bd(),$s(9,`div`)(10,`p`,2),wN(11,`Form field`),bd(),Nv(12,`df-skeleton`,5),bd(),$s(13,`div`)(14,`p`,2),wN(15,`Button`),bd(),Nv(16,`df-skeleton`,6),bd(),Nv(17,`df-separator`),$s(18,`div`)(19,`df-label`,7),wN(20,`Animation`),bd(),$s(21,`df-toggle`,8,0),wE(`checkedChange`,function(O){return Sp(L),_N(i.animated,O)||(i.animated=O),Np(O)}),wN(23),bd()()()}if(e&2){let L=JS(22);ib(4),Sv(`animated`,i.animated()),ib(4),Sv(`animated`,i.animated()),ib(4),Sv(`animated`,i.animated()),ib(4),Sv(`animated`,i.animated()),ib(3),Sv(`for`,L),ib(2),TE(`checked`,i.animated),ib(2),EE(i.animated()?`On`:`Off`)}},dependencies:[M$1,p,h,I$1],encapsulation:2})}};function ce(t,m){t&1&&Nv(0,`df-demo-skeleton-shapes`)}function ge(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function ue(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var w=class t{constructor(){this.title=k$(`Shapes and sizes`);this.layout=k$(`default`);this.files=[{name:`skeleton-shapes.html`,code:`<div class="d-flex flex-column gap-6" style="max-width: 24rem">
  <div>
    <p class="mb-2">Circle</p>
    <df-skeleton variant="circle" width="4rem" [animated]="animated()" />
  </div>
  <div>
    <p class="mb-2">Rectangle</p>
    <df-skeleton variant="rectangle" height="8rem" [animated]="animated()" />
  </div>
  <div>
    <p class="mb-2">Form field</p>
    <df-skeleton variant="form-field" height="lg" [animated]="animated()" />
  </div>
  <div>
    <p class="mb-2">Button</p>
    <df-skeleton variant="button" height="sm" [animated]="animated()" />
  </div>
  <df-separator />
  <div>
    <df-label class="mb-2" [for]="animationToggle">Animation</df-label>
    <df-toggle #animationToggle [(checked)]="animated">{{ animated() ? 'On' : 'Off' }}</df-toggle>
  </div>
</div>
`},{name:`skeleton-shapes.ts`,code:`import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfSkeleton } from '@design-factory/angular/skeleton';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-skeleton-shapes',
  templateUrl: './skeleton-shapes.html',
  imports: [DfLabel, DfSeparator, DfSkeleton, DfToggle]
})
export class DfDemoSkeletonShapes {
  readonly animated = signal(true);
}
`}];this.mainImport={name:`DfDemoSkeletonShapes`,path:`skeleton-shapes`,tag:`df-demo-skeleton-shapes`};this.componentName=`Skeleton`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-skeleton-shapes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,ce,1,0,`ng-template`,null,0,JN),lS(2,ge,2,4,`df-portal-common-demo-compact`,1)(3,ue,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[N,j,L,en],encapsulation:2})}};var E=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-skeleton-sizes`]],decls:16,vars:0,consts:[[1,`col-sm-8`,`col-lg-4`],[1,`d-flex`,`gap-4`,`mb-6`],[`variant`,`form-field`,`height`,`sm`],[`variant`,`button`,`height`,`sm`],[`variant`,`form-field`],[`variant`,`button`],[1,`d-flex`,`gap-4`],[`variant`,`form-field`,`height`,`lg`],[`variant`,`button`,`height`,`lg`]],template:function(e,i){e&1&&($s(0,`div`,0)(1,`h3`),wN(2,`Small (sm)`),bd(),$s(3,`div`,1),Nv(4,`df-skeleton`,2)(5,`df-skeleton`,3),bd(),$s(6,`h3`),wN(7,`Medium (md, default)`),bd(),$s(8,`div`,1),Nv(9,`df-skeleton`,4)(10,`df-skeleton`,5),bd(),$s(11,`h3`),wN(12,`Large (lg)`),bd(),$s(13,`div`,6),Nv(14,`df-skeleton`,7)(15,`df-skeleton`,8),bd()())},dependencies:[h],encapsulation:2})}};function ye(t,m){t&1&&Nv(0,`df-demo-skeleton-sizes`)}function he(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function ke(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var M=class t{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`skeleton-sizes.html`,code:`<div class="col-sm-8 col-lg-4">
  <h3>Small (sm)</h3>
  <div class="d-flex gap-4 mb-6">
    <df-skeleton variant="form-field" height="sm" />
    <df-skeleton variant="button" height="sm" />
  </div>

  <h3>Medium (md, default)</h3>
  <div class="d-flex gap-4 mb-6">
    <df-skeleton variant="form-field" />
    <df-skeleton variant="button" />
  </div>

  <h3>Large (lg)</h3>
  <div class="d-flex gap-4">
    <df-skeleton variant="form-field" height="lg" />
    <df-skeleton variant="button" height="lg" />
  </div>
</div>
`},{name:`skeleton-sizes.ts`,code:`import { Component } from '@angular/core';
import { DfSkeleton } from '@design-factory/angular/skeleton';

@Component({
  selector: 'df-demo-skeleton-sizes',
  templateUrl: './skeleton-sizes.html',
  imports: [DfSkeleton]
})
export class DfDemoSkeletonSizes {}
`}];this.mainImport={name:`DfDemoSkeletonSizes`,path:`skeleton-sizes`,tag:`df-demo-skeleton-sizes`};this.componentName=`Skeleton`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-skeleton-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,ye,1,0,`ng-template`,null,0,JN),lS(2,he,2,4,`df-portal-common-demo-compact`,1)(3,ke,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[E,j,L,en],encapsulation:2})}};var I=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-skeleton-loading`]],decls:15,vars:1,consts:[[1,`skeleton-card-grid`],[`aria-busy`,`true`],[`width`,`12ch`],[3,`rows`]],template:function(e,i){e&1&&($s(0,`div`,0)(1,`df-card`)(2,`df-card-header`)(3,`h3`),wN(4,`Santorini`),bd()(),$s(5,`df-card-body`)(6,`p`),wN(7,`Whitewashed villages overlook the caldera in the Cyclades, Greece.`),bd()()(),$s(8,`df-card`,1)(9,`df-card-header`)(10,`h3`),Nv(11,`df-skeleton`,2),bd()(),$s(12,`df-card-body`)(13,`p`),Nv(14,`df-skeleton`,3),bd()()()()),e&2&&(ib(14),Sv(`rows`,3))},dependencies:[x,m,b,h],styles:[`.skeleton-card-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,min(100%,18rem));justify-content:center;gap:var(--%NS%df-spacing-6)}`]})}};function De(t,m){t&1&&Nv(0,`df-demo-skeleton-loading`)}function ve(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Ce(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var z=class t{constructor(){this.title=k$(`Loading content`);this.layout=k$(`default`);this.files=[{name:`skeleton-loading.html`,code:`<div class="skeleton-card-grid">
  <df-card>
    <df-card-header>
      <h3>Santorini</h3>
    </df-card-header>
    <df-card-body>
      <p>Whitewashed villages overlook the caldera in the Cyclades, Greece.</p>
    </df-card-body>
  </df-card>
  <df-card aria-busy="true">
    <df-card-header>
      <h3><df-skeleton width="12ch" /></h3>
    </df-card-header>
    <df-card-body>
      <p><df-skeleton [rows]="3" /></p>
    </df-card-body>
  </df-card>
</div>
`},{name:`skeleton-loading.ts`,code:`import { Component } from '@angular/core';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';
import { DfSkeleton } from '@design-factory/angular/skeleton';

@Component({
  selector: 'df-demo-skeleton-loading',
  templateUrl: './skeleton-loading.html',
  styles: \`
    .skeleton-card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 18rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  \`,
  imports: [DfCard, DfCardBody, DfCardHeader, DfSkeleton]
})
export class DfDemoSkeletonLoading {}
`}];this.mainImport={name:`DfDemoSkeletonLoading`,path:`skeleton-loading`,tag:`df-demo-skeleton-loading`};this.componentName=`Skeleton`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-skeleton-loading-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,De,1,0,`ng-template`,null,0,JN),lS(2,ve,2,4,`df-portal-common-demo-compact`,1)(3,Ce,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[I,j,L,en],encapsulation:2})}};var P=class t{constructor(){this.f1=`Basic usage`;this.f2=`Shapes and sizes`;this.f3=`Sizes`;this.f4=`Loading content`;this.f5=`compact`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-skeleton-developer`]],decls:84,vars:8,consts:[[3,`title`],[1,`mb-5`],[3,`layout`]],template:function(e,i){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use `),$s(3,`code`),wN(4,`<df-skeleton>`),bd(),wN(5,` while content is loading. The default variant represents a line of text; `),$s(6,`code`),wN(7,`rows`),bd(),wN(8,` adds more lines.
Text skeletons follow the font size and line height of their surroundings.
Setting `),$s(9,`code`),wN(10,`height`),bd(),wN(11,` overrides the automatic font-size-based height of each text row.`),bd(),Nv(12,`df-demo-skeleton-basic-wrapped`,2)(13,`df-portal-common-title`,0),$s(14,`div`,1),wN(15,`Choose a `),$s(16,`code`),wN(17,`variant`),bd(),wN(18,` to match the content being replaced. Use `),$s(19,`code`),wN(20,`width`),bd(),wN(21,` and `),$s(22,`code`),wN(23,`height`),bd(),wN(24,` for CSS sizes. For `),$s(25,`code`),wN(26,`form-field`),bd(),wN(27,` and
`),$s(28,`code`),wN(29,`button`),bd(),wN(30,`, `),$s(31,`code`),wN(32,`height`),bd(),wN(33,` also accepts `),$s(34,`code`),wN(35,`sm`),bd(),wN(36,`, `),$s(37,`code`),wN(38,`md`),bd(),wN(39,`, and `),$s(40,`code`),wN(41,`lg`),bd(),wN(42,` to match the corresponding control sizes.`),bd(),Nv(43,`df-demo-skeleton-shapes-wrapped`,2),$s(44,`div`,1),wN(45,`Skeletons animate by default. Set `),$s(46,`code`),wN(47,`[animated]="false"`),bd(),wN(48,` to disable the animation; it is also disabled when the user
prefers reduced motion.`),bd(),Nv(49,`df-portal-common-title`,0),$s(50,`div`,1),wN(51,`The `),$s(52,`code`),wN(53,`form-field`),bd(),wN(54,` and `),$s(55,`code`),wN(56,`button`),bd(),wN(57,` variants support the DF sizes `),$s(58,`code`),wN(59,`sm`),bd(),wN(60,`, `),$s(61,`code`),wN(62,`md`),bd(),wN(63,`, and `),$s(64,`code`),wN(65,`lg`),bd(),wN(66,` through the `),$s(67,`code`),wN(68,`height`),bd(),wN(69,` input.
When `),$s(70,`code`),wN(71,`height`),bd(),wN(72,` is omitted, they use `),$s(73,`code`),wN(74,`md`),bd(),wN(75,`.`),bd(),Nv(76,`df-demo-skeleton-sizes-wrapped`,2)(77,`df-portal-common-title`,0),$s(78,`div`,1),wN(79,`Choose when to replace the skeletons with content. Skeletons are decorative and hidden from assistive technologies;
expose the loading state on the surrounding region, for example with `),$s(80,`code`),wN(81,`aria-busy`),bd(),wN(82,`.
This example shows the loaded card alongside its loading state.`),bd(),Nv(83,`df-demo-skeleton-loading-wrapped`,2)),e&2&&(Sv(`title`,i.f1),ib(12),Sv(`layout`,i.f5),ib(),Sv(`title`,i.f2),ib(30),Sv(`layout`,i.f5),ib(6),Sv(`title`,i.f3),ib(27),Sv(`layout`,i.f5),ib(),Sv(`title`,i.f4),ib(6),Sv(`layout`,i.f5))},dependencies:[r,_,w,M,z],encapsulation:2})}};export{P as default};