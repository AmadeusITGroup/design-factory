import{n as p,t as f}from"./chunk-BY1Yw7bw.js";import"./chunk-CfZddDOK.js";import"./chunk-CELZ6rpv.js";import{n as j,t as L}from"./chunk-CSVoILkt.js";import{t as P}from"./chunk-DlnJKe6n.js";import{t as r}from"./chunk-BBv2B9Y_.js";import{a as Xe$1,c as me$1,i as P$1,l as xe$1,n as L$1,o as Ze$1,r as O,s as fe$1,t as De$1}from"./chunk-CP4H_h2l.js";import"./chunk-sVKikDLD.js";import{t as I}from"./chunk-Cuc-4BGR.js";import{A as M,Ai as en$1,Bt as sr,Cs as lS,Fo as Zv,Fs as p_,Gs as ss,Io as _N,K as rr,La as Od,Na as Np,Pa as Nv,Ps as pS,Qi as EE,Ra as Ov,Ri as qt$1,Ui as $s,Us as sM,Wo as bd,Zn as M$1,Zo as dS,ds as h_,ec as wE,eo as Sp,ga as JS,gs as it$1,gt as Jn,ha as JN,ho as WS,ii as c,io as TS,is as gS,kt as fn$1,ls as hS,ms as ib,ro as TE,rs as fv,st as mt$1,tc as wN,to as Sv,vn as p$1,ys as k$}from"./main-5OHVDNL4.js";import"./chunk-CFAOHDf-.js";function Oe(e,a){e&1&&wN(0,`First item`)}function Fe(e,a){e&1&&wN(0,`Content of the first accordion item.`)}function Le(e,a){e&1&&wN(0,`Second item`)}function Ve(e,a){e&1&&wN(0,`Content of the second accordion item.`)}function We(e,a){e&1&&wN(0,`Disabled item`)}function Re(e,a){e&1&&wN(0,`This item is disabled.`)}var $=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-basic`]],decls:10,vars:0,consts:[[`itemHeadingLevel`,`3`],[`expanded`,``],[`dfAccordionItemTitle`,``],[`dfAccordionItemBody`,``],[`disabled`,``]],template:function(t,r){t&1&&($s(0,`df-accordion`,0)(1,`df-accordion-item`,1),fv(2,Oe,1,0,`ng-template`,2)(3,Fe,1,0,`ng-template`,3),bd(),$s(4,`df-accordion-item`),fv(5,Le,1,0,`ng-template`,2)(6,Ve,1,0,`ng-template`,3),bd(),$s(7,`df-accordion-item`,4),fv(8,We,1,0,`ng-template`,2)(9,Re,1,0,`ng-template`,3),bd()())},dependencies:[L$1,Xe$1,P$1,O],encapsulation:2})}};function ze(e,a){e&1&&Nv(0,`df-demo-accordion-basic`)}function je(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Ue(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var ee=class e{constructor(){this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`accordion-basic.html`,code:`<df-accordion itemHeadingLevel="3">
  <df-accordion-item expanded>
    <ng-template dfAccordionItemTitle>First item</ng-template>
    <ng-template dfAccordionItemBody>Content of the first accordion item.</ng-template>
  </df-accordion-item>

  <df-accordion-item>
    <ng-template dfAccordionItemTitle>Second item</ng-template>
    <ng-template dfAccordionItemBody>Content of the second accordion item.</ng-template>
  </df-accordion-item>

  <df-accordion-item disabled>
    <ng-template dfAccordionItemTitle>Disabled item</ng-template>
    <ng-template dfAccordionItemBody>This item is disabled.</ng-template>
  </df-accordion-item>
</df-accordion>
`},{name:`accordion-basic.ts`,code:`import { Component } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-accordion-basic',
  templateUrl: './accordion-basic.html',
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
})
export class DfDemoAccordionBasic {}
`}];this.mainImport={name:`DfDemoAccordionBasic`,path:`accordion-basic`,tag:`df-demo-accordion-basic`};this.componentName=`Accordion`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,ze,1,0,`ng-template`,null,0,JN),lS(2,je,2,4,`df-portal-common-demo-compact`,1)(3,Ue,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[$,j,L,en$1],encapsulation:2})}};function He(e,a){e&1&&wN(0,`First item`)}function Ge(e,a){e&1&&wN(0,`Content of the first accordion item.`)}function Xe(e,a){e&1&&wN(0,`Second item`)}function Je(e,a){e&1&&wN(0,`Content of the second accordion item.`)}function qe(e,a){e&1&&wN(0,`Third item`)}function Ke(e,a){e&1&&wN(0,`Content of the third accordion item.`)}var te=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-close-others`]],decls:10,vars:0,consts:[[`itemHeadingLevel`,`3`,`closeOthers`,``],[`expanded`,``],[`dfAccordionItemTitle`,``],[`dfAccordionItemBody`,``]],template:function(t,r){t&1&&($s(0,`df-accordion`,0)(1,`df-accordion-item`,1),fv(2,He,1,0,`ng-template`,2)(3,Ge,1,0,`ng-template`,3),bd(),$s(4,`df-accordion-item`),fv(5,Xe,1,0,`ng-template`,2)(6,Je,1,0,`ng-template`,3),bd(),$s(7,`df-accordion-item`),fv(8,qe,1,0,`ng-template`,2)(9,Ke,1,0,`ng-template`,3),bd()())},dependencies:[L$1,Xe$1,P$1,O],encapsulation:2})}};function Qe(e,a){e&1&&Nv(0,`df-demo-accordion-close-others`)}function Ye(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Ze(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var ne=class e{constructor(){this.title=k$(`Single Panel Open`);this.layout=k$(`default`);this.files=[{name:`accordion-close-others.html`,code:`<df-accordion itemHeadingLevel="3" closeOthers>
  <df-accordion-item expanded>
    <ng-template dfAccordionItemTitle>First item</ng-template>
    <ng-template dfAccordionItemBody>Content of the first accordion item.</ng-template>
  </df-accordion-item>

  <df-accordion-item>
    <ng-template dfAccordionItemTitle>Second item</ng-template>
    <ng-template dfAccordionItemBody>Content of the second accordion item.</ng-template>
  </df-accordion-item>

  <df-accordion-item>
    <ng-template dfAccordionItemTitle>Third item</ng-template>
    <ng-template dfAccordionItemBody>Content of the third accordion item.</ng-template>
  </df-accordion-item>
</df-accordion>
`},{name:`accordion-close-others.ts`,code:`import { Component } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-accordion-close-others',
  templateUrl: './accordion-close-others.html',
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
})
export class DfDemoAccordionCloseOthers {}
`}];this.mainImport={name:`DfDemoAccordionCloseOthers`,path:`accordion-close-others`,tag:`df-demo-accordion-close-others`};this.componentName=`Accordion`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-close-others-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,Qe,1,0,`ng-template`,null,0,JN),lS(2,Ye,2,4,`df-portal-common-demo-compact`,1)(3,Ze,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[te,j,L,en$1],encapsulation:2})}};function $e(e,a){e&1&&wN(0,`First item`)}function et(e,a){e&1&&wN(0,`Content of the first accordion item.`)}function tt(e,a){e&1&&wN(0,`Second item`)}function nt(e,a){e&1&&wN(0,`Content of the second accordion item.`)}function ot(e,a){e&1&&wN(0,`Third item`)}function it(e,a){e&1&&wN(0,`Content of the third accordion item.`)}var oe=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-separator`]],decls:10,vars:0,consts:[[`itemHeadingLevel`,`3`,`separator`,``],[`expanded`,``],[`dfAccordionItemTitle`,``],[`dfAccordionItemBody`,``]],template:function(t,r){t&1&&($s(0,`df-accordion`,0)(1,`df-accordion-item`,1),fv(2,$e,1,0,`ng-template`,2)(3,et,1,0,`ng-template`,3),bd(),$s(4,`df-accordion-item`),fv(5,tt,1,0,`ng-template`,2)(6,nt,1,0,`ng-template`,3),bd(),$s(7,`df-accordion-item`),fv(8,ot,1,0,`ng-template`,2)(9,it,1,0,`ng-template`,3),bd()())},dependencies:[L$1,Xe$1,P$1,O],encapsulation:2})}};function at(e,a){e&1&&Nv(0,`df-demo-accordion-separator`)}function rt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function mt(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var ie=class e{constructor(){this.title=k$(`Separator`);this.layout=k$(`default`);this.files=[{name:`accordion-separator.html`,code:`<df-accordion itemHeadingLevel="3" separator>
  <df-accordion-item expanded>
    <ng-template dfAccordionItemTitle>First item</ng-template>
    <ng-template dfAccordionItemBody>Content of the first accordion item.</ng-template>
  </df-accordion-item>

  <df-accordion-item>
    <ng-template dfAccordionItemTitle>Second item</ng-template>
    <ng-template dfAccordionItemBody>Content of the second accordion item.</ng-template>
  </df-accordion-item>

  <df-accordion-item>
    <ng-template dfAccordionItemTitle>Third item</ng-template>
    <ng-template dfAccordionItemBody>Content of the third accordion item.</ng-template>
  </df-accordion-item>
