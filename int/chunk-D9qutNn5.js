import{p as x}from"./chunk--1lTN1FF.js";import"./chunk-DW3Jm5f5.js";import{t as c}from"./chunk-DdU3vX_E.js";import{n as j,t as L}from"./chunk-BYjrM6Vd.js";import{t as p}from"./chunk-C7fLrJap.js";import{t as P}from"./chunk-cxUW3Eif.js";import{t as r}from"./chunk-D8AHBVe_.js";import"./chunk-CDy5Ow4Y.js";import"./chunk-DVRlXJ5W.js";import{t as I}from"./chunk-CgDEfB8e.js";import{$a as Sv,$s as wN,Fa as Od,Gn as ce,Hn as Q$1,Ho as bd,Ia as Ov,K as rr,Kn as de,Ls as q$,Ma as Nv,N as g,No as Zv,Ns as p_,Oi as en,Po as _N,Qs as wE,Ro as aE,Sr as Ut,Un as Ue$1,Vi as $s,Vs as sM,Xi as EE,Yo as dS,Zn as M,_s as k$,di as Lt,fs as ib,j as M$1,js as pN,ls as h_,ma as JS,ms as it$1,n as Te,pa as JN,po as WS,qn as le,st as mt$1,to as TE,ts as fv,x as U$1,xs as lS}from"./main-QVZUXMDL.js";import"./chunk-CRxrZgbS.js";function we(o,r){o&1&&(Nv(0,`df-icon`,5),wN(1,` Summary`))}function _e(o,r){o&1&&wN(0,`Record summary.`)}function Ne(o,r){o&1&&wN(0,`Record details.`)}function Ee(o,r){o&1&&wN(0,`Record history.`)}var U=class o{static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-basic`]],decls:8,vars:0,consts:[[`aria-label`,`Record`],[`dfTabLabel`,``],[`dfTabContent`,``],[`label`,`Details`],[`label`,`History`,`disabled`,``],[1,`fa-light`,`fa-circle-info`]],template:function(e,i){e&1&&($s(0,`df-tabset`,0)(1,`df-tab`),fv(2,we,2,0,`ng-template`,1)(3,_e,1,0,`ng-template`,2),bd(),$s(4,`df-tab`,3),fv(5,Ne,1,0,`ng-template`,2),bd(),$s(6,`df-tab`,4),fv(7,Ee,1,0,`ng-template`,2),bd()())},dependencies:[le,Q$1,de,ce,Ut],encapsulation:2})}};function ke(o,r){o&1&&wN(0,`Record summary.`)}function Re(o,r){o&1&&wN(0,`Record details.`)}function Ie(o,r){o&1&&wN(0,`Record history.`)}var q=class o{constructor(){this.selected=it$1(`summary`);this.historyDisabled=it$1(!0)}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-selection`]],decls:16,vars:4,consts:[[`aria-label`,`Record selection`,3,`selectedChange`,`selected`],[`id`,`summary`,`label`,`Summary`],[`dfTabContent`,``],[`id`,`details`,`label`,`Details`],[`id`,`history`,`label`,`History`,3,`disabled`],[1,`mt-5`],[1,`d-flex`,`flex-wrap`,`align-items-center`,`gap-5`],[`dfButton`,``,`appearance`,`outline`,3,`click`],[`aria-label`,`Disable History`,3,`checkedChange`,`checked`]],template:function(e,i){e&1&&($s(0,`df-tabset`,0),wE(`selectedChange`,function(R){return _N(i.selected,R)||(i.selected=R),R}),$s(1,`df-tab`,1),fv(2,ke,1,0,`ng-template`,2),bd(),$s(3,`df-tab`,3),fv(4,Re,1,0,`ng-template`,2),bd(),$s(5,`df-tab`,4),fv(6,Ie,1,0,`ng-template`,2),bd()(),$s(7,`p`,5),wN(8,` Selected: `),$s(9,`code`),wN(10),bd()(),$s(11,`div`,6)(12,`button`,7),Zv(`click`,function(){return i.selected.set(`details`)}),wN(13,`Select Details`),bd(),$s(14,`df-toggle`,8),wE(`checkedChange`,function(R){return _N(i.historyDisabled,R)||(i.historyDisabled=R),R}),wN(15,`Disable History`),bd()()),e&2&&(TE(`selected`,i.selected),ib(5),Sv(`disabled`,i.historyDisabled()),ib(5),EE(i.selected()??`undefined`),ib(4),TE(`checked`,i.historyDisabled))},dependencies:[le,Q$1,ce,M,I],encapsulation:2})}};function Me(o,r){o&1&&Nv(0,`df-demo-tabset-selection`)}function Le(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Ae(o,r){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var W=class o{constructor(){this.title=k$(`Selection and disabled tabs`);this.layout=k$(`default`);this.files=[{name:`tabset-selection.ts`,code:`import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-tabset-selection',
  imports: [DfTabSet, DfTab, DfTabContent, DfButton, DfToggle],
  template: \`
    <df-tabset aria-label="Record selection" [(selected)]="selected">
      <df-tab id="summary" label="Summary">
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab id="details" label="Details">
        <ng-template dfTabContent>Record details.</ng-template>
      </df-tab>
      <df-tab id="history" label="History" [disabled]="historyDisabled()">
        <ng-template dfTabContent>Record history.</ng-template>
      </df-tab>
    </df-tabset>
    <p class="mt-5">
      Selected: <code>{{ selected() ?? 'undefined' }}</code>
    </p>
    <div class="d-flex flex-wrap align-items-center gap-5">
      <button dfButton appearance="outline" (click)="selected.set('details')">Select Details</button>
      <df-toggle [(checked)]="historyDisabled" aria-label="Disable History">Disable History</df-toggle>
    </div>
  \`
})
export class DfDemoTabsetSelection {
  readonly selected = signal<string | undefined>('summary');
  readonly historyDisabled = signal(true);
}
`}];this.mainImport={name:`DfDemoTabsetSelection`,path:`tabset-selection`,tag:`df-demo-tabset-selection`};this.componentName=`Tabset`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-selection-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Me,1,0,`ng-template`,null,0,JN),lS(2,Le,2,4,`df-portal-common-demo-compact`,1)(3,Ae,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[q,j,L,en],encapsulation:2})}};function Fe(o,r){if(o&1&&Nv(0,`df-icon`,6),o&2){WS();let e=JS(2);pN(e.isSelected()?`fa-solid`:`fa-light`)}}function Pe(o,r){o&1&&wN(0,`An icon-only label with an accessible name.`)}function Oe(o,r){o&1&&(Nv(0,`df-icon`,7),wN(1,` Details`))}function je(o,r){o&1&&wN(0,`An icon with text, supplied through a label template.`)}function Be(o,r){o&1&&wN(0,`A plain-text label.`)}var H=class o{static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-labels`]],decls:10,vars:0,consts:[[`history`,``],[`aria-label`,`Record labels`],[`aria-label`,`Record history`],[`dfTabLabel`,``],[`dfTabContent`,``],[`label`,`Summary`],[1,`fa-circle-info`],[1,`fa-light`,`fa-circle-info`]],template:function(e,i){e&1&&($s(0,`df-tabset`,1)(1,`df-tab`,2,0),fv(3,Fe,1,2,`ng-template`,3)(4,Pe,1,0,`ng-template`,4),bd(),$s(5,`df-tab`),fv(6,Oe,2,0,`ng-template`,3)(7,je,1,0,`ng-template`,4),bd(),$s(8,`df-tab`,5),fv(9,Be,1,0,`ng-template`,4),bd()())},dependencies:[le,Q$1,de,ce,Ut],encapsulation:2})}};function Ue(o,r){o&1&&Nv(0,`df-demo-tabset-labels`)}function qe(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function We(o,r){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var G=class o{constructor(){this.title=k$(`Labels`);this.layout=k$(`default`);this.files=[{name:`tabset-labels.ts`,code:`import { Component } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';
import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';

@Component({
  selector: 'df-demo-tabset-labels',
  imports: [DfTabSet, DfTab, DfTabLabel, DfTabContent, DfIcon],
  template: \`
    <df-tabset aria-label="Record labels">
      <df-tab #history aria-label="Record history">
        <ng-template dfTabLabel>
          <df-icon class="fa-circle-info" [class]="history.isSelected() ? 'fa-solid' : 'fa-light'" />
        </ng-template>
        <ng-template dfTabContent>An icon-only label with an accessible name.</ng-template>
      </df-tab>
      <df-tab>
        <ng-template dfTabLabel><df-icon class="fa-light fa-circle-info" /> Details</ng-template>
        <ng-template dfTabContent>An icon with text, supplied through a label template.</ng-template>
      </df-tab>
      <df-tab label="Summary">
        <ng-template dfTabContent>A plain-text label.</ng-template>
      </df-tab>
    </df-tabset>
  \`
})
export class DfDemoTabsetLabels {}
`}];this.mainImport={name:`DfDemoTabsetLabels`,path:`tabset-labels`,tag:`df-demo-tabset-labels`};this.componentName=`Tabset`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-labels-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Ue,1,0,`ng-template`,null,0,JN),lS(2,qe,2,4,`df-portal-common-demo-compact`,1)(3,We,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[H,j,L,en],encapsulation:2})}};function He(o,r){o&1&&wN(0,`Record summary.`)}function Ge(o,r){o&1&&wN(0,`Record details.`)}function Ke(o,r){o&1&&wN(0,`Record history.`)}var K=class o{constructor(){this.justified=it$1(!1)}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-alignment`]],decls:9,vars:3,consts:[[`aria-label`,`Record alignment`,3,`alignment`],[`label`,`Summary`],[`dfTabContent`,``],[`label`,`Travel details`],[`label`,`Payment history`],[`aria-label`,`Alignment`,1,`mt-5`,3,`checkedChange`,`checked`]],template:function(e,i){e&1&&($s(0,`df-tabset`,0)(1,`df-tab`,1),fv(2,He,1,0,`ng-template`,2),bd(),$s(3,`df-tab`,3),fv(4,Ge,1,0,`ng-template`,2),bd(),$s(5,`df-tab`,4),fv(6,Ke,1,0,`ng-template`,2),bd()(),$s(7,`df-toggle`,5),wE(`checkedChange`,function(R){return _N(i.justified,R)||(i.justified=R),R}),wN(8),bd()),e&2&&(Sv(`alignment`,i.justified()?`justified`:`start`),ib(7),TE(`checked`,i.justified),ib(),Od(` `,i.justified()?`Justified`:`Start`,` `))},dependencies:[le,Q$1,ce,I],encapsulation:2})}};function Je(o,r){o&1&&Nv(0,`df-demo-tabset-alignment`)}function Ye(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function ze(o,r){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var J=class o{constructor(){this.title=k$(`Alignment`);this.layout=k$(`default`);this.files=[{name:`tabset-alignment.ts`,code:`import { Component, signal } from '@angular/core';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-tabset-alignment',
  imports: [DfTabSet, DfTab, DfTabContent, DfToggle],
  template: \`
    <df-tabset aria-label="Record alignment" [alignment]="justified() ? 'justified' : 'start'">
      <df-tab label="Summary">
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab label="Travel details">
        <ng-template dfTabContent>Record details.</ng-template>
      </df-tab>
      <df-tab label="Payment history">
        <ng-template dfTabContent>Record history.</ng-template>
      </df-tab>
    </df-tabset>
    <df-toggle class="mt-5" [(checked)]="justified" aria-label="Alignment">
      {{ justified() ? 'Justified' : 'Start' }}
    </df-toggle>
  \`
})
export class DfDemoTabsetAlignment {
  readonly justified = signal(false);
}
`}];this.mainImport={name:`DfDemoTabsetAlignment`,path:`tabset-alignment`,tag:`df-demo-tabset-alignment`};this.componentName=`Tabset`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-alignment-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Je,1,0,`ng-template`,null,0,JN),lS(2,Ye,2,4,`df-portal-common-demo-compact`,1)(3,ze,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[K,j,L,en],encapsulation:2})}};function Qe(o,r){o&1&&wN(0,`Record summary.`)}function Ve(o,r){o&1&&wN(0,`Record details.`)}var Y=class o{static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-within-card`]],decls:6,vars:0,consts:[[`aria-label`,`Record card`,`alignment`,`justified`],[`label`,`Summary`],[`dfTabContent`,``],[`label`,`Details`]],template:function(e,i){e&1&&($s(0,`df-card`)(1,`df-tabset`,0)(2,`df-tab`,1),fv(3,Qe,1,0,`ng-template`,2),bd(),$s(4,`df-tab`,3),fv(5,Ve,1,0,`ng-template`,2),bd()()())},dependencies:[x,le,Q$1,ce],encapsulation:2})}};function Xe(o,r){o&1&&Nv(0,`df-demo-tabset-within-card`)}function Ze(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function $e(o,r){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var z=class o{constructor(){this.title=k$(`Within a card`);this.layout=k$(`default`);this.files=[{name:`tabset-within-card.ts`,code:`import { Component } from '@angular/core';
import { DfCard } from '@design-factory/angular/card';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';

@Component({
  selector: 'df-demo-tabset-within-card',
  imports: [DfCard, DfTabSet, DfTab, DfTabContent],
  template: \`
    <df-card>
      <df-tabset aria-label="Record card" alignment="justified">
        <df-tab label="Summary">
          <ng-template dfTabContent>Record summary.</ng-template>
        </df-tab>
        <df-tab label="Details">
          <ng-template dfTabContent>Record details.</ng-template>
        </df-tab>
      </df-tabset>
    </df-card>
  \`
})
export class DfDemoTabsetWithinCard {}
`}];this.mainImport={name:`DfDemoTabsetWithinCard`,path:`tabset-within-card`,tag:`df-demo-tabset-within-card`};this.componentName=`Tabset`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-within-card-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Xe,1,0,`ng-template`,null,0,JN),lS(2,Ze,2,4,`df-portal-common-demo-compact`,1)(3,$e,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[Y,j,L,en],encapsulation:2})}};var Q=class o{constructor(){this.label=k$.required();this.note=it$1(`Draft`);this.form=mt$1(this.note)}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-note`]],inputs:{label:[1,`label`]},decls:4,vars:2,consts:[[`dfInput`,``,3,`formField`]],template:function(e,i){e&1&&($s(0,`df-form-field`)(1,`df-label`),wN(2),bd(),$s(3,`input`,0),p_(),bd()()),e&2&&(ib(2),EE(i.label()),ib(),Sv(`formField`,i.form),h_())},dependencies:[U$1,rr,g,M$1],encapsulation:2})}};function et(o,r){o&1&&Nv(0,`df-demo-tabset-note`,7)}function tt(o,r){o&1&&wN(0,`Return to Notes to see a fresh draft.`)}function nt(o,r){o&1&&Nv(0,`df-demo-tabset-note`,8)}function at(o,r){o&1&&wN(0,`Return to Notes to continue editing the same draft.`)}var V=class o{static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-keep-content`]],decls:19,vars:0,consts:[[1,`row`,`g-6`],[1,`col-12`,`col-md-6`],[`aria-label`,`Resetting content`],[`label`,`Notes`],[`dfTabContent`,``],[`label`,`Preview`],[`aria-label`,`Retained content`,`keepContent`,``],[`label`,`Resetting note`],[`label`,`Retained note`]],template:function(e,i){e&1&&($s(0,`p`),wN(1,`Edit each note, switch to Preview, then return to Notes.`),bd(),$s(2,`div`,0)(3,`div`,1)(4,`h3`),wN(5,`Default: reset on leaving`),bd(),$s(6,`df-tabset`,2)(7,`df-tab`,3),fv(8,et,1,0,`ng-template`,4),bd(),$s(9,`df-tab`,5),fv(10,tt,1,0,`ng-template`,4),bd()()(),$s(11,`div`,1)(12,`h3`),wN(13,`Keep visited content`),bd(),$s(14,`df-tabset`,6)(15,`df-tab`,3),fv(16,nt,1,0,`ng-template`,4),bd(),$s(17,`df-tab`,5),fv(18,at,1,0,`ng-template`,4),bd()()()())},dependencies:[le,Q$1,ce,Q],encapsulation:2})}};function ot(o,r){o&1&&Nv(0,`df-demo-tabset-keep-content`)}function it(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function mt(o,r){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var X=class o{constructor(){this.title=k$(`Content lifetime`);this.layout=k$(`default`);this.files=[{name:`tabset-keep-content.ts`,code:`import { Component } from '@angular/core';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { TabsetNote } from './tabset-note';

@Component({
  selector: 'df-demo-tabset-keep-content',
  imports: [DfTabSet, DfTab, DfTabContent, TabsetNote],
  template: \`
    <p>Edit each note, switch to Preview, then return to Notes.</p>
    <div class="row g-6">
      <div class="col-12 col-md-6">
        <h3>Default: reset on leaving</h3>
        <df-tabset aria-label="Resetting content">
          <df-tab label="Notes">
            <ng-template dfTabContent><df-demo-tabset-note label="Resetting note" /></ng-template>
          </df-tab>
          <df-tab label="Preview">
            <ng-template dfTabContent>Return to Notes to see a fresh draft.</ng-template>
          </df-tab>
        </df-tabset>
      </div>
      <div class="col-12 col-md-6">
        <h3>Keep visited content</h3>
        <df-tabset aria-label="Retained content" keepContent>
          <df-tab label="Notes">
            <ng-template dfTabContent><df-demo-tabset-note label="Retained note" /></ng-template>
          </df-tab>
          <df-tab label="Preview">
            <ng-template dfTabContent>Return to Notes to continue editing the same draft.</ng-template>
          </df-tab>
        </df-tabset>
      </div>
    </div>
  \`
})
export class DfDemoTabsetKeepContent {}
`},{name:`tabset-note.ts`,code:`import { Component, input, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-tabset-note',
  imports: [DfInput, FormField, DfFormField, DfLabel],
  template: \`
    <df-form-field>
      <df-label>{{ label() }}</df-label>
      <input dfInput [formField]="form" />
    </df-form-field>
  \`
})
export class TabsetNote {
  readonly label = input.required<string>();
  // This form belongs to the panel component, so destroying the component resets the draft.
  private readonly note = signal('Draft');
  readonly form = form(this.note);
}
`}];this.mainImport={name:`DfDemoTabsetKeepContent`,path:`tabset-keep-content`,tag:`df-demo-tabset-keep-content`};this.componentName=`Tabset`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-keep-content-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,ot,1,0,`ng-template`,null,0,JN),lS(2,it,2,4,`df-portal-common-demo-compact`,1)(3,mt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[V,j,L,en],encapsulation:2})}};function lt(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function rt(o,r){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var Z=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Guarding selection`);this.layout=k$(`default`);this.files=[{name:`tabset-can-select.ts`,code:`import { Component, signal, viewChild } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfButton } from '@design-factory/angular/button';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';
import { DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';
import { DfTab, DfTabContent, DfTabSet, type DfTabSetCanSelect } from '@design-factory/angular/tabset';

@Component({
  selector: 'df-demo-tabset-can-select',
  host: { class: 'd-block p-5' },
  imports: [
    DfTabSet,
    DfTab,
    DfTabContent,
    DfButton,
    DfFormField,
    DfLabel,
    DfInput,
    FormField,
    DfModal,
    DfModalActions,
    DfModalBody,
    DfModalClose,
    DfModalHeader
  ],
  template: \`
    <p>Edit the draft, then select Summary. Choose Leave to discard your changes, or dismiss the dialog to stay.</p>
    <df-tabset aria-label="Guarded record" selected="details" [canSelect]="canSelect">
      <df-tab id="summary" label="Summary">
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab id="details" label="Details">
        <ng-template dfTabContent>
          <df-form-field>
            <df-label>Draft note</df-label>
            <input dfInput [formField]="form" />
          </df-form-field>
          <p class="mt-4 text-muted">{{ form().dirty() ? 'Unsaved changes' : 'No unsaved changes' }}</p>
          <button dfButton appearance="outline" (click)="saveDraft()">Save draft</button>
        </ng-template>
      </df-tab>
    </df-tabset>

    <df-modal #confirmation>
      <ng-template>
        <df-modal-header>Leave without saving?</df-modal-header>
        <df-modal-body>Your draft has unsaved changes.</df-modal-body>
        <df-modal-actions>
          <button dfButton [dfModalClose]="true">Leave</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>
  \`
})
export class DfDemoTabsetCanSelect {
  private readonly confirmation = viewChild.required<DfModal>('confirmation');
  private savedNote = '';
  readonly form = form(signal(''));

  saveDraft(): void {
    this.savedNote = this.form().value();
    this.form().reset();
  }

  readonly canSelect: DfTabSetCanSelect = async ({ current }) => {
    if (current !== 'details' || !this.form().dirty()) {
      return true;
    }
    const ref = this.confirmation().open<boolean>();
    const outcome = await ref.outcome;
    if (outcome.status === 'closed' && outcome.result) {
      await ref.hidden;
      this.form().reset(this.savedNote);
      return true;
    }
    return false;
  };
}
`}];this.mainImport={name:`DfDemoTabsetCanSelect`,path:`tabset-can-select`,tag:`df-demo-tabset-can-select`};this.componentName=`Tabset`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-can-select-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,i){e&1&&lS(0,lt,3,9,`df-portal-common-demo-compact`,0)(1,rt,3,10,`df-portal-common-demo`,1),e&2&&dS(i.layout()===`compact`?0:1)},dependencies:[j,L,c],encapsulation:2})}};function dt(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function st(o,r){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var $=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Closing tabs`);this.layout=k$(`default`);this.files=[{name:`tabset-closable.ts`,code:`import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';

const DOCUMENTS = [
  { id: 'document-1', title: 'Itinerary', confirmClose: false },
  { id: 'document-2', title: 'Traveler', confirmClose: false },
  { id: 'document-3', title: 'Payment', confirmClose: true }
];

@Component({
  selector: 'df-demo-tabset-closable',
  host: { class: 'd-block p-5' },
  imports: [DfTabSet, DfTab, DfTabContent, DfButton, DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader],
  template: \`
    <p id="close-tab-help">Click a close icon, or focus a tab and press Delete to close it.</p>
    <p>Payment asks for confirmation. The other documents close immediately.</p>
    <df-tabset aria-label="Open documents" [(selected)]="selected">
      @for (doc of docs(); track doc.id) {
        <df-tab
          [id]="doc.id"
          [label]="doc.title"
          aria-describedby="close-tab-help"
          closable
          (closeRequested)="close(doc.id)"
        >
          <ng-template dfTabContent>{{ doc.title }} content.</ng-template>
        </df-tab>
      }
    </df-tabset>
    @if (!docs().length) {
      <p>No documents open.</p>
    }
    <p class="mt-5">
      Selected ID: <code>{{ selected() ?? 'undefined' }}</code>
    </p>
    <div class="d-flex flex-wrap gap-3">
      <button #addDocument dfButton appearance="outline" (click)="add()">Add document</button>
      <button dfButton appearance="outline" (click)="reset()">Reset</button>
    </div>

    <df-modal #confirmation>
      <ng-template>
        <df-modal-header>Close tab?</df-modal-header>
        <df-modal-body>Are you sure you want to close this tab?</df-modal-body>
        <df-modal-actions>
          <button dfButton [dfModalClose]="true">Close tab</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>
  \`
})
export class DfDemoTabsetClosable {
  private readonly confirmation = viewChild.required<DfModal>('confirmation');
  private readonly addDocumentButton = viewChild.required('addDocument', {
    read: ElementRef<HTMLButtonElement>
  });
  readonly docs = signal([...DOCUMENTS]);
  readonly selected = signal<string | undefined>('document-1');
  private nextId = 4;

  async close(id: string): Promise<void> {
    if (this.docs().find((doc) => doc.id === id)?.confirmClose) {
      const ref = this.confirmation().open<boolean>();
      const outcome = await ref.outcome;
      if (outcome.status !== 'closed' || !outcome.result) {
        return;
      }
      await ref.hidden;
    }
    this.docs.update((docs) => docs.filter((doc) => doc.id !== id));
    if (!this.docs().length) {
      this.addDocumentButton().nativeElement.focus();
    }
  }

  add(): void {
    const number = this.nextId++;
    const id = 'document-' + number;
    this.docs.update((docs) => [...docs, { id, title: 'Document ' + number, confirmClose: false }]);
    this.selected.set(id);
  }

  reset(): void {
    this.docs.set([...DOCUMENTS]);
    this.selected.set('document-1');
    this.nextId = 4;
  }
}
`}];this.mainImport={name:`DfDemoTabsetClosable`,path:`tabset-closable`,tag:`df-demo-tabset-closable`};this.componentName=`Tabset`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-closable-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,i){e&1&&lS(0,dt,3,9,`df-portal-common-demo-compact`,0)(1,st,3,10,`df-portal-common-demo`,1),e&2&&dS(i.layout()===`compact`?0:1)},dependencies:[j,L,c],encapsulation:2})}};function pt(o,r){o&1&&wN(0,`Record summary.`)}function ct(o,r){o&1&&wN(0,`Record details.`)}var ee=class o{static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-outlet`]],decls:9,vars:1,consts:[[`panels`,``],[`aria-label`,`Record with an external panel`,3,`panelOutlet`],[`label`,`Summary`],[`dfTabContent`,``],[`label`,`Details`],[`appearance`,`banner`,`type`,`info`]],template:function(e,i){if(e&1&&($s(0,`df-tabset`,1)(1,`df-tab`,2),fv(2,pt,1,0,`ng-template`,3),bd(),$s(3,`df-tab`,4),fv(4,ct,1,0,`ng-template`,3),bd()(),$s(5,`df-alert`,5),wN(6,`The tab content is rendered below this banner.`),bd(),Nv(7,`df-tabset-outlet`,null,0)),e&2){let M=JS(8);Sv(`panelOutlet`,M)}},dependencies:[le,Q$1,ce,Ue$1,Te],encapsulation:2})}};function ft(o,r){o&1&&Nv(0,`df-demo-tabset-outlet`)}function ut(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function bt(o,r){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var te=class o{constructor(){this.title=k$(`Panel placement`);this.layout=k$(`default`);this.files=[{name:`tabset-outlet.ts`,code:`import { Component } from '@angular/core';
import { DfAlert } from '@design-factory/angular/alert';
import { DfTab, DfTabContent, DfTabSet, DfTabSetOutlet } from '@design-factory/angular/tabset';

@Component({
  selector: 'df-demo-tabset-outlet',
  imports: [DfTabSet, DfTab, DfTabContent, DfTabSetOutlet, DfAlert],
  template: \`
    <df-tabset aria-label="Record with an external panel" [panelOutlet]="panels">
      <df-tab label="Summary">
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab label="Details">
        <ng-template dfTabContent>Record details.</ng-template>
      </df-tab>
    </df-tabset>

    <df-alert appearance="banner" type="info">The tab content is rendered below this banner.</df-alert>
    <df-tabset-outlet #panels />
  \`
})
export class DfDemoTabsetOutlet {}
`}];this.mainImport={name:`DfDemoTabsetOutlet`,path:`tabset-outlet`,tag:`df-demo-tabset-outlet`};this.componentName=`Tabset`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-outlet-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,ft,1,0,`ng-template`,null,0,JN),lS(2,ut,2,4,`df-portal-common-demo-compact`,1)(3,bt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[ee,j,L,en],encapsulation:2})}};function gt(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function yt(o,r){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var ne=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Routed navigation`);this.layout=k$(`default`);this.files=[{name:`routes.ts`,code:`import { Component } from '@angular/core';
import type { Routes } from '@angular/router';

@Component({ selector: 'df-demo-tabset-navigation-summary', template: \`Record summary.\` })
export class Summary {}

@Component({ selector: 'df-demo-tabset-navigation-details', template: \`Record details.\` })
export class Details {}

@Component({ selector: 'df-demo-tabset-navigation-history', template: \`Record history.\` })
export class History {}

export const childRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'summary' },
  { path: 'summary', component: Summary },
  { path: 'details', component: Details },
  { path: 'history', component: History }
];
`},{name:`tabset-navigation.ts`,code:`import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DfIcon } from '@design-factory/angular/icon';
import { DfTabLink, DfTabSetNav } from '@design-factory/angular/tabset';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-tabset-navigation',
  host: { class: 'd-block p-5' },
  imports: [DfTabSetNav, DfTabLink, RouterLink, DfIcon],
  template: \`
    <p class="mb-5 text-break">
      <strong>Current URL:</strong> <code class="ms-2">{{ url() }}</code>
    </p>
    <df-tabset-nav aria-label="Record navigation">
      <a dfTabLink #summary routerLink="summary">
        <df-icon class="fa-circle-info" [class]="summary.isSelected() ? 'fa-solid' : 'fa-light'" /> Summary
      </a>
      <a dfTabLink routerLink="details">Details</a>
      <a dfTabLink routerLink="history" disabled>History</a>
    </df-tabset-nav>
  \`
})
export class DfDemoTabsetNavigation {
  private readonly router = inject(Router);
  readonly url = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString());
}
`}];this.mainImport={name:`DfDemoTabsetNavigation`,path:`tabset-navigation`,tag:`df-demo-tabset-navigation`};this.componentName=`Tabset`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-navigation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,i){e&1&&lS(0,gt,3,9,`df-portal-common-demo-compact`,0)(1,yt,3,10,`df-portal-common-demo`,1),e&2&&dS(i.layout()===`compact`?0:1)},dependencies:[j,L,c],encapsulation:2})}};function ht(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function Dt(o,r){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var ae=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Route matching and parameters`);this.layout=k$(`default`);this.files=[{name:`routes.ts`,code:`import { Component } from '@angular/core';
import { type Routes } from '@angular/router';
import { Details } from './tabset-navigation-nested';

@Component({
  selector: 'df-demo-tabset-navigation-matching-summary',
  template: \`Select Details, then the nested Activity tab.\`
})
export class Summary {}

@Component({
  selector: 'df-demo-tabset-navigation-matching-notes',
  template: \`<p id="note">Record notes. Query parameters and the fragment do not change the selected tabs.</p>\`
})
export class Notes {}

@Component({
  selector: 'df-demo-tabset-navigation-matching-activity',
  template: \`Record activity. Details stays selected in the parent tabset.\`
})
export class Activity {}

export const childRoutes: Routes = [
  { path: '', pathMatch: 'full', component: Summary },
  {
    path: 'details',
    component: Details,
    children: [
      { path: '', pathMatch: 'full', component: Notes },
      { path: 'activity', component: Activity }
    ]
  }
];
`},{name:`tabset-navigation-matching.ts`,code:`import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DfTabLink, DfTabSetNav } from '@design-factory/angular/tabset';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-tabset-navigation-matching',
  host: { class: 'd-block p-5' },
  imports: [DfTabSetNav, DfTabLink, RouterLink],
  template: \`
    <p class="mb-5 text-break">
      <strong>Current URL:</strong> <code class="ms-2">{{ url() }}</code>
    </p>
    <df-tabset-nav aria-label="Record route matching">
      <a dfTabLink routerLink="./" [routerLinkActiveOptions]="{ exact: true }">Summary</a>
      <a dfTabLink routerLink="details" [queryParams]="{ view: 'full' }" fragment="note">Details</a>
    </df-tabset-nav>
  \`
})
export class DfDemoTabsetNavigationMatching {
  private readonly router = inject(Router);
  readonly url = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString());
}
`},{name:`tabset-navigation-nested.ts`,code:`import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfTabLink, DfTabSetNav } from '@design-factory/angular/tabset';

@Component({
  selector: 'df-demo-tabset-navigation-matching-details',
  imports: [DfTabSetNav, DfTabLink, RouterLink],
  template: \`
    <df-tabset-nav aria-label="Record details">
      <a
        dfTabLink
        routerLink="./"
        [routerLinkActiveOptions]="{ exact: true }"
        queryParamsHandling="merge"
        preserveFragment
      >
        Notes
      </a>
      <a dfTabLink routerLink="activity" queryParamsHandling="merge" preserveFragment>Activity</a>
    </df-tabset-nav>
  \`
})
export class Details {}
`}];this.mainImport={name:`DfDemoTabsetNavigationMatching`,path:`tabset-navigation-matching`,tag:`df-demo-tabset-navigation-matching`};this.componentName=`Tabset`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-navigation-matching-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,i){e&1&&lS(0,ht,3,9,`df-portal-common-demo-compact`,0)(1,Dt,3,10,`df-portal-common-demo`,1),e&2&&dS(i.layout()===`compact`?0:1)},dependencies:[j,L,c],encapsulation:2})}};function vt(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function Tt(o,r){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var oe=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Guarded navigation`);this.layout=k$(`default`);this.files=[{name:`routes.ts`,code:`import { Component } from '@angular/core';
import type { CanDeactivateFn, Routes } from '@angular/router';
import { GuardedNotes } from './tabset-navigation-notes';

@Component({ selector: 'df-demo-tabset-navigation-guard-summary', template: \`Record summary.\` })
export class Summary {}

const canLeaveNotes: CanDeactivateFn<GuardedNotes> = (component) => component.canLeave();

export const childRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'details' },
  { path: 'summary', component: Summary },
  { path: 'details', component: GuardedNotes, canDeactivate: [canLeaveNotes] }
];
`},{name:`tabset-navigation-guard.ts`,code:`import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DfTabLink, DfTabSetNav } from '@design-factory/angular/tabset';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-tabset-navigation-guard',
  host: { class: 'd-block p-5' },
  imports: [DfTabSetNav, DfTabLink, RouterLink],
  template: \`
    <p class="mb-5 text-break">
      <strong>Current URL:</strong> <code class="ms-2">{{ url() }}</code>
    </p>
    <df-tabset-nav aria-label="Guarded record navigation">
      <a dfTabLink routerLink="summary">Summary</a>
      <a dfTabLink routerLink="details">Details</a>
    </df-tabset-nav>
  \`
})
export class DfDemoTabsetNavigationGuard {
  private readonly router = inject(Router);
  readonly url = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString());
}
`},{name:`tabset-navigation-notes.ts`,code:`import { Component, signal, viewChild } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfButton } from '@design-factory/angular/button';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';
import { DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-tabset-guarded-notes',
  imports: [
    DfButton,
    DfFormField,
    DfLabel,
    DfInput,
    FormField,
    DfModal,
    DfModalActions,
    DfModalBody,
    DfModalClose,
    DfModalHeader
  ],
  template: \`
    <p>Edit the draft, then select Summary. Choose Leave to navigate, or dismiss the dialog to keep editing.</p>
    <df-form-field>
      <df-label>Routed draft note</df-label>
      <input dfInput [formField]="form" />
    </df-form-field>
    <p class="mt-4 text-muted">{{ form().dirty() ? 'Unsaved changes' : 'No unsaved changes' }}</p>
    <button dfButton appearance="outline" (click)="form().reset()">Save draft</button>

    <df-modal #confirmation>
      <ng-template>
        <df-modal-header>Leave without saving?</df-modal-header>
        <df-modal-body>Your draft has unsaved changes.</df-modal-body>
        <df-modal-actions>
          <button dfButton [dfModalClose]="true">Leave</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>
  \`
})
export class GuardedNotes {
  private readonly confirmation = viewChild.required<DfModal>('confirmation');
  readonly form = form(signal(''));

  async canLeave(): Promise<boolean> {
    if (!this.form().dirty()) {
      return true;
    }
    const ref = this.confirmation().open<boolean>();
    const outcome = await ref.outcome;
    if (outcome.status !== 'closed' || !outcome.result) {
      return false;
    }
    await ref.hidden;
    return true;
  }
}
`}];this.mainImport={name:`DfDemoTabsetNavigationGuard`,path:`tabset-navigation-guard`,tag:`df-demo-tabset-navigation-guard`};this.componentName=`Tabset`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-navigation-guard-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,i){e&1&&lS(0,vt,3,9,`df-portal-common-demo-compact`,0)(1,Tt,3,10,`df-portal-common-demo`,1),e&2&&dS(i.layout()===`compact`?0:1)},dependencies:[j,L,c],encapsulation:2})}};function Ct(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function xt(o,r){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var ie=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`External routed panel`);this.layout=k$(`default`);this.files=[{name:`routes.ts`,code:`import { Component } from '@angular/core';
import type { Routes } from '@angular/router';

@Component({
  selector: 'df-demo-tabset-navigation-panel-summary',
  template: \`Record summary, rendered below the banner.\`
})
export class Summary {}

@Component({
  selector: 'df-demo-tabset-navigation-panel-details',
  template: \`Record details, rendered below the banner.\`
})
export class Details {}

export const childRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'details' },
  { path: 'summary', component: Summary },
  { path: 'details', component: Details }
];
`},{name:`tabset-navigation-panel.ts`,code:`import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { DfAlert } from '@design-factory/angular/alert';
import { DfTabLink, DfTabSetNav, DfTabSetNavPanel } from '@design-factory/angular/tabset';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-tabset-navigation-panel',
  host: { class: 'd-block p-5' },
  imports: [DfTabSetNav, DfTabLink, DfTabSetNavPanel, RouterLink, RouterOutlet, DfAlert],
  template: \`
    <p class="mb-5 text-break">
      <strong>Current URL:</strong> <code class="ms-2">{{ url() }}</code>
    </p>
    <df-tabset-nav aria-label="Record with an external panel" alignment="justified" [panel]="contentPanel">
      <a dfTabLink routerLink="summary">Summary</a>
      <a dfTabLink routerLink="details">Details</a>
    </df-tabset-nav>
    <df-alert appearance="banner" type="info">The tab content is rendered below this banner.</df-alert>
    <df-tabset-nav-panel #contentPanel>
      <router-outlet />
    </df-tabset-nav-panel>
  \`
})
export class DfDemoTabsetNavigationPanel {
  private readonly router = inject(Router);
  readonly url = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString());
}
`}];this.mainImport={name:`DfDemoTabsetNavigationPanel`,path:`tabset-navigation-panel`,tag:`df-demo-tabset-navigation-panel`};this.componentName=`Tabset`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-tabset-navigation-panel-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,i){e&1&&lS(0,Ct,3,9,`df-portal-common-demo-compact`,0)(1,xt,3,10,`df-portal-common-demo`,1),e&2&&dS(i.layout()===`compact`?0:1)},dependencies:[j,L,c],encapsulation:2})}};var me=class o{constructor(){this.f1=`Basic usage`;this.f2=`<df-tabset aria-label="Record">
  <df-tab>
    <ng-template dfTabLabel><df-icon class="fa-light fa-circle-info" /> Summary</ng-template>
    <ng-template dfTabContent>Record summary.</ng-template>
  </df-tab>
  <df-tab label="Details">
    <ng-template dfTabContent>Record details.</ng-template>
  </df-tab>
</df-tabset>`;this.f3=`angular-html`;this.f4=`Selection and disabled tabs`;this.f5=`readonly selected = signal<string | undefined>('summary');

selectDetails(): void {
  this.selected.set('details');
}`;this.f6=`angular-ts`;this.f7=`<df-tabset aria-label="Record" [(selected)]="selected">
  <!-- Tab declarations -->
</df-tabset>`;this.f8=`Labels and templates`;this.f9=`<df-tab #history aria-label="Record history">
  <ng-template dfTabLabel>
    <df-icon class="fa-circle-info" [class]="history.isSelected() ? 'fa-solid' : 'fa-light'" />
  </ng-template>
</df-tab>

<df-tab>
  <ng-template dfTabLabel><df-icon class="fa-light fa-circle-info" /> Details</ng-template>
</df-tab>

<df-tab label="Summary" />`;this.f10=`Alignment`;this.f11=`Within a card`;this.f12=`Content lifetime`;this.f13=`<df-tabset aria-label="Record" keepContent>
  <df-tab #notes label="Notes">
    <ng-template dfTabContent><app-notes [active]="notes.isSelected()" /></ng-template>
  </df-tab>
  <df-tab label="Preview" [keepContent]="false">
    <ng-template dfTabContent><app-preview /></ng-template>
  </df-tab>
</df-tabset>`;this.f14=`Guarding selection`;this.f15=`readonly canSelect: DfTabSetCanSelect = ({ next }) => {
  return !this.form().dirty() || this.confirmLeave(next);
};`;this.f16=`Dynamic and closable tabs`;this.f17=`<p id="close-tab-help">Focus a tab and press Delete to close it.</p>
<df-tabset aria-label="Documents">
  @for (doc of docs(); track doc.id) {
    <df-tab
      [id]="doc.id"
      [label]="doc.title"
      aria-describedby="close-tab-help"
      closable
      (closeRequested)="close(doc.id)"
    >
      <ng-template dfTabContent>{{ doc.body }}</ng-template>
    </df-tab>
  }
</df-tabset>`;this.f18=`close(id: string): void {
  this.docs.update((docs) => docs.filter((doc) => doc.id !== id));
  // The application can choose a different selection or focus destination.
}`;this.f19=`Panel placement`;this.f20=`<df-tabset aria-label="Record" [panelOutlet]="panels">
  <!-- Tab declarations -->
</df-tabset>

<df-tabset-outlet #panels />`;this.f21=`Routed Navigation`;this.f22=`<df-tabset-nav aria-label="Record">
  <a dfTabLink #summary routerLink="summary">
    <df-icon class="fa-circle-info" [class]="summary.isSelected() ? 'fa-solid' : 'fa-light'" /> Summary
  </a>
  <a dfTabLink routerLink="details">Details</a>
  <a dfTabLink routerLink="history" disabled>History</a>
</df-tabset-nav>`;this.f23=`{
  path: 'record/:id',
  component: RecordPage,
  children: [
    { path: '', pathMatch: 'full', redirectTo: 'summary' },
    { path: 'summary', component: Summary },
    { path: 'details', component: Details },
    { path: 'history', component: History }
  ]
}`;this.f24=`Route Matching`;this.f25=`<a dfTabLink routerLink="./" [routerLinkActiveOptions]="{ exact: true }">Summary</a>
<a dfTabLink routerLink="details" [queryParams]="{ view: 'full' }" fragment="note">Details</a>`;this.f26=`Guarding Routed Navigation`;this.f27=`const canLeaveNotes: CanDeactivateFn<GuardedNotes> = (component) => component.canLeave();

const childRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'details' },
  { path: 'summary', component: Summary },
  { path: 'details', component: GuardedNotes, canDeactivate: [canLeaveNotes] }
];`;this.f28=`Routed Panel Placement`;this.f29=`<df-tabset-nav aria-label="Record" [panel]="contentPanel">
  <!-- Tab links -->
</df-tabset-nav>

<df-tabset-nav-panel #contentPanel>
  <router-outlet />
</df-tabset-nav-panel>`;this.f30=`compact`;this.f31=`warning`;this.f32=`Keep application state outside rendered panels`;this.f33=`/demos/tabset-can-select`;this.f34=`360`;this.f35=`Programmatic selection bypasses the guard`;this.f36=`/demos/tabset-closable`;this.f37=`Focus after removing a tab`;this.f38=`/demos/tabset-navigation`;this.f39=`220`;this.f40=`/demos/tabset-navigation-matching`;this.f41=`340`;this.f42=`/demos/tabset-navigation-guard`;this.f43=`390`;this.f44=`/demos/tabset-navigation-panel`;this.f45=`240`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`md-route-components-tabset-developer`]],decls:415,vars:71,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`],[1,`mt-8`,`mb-6`],[`routerLink`,`/components/tabset/developer`,`fragment`,`routed-navigation`],[`tabindex`,`0`,1,`table-responsive`],[1,`table`,2,`min-width`,`800px`],[3,`layout`],[3,`type`,`title`],[3,`layout`,`url`,`height`],[`routerLink`,`/components/tabset/developer`,`fragment`,`guarding-routed-navigation`],[`routerLink`,`/components/tabset/developer`,`fragment`,`dynamic-and-closable-tabs`]],template:function(e,i){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`A tabset lets users navigate between related views within the same context. Selecting a tab displays its associated
content.`),bd(),Nv(3,`df-demo-tabset-basic`),$s(4,`div`,1),wN(5,`For local content, declare each tab with a label and a content template. The first enabled tab is selected
automatically. An `),$s(6,`code`),wN(7,`id`),bd(),wN(8,` is generated when omitted; provide an explicit ID to control or persist selection.
The same ID belongs to the rendered tab button, and its panel uses `),$s(9,`code`),wN(10,`<id>-panel`),bd(),wN(11,`; both must be unique across the page.
Generated IDs are stable for a tab instance but change when it is recreated.`),bd(),Nv(12,`df-portal-common-code`,2),$s(13,`div`,1),wN(14,`Give each tab list a name using `),$s(15,`code`),wN(16,`aria-label`),bd(),wN(17,`, or reference a visible heading with `),$s(18,`code`),wN(19,`aria-labelledby`),bd(),wN(20,`.`),bd(),$s(21,`h3`,3),wN(22,`Two flavors`),bd(),$s(23,`div`,1),wN(24,`DF provides two flavors, depending on what drives tab selection. For local content, `),$s(25,`code`),wN(26,`df-tabset`),bd(),wN(27,` manages selection
through its `),$s(28,`code`),wN(29,`selected`),bd(),wN(30,` model, which your application can read or control, and displays content from templates.
For views with their own URLs, `),$s(31,`code`),wN(32,`df-tabset-nav`),bd(),wN(33,` lets the Angular router determine the selected tab from the current
route and display the corresponding view through a router outlet.`),bd(),$s(34,`div`,1),wN(35,`The following sections cover the local content tabset (`),$s(36,`code`),wN(37,`df-tabset`),bd(),wN(38,`). For tabs driven by the Angular router
(`),$s(39,`code`),wN(40,`df-tabset-nav`),bd(),wN(41,`), start with `),$s(42,`a`,4),wN(43,`Routed Navigation`),bd(),wN(44,`.`),bd(),$s(45,`div`,1),wN(46,`Choose the flavor that matches how your application controls selection and content:`),bd(),$s(47,`div`,5)(48,`table`,6),wN(49,`
`),$s(50,`thead`),wN(51,`
`),$s(52,`tr`),wN(53,`
`),Nv(54,`th`),wN(55,`
`),$s(56,`th`),wN(57,`Local content`),bd(),wN(58,`
`),$s(59,`th`),wN(60,`Routed navigation`),bd(),wN(61,`
`),bd(),wN(62,`
`),bd(),wN(63,`
`),$s(64,`tbody`)(65,`tr`),wN(66,`
`),$s(67,`td`),wN(68,`Components`),bd(),wN(69,`
`),$s(70,`td`)(71,`code`),wN(72,`df-tabset`),bd(),wN(73,` and `),$s(74,`code`),wN(75,`df-tab`),bd()(),wN(76,`
`),$s(77,`td`)(78,`code`),wN(79,`df-tabset-nav`),bd(),wN(80,` and `),$s(81,`code`),wN(82,`a[dfTabLink]`),bd()(),wN(83,`
`),bd(),wN(84,`
`),$s(85,`tr`),wN(86,`
`),$s(87,`td`),wN(88,`Selection`),bd(),wN(89,`
`),$s(90,`td`),wN(91,`The `),$s(92,`code`),wN(93,`selected`),bd(),wN(94,` model`),bd(),wN(95,`
`),$s(96,`td`),wN(97,`The current Angular route`),bd(),wN(98,`
`),bd(),wN(99,`
`),$s(100,`tr`),wN(101,`
`),$s(102,`td`),wN(103,`Content`),bd(),wN(104,`
`),$s(105,`td`)(106,`code`),wN(107,`dfTabContent`),bd(),wN(108,` templates`),bd(),wN(109,`
`),$s(110,`td`),wN(111,`An Angular router outlet`),bd(),wN(112,`
`),bd(),wN(113,`
`),$s(114,`tr`),wN(115,`
`),$s(116,`td`),wN(117,`Tab change guard`),bd(),wN(118,`
`),$s(119,`td`)(120,`code`),wN(121,`canSelect`),bd()(),wN(122,`
`),$s(123,`td`),wN(124,`Angular route guards`),bd(),wN(125,`
`),bd(),wN(126,`
`),$s(127,`tr`),wN(128,`
`),$s(129,`td`),wN(130,`Content lifetime`),bd(),wN(131,`
`),$s(132,`td`)(133,`code`),wN(134,`keepContent`),bd()(),wN(135,`
`),$s(136,`td`),wN(137,`Router creation, destruction and reuse`),bd(),wN(138,`
`),bd(),wN(139,`
`),bd()()(),wN(140,`
`),Nv(141,`df-portal-common-title`,0),$s(142,`div`,1),wN(143,`Use `),$s(144,`code`),wN(145,`[(selected)]`),bd(),wN(146,` when the application needs to read or control the selected tab. Set its initial value to a tab's ID.
For programmatic selection, update the bound model.`),bd(),Nv(147,`df-portal-common-code`,2),$s(148,`div`,1),wN(149,`Bind the selection model to the tabset:`),bd(),Nv(150,`df-portal-common-code`,2),$s(151,`div`,1),wN(152,`Disabled tabs cannot be activated by the user and are skipped during keyboard navigation. If `),$s(153,`code`),wN(154,`selected`),bd(),wN(155,` is absent or
refers to an unknown, removed or disabled tab, the tabset selects the first enabled tab. If none exists, `),$s(156,`code`),wN(157,`selected`),bd(),wN(158,`
becomes `),$s(159,`code`),wN(160,`undefined`),bd(),wN(161,`.`),bd(),Nv(162,`df-demo-tabset-selection-wrapped`,7)(163,`df-portal-common-title`,0),$s(164,`div`,1),wN(165,`Use `),$s(166,`code`),wN(167,`label`),bd(),wN(168,` for plain text. For an icon with text or another non-interactive label, use `),$s(169,`code`),wN(170,`ng-template[dfTabLabel]`),bd(),wN(171,`.
The template takes precedence over `),$s(172,`code`),wN(173,`label`),bd(),wN(174,`.`),bd(),Nv(175,`df-portal-common-code`,2),$s(176,`div`,1),wN(177,`Use a tab reference and its read-only `),$s(178,`code`),wN(179,`isSelected()`),bd(),wN(180,` signal to adapt the label to selection, as the icon above does.
The signal reports selection, rather than keyboard focus or animation completion.`),bd(),$s(181,`div`,1),wN(182,`Keep links, buttons and menus out of label content. Use the built-in `),$s(183,`code`),wN(184,`closable`),bd(),wN(185,` control for closing tabs.`),bd(),Nv(186,`df-demo-tabset-labels-wrapped`,7)(187,`df-portal-common-title`,0),$s(188,`div`,1),wN(189,`Default `),$s(190,`code`),wN(191,`start`),bd(),wN(192,` alignment gives tabs content-sized widths at the logical start of the row. `),$s(193,`code`),wN(194,`alignment="justified"`),bd(),wN(195,`
gives them equal widths. There is no scrolling control, overflow menu or automatic ellipsis at the moment.`),bd(),Nv(196,`df-demo-tabset-alignment-wrapped`,7)(197,`df-portal-common-title`,0),$s(198,`div`,1),wN(199,`Place the tabset directly in a `),$s(200,`code`),wN(201,`<df-card>`),bd(),wN(202,` to group related content within a card. The card rounds the corner tabs.`),bd(),Nv(203,`df-demo-tabset-within-card-wrapped`,7)(204,`df-portal-common-title`,0),$s(205,`div`,1),wN(206,`By default, content is created when its tab is displayed and destroyed after leaving it, once the fade animation
finishes. Returning creates fresh content, resetting any component state it owns.`),bd(),$s(207,`div`,1),wN(208,`Add `),$s(209,`code`),wN(210,`keepContent`),bd(),wN(211,` to keep previously visited content in the DOM while hidden. Unvisited tabs are still created only on the
first display.`),bd(),$s(212,`df-md-alert`,8)(213,`div`,1),wN(214,`Application state that must survive tab changes should be held independently of the rendered panels, for example in
a parent component or a service. Avoid relying on the DOM or retained panel instances to preserve it whenever possible.`),bd()(),$s(215,`div`,1),wN(216,`Each tab can override the tabset's policy:`),bd(),Nv(217,`df-portal-common-code`,2),$s(218,`div`,1),wN(219,`Retained components keep running while hidden. In this example, the application's `),$s(220,`code`),wN(221,`app-notes`),bd(),wN(222,` component can use its
`),$s(223,`code`),wN(224,`active`),bd(),wN(225,` input to pause background work when `),$s(226,`code`),wN(227,`notes.isSelected()`),bd(),wN(228,` is `),$s(229,`code`),wN(230,`false`),bd(),wN(231,`.`),bd(),Nv(232,`df-demo-tabset-keep-content-wrapped`,7)(233,`df-portal-common-title`,0),$s(234,`div`,1),wN(235,`Provide a `),$s(236,`code`),wN(237,`canSelect`),bd(),wN(238,` guard to decide whether a user can leave the current tab and select another one. The callback
receives `),$s(239,`code`),wN(240,`{ current, next }`),bd(),wN(241,` and returns `),$s(242,`code`),wN(243,`boolean | Promise<boolean>`),bd(),wN(244,` to allow or prevent selection. For example, a tab with an
unsaved draft can ask the user to confirm before switching.`),bd(),Nv(245,`df-portal-common-code`,2),$s(246,`div`,1),wN(247,`Confirmation UI belongs to the application. The demo uses a declarative `),$s(248,`code`),wN(249,`DfModal`),bd(),wN(250,` whose outcome determines the guard result.`),bd(),Nv(251,`df-demo-tabset-can-select-wrapped`,9),$s(252,`df-md-alert`,8)(253,`div`,1)(254,`code`),wN(255,`canSelect`),bd(),wN(256,` runs when a user clicks another enabled tab or activates it with Enter or Space. Direct updates to `),$s(257,`code`),wN(258,`selected`),bd(),wN(259,`, initial
selection and fallback selection bypass it. Guard any programmatic tab change separately when it needs confirmation.`),bd()(),$s(260,`div`,1),wN(261,`While a promise is pending, selection stays unchanged and further user activations are ignored. A thrown error or
rejected promise cancels the switch. An accepted result is discarded if the current selection changed, the target tab
was removed, renamed or disabled, or the tabset was destroyed while waiting.`),bd(),Nv(262,`df-portal-common-title`,0),$s(263,`div`,1),wN(264,`Declare dynamic tabs with `),$s(265,`code`),wN(266,`@for`),bd(),wN(267,` and track their stable IDs. Add `),$s(268,`code`),wN(269,`closable`),bd(),wN(270,` and handle `),$s(271,`code`),wN(272,`(closeRequested)`),bd(),wN(273,` when the
application should support closing them.`),bd(),$s(274,`div`,1),wN(275,`Use `),$s(276,`code`),wN(277,`aria-describedby`),bd(),wN(278,` to associate each closable tab with visible closing instructions. Enabled closable tabs also
expose `),$s(279,`code`),wN(280,`aria-keyshortcuts="Delete"`),bd(),wN(281,`.`),bd(),Nv(282,`df-portal-common-code`,2),$s(283,`div`,1),wN(284,`Remove the tab when handling its close request:`),bd(),Nv(285,`df-portal-common-code`,2),$s(286,`div`,1),wN(287,`A close request expresses the user's intent to close a tab. The application decides whether to remove the tab, confirm
first, or refuse. Removing the selected local tab selects the first enabled tab, unless the application selects another tab.`),bd(),Nv(288,`df-demo-tabset-closable-wrapped`,9),$s(289,`df-md-alert`,8)(290,`div`,1),wN(291,`Removing a focused tab moves focus to the next enabled tab, or the previous enabled tab if none follows. Removing an
unfocused tab leaves focus unchanged. Focus and selection are managed separately. If no enabled tabs remain, focus a
suitable control outside the tabset, as the demo does with `),$s(292,`strong`),wN(293,`Add document`),bd(),wN(294,`.`),bd(),$s(295,`div`,1),wN(296,`When confirming closure with a `),$s(297,`code`),wN(298,`DfModal`),bd(),wN(299,`, await the reference's `),$s(300,`code`),wN(301,`hidden`),bd(),wN(302,` promise before removing the tab. This lets the
modal close and return focus before the tabset moves it to an adjacent tab.`),bd()(),Nv(303,`df-portal-common-title`,0),$s(304,`div`,1),wN(305,`Local panels normally render inside `),$s(306,`code`),wN(307,`df-tabset`),bd(),wN(308,`. To render content separately from the tab strip, connect `),$s(309,`code`),wN(310,`panelOutlet`),bd(),wN(311,`
to a `),$s(312,`code`),wN(313,`df-tabset-outlet`),bd(),wN(314,`. Everything else works as usual.`),bd(),Nv(315,`df-portal-common-code`,2)(316,`df-demo-tabset-outlet-wrapped`,7)(317,`df-portal-common-title`,0),$s(318,`div`,1),wN(319,`When the tabset content is provided by the router and tabs match URLs, use `),$s(320,`code`),wN(321,`DfTabSetNav`),bd(),wN(322,` and `),$s(323,`code`),wN(324,`DfTabLink`),bd(),wN(325,`. Apply
`),$s(326,`code`),wN(327,`dfTabLink`),bd(),wN(328,` and `),$s(329,`code`),wN(330,`routerLink`),bd(),wN(331,` to the same native anchor and handle URLs as usual with the Angular Router.
An optional `),$s(332,`code`),wN(333,`id`),bd(),wN(334,` sets the link's DOM ID, not route selection; supplied IDs must be unique across the page.`),bd(),Nv(335,`df-portal-common-code`,2),$s(336,`div`,1),wN(337,`Routed links expose the same read-only `),$s(338,`code`),wN(339,`isSelected()`),bd(),wN(340,` signal as local tabs. Here it switches the Summary icon
between outlined and filled variants as the route changes.`),bd(),$s(341,`div`,1),wN(342,`The component creates a panel and primary router outlet below the strip. Provide `),$s(343,`code`),wN(344,`redirectTo`),bd(),wN(345,` for initial tab selection:`),bd(),Nv(346,`df-portal-common-code`,2)(347,`df-demo-tabset-navigation-wrapped`,9),$s(348,`div`,1),wN(349,`The router owns selection. There is no `),$s(350,`code`),wN(351,`selected`),bd(),wN(352,` model, automatic first-link selection or `),$s(353,`code`),wN(354,`canSelect`),bd(),wN(355,` callback.
When no tab matches, no tab is selected. A disabled link blocks user activation but can still represent the current
route when it matches the current URL. Use a route guard to prevent navigation to that destination through other links or URLs;
see `),$s(356,`a`,10),wN(357,`Guarding Routed Navigation`),bd(),wN(358,`.`),bd(),Nv(359,`df-portal-common-title`,0),$s(360,`div`,1),wN(361,`DF adds `),$s(362,`code`),wN(363,`RouterLinkActive`),bd(),wN(364,` automatically to the link; do not add it to the anchor. By default, child paths keep their
parent tab selected, and query parameters, matrix parameters and fragments do not affect matching. Use
`),$s(365,`code`),wN(366,`routerLinkActiveOptions`),bd(),wN(367,` to configure exact matching. If multiple tabs match, the first one is selected.`),bd(),Nv(368,`df-portal-common-code`,2),$s(369,`div`,1),wN(370,`All Angular `),$s(371,`code`),wN(372,`RouterLink`),bd(),wN(373,` options remain available on the anchor. Here is a complex example with a nested tabset and route
matching.`),bd(),Nv(374,`df-demo-tabset-navigation-matching-wrapped`,9)(375,`df-portal-common-title`,0),$s(376,`div`,1),wN(377,`Use standard Angular route guards to protect navigation between tabs.`),bd(),Nv(378,`df-portal-common-code`,2),$s(379,`div`,1),wN(380,`The demo shows an editable routed component whose `),$s(381,`code`),wN(382,`canLeave()`),bd(),wN(383,` returns a confirmation promise. Edit its draft, try
Summary, and observe that the URL changes only when navigation succeeds.`),bd(),Nv(384,`df-demo-tabset-navigation-guard-wrapped`,9)(385,`df-portal-common-title`,0),$s(386,`div`,1),wN(387,`For separate panel placement, set `),$s(388,`code`),wN(389,`[panel]`),bd(),wN(390,` and put the Angular `),$s(391,`code`),wN(392,`RouterOutlet`),bd(),wN(393,` into `),$s(394,`code`),wN(395,`df-tabset-nav-panel`),bd(),wN(396,`.
The panel's DOM ID is generated unless supplied through `),$s(397,`code`),wN(398,`id`),bd(),wN(399,`.`),bd(),Nv(400,`df-portal-common-code`,2),$s(401,`div`,1),wN(402,`The demo places a banner between the tab strip and its routed content.`),bd(),Nv(403,`df-demo-tabset-navigation-panel-wrapped`,9),$s(404,`div`,1),wN(405,`Routed tabs also support `),$s(406,`code`),wN(407,`closable`),bd(),wN(408,` and `),$s(409,`code`),wN(410,`(closeRequested)`),bd(),wN(411,`. Closing does not navigate or remove the link. When closing
the current route, navigate to a suitable destination before removing its tab link.
Removing a focused link follows the `),$s(412,`a`,11),wN(413,`same focus rules`),bd(),wN(414,` as local tabs.`),bd()),e&2&&(Sv(`title`,i.f1),ib(12),Sv(`code`,i.f2)(`language`,i.f3),ib(129),Sv(`title`,i.f4),ib(6),Sv(`code`,i.f5)(`language`,i.f6),ib(3),Sv(`code`,i.f7)(`language`,i.f3),ib(12),Sv(`layout`,i.f30),ib(),Sv(`title`,i.f8),ib(12),Sv(`code`,i.f9)(`language`,i.f3),ib(11),Sv(`layout`,i.f30),ib(),Sv(`title`,i.f10),ib(9),Sv(`layout`,i.f30),ib(),Sv(`title`,i.f11),ib(6),Sv(`layout`,i.f30),ib(),Sv(`title`,i.f12),ib(8),Sv(`type`,i.f31)(`title`,i.f32),ib(5),Sv(`code`,i.f13)(`language`,i.f3),ib(15),Sv(`layout`,i.f30),ib(),Sv(`title`,i.f14),ib(12),Sv(`code`,i.f15)(`language`,i.f6),ib(6),Sv(`layout`,i.f30)(`url`,i.f33)(`height`,i.f34),ib(),Sv(`type`,i.f31)(`title`,i.f35),ib(10),Sv(`title`,i.f16),ib(20),Sv(`code`,i.f17)(`language`,i.f3),ib(3),Sv(`code`,i.f18)(`language`,i.f6),ib(3),Sv(`layout`,i.f30)(`url`,i.f36)(`height`,i.f34),ib(),Sv(`type`,i.f31)(`title`,i.f37),ib(14),Sv(`title`,i.f19),ib(12),Sv(`code`,i.f20)(`language`,i.f3),ib(),Sv(`layout`,i.f30),ib(),Sv(`title`,i.f21),ib(18),Sv(`code`,i.f22)(`language`,i.f3),ib(11),Sv(`code`,i.f23)(`language`,i.f6),ib(),Sv(`layout`,i.f30)(`url`,i.f38)(`height`,i.f39),ib(12),Sv(`title`,i.f24),ib(9),Sv(`code`,i.f25)(`language`,i.f3),ib(6),Sv(`layout`,i.f30)(`url`,i.f40)(`height`,i.f41),ib(),Sv(`title`,i.f26),ib(3),Sv(`code`,i.f27)(`language`,i.f6),ib(6),Sv(`layout`,i.f30)(`url`,i.f42)(`height`,i.f43),ib(),Sv(`title`,i.f28),ib(15),Sv(`code`,i.f29)(`language`,i.f3),ib(3),Sv(`layout`,i.f30)(`url`,i.f44)(`height`,i.f45))},dependencies:[r,p,U,Lt,W,G,J,z,P,X,Z,$,te,ne,ae,oe,ie],encapsulation:2})}};export{me as default};