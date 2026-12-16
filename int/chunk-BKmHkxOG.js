import{n as j,t as L}from"./chunk-CJlljEtL.js";import{t as r}from"./chunk-C5MLUZS2.js";import"./chunk-CXkIf4Zi.js";import{$a as Sv,$s as wN,Ho as bd,Ht as te,Ia as Ov,Ma as Nv,Oi as en,Ut as Pe,Vi as $s,Vs as sM,Yo as dS,Zn as M$1,_s as k$,fs as ib,ma as JS,pa as JN,po as WS,ts as fv,xs as lS}from"./main-DZ5NSPC2.js";import"./chunk-C14FkI3O.js";var B=class i{static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-tooltip-basic`]],decls:2,vars:0,consts:[[`dfButton`,``,`appearance`,`outline`,`dfTooltip`,`Short, helpful hint`]],template:function(t,a){t&1&&($s(0,`button`,0),wN(1,`Button`),bd())},dependencies:[M$1,Pe],encapsulation:2})}};function k(i,m){i&1&&Nv(0,`df-demo-tooltip-basic`)}function F(i,m){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function U(i,m){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var E=class i{constructor(){this.title=k$(`Basic usage`);this.layout=k$(`default`);this.files=[{name:`tooltip-basic.html`,code:`<button dfButton appearance="outline" dfTooltip="Short, helpful hint">Button</button>
`},{name:`tooltip-basic.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfTooltip } from '@design-factory/angular/tooltip';