</df-accordion>
`},{name:`accordion-separator.ts`,code:`import { Component } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-accordion-separator',
  templateUrl: './accordion-separator.html',
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
})
export class DfDemoAccordionSeparator {}
`}];this.mainImport={name:`DfDemoAccordionSeparator`,path:`accordion-separator`,tag:`df-demo-accordion-separator`};this.componentName=`Accordion`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-separator-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,at,1,0,`ng-template`,null,0,JN),lS(2,rt,2,4,`df-portal-common-demo-compact`,1)(3,mt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[oe,j,L,en$1],encapsulation:2})}};function ct(e,a){e&1&&wN(0,`First item`)}function dt(e,a){e&1&&wN(0,`Content of the first accordion item.`)}function lt(e,a){e&1&&wN(0,`Second item`)}function pt(e,a){e&1&&wN(0,`Content of the second accordion item.`)}function st(e,a){e&1&&wN(0,`Third item`)}function ft(e,a){e&1&&wN(0,`Content of the third accordion item.`)}var ae=class e{constructor(){this.subtitleType=it$1(`none`);this.addon=it$1(`none`);this.arrowPosition=it$1(`end`);ss(()=>{this.addon()!==`none`&&this.arrowPosition()===`start`&&this.arrowPosition.set(`end`)})}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-addons-subtitle`]],decls:37,vars:7,consts:[[`itemHeadingLevel`,`3`,3,`subtitleType`,`addon`,`arrowPosition`],[`expanded`,``,`subtitle`,`Additional info about first item`,`number`,`01`,`iconClass`,`fa-light fa-home`],[`dfAccordionItemTitle`,``],[`dfAccordionItemBody`,``],[`subtitle`,`Additional info about second item`,`number`,`02`,`iconClass`,`fa-light fa-user`],[`subtitle`,`Additional info about third item`,`number`,`03`,`iconClass`,`fa-light fa-cog`],[1,`my-6`],[1,`d-inline-grid`,`gap-4`,`align-items-center`,`demo-grid-columns`],[`id`,`subtitle-options`],[`appearance`,`outline`,`size`,`sm`,`aria-labelledby`,`subtitle-options`,3,`ngModelChange`,`ngModel`],[`value`,`none`],[`value`,`inline`],[`value`,`block`],[`id`,`addon-options`],[`appearance`,`outline`,`size`,`sm`,`aria-labelledby`,`addon-options`,3,`ngModelChange`,`ngModel`],[`value`,`number`],[`value`,`icon`],[`id`,`arrow-options`],[`appearance`,`outline`,`size`,`sm`,`aria-labelledby`,`arrow-options`,3,`ngModelChange`,`ngModel`],[`value`,`start`,3,`disabled`],[`value`,`end`]],template:function(t,r){t&1&&($s(0,`df-accordion`,0)(1,`df-accordion-item`,1),fv(2,ct,1,0,`ng-template`,2)(3,dt,1,0,`ng-template`,3),bd(),$s(4,`df-accordion-item`,4),fv(5,lt,1,0,`ng-template`,2)(6,pt,1,0,`ng-template`,3),bd(),$s(7,`df-accordion-item`,5),fv(8,st,1,0,`ng-template`,2)(9,ft,1,0,`ng-template`,3),bd()(),Nv(10,`df-separator`,6),$s(11,`div`,7)(12,`df-label`,8),wN(13,`Subtitle`),bd(),$s(14,`df-radio-button-group`,9),p_(),wE(`ngModelChange`,function(d){return _N(r.subtitleType,d)||(r.subtitleType=d),d}),$s(15,`df-radio-button`,10),wN(16,`None`),bd(),$s(17,`df-radio-button`,11),wN(18,`Inline`),bd(),$s(19,`df-radio-button`,12),wN(20,`Block`),bd()(),$s(21,`df-label`,13),wN(22,`Addon`),bd(),$s(23,`df-radio-button-group`,14),p_(),wE(`ngModelChange`,function(d){return _N(r.addon,d)||(r.addon=d),d}),$s(24,`df-radio-button`,10),wN(25,`None`),bd(),$s(26,`df-radio-button`,15),wN(27,`Numbers`),bd(),$s(28,`df-radio-button`,16),wN(29,`Icon`),bd()(),$s(30,`df-label`,17),wN(31,`Arrow`),bd(),$s(32,`df-radio-button-group`,18),p_(),wE(`ngModelChange`,function(d){return _N(r.arrowPosition,d)||(r.arrowPosition=d),d}),$s(33,`df-radio-button`,19),wN(34,`Left`),bd(),$s(35,`df-radio-button`,20),wN(36,`Right`),bd()()()),t&2&&(Sv(`subtitleType`,r.subtitleType())(`addon`,r.addon())(`arrowPosition`,r.arrowPosition()),ib(14),TE(`ngModel`,r.subtitleType),h_(),ib(9),TE(`ngModel`,r.addon),h_(),ib(9),TE(`ngModel`,r.arrowPosition),h_(),ib(),Sv(`disabled`,r.addon()!==`none`))},dependencies:[L$1,Xe$1,P$1,O,sr,Jn,fn$1,p$1,M,f,p],styles:[`.demo-grid-columns[_ngcontent-%COMP%]{grid-template-columns:auto auto}`]})}};function ut(e,a){e&1&&Nv(0,`df-demo-accordion-addons-subtitle`)}function gt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function yt(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var re=class e{constructor(){this.title=k$(`Addons & Subtitle`);this.layout=k$(`default`);this.files=[{name:`accordion-addons-subtitle.html`,code:`<df-accordion itemHeadingLevel="3" [subtitleType]="subtitleType()" [addon]="addon()" [arrowPosition]="arrowPosition()">
  <df-accordion-item expanded subtitle="Additional info about first item" number="01" iconClass="fa-light fa-home">
    <ng-template dfAccordionItemTitle>First item</ng-template>
    <ng-template dfAccordionItemBody>Content of the first accordion item.</ng-template>
  </df-accordion-item>

  <df-accordion-item subtitle="Additional info about second item" number="02" iconClass="fa-light fa-user">
    <ng-template dfAccordionItemTitle>Second item</ng-template>
    <ng-template dfAccordionItemBody>Content of the second accordion item.</ng-template>
  </df-accordion-item>

  <df-accordion-item subtitle="Additional info about third item" number="03" iconClass="fa-light fa-cog">
    <ng-template dfAccordionItemTitle>Third item</ng-template>
    <ng-template dfAccordionItemBody>Content of the third accordion item.</ng-template>
  </df-accordion-item>
</df-accordion>

<df-separator class="my-6" />

<div class="d-inline-grid gap-4 align-items-center demo-grid-columns">
  <df-label id="subtitle-options">Subtitle</df-label>
  <df-radio-button-group appearance="outline" size="sm" [(ngModel)]="subtitleType" aria-labelledby="subtitle-options">
    <df-radio-button value="none">None</df-radio-button>
    <df-radio-button value="inline">Inline</df-radio-button>
    <df-radio-button value="block">Block</df-radio-button>
  </df-radio-button-group>

  <df-label id="addon-options">Addon</df-label>
  <df-radio-button-group appearance="outline" size="sm" [(ngModel)]="addon" aria-labelledby="addon-options">
    <df-radio-button value="none">None</df-radio-button>
    <df-radio-button value="number">Numbers</df-radio-button>
    <df-radio-button value="icon">Icon</df-radio-button>
  </df-radio-button-group>

  <df-label id="arrow-options">Arrow</df-label>
  <df-radio-button-group appearance="outline" size="sm" [(ngModel)]="arrowPosition" aria-labelledby="arrow-options">
    <df-radio-button [disabled]="addon() !== 'none'" value="start">Left</df-radio-button>
    <df-radio-button value="end">Right</df-radio-button>
  </df-radio-button-group>
</div>
`},{name:`accordion-addons-subtitle.ts`,code:`import { Component, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/angular/buttongroup/radiobutton';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-accordion-addons-subtitle',
  templateUrl: './accordion-addons-subtitle.html',
  styles: \`
    .demo-grid-columns {
      grid-template-columns: auto auto;
    }
  \`,
  imports: [
    DfAccordion,
    DfAccordionItem,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    FormsModule,
    DfSeparator,
    DfLabel,
    DfRadioButtonGroup,
    DfRadioButton
  ]
})
export class DfDemoAccordionAddonsSubtitle {
  protected readonly subtitleType = signal<'block' | 'inline' | 'none'>('none');
  protected readonly addon = signal<'none' | 'icon' | 'number'>('none');
  protected readonly arrowPosition = signal<'start' | 'end'>('end');

  constructor() {
    effect(() => {
      if (this.addon() !== 'none' && this.arrowPosition() === 'start') {
        this.arrowPosition.set('end');
      }
    });
  }
}
`}];this.mainImport={name:`DfDemoAccordionAddonsSubtitle`,path:`accordion-addons-subtitle`,tag:`df-demo-accordion-addons-subtitle`};this.componentName=`Accordion`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-addons-subtitle-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,ut,1,0,`ng-template`,null,0,JN),lS(2,gt,2,4,`df-portal-common-demo-compact`,1)(3,yt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[ae,j,L,en$1],encapsulation:2})}};function bt(e,a){e&1&&wN(0,`First item`)}function Dt(e,a){e&1&&wN(0,`Content of the first accordion item.`)}function _t(e,a){e&1&&wN(0,`Second item`)}function xt(e,a){e&1&&wN(0,`Content of the second accordion item.`)}function Ct(e,a){e&1&&wN(0,`Third item`)}function vt(e,a){e&1&&wN(0,`Content of the third accordion item.`)}var me=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-programmatic-control`]],decls:36,vars:0,consts:[[`myAccordion`,``],[`thirdItem`,``],[`itemHeadingLevel`,`3`],[`id`,`programmatic-first`,`expanded`,``],[`dfAccordionItemTitle`,``],[`dfAccordionItemBody`,``],[`id`,`programmatic-second`],[`id`,`programmatic-third`],[1,`my-6`],[1,`d-inline-grid`,`gap-4`,`demo-grid-columns`],[1,`fw-semibold`,`mb-0`,`align-self-center`],[1,`d-flex`,`gap-2`,`flex-wrap`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,3,`click`]],template:function(t,r){if(t&1){let f=TS();$s(0,`df-accordion`,2,0)(2,`df-accordion-item`,3),fv(3,bt,1,0,`ng-template`,4)(4,Dt,1,0,`ng-template`,5),bd(),$s(5,`df-accordion-item`,6),fv(6,_t,1,0,`ng-template`,4)(7,xt,1,0,`ng-template`,5),bd(),$s(8,`df-accordion-item`,7,1),fv(10,Ct,1,0,`ng-template`,4)(11,vt,1,0,`ng-template`,5),bd()(),Nv(12,`df-separator`,8),$s(13,`div`,9)(14,`span`,10),wN(15,`Accordion API`),bd(),$s(16,`div`,11)(17,`button`,12),Zv(`click`,function(){Sp(f);let k=JS(1);return Np(k.toggle(`programmatic-first`))}),wN(18,` Toggle first `),bd(),$s(19,`button`,12),Zv(`click`,function(){Sp(f);let k=JS(1);return Np(k.expand(`programmatic-second`))}),wN(20,` Expand second `),bd(),$s(21,`button`,12),Zv(`click`,function(){Sp(f);let k=JS(1);return Np(k.collapse(`programmatic-second`))}),wN(22,` Collapse second `),bd(),$s(23,`button`,12),Zv(`click`,function(){Sp(f);let k=JS(1);return Np(k.expandAll())}),wN(24,`Expand all`),bd(),$s(25,`button`,12),Zv(`click`,function(){Sp(f);let k=JS(1);return Np(k.collapseAll())}),wN(26,`Collapse all`),bd()(),$s(27,`span`,10),wN(28,`Item API`),bd(),$s(29,`div`,11)(30,`button`,12),Zv(`click`,function(){Sp(f);let k=JS(9);return Np(k.toggle())}),wN(31,`Toggle third`),bd(),$s(32,`button`,12),Zv(`click`,function(){Sp(f);let k=JS(9);return Np(k.expand())}),wN(33,`Expand third`),bd(),$s(34,`button`,12),Zv(`click`,function(){Sp(f);let k=JS(9);return Np(k.collapse())}),wN(35,`Collapse third`),bd()()()}},dependencies:[L$1,Xe$1,P$1,O,M$1,p$1],styles:[`.demo-grid-columns[_ngcontent-%COMP%]{grid-template-columns:auto auto}`]})}};function At(e,a){e&1&&Nv(0,`df-demo-accordion-programmatic-control`)}function ht(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Tt(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var ce=class e{constructor(){this.title=k$(`Programmatic Control`);this.layout=k$(`default`);this.files=[{name:`accordion-programmatic-control.html`,code:`<df-accordion #myAccordion itemHeadingLevel="3">
  <df-accordion-item id="programmatic-first" expanded>
    <ng-template dfAccordionItemTitle>First item</ng-template>
    <ng-template dfAccordionItemBody>Content of the first accordion item.</ng-template>
  </df-accordion-item>

  <df-accordion-item id="programmatic-second">
    <ng-template dfAccordionItemTitle>Second item</ng-template>
    <ng-template dfAccordionItemBody>Content of the second accordion item.</ng-template>
  </df-accordion-item>

  <df-accordion-item #thirdItem id="programmatic-third">
    <ng-template dfAccordionItemTitle>Third item</ng-template>
    <ng-template dfAccordionItemBody>Content of the third accordion item.</ng-template>
  </df-accordion-item>
