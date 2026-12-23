import{p as x,s as m}from"./chunk-Ck6kTube.js";import"./chunk-s7s9vGNu.js";import{n as j$1,t as L$1}from"./chunk-BWSpLIur.js";import{t as p}from"./chunk-D9wNlx6c.js";import{t as r}from"./chunk-DTZ9i6Vn.js";import"./chunk-CGwCiNQj.js";import"./chunk-CFo_ZR7g.js";import"./chunk-Qetc0F35.js";import{Ai as en,Cs as lS,Fo as Zv,Io as _N,La as Od,Na as Np,Pa as Nv,Ps as pS,Qi as EE,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zn as M,Zo as dS,ec as wE,en as ae$1,eo as Sp,ga as JS,gs as it,ha as JN,ho as WS,io as TS,is as gS,ls as hS,ms as ib,nn as j$2,rn as re,ro as TE,rs as fv,tc as wN,tn as ie$1,to as Sv,ys as k$}from"./main-SGWUJFZ6.js";function ae(r,i){r&1&&($s(0,`df-popover-header`),wN(1,`More information`),bd(),$s(2,`df-popover-body`)(3,`p`),wN(4,`A popover can contain rich content, such as links.`),bd(),$s(5,`a`,2),wN(6,`Sample link`),bd()())}var j=class r{static{this.ɵfac=function(o){return new(o||r)}}static{this.ɵcmp=sM({type:r,selectors:[[`df-demo-popover-basic`]],decls:5,vars:1,consts:[[`popover`,``],[`dfButton`,``,`appearance`,`outline`,3,`dfPopover`],[`href`,`javascript:void(0);`]],template:function(o,a){if(o&1&&($s(0,`button`,1),wN(1,`More information`),bd(),$s(2,`df-popover`,null,0),fv(4,ae,7,0,`ng-template`),bd()),o&2){let v=JS(3);Sv(`dfPopover`,v)}},dependencies:[M,j$2,ae$1,re,ie$1],encapsulation:2})}};var pe=(r,i)=>i.size;function ie(r,i){if(r&1&&($s(0,`df-popover-header`),wN(1),bd(),$s(2,`df-popover-body`),wN(3,`Popover content with several words.`),bd()),r&2){let o=WS().$implicit;ib(),Od(``,o.label,` popover`)}}function me(r,i){if(r&1&&($s(0,`button`,2),wN(1),bd(),$s(2,`df-popover`,3,0),fv(4,ie,4,1,`ng-template`),bd()),r&2){let o=i.$implicit,a=JS(3);Sv(`dfPopover`,a),ib(),EE(o.label),ib(),Sv(`size`,o.size)}}var H=class r{constructor(){this.sizes=[{label:`Small`,size:`sm`},{label:`Medium`,size:`md`},{label:`Large`,size:`lg`}]}static{this.ɵfac=function(o){return new(o||r)}}static{this.ɵcmp=sM({type:r,selectors:[[`df-demo-popover-sizes`]],decls:3,vars:0,consts:[[`popover`,``],[1,`d-flex`,`flex-column`,`flex-sm-row`,`align-items-start`,`gap-3`],[`dfButton`,``,`appearance`,`outline`,3,`dfPopover`],[3,`size`]],template:function(o,a){o&1&&($s(0,`div`,1),hS(1,me,5,3,null,null,pe),bd()),o&2&&(ib(),gS(a.sizes))},dependencies:[M,j$2,ae$1,re,ie$1],encapsulation:2})}};function le(r,i){r&1&&Nv(0,`df-demo-popover-sizes`)}function de(r,i){if(r&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),r&2){let o=WS(),a=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function ce(r,i){if(r&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),r&2){let o=WS(),a=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var L=class r{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`popover-sizes.html`,code:`<div class="d-flex flex-column flex-sm-row align-items-start gap-3">
  @for (demo of sizes; track demo.size) {
    <button dfButton appearance="outline" [dfPopover]="popover">{{ demo.label }}</button>
    <df-popover #popover [size]="demo.size">
      <ng-template>
        <df-popover-header>{{ demo.label }} popover</df-popover-header>
        <df-popover-body>Popover content with several words.</df-popover-body>
      </ng-template>
    </df-popover>
  }
</div>
`},{name:`popover-sizes.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';
import type { DfPopoverSize } from '@design-factory/angular/popover';

interface PopoverSizeDemo {
  label: string;
  size: DfPopoverSize;
}

@Component({
  selector: 'df-demo-popover-sizes',
  templateUrl: './popover-sizes.html',
  imports: [DfButton, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader]
})
export class DfDemoPopoverSizes {
  readonly sizes: PopoverSizeDemo[] = [
    { label: 'Small', size: 'sm' },
    { label: 'Medium', size: 'md' },
    { label: 'Large', size: 'lg' }
  ];
}
`}];this.mainImport={name:`DfDemoPopoverSizes`,path:`popover-sizes`,tag:`df-demo-popover-sizes`};this.componentName=`Popover`}static{this.ɵfac=function(o){return new(o||r)}}static{this.ɵcmp=sM({type:r,selectors:[[`df-demo-popover-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,a){o&1&&(fv(0,le,1,0,`ng-template`,null,0,JN),lS(2,de,2,4,`df-portal-common-demo-compact`,1)(3,ce,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[H,j$1,L$1,en],encapsulation:2})}};function se(r,i){r&1&&($s(0,`df-popover-header`),wN(1,`default`),bd(),$s(2,`df-popover-body`),wN(3,`This popover is placed relative to its trigger.`),bd())}function fe(r,i){if(r&1&&($s(0,`df-popover-header`),wN(1),bd(),$s(2,`df-popover-body`),wN(3,`This popover is placed relative to its trigger.`),bd()),r&2){let o=WS().$implicit;ib(),EE(o)}}function ve(r,i){if(r&1&&($s(0,`button`,3),wN(1),bd(),$s(2,`df-popover`,5,1),fv(4,fe,4,1,`ng-template`),bd()),r&2){let o=i.$implicit,a=JS(3);Sv(`dfPopover`,a),ib(),EE(o),ib(),Sv(`placement`,o)}}function ue(r,i){if(r&1&&($s(0,`df-popover-header`),wN(1),bd(),$s(2,`df-popover-body`),wN(3,`This popover is placed relative to its trigger.`),bd()),r&2){let o=WS().$implicit;ib(),EE(o)}}function ye(r,i){if(r&1&&($s(0,`button`,3),wN(1),bd(),$s(2,`df-popover`,5,1),fv(4,ue,4,1,`ng-template`),bd()),r&2){let o=i.$implicit,a=JS(3);Sv(`dfPopover`,a),ib(),EE(o),ib(),Sv(`placement`,o)}}function ge(r,i){if(r&1&&($s(0,`df-popover-header`),wN(1),bd(),$s(2,`df-popover-body`),wN(3,`This popover is placed relative to its trigger.`),bd()),r&2){let o=WS().$implicit;ib(),EE(o)}}function De(r,i){if(r&1&&($s(0,`button`,3),wN(1),bd(),$s(2,`df-popover`,5,1),fv(4,ge,4,1,`ng-template`),bd()),r&2){let o=i.$implicit,a=JS(3);Sv(`dfPopover`,a),ib(),EE(o),ib(),Sv(`placement`,o)}}var V=class r{constructor(){this.shortcuts=[`auto`,`vertical`,`horizontal`];this.verticalPlacements=[`top`,`top-start`,`top-end`,`bottom`,`bottom-start`,`bottom-end`];this.horizontalPlacements=[`end`,`end-end`,`end-start`,`start`,`start-end`,`start-start`]}static{this.ɵfac=function(o){return new(o||r)}}static{this.ɵcmp=sM({type:r,selectors:[[`df-demo-popover-placements`]],decls:31,vars:1,consts:[[`defaultPopover`,``],[`popover`,``],[1,`d-flex`,`flex-wrap`,`justify-content-center`,`gap-3`,`mb-5`],[`dfButton`,``,`appearance`,`outline`,3,`dfPopover`],[1,`d-flex`,`flex-column`,`align-items-center`,`gap-3`],[3,`placement`]],template:function(o,a){if(o&1&&($s(0,`p`),wN(1,`Recommended (don't specify a placement):`),bd(),$s(2,`div`,2)(3,`button`,3),wN(4,`default`),bd(),$s(5,`df-popover`,null,0),fv(7,se,4,0,`ng-template`),bd()(),$s(8,`p`)(9,`code`),wN(10,`'auto'`),bd(),wN(11,`, `),$s(12,`code`),wN(13,`'vertical'`),bd(),wN(14,` and `),$s(15,`code`),wN(16,`'horizontal'`),bd(),wN(17,` shortcuts:`),bd(),$s(18,`div`,2),hS(19,ve,5,3,null,null,pS),bd(),$s(21,`p`),wN(22,`Vertical placements:`),bd(),$s(23,`div`,2),hS(24,ye,5,3,null,null,pS),bd(),$s(26,`p`),wN(27,`Horizontal placements:`),bd(),$s(28,`div`,4),hS(29,De,5,3,null,null,pS),bd()),o&2){let v=JS(6);ib(3),Sv(`dfPopover`,v),ib(16),gS(a.shortcuts),ib(5),gS(a.verticalPlacements),ib(5),gS(a.horizontalPlacements)}},dependencies:[M,j$2,ae$1,re,ie$1],encapsulation:2})}};function Pe(r,i){r&1&&Nv(0,`df-demo-popover-placements`)}function be(r,i){if(r&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),r&2){let o=WS(),a=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function xe(r,i){if(r&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),r&2){let o=WS(),a=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var U=class r{constructor(){this.title=k$(`Placements`);this.layout=k$(`default`);this.files=[{name:`popover-placements.html`,code:`<p>Recommended (don't specify a placement):</p>
<div class="d-flex flex-wrap justify-content-center gap-3 mb-5">
  <button dfButton appearance="outline" [dfPopover]="defaultPopover">default</button>
  <df-popover #defaultPopover>
    <ng-template>
      <df-popover-header>default</df-popover-header>
      <df-popover-body>This popover is placed relative to its trigger.</df-popover-body>
    </ng-template>
  </df-popover>
</div>

<p><code>'auto'</code>, <code>'vertical'</code> and <code>'horizontal'</code> shortcuts:</p>
<div class="d-flex flex-wrap justify-content-center gap-3 mb-5">
  @for (placement of shortcuts; track placement) {
    <button dfButton appearance="outline" [dfPopover]="popover">{{ placement }}</button>
    <df-popover #popover [placement]="placement">
      <ng-template>
        <df-popover-header>{{ placement }}</df-popover-header>
        <df-popover-body>This popover is placed relative to its trigger.</df-popover-body>
      </ng-template>
    </df-popover>
  }
</div>

<p>Vertical placements:</p>
<div class="d-flex flex-wrap justify-content-center gap-3 mb-5">
  @for (placement of verticalPlacements; track placement) {
    <button dfButton appearance="outline" [dfPopover]="popover">{{ placement }}</button>
    <df-popover #popover [placement]="placement">
      <ng-template>
        <df-popover-header>{{ placement }}</df-popover-header>
        <df-popover-body>This popover is placed relative to its trigger.</df-popover-body>
      </ng-template>
    </df-popover>
  }
</div>

<p>Horizontal placements:</p>
<div class="d-flex flex-column align-items-center gap-3">
  @for (placement of horizontalPlacements; track placement) {
    <button dfButton appearance="outline" [dfPopover]="popover">{{ placement }}</button>
    <df-popover #popover [placement]="placement">
      <ng-template>
        <df-popover-header>{{ placement }}</df-popover-header>
        <df-popover-body>This popover is placed relative to its trigger.</df-popover-body>
      </ng-template>
    </df-popover>
  }
</div>
`},{name:`popover-placements.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';
import type { DfPopoverPlacement } from '@design-factory/angular/popover';

@Component({
  selector: 'df-demo-popover-placements',
  templateUrl: './popover-placements.html',
  imports: [DfButton, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader]
})
export class DfDemoPopoverPlacements {
  readonly shortcuts: DfPopoverPlacement[] = ['auto', 'vertical', 'horizontal'];
  readonly verticalPlacements: DfPopoverPlacement[] = [
    'top',
    'top-start',
    'top-end',
    'bottom',
    'bottom-start',
    'bottom-end'
  ];
  readonly horizontalPlacements: DfPopoverPlacement[] = [
    'end',
    'end-end',
    'end-start',
    'start',
    'start-end',
    'start-start'
  ];
}
`}];this.mainImport={name:`DfDemoPopoverPlacements`,path:`popover-placements`,tag:`df-demo-popover-placements`};this.componentName=`Popover`}static{this.ɵfac=function(o){return new(o||r)}}static{this.ɵcmp=sM({type:r,selectors:[[`df-demo-popover-placements-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,a){o&1&&(fv(0,Pe,1,0,`ng-template`,null,0,JN),lS(2,be,2,4,`df-portal-common-demo-compact`,1)(3,xe,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[V,j$1,L$1,en],encapsulation:2})}};function he(r,i){if(r&1){let o=TS();$s(0,`df-popover-header`),wN(1,`Programmatic control`),bd(),$s(2,`df-popover-body`)(3,`p`),wN(4,`The trigger is disabled, so this popover is opened and closed from code.`),bd(),$s(5,`button`,6),Zv(`click`,function(){Sp(o),WS();let v=JS(6);return Np(v.close())}),wN(6,`Close`),bd()()}}var $=class r{constructor(){this.opened=it(!1)}static{this.ɵfac=function(o){return new(o||r)}}static{this.ɵcmp=sM({type:r,selectors:[[`df-demo-popover-programmatic`]],decls:10,vars:4,consts:[[`popover`,``],[1,`d-flex`,`flex-wrap`,`align-items-center`,`gap-3`],[`dfButton`,``,`appearance`,`outline`,3,`dfPopover`,`dfPopoverDisabled`],[`dfButton`,``,`appearance`,`outline`,3,`click`],[3,`openedChange`,`opened`],[1,`mt-3`,`mb-0`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,3,`click`]],template:function(o,a){if(o&1){let v=TS();$s(0,`div`,1)(1,`button`,2),wN(2,`Disabled trigger`),bd(),$s(3,`button`,3),Zv(`click`,function(){Sp(v);let k=JS(6);return Np(k.open())}),wN(4,`Open`),bd(),$s(5,`df-popover`,4,0),wE(`openedChange`,function(k){return Sp(v),_N(a.opened,k)||(a.opened=k),Np(k)}),fv(7,he,7,0,`ng-template`),bd()(),$s(8,`p`,5),wN(9),bd()}if(o&2){let v=JS(6);ib(),Sv(`dfPopover`,v)(`dfPopoverDisabled`,!0),ib(4),TE(`opened`,a.opened),ib(4),Od(`Opened: `,a.opened())}},dependencies:[M,j$2,ae$1,re,ie$1],encapsulation:2})}};function Ce(r,i){r&1&&Nv(0,`df-demo-popover-programmatic`)}function _e(r,i){if(r&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),r&2){let o=WS(),a=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Se(r,i){if(r&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),r&2){let o=WS(),a=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var R=class r{constructor(){this.title=k$(`Programmatic control`);this.layout=k$(`default`);this.files=[{name:`popover-programmatic.html`,code:`<div class="d-flex flex-wrap align-items-center gap-3">
  <button dfButton appearance="outline" [dfPopover]="popover" [dfPopoverDisabled]="true">Disabled trigger</button>
  <button dfButton appearance="outline" (click)="popover.open()">Open</button>
  <df-popover #popover [(opened)]="opened">
    <ng-template>
      <df-popover-header>Programmatic control</df-popover-header>
      <df-popover-body>
        <p>The trigger is disabled, so this popover is opened and closed from code.</p>
        <button dfButton appearance="outline" size="sm" (click)="popover.close()">Close</button>
      </df-popover-body>
    </ng-template>
  </df-popover>
</div>
<p class="mt-3 mb-0">Opened: {{ opened() }}</p>
`},{name:`popover-programmatic.ts`,code:`import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';

@Component({
  selector: 'df-demo-popover-programmatic',
  templateUrl: './popover-programmatic.html',
  imports: [DfButton, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader]
})
export class DfDemoPopoverProgrammatic {
  readonly opened = signal(false);
}
`}];this.mainImport={name:`DfDemoPopoverProgrammatic`,path:`popover-programmatic`,tag:`df-demo-popover-programmatic`};this.componentName=`Popover`}static{this.ɵfac=function(o){return new(o||r)}}static{this.ɵcmp=sM({type:r,selectors:[[`df-demo-popover-programmatic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,a){o&1&&(fv(0,Ce,1,0,`ng-template`,null,0,JN),lS(2,_e,2,4,`df-portal-common-demo-compact`,1)(3,Se,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[$,j$1,L$1,en],encapsulation:2})}};function Te(r,i){r&1&&($s(0,`df-popover-header`),wN(1,`Default popover`),bd(),$s(2,`df-popover-body`),wN(3,`This popover is rendered inside the card, which clips its content.`),bd())}function Ee(r,i){r&1&&($s(0,`df-popover-header`),wN(1,`Body popover`),bd(),$s(2,`df-popover-body`),wN(3,`This popover is rendered in the document body, so the card doesn't clip it.`),bd())}var W=class r{static{this.ɵfac=function(o){return new(o||r)}}static{this.ɵcmp=sM({type:r,selectors:[[`df-demo-popover-container`]],decls:14,vars:2,consts:[[`defaultPopover`,``],[`bodyPopover`,``],[1,`row`],[1,`col-auto`],[1,`p-relative`,`p-7`],[1,`align-items-start`,`gap-3`],[`dfButton`,``,`appearance`,`outline`,3,`dfPopover`],[`container`,`body`]],template:function(o,a){if(o&1&&($s(0,`div`,2)(1,`div`,3)(2,`df-card`,4)(3,`df-card-body`,5)(4,`button`,6),wN(5,`Default popover`),bd(),$s(6,`df-popover`,null,0),fv(8,Te,4,0,`ng-template`),bd(),$s(9,`button`,6),wN(10,`Popover appended to body`),bd(),$s(11,`df-popover`,7,1),fv(13,Ee,4,0,`ng-template`),bd()()()()()),o&2){let v=JS(7),G=JS(12);ib(4),Sv(`dfPopover`,v),ib(5),Sv(`dfPopover`,G)}},dependencies:[M,x,m,j$2,ae$1,re,ie$1],encapsulation:2})}};function ze(r,i){r&1&&Nv(0,`df-demo-popover-container`)}function we(r,i){if(r&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),r&2){let o=WS(),a=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Ne(r,i){if(r&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),r&2){let o=WS(),a=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var q=class r{constructor(){this.title=k$(`Container`);this.layout=k$(`default`);this.files=[{name:`popover-container.html`,code:`<div class="row">
  <div class="col-auto">
    <df-card class="p-relative p-7">
      <df-card-body class="align-items-start gap-3">
        <button dfButton appearance="outline" [dfPopover]="defaultPopover">Default popover</button>
        <df-popover #defaultPopover>
          <ng-template>
            <df-popover-header>Default popover</df-popover-header>
            <df-popover-body>This popover is rendered inside the card, which clips its content.</df-popover-body>
          </ng-template>
        </df-popover>
        <button dfButton appearance="outline" [dfPopover]="bodyPopover">Popover appended to body</button>
        <df-popover #bodyPopover container="body">
          <ng-template>
            <df-popover-header>Body popover</df-popover-header>
            <df-popover-body
              >This popover is rendered in the document body, so the card doesn't clip it.</df-popover-body
            >
          </ng-template>
        </df-popover>
      </df-card-body>
    </df-card>
  </div>
</div>
`},{name:`popover-container.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfCard, DfCardBody } from '@design-factory/angular/card';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';

@Component({
  selector: 'df-demo-popover-container',
  templateUrl: './popover-container.html',
  imports: [DfButton, DfCard, DfCardBody, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader]
})
export class DfDemoPopoverContainer {}
`}];this.mainImport={name:`DfDemoPopoverContainer`,path:`popover-container`,tag:`df-demo-popover-container`};this.componentName=`Popover`}static{this.ɵfac=function(o){return new(o||r)}}static{this.ɵcmp=sM({type:r,selectors:[[`df-demo-popover-container-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,a){o&1&&(fv(0,ze,1,0,`ng-template`,null,0,JN),lS(2,we,2,4,`df-portal-common-demo-compact`,1)(3,Ne,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[W,j$1,L$1,en],encapsulation:2})}};var Q=class r$1{constructor(){this.f1=`Basic Usage`;this.f2=`<button dfButton appearance="outline" [dfPopover]="popover">More information</button>

<df-popover #popover>
  <ng-template>
    <df-popover-header>More information</df-popover-header>
    <df-popover-body>
      <p>A popover can contain rich content, such as links.</p>
      <a href="javascript:void(0);">Sample link</a>
    </df-popover-body>
  </ng-template>
</df-popover>`;this.f3=`angular-html`;this.f4=`Sizes`;this.f5=`Placements`;this.f6=`Programmatic Control`;this.f7=`Container`;this.f8=`Position target`;this.f9=`compact`}static{this.ɵfac=function(o){return new(o||r$1)}}static{this.ɵcmp=sM({type:r$1,selectors:[[`md-route-components-popover-developer`]],decls:118,vars:12,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`],[3,`layout`]],template:function(o,a){o&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Link a trigger to a `),$s(3,`code`),wN(4,`<df-popover>`),bd(),wN(5,` with `),$s(6,`code`),wN(7,`[dfPopover]`),bd(),wN(8,`. The popover content goes in a required `),$s(9,`code`),wN(10,`<ng-template>`),bd(),wN(11,` child,
with optional `),$s(12,`code`),wN(13,`<df-popover-header>`),bd(),wN(14,` and `),$s(15,`code`),wN(16,`<df-popover-body>`),bd(),wN(17,` sections. Clicking the trigger opens or closes the popover.`),bd(),Nv(18,`df-portal-common-code`,2),$s(19,`div`,1),Nv(20,`br`)(21,`df-demo-popover-basic`),bd(),Nv(22,`df-portal-common-title`,0),$s(23,`div`,1),wN(24,`Use the `),$s(25,`code`),wN(26,`size`),bd(),wN(27,` input to adjust the popover size. Supported values are `),$s(28,`code`),wN(29,`'sm'`),bd(),wN(30,`, `),$s(31,`code`),wN(32,`'md'`),bd(),wN(33,` (default) and `),$s(34,`code`),wN(35,`'lg'`),bd(),wN(36,`.`),bd(),Nv(37,`df-demo-popover-sizes-wrapped`,3)(38,`df-portal-common-title`,0),$s(39,`div`,1),wN(40,`It is recommended to use the default auto-placement behavior. This ensures that the popover is always visible and doesn't get cut off.`),bd(),$s(41,`div`,1),wN(42,`If you need to specify preferred placements, use the `),$s(43,`code`),wN(44,`placement`),bd(),wN(45,` input to control where the popover appears relative to its trigger.
Pass either a space-separated list or an array of placements, ordered by preference. The first placement that fits the viewport will be used.`),bd(),$s(46,`div`,1),wN(47,`Prefer the `),$s(48,`code`),wN(49,`'auto'`),bd(),wN(50,`, `),$s(51,`code`),wN(52,`'vertical'`),bd(),wN(53,` and `),$s(54,`code`),wN(55,`'horizontal'`),bd(),wN(56,` shortcuts so the positioning system can automatically adapt to the available
space. The `),$s(57,`code`),wN(58,`'start'`),bd(),wN(59,` and `),$s(60,`code`),wN(61,`'end'`),bd(),wN(62,` placements are direction-aware and automatically flip for right-to-left layouts.`),bd(),Nv(63,`df-demo-popover-placements-wrapped`,3)(64,`df-portal-common-title`,0),$s(65,`div`,1),wN(66,`Use `),$s(67,`code`),wN(68,`[(opened)]`),bd(),wN(69,`, or `),$s(70,`code`),wN(71,`[opened]`),bd(),wN(72,` and `),$s(73,`code`),wN(74,`(openedChange)`),bd(),wN(75,`, when the open state is owned by the parent component. The value is
updated whenever the popover opens or closes, including after a click on the trigger, a click outside or Escape. Use
`),$s(76,`code`),wN(77,`open()`),bd(),wN(78,`, `),$s(79,`code`),wN(80,`close()`),bd(),wN(81,` or `),$s(82,`code`),wN(83,`toggle()`),bd(),wN(84,` to open or close the popover from code. Set `),$s(85,`code`),wN(86,`[dfPopoverDisabled]="true"`),bd(),wN(87,` on the
trigger to prevent clicks from toggling it while keeping it as the popover anchor.`),bd(),$s(88,`div`,1),wN(89,`A click outside the trigger, the popover and its optional position target closes the popover during the capture phase
on the document element, before the click reaches its target.`),bd(),Nv(90,`df-demo-popover-programmatic-wrapped`,3)(91,`df-portal-common-title`,0),$s(92,`div`,1),wN(93,`By default, the popover is rendered inside its `),$s(94,`code`),wN(95,`<df-popover>`),bd(),wN(96,` element, so an ancestor that hides its overflow can clip
it. Set `),$s(97,`code`),wN(98,`container="body"`),bd(),wN(99,` to render the popover in the document body instead.`),bd(),$s(100,`div`,1),wN(101,`Inside an open modal, `),$s(102,`code`),wN(103,`container="body"`),bd(),wN(104,` renders the popover in the modal dialog instead, so that it stays in the top
layer above the modal. As with the default container, the modal edges can clip it.`),bd(),Nv(105,`df-demo-popover-container-wrapped`,3)(106,`df-portal-common-title`,0),$s(107,`div`,1),wN(108,`Set `),$s(109,`code`),wN(110,`[positionTarget]="field"`),bd(),wN(111,` on `),$s(112,`code`),wN(113,`<df-popover>`),bd(),wN(114,` to align it with an element such as `),$s(115,`code`),wN(116,`<input #field>`),bd(),wN(117,`. The trigger
still controls the popover and receives focus on close. Clicking the field keeps the popover open.`),bd()),o&2&&(Sv(`title`,a.f1),ib(18),Sv(`code`,a.f2)(`language`,a.f3),ib(4),Sv(`title`,a.f4),ib(15),Sv(`layout`,a.f9),ib(),Sv(`title`,a.f5),ib(25),Sv(`layout`,a.f9),ib(),Sv(`title`,a.f6),ib(26),Sv(`layout`,a.f9),ib(),Sv(`title`,a.f7),ib(14),Sv(`layout`,a.f9),ib(),Sv(`title`,a.f8))},dependencies:[r,p,j,L,U,R,q],encapsulation:2})}};export{Q as default};