@Component({
  selector: 'df-demo-tooltip-basic',
  templateUrl: './tooltip-basic.html',
  imports: [DfButton, DfTooltip]
})
export class DfDemoTooltipBasic {}
`}];this.mainImport={name:`DfDemoTooltipBasic`,path:`tooltip-basic`,tag:`df-demo-tooltip-basic`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-tooltip-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,k,1,0,`ng-template`,null,0,JN),lS(2,F,2,4,`df-portal-common-demo-compact`,1)(3,U,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[B,j,L,en],encapsulation:2})}};var N=class i{static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-tooltip-sizes`]],decls:7,vars:0,consts:[[1,`d-flex`,`flex-column`,`flex-sm-row`,`align-items-start`,`gap-3`],[`dfButton`,``,`appearance`,`outline`,`dfTooltip`,`Small tooltip`,`dfTooltipSize`,`sm`],[`dfButton`,``,`appearance`,`outline`,`dfTooltip`,`Medium tooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltip`,`Large tooltip`,`dfTooltipSize`,`lg`]],template:function(t,a){t&1&&($s(0,`div`,0)(1,`button`,1),wN(2,`Small`),bd(),$s(3,`button`,2),wN(4,`Medium`),bd(),$s(5,`button`,3),wN(6,`Large`),bd()())},dependencies:[M$1,Pe],encapsulation:2})}};function R(i,m){i&1&&Nv(0,`df-demo-tooltip-sizes`)}function A(i,m){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function V(i,m){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var _=class i{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`tooltip-sizes.html`,code:`<div class="d-flex flex-column flex-sm-row align-items-start gap-3">
  <button dfButton appearance="outline" dfTooltip="Small tooltip" dfTooltipSize="sm">Small</button>
  <button dfButton appearance="outline" dfTooltip="Medium tooltip">Medium</button>
  <button dfButton appearance="outline" dfTooltip="Large tooltip" dfTooltipSize="lg">Large</button>
</div>
`},{name:`tooltip-sizes.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfTooltip } from '@design-factory/angular/tooltip';

@Component({
  selector: 'df-demo-tooltip-sizes',
  templateUrl: './tooltip-sizes.html',
  imports: [DfButton, DfTooltip]
})
export class DfDemoTooltipSizes {}
`}];this.mainImport={name:`DfDemoTooltipSizes`,path:`tooltip-sizes`,tag:`df-demo-tooltip-sizes`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-tooltip-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,R,1,0,`ng-template`,null,0,JN),lS(2,A,2,4,`df-portal-common-demo-compact`,1)(3,V,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[N,j,L,en],encapsulation:2})}};var P=class i{constructor(){this.tooltipContent=`This is a fairly long tooltip message so the placement offset is easy to see.`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-tooltip-placements`]],decls:52,vars:16,consts:[[1,`d-flex`,`flex-wrap`,`justify-content-center`,`gap-3`,`mb-5`],[`dfButton`,``,`appearance`,`outline`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`auto`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`vertical`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`horizontal`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`top`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`top-start`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`top-end`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`bottom`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`bottom-start`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`bottom-end`,3,`dfTooltip`],[1,`d-flex`,`flex-column`,`align-items-center`,`gap-3`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`end`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`end-end`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`end-start`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`start`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`start-end`,3,`dfTooltip`],[`dfButton`,``,`appearance`,`outline`,`dfTooltipPlacement`,`start-start`,3,`dfTooltip`]],template:function(t,a){t&1&&($s(0,`p`),wN(1,`Recommended (don't specify a placement):`),bd(),$s(2,`div`,0)(3,`button`,1),wN(4,`default`),bd()(),$s(5,`p`)(6,`code`),wN(7,`'auto'`),bd(),wN(8,`, `),$s(9,`code`),wN(10,`'vertical'`),bd(),wN(11,` and `),$s(12,`code`),wN(13,`'horizontal'`),bd(),wN(14,` shortcuts:`),bd(),$s(15,`div`,0)(16,`button`,2),wN(17,`auto`),bd(),$s(18,`button`,3),wN(19,`vertical`),bd(),$s(20,`button`,4),wN(21,`horizontal`),bd()(),$s(22,`p`),wN(23,`Vertical placements:`),bd(),$s(24,`div`,0)(25,`button`,5),wN(26,`top`),bd(),$s(27,`button`,6),wN(28,`top-start`),bd(),$s(29,`button`,7),wN(30,`top-end`),bd(),$s(31,`button`,8),wN(32,`bottom`),bd(),$s(33,`button`,9),wN(34,` bottom-start `),bd(),$s(35,`button`,10),wN(36,`bottom-end`),bd()(),$s(37,`p`),wN(38,`Horizontal placements:`),bd(),$s(39,`div`,11)(40,`button`,12),wN(41,`end`),bd(),$s(42,`button`,13),wN(43,`end-end`),bd(),$s(44,`button`,14),wN(45,`end-start`),bd(),$s(46,`button`,15),wN(47,`start`),bd(),$s(48,`button`,16),wN(49,`start-end`),bd(),$s(50,`button`,17),wN(51,` start-start `),bd()()),t&2&&(ib(3),Sv(`dfTooltip`,a.tooltipContent),ib(13),Sv(`dfTooltip`,a.tooltipContent),ib(2),Sv(`dfTooltip`,a.tooltipContent),ib(2),Sv(`dfTooltip`,a.tooltipContent),ib(5),Sv(`dfTooltip`,a.tooltipContent),ib(2),Sv(`dfTooltip`,a.tooltipContent),ib(2),Sv(`dfTooltip`,a.tooltipContent),ib(2),Sv(`dfTooltip`,a.tooltipContent),ib(2),Sv(`dfTooltip`,a.tooltipContent),ib(2),Sv(`dfTooltip`,a.tooltipContent),ib(5),Sv(`dfTooltip`,a.tooltipContent),ib(2),Sv(`dfTooltip`,a.tooltipContent),ib(2),Sv(`dfTooltip`,a.tooltipContent),ib(2),Sv(`dfTooltip`,a.tooltipContent),ib(2),Sv(`dfTooltip`,a.tooltipContent),ib(2),Sv(`dfTooltip`,a.tooltipContent))},dependencies:[M$1,Pe],encapsulation:2})}};function H(i,m){i&1&&Nv(0,`df-demo-tooltip-placements`)}function q(i,m){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function G(i,m){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var I=class i{constructor(){this.title=k$(`Placements`);this.layout=k$(`default`);this.files=[{name:`tooltip-placements.html`,code:`<p>Recommended (don't specify a placement):</p>
<div class="d-flex flex-wrap justify-content-center gap-3 mb-5">
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent">default</button>
</div>

<p><code>'auto'</code>, <code>'vertical'</code> and <code>'horizontal'</code> shortcuts:</p>
<div class="d-flex flex-wrap justify-content-center gap-3 mb-5">
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="auto">auto</button>
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="vertical">vertical</button>
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="horizontal">horizontal</button>
</div>

<p>Vertical placements:</p>
<div class="d-flex flex-wrap justify-content-center gap-3 mb-5">
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="top">top</button>
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="top-start">top-start</button>
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="top-end">top-end</button>
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="bottom">bottom</button>
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="bottom-start">
    bottom-start
  </button>
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="bottom-end">bottom-end</button>
</div>

<p>Horizontal placements:</p>
<div class="d-flex flex-column align-items-center gap-3">
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="end">end</button>
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="end-end">end-end</button>
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="end-start">end-start</button>
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="start">start</button>
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="start-end">start-end</button>
  <button dfButton appearance="outline" [dfTooltip]="tooltipContent" dfTooltipPlacement="start-start">
    start-start
  </button>
</div>
`},{name:`tooltip-placements.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfTooltip } from '@design-factory/angular/tooltip';

@Component({
  selector: 'df-demo-tooltip-placements',
  templateUrl: './tooltip-placements.html',
  imports: [DfButton, DfTooltip]
})
export class DfDemoTooltipPlacements {
  readonly tooltipContent = 'This is a fairly long tooltip message so the placement offset is easy to see.';
}
`}];this.mainImport={name:`DfDemoTooltipPlacements`,path:`tooltip-placements`,tag:`df-demo-tooltip-placements`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-tooltip-placements-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,H,1,0,`ng-template`,null,0,JN),lS(2,q,2,4,`df-portal-common-demo-compact`,1)(3,G,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[P,j,L,en],encapsulation:2})}};var z=class i{static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-tooltip-overflow`]],decls:7,vars:0,consts:[[1,`w-50`,`border`],[3,`dfOverflowTooltip`]],template:function(t,a){t&1&&($s(0,`div`,0)(1,`p`,1),wN(2,` Very very long text that would need a tooltip for displaying the full text when the text container is too small `),bd(),$s(3,`p`,1),wN(4,`Short text that doesn't need a tooltip`),bd(),$s(5,`p`,1),wN(6,`Medium text that truncates on smaller screens and displays tooltip`),bd()())},dependencies:[te],encapsulation:2})}};function J(i,m){i&1&&Nv(0,`df-demo-tooltip-overflow`)}function K(i,m){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Q(i,m){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var M=class i{constructor(){this.title=k$(`Overflow`);this.layout=k$(`default`);this.files=[{name:`tooltip-overflow.html`,code:`<div class="w-50 border">
  <p [dfOverflowTooltip]>
    Very very long text that would need a tooltip for displaying the full text when the text container is too small
  </p>

  <p [dfOverflowTooltip]>Short text that doesn't need a tooltip</p>

  <p [dfOverflowTooltip]>Medium text that truncates on smaller screens and displays tooltip</p>
</div>
`},{name:`tooltip-overflow.ts`,code:`import { Component } from '@angular/core';
import { DfOverflowTooltip } from '@design-factory/angular/tooltip/overflow';

@Component({
  selector: 'df-demo-tooltip-overflow',
  templateUrl: './tooltip-overflow.html',
  imports: [DfOverflowTooltip]
})
export class DfDemoTooltipOverflow {}
`}];this.mainImport={name:`DfDemoTooltipOverflow`,path:`tooltip-overflow`,tag:`df-demo-tooltip-overflow`};this.componentName=`Tooltip`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-tooltip-overflow-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,J,1,0,`ng-template`,null,0,JN),lS(2,K,2,4,`df-portal-common-demo-compact`,1)(3,Q,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[z,j,L,en],encapsulation:2})}};var O=class i{constructor(){this.f1=`Basic Usage`;this.f2=`Sizes`;this.f3=`Placements`;this.f4=`Overflow`;this.f5=`compact`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`md-route-components-tooltip-developer`]],decls:54,vars:8,consts:[[3,`title`],[1,`mb-5`],[3,`layout`]],template:function(t,a){t&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Add the `),$s(3,`code`),wN(4,`dfTooltip`),bd(),wN(5,` directive to a focusable element and pass the tooltip content as its value.`),bd(),Nv(6,`df-demo-tooltip-basic-wrapped`,2)(7,`df-portal-common-title`,0),$s(8,`div`,1),wN(9,`Use the `),$s(10,`code`),wN(11,`dfTooltipSize`),bd(),wN(12,` input to adjust the tooltip size. Supported values are `),$s(13,`code`),wN(14,`'sm'`),bd(),wN(15,`, `),$s(16,`code`),wN(17,`'md'`),bd(),wN(18,` (default) and `),$s(19,`code`),wN(20,`'lg'`),bd(),wN(21,`.`),bd(),Nv(22,`df-demo-tooltip-sizes-wrapped`,2)(23,`df-portal-common-title`,0),$s(24,`div`,1),wN(25,`It is recommended to use the default auto-placement behavior. This ensures that the tooltip is always visible and doesn't get cut off.
If you need to specify preferred placements, use the `),$s(26,`code`),wN(27,`dfTooltipPlacement`),bd(),wN(28,` input to control where the tooltip appears relative to its reference element.
Pass either a space-separated list or an array of placements, ordered by preference. The first placement that fits the viewport will be used.`),bd(),$s(29,`div`,1),wN(30,`Prefer the `),$s(31,`code`),wN(32,`'auto'`),bd(),wN(33,`, `),$s(34,`code`),wN(35,`'vertical'`),bd(),wN(36,` and `),$s(37,`code`),wN(38,`'horizontal'`),bd(),wN(39,` shortcuts so the positioning system can automatically adapt to the available
space. The `),$s(40,`code`),wN(41,`'start'`),bd(),wN(42,` and `),$s(43,`code`),wN(44,`'end'`),bd(),wN(45,` placements are direction-aware and automatically flip for right-to-left layouts.`),bd(),Nv(46,`df-demo-tooltip-placements-wrapped`,2)(47,`df-portal-common-title`,0),$s(48,`div`,1),wN(49,`Use the `),$s(50,`code`),wN(51,`dfOverflowTooltip`),bd(),wN(52,` component to show an icon with a tooltip when the element's text overflows.`),bd(),Nv(53,`df-demo-tooltip-overflow-wrapped`,2)),t&2&&(Sv(`title`,a.f1),ib(6),Sv(`layout`,a.f5),ib(),Sv(`title`,a.f2),ib(15),Sv(`layout`,a.f5),ib(),Sv(`title`,a.f3),ib(23),Sv(`layout`,a.f5),ib(),Sv(`title`,a.f4),ib(6),Sv(`layout`,a.f5))},dependencies:[r,E,_,I,M],encapsulation:2})}};export{O as default};