</df-accordion>

<df-separator class="my-6" />

<div class="d-inline-grid gap-4 demo-grid-columns">
  <span class="fw-semibold mb-0 align-self-center">Accordion API</span>
  <div class="d-flex gap-2 flex-wrap">
    <button dfButton appearance="outline" size="sm" (click)="myAccordion.toggle('programmatic-first')">
      Toggle first
    </button>
    <button dfButton appearance="outline" size="sm" (click)="myAccordion.expand('programmatic-second')">
      Expand second
    </button>
    <button dfButton appearance="outline" size="sm" (click)="myAccordion.collapse('programmatic-second')">
      Collapse second
    </button>
    <button dfButton appearance="outline" size="sm" (click)="myAccordion.expandAll()">Expand all</button>
    <button dfButton appearance="outline" size="sm" (click)="myAccordion.collapseAll()">Collapse all</button>
  </div>

  <span class="fw-semibold mb-0 align-self-center">Item API</span>
  <div class="d-flex gap-2 flex-wrap">
    <button dfButton appearance="outline" size="sm" (click)="thirdItem.toggle()">Toggle third</button>
    <button dfButton appearance="outline" size="sm" (click)="thirdItem.expand()">Expand third</button>
    <button dfButton appearance="outline" size="sm" (click)="thirdItem.collapse()">Collapse third</button>
  </div>
</div>
`},{name:`accordion-programmatic-control.ts`,code:`import { Component } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-accordion-programmatic-control',
  templateUrl: './accordion-programmatic-control.html',
  styles: \`
    .demo-grid-columns {
      grid-template-columns: auto auto;
    }
  \`,
  imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle, DfButton, DfSeparator]
})
export class DfDemoAccordionProgrammaticControl {}
`}];this.mainImport={name:`DfDemoAccordionProgrammaticControl`,path:`accordion-programmatic-control`,tag:`df-demo-accordion-programmatic-control`};this.componentName=`Accordion`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-programmatic-control-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,At,1,0,`ng-template`,null,0,JN),lS(2,ht,2,4,`df-portal-common-demo-compact`,1)(3,Tt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[me,j,L,en$1],encapsulation:2})}};function It(e,a){e&1&&wN(0,`First item`)}function St(e,a){e&1&&($s(0,`button`,12),wN(1,`Button label`),bd())}function Et(e,a){if(e&1){let t=TS();$s(0,`df-toggle`,14),wE(`checkedChange`,function(f){Sp(t);let d=WS(2);return _N(d.toggle1,f)||(d.toggle1=f),Np(f)}),wN(1),bd()}if(e&2){let t=WS(2);TE(`checked`,t.toggle1),ib(),Od(` `,t.toggle1()?`On`:`Off`,` `)}}function wt(e,a){if(e&1&&lS(0,St,2,0,`button`,12)(1,Et,2,2,`df-toggle`,13),e&2){let t=WS();dS(t.interactiveType()===`button`?0:1)}}function Nt(e,a){e&1&&wN(0,`Content of the first accordion item.`)}function Bt(e,a){e&1&&wN(0,`Second item`)}function Mt(e,a){e&1&&($s(0,`button`,12),wN(1,`Button label`),bd())}function Pt(e,a){if(e&1){let t=TS();$s(0,`df-toggle`,16),wE(`checkedChange`,function(f){Sp(t);let d=WS(2);return _N(d.toggle2,f)||(d.toggle2=f),Np(f)}),wN(1),bd()}if(e&2){let t=WS(2);TE(`checked`,t.toggle2),ib(),Od(` `,t.toggle2()?`On`:`Off`,` `)}}function kt(e,a){if(e&1&&lS(0,Mt,2,0,`button`,12)(1,Pt,2,2,`df-toggle`,15),e&2){let t=WS();dS(t.interactiveType()===`button`?0:1)}}function Ot(e,a){e&1&&wN(0,`Content of the second accordion item.`)}function Ft(e,a){e&1&&wN(0,`Disabled item`)}function Lt(e,a){e&1&&($s(0,`button`,17),wN(1,`Button label`),bd())}function Vt(e,a){if(e&1){let t=TS();$s(0,`df-toggle`,19),wE(`checkedChange`,function(f){Sp(t);let d=WS(2);return _N(d.toggle3,f)||(d.toggle3=f),Np(f)}),wN(1),bd()}if(e&2){let t=WS(2);TE(`checked`,t.toggle3),ib(),Od(` `,t.toggle3()?`On`:`Off`,` `)}}function Wt(e,a){if(e&1&&lS(0,Lt,2,0,`button`,17)(1,Vt,2,2,`df-toggle`,18),e&2){let t=WS();dS(t.interactiveType()===`button`?0:1)}}function Rt(e,a){e&1&&wN(0,`Content of the third accordion item.`)}var de=class e{constructor(){this.interactiveType=it$1(`button`);this.toggle1=it$1(!1);this.toggle2=it$1(!1);this.toggle3=it$1(!1)}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-interactive`]],decls:22,vars:1,consts:[[`itemHeadingLevel`,`3`,`arrowPosition`,`start`],[`expanded`,``],[`dfAccordionItemTitle`,``],[`dfAccordionItemInteractiveSection`,``],[`dfAccordionItemBody`,``],[`disabled`,``],[1,`my-6`],[1,`d-inline-grid`,`gap-4`,`align-items-center`,`demo-grid-columns`],[`id`,`interactive-options`],[`appearance`,`outline`,`size`,`sm`,`aria-labelledby`,`interactive-options`,3,`valueChange`,`value`],[`value`,`button`],[`value`,`toggle`],[`dfButton`,``,`appearance`,`outline`],[`aria-label`,`First item`,3,`checked`],[`aria-label`,`First item`,3,`checkedChange`,`checked`],[`aria-label`,`Second item`,3,`checked`],[`aria-label`,`Second item`,3,`checkedChange`,`checked`],[`dfButton`,``,`appearance`,`outline`,`disabled`,``],[`aria-label`,`Third item`,`disabled`,``,3,`checked`],[`aria-label`,`Third item`,`disabled`,``,3,`checkedChange`,`checked`]],template:function(t,r){t&1&&($s(0,`df-accordion`,0)(1,`df-accordion-item-interactive`,1),fv(2,It,1,0,`ng-template`,2)(3,wt,2,1,`ng-template`,3)(4,Nt,1,0,`ng-template`,4),bd(),$s(5,`df-accordion-item-interactive`),fv(6,Bt,1,0,`ng-template`,2)(7,kt,2,1,`ng-template`,3)(8,Ot,1,0,`ng-template`,4),bd(),$s(9,`df-accordion-item-interactive`,5),fv(10,Ft,1,0,`ng-template`,2)(11,Wt,2,1,`ng-template`,3)(12,Rt,1,0,`ng-template`,4),bd()(),Nv(13,`df-separator`,6),$s(14,`div`,7)(15,`df-label`,8),wN(16,`Interactive element`),bd(),$s(17,`df-radio-button-group`,9),wE(`valueChange`,function(d){return _N(r.interactiveType,d)||(r.interactiveType=d),d}),$s(18,`df-radio-button`,10),wN(19,`Button`),bd(),$s(20,`df-radio-button`,11),wN(21,`Toggle`),bd()()()),t&2&&(ib(17),TE(`value`,r.interactiveType))},dependencies:[L$1,Ze$1,De$1,P$1,O,M$1,p$1,M,f,p,I],styles:[`.demo-grid-columns[_ngcontent-%COMP%]{grid-template-columns:auto auto}`]})}};function zt(e,a){e&1&&Nv(0,`df-demo-accordion-interactive`)}function jt(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Ut(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var le=class e{constructor(){this.title=k$(`Interactive`);this.layout=k$(`default`);this.files=[{name:`accordion-interactive.html`,code:`<df-accordion itemHeadingLevel="3" arrowPosition="start">
  <df-accordion-item-interactive expanded>
    <ng-template dfAccordionItemTitle>First item</ng-template>
    <ng-template dfAccordionItemInteractiveSection>
      @if (interactiveType() === 'button') {
        <button dfButton appearance="outline">Button label</button>
      } @else {
        <df-toggle [(checked)]="toggle1" aria-label="First item">
          {{ toggle1() ? 'On' : 'Off' }}
        </df-toggle>
      }
    </ng-template>
    <ng-template dfAccordionItemBody>Content of the first accordion item.</ng-template>
  </df-accordion-item-interactive>

  <df-accordion-item-interactive>
    <ng-template dfAccordionItemTitle>Second item</ng-template>
    <ng-template dfAccordionItemInteractiveSection>
      @if (interactiveType() === 'button') {
        <button dfButton appearance="outline">Button label</button>
      } @else {
        <df-toggle [(checked)]="toggle2" aria-label="Second item">
          {{ toggle2() ? 'On' : 'Off' }}
        </df-toggle>
      }
    </ng-template>
    <ng-template dfAccordionItemBody>Content of the second accordion item.</ng-template>
  </df-accordion-item-interactive>

  <df-accordion-item-interactive disabled>
    <ng-template dfAccordionItemTitle>Disabled item</ng-template>
    <ng-template dfAccordionItemInteractiveSection>
      @if (interactiveType() === 'button') {
        <button dfButton appearance="outline" disabled>Button label</button>
      } @else {
        <df-toggle [(checked)]="toggle3" aria-label="Third item" disabled>
          {{ toggle3() ? 'On' : 'Off' }}
        </df-toggle>
      }
    </ng-template>
    <ng-template dfAccordionItemBody>Content of the third accordion item.</ng-template>
  </df-accordion-item-interactive>
</df-accordion>

<df-separator class="my-6" />

<div class="d-inline-grid gap-4 align-items-center demo-grid-columns">
  <df-label id="interactive-options">Interactive element</df-label>
  <df-radio-button-group
    appearance="outline"
    size="sm"
    [(value)]="interactiveType"
    aria-labelledby="interactive-options"
  >
    <df-radio-button value="button">Button</df-radio-button>
    <df-radio-button value="toggle">Toggle</df-radio-button>
  </df-radio-button-group>
</div>
`},{name:`accordion-interactive.ts`,code:`import { Component, signal } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItemBody,
  DfAccordionItemInteractive,
  DfAccordionItemInteractiveSection,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfButton } from '@design-factory/angular/button';
import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/angular/buttongroup/radiobutton';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-accordion-interactive',
  templateUrl: './accordion-interactive.html',
  styles: \`
    .demo-grid-columns {
      grid-template-columns: auto auto;
    }
  \`,
  imports: [
    DfAccordion,
    DfAccordionItemInteractive,
    DfAccordionItemInteractiveSection,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfButton,
    DfSeparator,
    DfLabel,
    DfRadioButtonGroup,
    DfRadioButton,
    DfToggle
  ]
})
export class DfDemoAccordionInteractive {
  protected readonly interactiveType = signal<'button' | 'toggle'>('button');
  protected readonly toggle1 = signal(false);
  protected readonly toggle2 = signal(false);
  protected readonly toggle3 = signal(false);
}
`}];this.mainImport={name:`DfDemoAccordionInteractive`,path:`accordion-interactive`,tag:`df-demo-accordion-interactive`};this.componentName=`Accordion`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-interactive-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,zt,1,0,`ng-template`,null,0,JN),lS(2,jt,2,4,`df-portal-common-demo-compact`,1)(3,Ut,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[de,j,L,en$1],encapsulation:2})}};function Ht(e,a){e&1&&wN(0,`First item`)}function Gt(e,a){e&1&&($s(0,`button`,21),wN(1,`Button label`),bd())}function Xt(e,a){if(e&1){let t=TS();$s(0,`df-toggle`,23),wE(`checkedChange`,function(f){Sp(t);let d=WS(2);return _N(d.toggle1,f)||(d.toggle1=f),Np(f)}),wN(1),bd()}if(e&2){let t=WS(2);TE(`checked`,t.toggle1),ib(),Od(` `,t.toggle1()?`On`:`Off`,` `)}}function Jt(e,a){if(e&1&&lS(0,Gt,2,0,`button`,21)(1,Xt,2,2,`df-toggle`,22),e&2){let t=WS();dS(t.interactiveType()===`button`?0:1)}}function qt(e,a){e&1&&wN(0,`Content of the first accordion item.`)}function Kt(e,a){e&1&&wN(0,`Second item`)}function Qt(e,a){e&1&&($s(0,`button`,21),wN(1,`Button label`),bd())}function Yt(e,a){if(e&1){let t=TS();$s(0,`df-toggle`,25),wE(`checkedChange`,function(f){Sp(t);let d=WS(2);return _N(d.toggle2,f)||(d.toggle2=f),Np(f)}),wN(1),bd()}if(e&2){let t=WS(2);TE(`checked`,t.toggle2),ib(),Od(` `,t.toggle2()?`On`:`Off`,` `)}}function Zt(e,a){if(e&1&&lS(0,Qt,2,0,`button`,21)(1,Yt,2,2,`df-toggle`,24),e&2){let t=WS();dS(t.interactiveType()===`button`?0:1)}}function $t(e,a){e&1&&wN(0,`Content of the second accordion item.`)}function en(e,a){e&1&&wN(0,`Disabled item`)}function tn(e,a){e&1&&($s(0,`button`,26),wN(1,`Button label`),bd())}function nn(e,a){if(e&1){let t=TS();$s(0,`df-toggle`,28),wE(`checkedChange`,function(f){Sp(t);let d=WS(2);return _N(d.toggle3,f)||(d.toggle3=f),Np(f)}),wN(1),bd()}if(e&2){let t=WS(2);TE(`checked`,t.toggle3),ib(),Od(` `,t.toggle3()?`On`:`Off`,` `)}}function on(e,a){if(e&1&&lS(0,tn,2,0,`button`,26)(1,nn,2,2,`df-toggle`,27),e&2){let t=WS();dS(t.interactiveType()===`button`?0:1)}}function an(e,a){e&1&&wN(0,`Content of the third accordion item.`)}var pe=class e{constructor(){this.interactiveType=it$1(`button`);this.subtitleType=it$1(`none`);this.addon=it$1(`none`);this.toggle1=it$1(!1);this.toggle2=it$1(!1);this.toggle3=it$1(!1)}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-interactive-addons-subtitle`]],decls:38,vars:5,consts:[[`itemHeadingLevel`,`3`,`arrowPosition`,`start`,3,`subtitleType`,`addon`],[`expanded`,``,`subtitle`,`Additional info about first item`,`number`,`01`,`iconClass`,`fa-light fa-home`],[`dfAccordionItemTitle`,``],[`dfAccordionItemInteractiveSection`,``],[`dfAccordionItemBody`,``],[`subtitle`,`Additional info about second item`,`number`,`02`,`iconClass`,`fa-light fa-user`],[`disabled`,``,`subtitle`,`Additional info about third item`,`number`,`03`,`iconClass`,`fa-light fa-cog`],[1,`my-6`],[1,`d-inline-grid`,`gap-4`,`align-items-center`,`demo-grid-columns`],[`id`,`combined-interactive-options`],[`appearance`,`outline`,`size`,`sm`,`aria-labelledby`,`combined-interactive-options`,3,`valueChange`,`value`],[`value`,`button`],[`value`,`toggle`],[`id`,`combined-subtitle-options`],[`appearance`,`outline`,`size`,`sm`,`aria-labelledby`,`combined-subtitle-options`,3,`valueChange`,`value`],[`value`,`none`],[`value`,`block`],[`id`,`combined-addon-options`],[`appearance`,`outline`,`size`,`sm`,`aria-labelledby`,`combined-addon-options`,3,`valueChange`,`value`],[`value`,`number`],[`value`,`icon`],[`dfButton`,``,`appearance`,`outline`],[`aria-label`,`First item`,3,`checked`],[`aria-label`,`First item`,3,`checkedChange`,`checked`],[`aria-label`,`Second item`,3,`checked`],[`aria-label`,`Second item`,3,`checkedChange`,`checked`],[`dfButton`,``,`appearance`,`outline`,`disabled`,``],[`aria-label`,`Third item`,`disabled`,``,3,`checked`],[`aria-label`,`Third item`,`disabled`,``,3,`checkedChange`,`checked`]],template:function(t,r){t&1&&($s(0,`df-accordion`,0)(1,`df-accordion-item-interactive`,1),fv(2,Ht,1,0,`ng-template`,2)(3,Jt,2,1,`ng-template`,3)(4,qt,1,0,`ng-template`,4),bd(),$s(5,`df-accordion-item-interactive`,5),fv(6,Kt,1,0,`ng-template`,2)(7,Zt,2,1,`ng-template`,3)(8,$t,1,0,`ng-template`,4),bd(),$s(9,`df-accordion-item-interactive`,6),fv(10,en,1,0,`ng-template`,2)(11,on,2,1,`ng-template`,3)(12,an,1,0,`ng-template`,4),bd()(),Nv(13,`df-separator`,7),$s(14,`div`,8)(15,`df-label`,9),wN(16,`Interactive element`),bd(),$s(17,`df-radio-button-group`,10),wE(`valueChange`,function(d){return _N(r.interactiveType,d)||(r.interactiveType=d),d}),$s(18,`df-radio-button`,11),wN(19,`Button`),bd(),$s(20,`df-radio-button`,12),wN(21,`Toggle`),bd()(),$s(22,`df-label`,13),wN(23,`Subtitle`),bd(),$s(24,`df-radio-button-group`,14),wE(`valueChange`,function(d){return _N(r.subtitleType,d)||(r.subtitleType=d),d}),$s(25,`df-radio-button`,15),wN(26,`None`),bd(),$s(27,`df-radio-button`,16),wN(28,`Block`),bd()(),$s(29,`df-label`,17),wN(30,`Addon`),bd(),$s(31,`df-radio-button-group`,18),wE(`valueChange`,function(d){return _N(r.addon,d)||(r.addon=d),d}),$s(32,`df-radio-button`,15),wN(33,`None`),bd(),$s(34,`df-radio-button`,19),wN(35,`Numbers`),bd(),$s(36,`df-radio-button`,20),wN(37,`Icon`),bd()()()),t&2&&(Sv(`subtitleType`,r.subtitleType())(`addon`,r.addon()),ib(17),TE(`value`,r.interactiveType),ib(7),TE(`value`,r.subtitleType),ib(7),TE(`value`,r.addon))},dependencies:[L$1,Ze$1,De$1,P$1,O,M$1,p$1,M,f,p,I],styles:[`.demo-grid-columns[_ngcontent-%COMP%]{grid-template-columns:auto auto}`]})}};function rn(e,a){e&1&&Nv(0,`df-demo-accordion-interactive-addons-subtitle`)}function mn(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function cn(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var se=class e{constructor(){this.title=k$(`Interactive with Addons & Subtitle`);this.layout=k$(`default`);this.files=[{name:`accordion-interactive-addons-subtitle.html`,code:`<df-accordion itemHeadingLevel="3" [subtitleType]="subtitleType()" [addon]="addon()" arrowPosition="start">
  <df-accordion-item-interactive
    expanded
    subtitle="Additional info about first item"
    number="01"
    iconClass="fa-light fa-home"
  >
    <ng-template dfAccordionItemTitle>First item</ng-template>
    <ng-template dfAccordionItemInteractiveSection>
      @if (interactiveType() === 'button') {
        <button dfButton appearance="outline">Button label</button>
      } @else {
        <df-toggle [(checked)]="toggle1" aria-label="First item">
          {{ toggle1() ? 'On' : 'Off' }}
        </df-toggle>
      }
    </ng-template>
    <ng-template dfAccordionItemBody>Content of the first accordion item.</ng-template>
  </df-accordion-item-interactive>

  <df-accordion-item-interactive subtitle="Additional info about second item" number="02" iconClass="fa-light fa-user">
    <ng-template dfAccordionItemTitle>Second item</ng-template>
    <ng-template dfAccordionItemInteractiveSection>
      @if (interactiveType() === 'button') {
        <button dfButton appearance="outline">Button label</button>
      } @else {
        <df-toggle [(checked)]="toggle2" aria-label="Second item">
          {{ toggle2() ? 'On' : 'Off' }}
        </df-toggle>
      }
    </ng-template>
    <ng-template dfAccordionItemBody>Content of the second accordion item.</ng-template>
  </df-accordion-item-interactive>

  <df-accordion-item-interactive
    disabled
    subtitle="Additional info about third item"
    number="03"
    iconClass="fa-light fa-cog"
  >
    <ng-template dfAccordionItemTitle>Disabled item</ng-template>
    <ng-template dfAccordionItemInteractiveSection>
      @if (interactiveType() === 'button') {
        <button dfButton appearance="outline" disabled>Button label</button>
      } @else {
        <df-toggle [(checked)]="toggle3" aria-label="Third item" disabled>
          {{ toggle3() ? 'On' : 'Off' }}
        </df-toggle>
      }
    </ng-template>
    <ng-template dfAccordionItemBody>Content of the third accordion item.</ng-template>
  </df-accordion-item-interactive>
</df-accordion>

<df-separator class="my-6" />

<div class="d-inline-grid gap-4 align-items-center demo-grid-columns">
  <df-label id="combined-interactive-options">Interactive element</df-label>
  <df-radio-button-group
    appearance="outline"
    size="sm"
    [(value)]="interactiveType"
    aria-labelledby="combined-interactive-options"
  >
    <df-radio-button value="button">Button</df-radio-button>
    <df-radio-button value="toggle">Toggle</df-radio-button>
  </df-radio-button-group>

  <df-label id="combined-subtitle-options">Subtitle</df-label>
  <df-radio-button-group
    appearance="outline"
    size="sm"
    [(value)]="subtitleType"
    aria-labelledby="combined-subtitle-options"
  >
    <df-radio-button value="none">None</df-radio-button>
    <df-radio-button value="block">Block</df-radio-button>
  </df-radio-button-group>

  <df-label id="combined-addon-options">Addon</df-label>
  <df-radio-button-group appearance="outline" size="sm" [(value)]="addon" aria-labelledby="combined-addon-options">
    <df-radio-button value="none">None</df-radio-button>
    <df-radio-button value="number">Numbers</df-radio-button>
    <df-radio-button value="icon">Icon</df-radio-button>
  </df-radio-button-group>
</div>
`},{name:`accordion-interactive-addons-subtitle.ts`,code:`import { Component, signal } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItemBody,
  DfAccordionItemInteractive,
  DfAccordionItemInteractiveSection,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfButton } from '@design-factory/angular/button';
import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/angular/buttongroup/radiobutton';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-accordion-interactive-addons-subtitle',
  templateUrl: './accordion-interactive-addons-subtitle.html',
  styles: \`
    .demo-grid-columns {
      grid-template-columns: auto auto;
    }
  \`,
  imports: [
    DfAccordion,
    DfAccordionItemInteractive,
    DfAccordionItemInteractiveSection,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfButton,
    DfSeparator,
    DfLabel,
    DfRadioButtonGroup,
    DfRadioButton,
    DfToggle
  ]
})
export class DfDemoAccordionInteractiveAddonsSubtitle {
  protected readonly interactiveType = signal<'button' | 'toggle'>('button');
  protected readonly subtitleType = signal<'block' | 'none'>('none');
  protected readonly addon = signal<'none' | 'icon' | 'number'>('none');

  protected readonly toggle1 = signal(false);
  protected readonly toggle2 = signal(false);
  protected readonly toggle3 = signal(false);
}
`}];this.mainImport={name:`DfDemoAccordionInteractiveAddonsSubtitle`,path:`accordion-interactive-addons-subtitle`,tag:`df-demo-accordion-interactive-addons-subtitle`};this.componentName=`Accordion`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-interactive-addons-subtitle-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,rn,1,0,`ng-template`,null,0,JN),lS(2,mn,2,4,`df-portal-common-demo-compact`,1)(3,cn,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[pe,j,L,en$1],encapsulation:2})}};function dn(e,a){e&1&&wN(0,`Basic plan`)}function ln(e,a){e&1&&wN(0,`Includes essential features for small teams.`)}function pn(e,a){e&1&&wN(0,`Pro plan`)}function sn(e,a){e&1&&wN(0,`Advanced features with priority support.`)}function fn(e,a){e&1&&wN(0,`Enterprise plan`)}function un(e,a){e&1&&wN(0,`Full platform access with dedicated account management.`)}var fe=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-selectable`]],decls:10,vars:0,consts:[[`itemHeadingLevel`,`3`,`ariaLabel`,`Choose a plan`],[`value`,`basic`,`expanded`,``],[`dfAccordionItemTitle`,``],[`dfAccordionItemBody`,``],[`value`,`pro`],[`value`,`enterprise`]],template:function(t,r){t&1&&($s(0,`df-accordion-selectable`,0)(1,`df-accordion-item-selectable`,1),fv(2,dn,1,0,`ng-template`,2)(3,ln,1,0,`ng-template`,3),bd(),$s(4,`df-accordion-item-selectable`,4),fv(5,pn,1,0,`ng-template`,2)(6,sn,1,0,`ng-template`,3),bd(),$s(7,`df-accordion-item-selectable`,5),fv(8,fn,1,0,`ng-template`,2)(9,un,1,0,`ng-template`,3),bd()())},dependencies:[me$1,fe$1,P$1,O],encapsulation:2})}};function gn(e,a){e&1&&Nv(0,`df-demo-accordion-selectable`)}function yn(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function bn(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var ue=class e{constructor(){this.title=k$(`Selectable`);this.layout=k$(`default`);this.files=[{name:`accordion-selectable.html`,code:`<df-accordion-selectable itemHeadingLevel="3" ariaLabel="Choose a plan">
  <df-accordion-item-selectable value="basic" expanded>
    <ng-template dfAccordionItemTitle>Basic plan</ng-template>
    <ng-template dfAccordionItemBody>Includes essential features for small teams.</ng-template>
  </df-accordion-item-selectable>

  <df-accordion-item-selectable value="pro">
    <ng-template dfAccordionItemTitle>Pro plan</ng-template>
    <ng-template dfAccordionItemBody>Advanced features with priority support.</ng-template>
  </df-accordion-item-selectable>

  <df-accordion-item-selectable value="enterprise">
    <ng-template dfAccordionItemTitle>Enterprise plan</ng-template>
    <ng-template dfAccordionItemBody>Full platform access with dedicated account management.</ng-template>
  </df-accordion-item-selectable>
</df-accordion-selectable>
`},{name:`accordion-selectable.ts`,code:`import { Component } from '@angular/core';
import {
  DfAccordionItemBody,
  DfAccordionItemTitle,
  DfAccordionItemSelectable,
  DfAccordionSelectable
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-accordion-selectable',
  templateUrl: './accordion-selectable.html',
  imports: [DfAccordionSelectable, DfAccordionItemSelectable, DfAccordionItemBody, DfAccordionItemTitle]
})
export class DfDemoAccordionSelectable {}
`}];this.mainImport={name:`DfDemoAccordionSelectable`,path:`accordion-selectable`,tag:`df-demo-accordion-selectable`};this.componentName=`Accordion`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-selectable-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,gn,1,0,`ng-template`,null,0,JN),lS(2,yn,2,4,`df-portal-common-demo-compact`,1)(3,bn,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[fe,j,L,en$1],encapsulation:2})}};function Dn(e,a){if(e&1&&($s(0,`df-badge`,6),wN(1),bd()),e&2){let t=WS(2).$implicit;ib(),EE(t.badgeValue)}}function _n(e,a){if(e&1&&($s(0,`span`,5)(1,`span`),wN(2),bd(),lS(3,Dn,2,1,`df-badge`,6),bd()),e&2){let t=WS().$implicit;ib(2),EE(t.name),ib(),dS(t.badgeValue!==void 0?3:-1)}}function xn(e,a){if(e&1&&($s(0,`div`,7)(1,`span`),wN(2),bd(),Nv(3,`br`),$s(4,`span`),wN(5),bd()()),e&2){let t=WS(2).$implicit;ib(2),EE(t.subtitle),ib(3),EE(t.data)}}function Cn(e,a){if(e&1&&lS(0,xn,6,2,`div`,7),e&2){let t=WS().$implicit;dS(t.data||t.subtitle?0:-1)}}function vn(e,a){}function An(e,a){if(e&1&&fv(0,vn,0,0,`ng-template`,8),e&2){let t=WS().$implicit;Sv(`ngComponentOutlet`,t.content)}}function hn(e,a){if(e&1&&($s(0,`df-accordion-item-selectable`,1),fv(1,_n,4,2,`ng-template`,2)(2,Cn,1,1,`ng-template`,3)(3,An,1,1,`ng-template`,4),bd()),e&2){let t=a.$implicit;Sv(`id`,t.id)(`value`,t.value)}}var be=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-mastercard-content`]],decls:1,vars:0,template:function(t,r){t&1&&wN(0,`Components for Mastercard payment`)},encapsulation:2})}};var De=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-visa-content`]],decls:1,vars:0,template:function(t,r){t&1&&wN(0,`Components for Visa payment`)},encapsulation:2})}};var _e=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-paypal-content`]],decls:1,vars:0,template:function(t,r){t&1&&wN(0,`Components for Paypal payment`)},encapsulation:2})}};var ge=class e{constructor(){this.items=[{id:`panel1`,name:`Mastercard`,value:`method1`,badgeValue:`Charging fees`,subtitle:`John Smith 05/28`,data:`XXXX.1234`,content:be},{id:`panel2`,name:`Visa`,value:`method2`,badgeValue:`Charging fees`,content:De},{id:`panel3`,name:`Paypal`,value:`method3`,content:_e}];this.model=it$1(``);this.f=mt$1(this.model)}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-selectable-extended`]],decls:4,vars:2,consts:[[`ariaLabel`,`Payment method`,3,`itemHeadingLevel`,`formField`],[3,`id`,`value`],[`dfAccordionItemTitle`,``],[`dfAccordionItemSelectableSubsection`,``],[`dfAccordionItemBody`,``],[1,`d-flex`,`align-items-center`],[`type`,`warning`,`size`,`sm`,1,`ms-3`],[1,`fw-normal`,`lh-sm`],[3,`ngComponentOutlet`]],template:function(t,r){t&1&&($s(0,`form`)(1,`df-accordion-selectable`,0),p_(),hS(2,hn,4,2,`df-accordion-item-selectable`,1,pS),bd()()),t&2&&(ib(),Sv(`itemHeadingLevel`,3)(`formField`,r.f),h_(),ib(),gS(r.items))},dependencies:[c,me$1,fe$1,P$1,O,xe$1,rr,qt$1],encapsulation:2})}};function Tn(e,a){e&1&&Nv(0,`df-demo-accordion-selectable-extended`)}function In(e,a){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Sn(e,a){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var ye=class e{constructor(){this.title=k$(`Selectable Extended`);this.layout=k$(`default`);this.files=[{name:`accordion-selectable-extended.html`,code:`<form>
  <df-accordion-selectable [itemHeadingLevel]="3" ariaLabel="Payment method" [formField]="f">
    @for (item of items; track item) {
      <df-accordion-item-selectable [id]="item.id" [value]="item.value">
        <ng-template dfAccordionItemTitle>
          <span class="d-flex align-items-center">
            <span>{{ item.name }}</span>
            @if (item.badgeValue !== undefined) {
              <df-badge class="ms-3" type="warning" size="sm">{{ item.badgeValue }}</df-badge>
            }
          </span>
        </ng-template>
        <ng-template dfAccordionItemSelectableSubsection>
          @if (item.data || item.subtitle) {
            <div class="fw-normal lh-sm">
              <span>{{ item.subtitle }}</span>
              <br />
              <span>{{ item.data }}</span>
            </div>
          }
        </ng-template>
        <ng-template dfAccordionItemBody>
          <ng-template [ngComponentOutlet]="item.content" />
        </ng-template>
      </df-accordion-item-selectable>
    }
  </df-accordion-selectable>
</form>
`},{name:`accordion-selectable-extended.ts`,code:`import { Component, signal, Type } from '@angular/core';
import {
  DfAccordionSelectable,
  DfAccordionItemBody,
  DfAccordionItemSelectable,
  DfAccordionItemTitle,
  DfAccordionItemSelectableSubsection
} from '@design-factory/angular/accordion';
import { DfBadge } from '@design-factory/angular/badge';
import { form, FormField } from '@angular/forms/signals';
import { NgComponentOutlet } from '@angular/common';

@Component({
  selector: 'df-demo-accordion-mastercard-content',
  template: \`Components for Mastercard payment\`
})
class MastercardContentComponent {}

@Component({
  selector: 'df-demo-accordion-visa-content',
  template: \`Components for Visa payment\`
})
class VisaContentComponent {}

@Component({
  selector: 'df-demo-accordion-paypal-content',
  template: \`Components for Paypal payment\`
})
class PaypalContentComponent {}

type PaymentOption = {
  id: string;
  name: string;
  value: string;
  badgeValue?: string;
  subtitle?: string;
  data?: string;
  content: Type<any>;
};

@Component({
  selector: 'df-demo-accordion-selectable-extended',
  templateUrl: './accordion-selectable-extended.html',
  imports: [
    DfBadge,
    DfAccordionSelectable,
    DfAccordionItemSelectable,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfAccordionItemSelectableSubsection,
    FormField,
    NgComponentOutlet
  ]
})
export class DfDemoAccordionSelectableExtended {
  readonly items: PaymentOption[] = [
    {
      id: 'panel1',
      name: 'Mastercard',
      value: 'method1',
      badgeValue: 'Charging fees',
      subtitle: 'John Smith 05/28',
      data: 'XXXX.1234',
      content: MastercardContentComponent
    },
    {
      id: 'panel2',
      name: 'Visa',
      value: 'method2',
      badgeValue: 'Charging fees',
      content: VisaContentComponent
    },
    {
      id: 'panel3',
      name: 'Paypal',
      value: 'method3',
      content: PaypalContentComponent
    }
  ];

  readonly model = signal('');
  readonly f = form(this.model);
}
`}];this.mainImport={name:`DfDemoAccordionSelectableExtended`,path:`accordion-selectable-extended`,tag:`df-demo-accordion-selectable-extended`};this.componentName=`Accordion`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-selectable-extended-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,Tn,1,0,`ng-template`,null,0,JN),lS(2,In,2,4,`df-portal-common-demo-compact`,1)(3,Sn,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[ge,j,L,en$1],encapsulation:2})}};var xe=class e{constructor(){this.f1=`Basic Usage`;this.f2=`Single Panel Open`;this.f3=`Separator`;this.f4=`Addons & Subtitle`;this.f5=`Programmatic Control`;this.f6=`Interactive`;this.f7=`Interactive with Addons & Subtitle`;this.f8=`Selectable`;this.f9=`Selectable Extended`;this.f10=`compact`;this.f11=`warning`;this.f12=`Do not set the initial selection through form and item expanded`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`md-route-components-accordion-developer`]],decls:197,vars:22,consts:[[3,`title`],[1,`mb-5`],[3,`layout`],[3,`type`,`title`]],template:function(t,r){t&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use `),$s(3,`code`),wN(4,`df-accordion`),bd(),wN(5,` with `),$s(6,`code`),wN(7,`df-accordion-item`),bd(),wN(8,` elements. Each item takes a title and body via `),$s(9,`code`),wN(10,`ng-template`),bd(),wN(11,` directives.
Set `),$s(12,`code`),wN(13,`[expanded]="true"`),bd(),wN(14,` to expand an item by default. Use `),$s(15,`code`),wN(16,`[disabled]="true"`),bd(),wN(17,` to prevent interaction.`),bd(),Nv(18,`df-demo-accordion-basic-wrapped`,2)(19,`df-portal-common-title`,0),$s(20,`div`,1),wN(21,`Use the `),$s(22,`code`),wN(23,`closeOthers`),bd(),wN(24,` input to allow only one panel to be open at any given time.`),bd(),Nv(25,`df-demo-accordion-close-others-wrapped`,2)(26,`df-portal-common-title`,0),$s(27,`div`,1),wN(28,`Use the `),$s(29,`code`),wN(30,`separator`),bd(),wN(31,` input to add a visual divider between the header and body of expanded items.`),bd(),Nv(32,`df-demo-accordion-separator-wrapped`,2)(33,`df-portal-common-title`,0),$s(34,`div`,1),wN(35,`Accordion items support subtitles, numbering panels, and icons. Control the display with `),$s(36,`code`),wN(37,`subtitleType`),bd(),wN(38,` (`),$s(39,`code`),wN(40,`none`),bd(),wN(41,`, `),$s(42,`code`),wN(43,`inline`),bd(),wN(44,`, `),$s(45,`code`),wN(46,`block`),bd(),wN(47,`),
`),$s(48,`code`),wN(49,`addon`),bd(),wN(50,` (`),$s(51,`code`),wN(52,`none`),bd(),wN(53,`, `),$s(54,`code`),wN(55,`number`),bd(),wN(56,`, `),$s(57,`code`),wN(58,`icon`),bd(),wN(59,`), and `),$s(60,`code`),wN(61,`arrowPosition`),bd(),wN(62,` (`),$s(63,`code`),wN(64,`start`),bd(),wN(65,`, `),$s(66,`code`),wN(67,`end`),bd(),wN(68,`). When an addon is present, the arrow is forced to the opposite side.`),bd(),Nv(69,`df-demo-accordion-addons-subtitle-wrapped`,2)(70,`df-portal-common-title`,0),$s(71,`div`,1),wN(72,`Use the accordion's API to control items programmatically. Call `),$s(73,`code`),wN(74,`toggle(id)`),bd(),wN(75,`, `),$s(76,`code`),wN(77,`expand(id)`),bd(),wN(78,`, `),$s(79,`code`),wN(80,`collapse(id)`),bd(),wN(81,`,
`),$s(82,`code`),wN(83,`expandAll()`),bd(),wN(84,`, or `),$s(85,`code`),wN(86,`collapseAll()`),bd(),wN(87,` on the `),$s(88,`code`),wN(89,`DfAccordion`),bd(),wN(90,` instance obtained via a template reference variable.`),bd(),$s(91,`div`,1),wN(92,`Each of these methods accepts an optional `),$s(93,`code`),wN(94,`animated`),bd(),wN(95,` boolean argument. When provided, it overrides the
accordion's `),$s(96,`code`),wN(97,`[animated]`),bd(),wN(98,` setting for that single call: for example `),$s(99,`code`),wN(100,`expand(id, false)`),bd(),wN(101,` expands an item without
animation even on an animated accordion, and `),$s(102,`code`),wN(103,`collapse(id, true)`),bd(),wN(104,` animates the collapse even when `),$s(105,`code`),wN(106,`[animated]`),bd(),wN(107,` is
`),$s(108,`code`),wN(109,`false`),bd(),wN(110,`.`),bd(),Nv(111,`df-demo-accordion-programmatic-control-wrapped`,2)(112,`df-portal-common-title`,0),$s(113,`div`,1),wN(114,`Use `),$s(115,`code`),wN(116,`df-accordion-item-interactive`),bd(),wN(117,` to place an interactive element (a button or a toggle) inside the accordion header,
next to the expand/collapse arrow. Define the element via the `),$s(118,`code`),wN(119,`dfAccordionItemInteractiveSection`),bd(),wN(120,` template.`),bd(),Nv(121,`df-demo-accordion-interactive-wrapped`,2)(122,`df-portal-common-title`,0),$s(123,`div`,1),wN(124,`Combine the interactive variant with subtitles, icons, and numbers. The same addon and arrow constraints apply:
when an addon is present, the arrow is forced to the opposite side.`),bd(),Nv(125,`df-demo-accordion-interactive-addons-subtitle-wrapped`,2)(126,`df-portal-common-title`,0),$s(127,`div`,1),wN(128,`Use `),$s(129,`code`),wN(130,`df-accordion-selectable`),bd(),wN(131,` with `),$s(132,`code`),wN(133,`df-accordion-item-selectable`),bd(),wN(134,` for a radio-group pattern where expanding an item
selects it. Each item carries a `),$s(135,`code`),wN(136,`value`),bd(),wN(137,` emitted to the form control. Only one item can be open at a time.`),bd(),$s(138,`df-md-alert`,3)(139,`div`,1),wN(140,`Do not set the initial selection in two ways at once. When binding a field with `),$s(141,`code`),wN(142,`[formField]`),bd(),wN(143,`, set the initial
selection through the field's value, not with `),$s(144,`code`),wN(145,`[expanded]`),bd(),wN(146,` on an item. If both are used and disagree, the field value
wins and the `),$s(147,`code`),wN(148,`[expanded]`),bd(),wN(149,` item is collapsed; if the field value is empty, a `),$s(150,`code`),wN(151,`[expanded]`),bd(),wN(152,` item appears expanded but the
form value stays empty. Use `),$s(153,`code`),wN(154,`[formField]`),bd(),wN(155,` `),$s(156,`strong`),wN(157,`or`),bd(),wN(158,` `),$s(159,`code`),wN(160,`[expanded]`),bd(),wN(161,`, not both.`),bd()(),Nv(162,`df-demo-accordion-selectable-wrapped`,2)(163,`df-portal-common-title`,0),$s(164,`div`,1),wN(165,`Selectable items can be customized with badges in the title and a subsection below the header for extra details.
Use the `),$s(166,`code`),wN(167,`dfAccordionItemSelectableSubsection`),bd(),wN(168,` template to render additional content alongside the radio input.
Each item body is rendered via `),$s(169,`code`),wN(170,`NgComponentOutlet`),bd(),wN(171,` to allow fully dynamic content.`),bd(),$s(172,`df-md-alert`,3)(173,`div`,1),wN(174,`Do not set the initial selection in two ways at once. When binding a field with `),$s(175,`code`),wN(176,`[formField]`),bd(),wN(177,`, set the initial
selection through the field's value, not with `),$s(178,`code`),wN(179,`[expanded]`),bd(),wN(180,` on an item. If both are used and disagree, the field value
wins and the `),$s(181,`code`),wN(182,`[expanded]`),bd(),wN(183,` item is collapsed; if the field value is empty, a `),$s(184,`code`),wN(185,`[expanded]`),bd(),wN(186,` item appears expanded but the
form value stays empty. Use `),$s(187,`code`),wN(188,`[formField]`),bd(),wN(189,` `),$s(190,`strong`),wN(191,`or`),bd(),wN(192,` `),$s(193,`code`),wN(194,`[expanded]`),bd(),wN(195,`, not both.`),bd()(),Nv(196,`df-demo-accordion-selectable-extended-wrapped`,2)),t&2&&(Sv(`title`,r.f1),ib(18),Sv(`layout`,r.f10),ib(),Sv(`title`,r.f2),ib(6),Sv(`layout`,r.f10),ib(),Sv(`title`,r.f3),ib(6),Sv(`layout`,r.f10),ib(),Sv(`title`,r.f4),ib(36),Sv(`layout`,r.f10),ib(),Sv(`title`,r.f5),ib(41),Sv(`layout`,r.f10),ib(),Sv(`title`,r.f6),ib(9),Sv(`layout`,r.f10),ib(),Sv(`title`,r.f7),ib(3),Sv(`layout`,r.f10),ib(),Sv(`title`,r.f8),ib(12),Sv(`type`,r.f11)(`title`,r.f12),ib(24),Sv(`layout`,r.f10),ib(),Sv(`title`,r.f9),ib(9),Sv(`type`,r.f11)(`title`,r.f12),ib(24),Sv(`layout`,r.f10))},dependencies:[r,ee,ne,ie,re,ce,le,se,P,ue,ye],encapsulation:2})}};export{xe as default};