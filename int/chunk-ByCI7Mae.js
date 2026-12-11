import{t as c}from"./chunk-BBeuetlH.js";import{n as j,t as L$1}from"./chunk-CgQpYPvy.js";import{t as p}from"./chunk-5nc1j5XD.js";import{t as P}from"./chunk-Cb9lZhYu.js";import{t as r}from"./chunk-B_nwdTiF.js";import{a as ho,c as xo,i as bo,n as So,o as q,r as To,s as vo,t as Co}from"./chunk-D0RWT_2_.js";import"./chunk-B1717pHL.js";import{$a as Sv,$s as wN,Ho as bd,Ia as Ov,Ls as q$,Ma as Nv,No as Zv,Oi as en,Qa as Sp,Ro as aE,Vi as $s,Vs as sM,Xi as EE,Yo as dS,Zi as E_,Zn as M,_s as k$,ca as I,di as Lt,fs as ib,ja as Np,js as pN,ma as JS,ms as it,no as TS,pa as JN,po as WS,ts as fv,xs as lS}from"./main-ICBTC4J6.js";import"./chunk-BD6xlsd3.js";function he(a,l){a&1&&($s(0,`df-modal-header`),wN(1,`Save changes?`),bd(),$s(2,`df-modal-body`),wN(3,`Modal content`),bd(),$s(4,`df-modal-actions`)(5,`button`,2),wN(6,`Save changes`),bd()())}var L=class a{static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-basic`]],decls:5,vars:0,consts:[[`modal`,``],[`dfButton`,``,3,`click`],[`dfButton`,``,`dfModalClose`,``,`autofocus`,``]],template:function(o,i){if(o&1){let N=TS();$s(0,`button`,1),Zv(`click`,function(){Sp(N);let R=JS(3);return Np(R.open())}),wN(1,`Open modal`),bd(),$s(2,`df-modal`,null,0),fv(4,he,7,0,`ng-template`),bd()}},dependencies:[M,q,Co,bo,xo,vo],encapsulation:2})}};var V=class a{constructor(){this.heading=k$.required();this.result={saved:!0}}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-component-content`]],inputs:{heading:[1,`heading`]},decls:11,vars:2,consts:[[`dfButton`,``,`dfModalDismiss`,``,`appearance`,`outline`],[`dfButton`,``,`autofocus`,``,3,`dfModalClose`]],template:function(o,i){o&1&&($s(0,`df-modal-header`),wN(1),bd(),$s(2,`df-modal-body`)(3,`p`),wN(4,`Your changes have not been saved. Save them before continuing.`),bd()(),$s(5,`df-modal-actions`)(6,`df-modal-secondary-actions`)(7,`button`,0),wN(8,`Cancel`),bd()(),$s(9,`button`,1),wN(10,`Save changes`),bd()()),o&2&&(ib(),EE(i.heading()),ib(8),Sv(`dfModalClose`,i.result))},dependencies:[M,Co,bo,xo,To,vo,ho],encapsulation:2})}};var Y=class a{constructor(){this.modalService=I(So);this.heading=it(`Unsaved changes`);this.type=it(`warning`);this.lastOutcome=it(`No outcome yet.`)}async openModal(){let l=await this.modalService.open(V,{bindings:[E_(`heading`,this.heading)],type:this.type}).outcome;this.lastOutcome.set(this.describeOutcome(l))}describeOutcome(l){return l.status===`closed`?`Closed with result: ${JSON.stringify(l.result)}`:`Dismissed with reason: ${l.reason}`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-component`]],decls:4,vars:1,consts:[[`dfButton`,``,3,`click`],[`aria-live`,`polite`,1,`mt-4`]],template:function(o,i){o&1&&($s(0,`button`,0),Zv(`click`,function(){return i.openModal()}),wN(1,`Open component modal`),bd(),$s(2,`p`,1),wN(3),bd()),o&2&&(ib(3),EE(i.lastOutcome()))},dependencies:[M],encapsulation:2})}};function ve(a,l){a&1&&Nv(0,`df-demo-modal-component`)}function Me(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function xe(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var W=class a{constructor(){this.title=k$(`Component content`);this.layout=k$(`default`);this.files=[{name:`modal-component-content.html`,code:`<df-modal-header>{{ heading() }}</df-modal-header>

<df-modal-body>
  <p>Your changes have not been saved. Save them before continuing.</p>
</df-modal-body>

<df-modal-actions>
  <df-modal-secondary-actions>
    <button dfButton dfModalDismiss appearance="outline">Cancel</button>
  </df-modal-secondary-actions>
  <button dfButton [dfModalClose]="result" autofocus>Save changes</button>
</df-modal-actions>
`},{name:`modal-component-content.ts`,code:`import { Component, input } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  DfModalSecondaryActions
} from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-modal-component-content',
  templateUrl: './modal-component-content.html',
  imports: [DfButton, DfModalActions, DfModalBody, DfModalClose, DfModalDismiss, DfModalHeader, DfModalSecondaryActions]
})
export class ModalComponentContent {
  readonly heading = input.required<string>();
  protected readonly result = { saved: true };
}
`},{name:`modal-component.ts`,code:`import { Component, inject, inputBinding, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { type DfModalOutcome, DfModalService, type DfModalType } from '@design-factory/angular/modal';
import { ModalComponentContent } from './modal-component-content';

interface SaveResult {
  saved: boolean;
}

@Component({
  selector: 'df-demo-modal-component',
  template: \`
    <button dfButton (click)="openModal()">Open component modal</button>
    <p class="mt-4" aria-live="polite">{{ lastOutcome() }}</p>
  \`,
  imports: [DfButton]
})
export class DfDemoModalComponent {
  private readonly modalService = inject(DfModalService);

  protected readonly heading = signal('Unsaved changes');
  protected readonly type = signal<DfModalType>('warning');
  protected readonly lastOutcome = signal('No outcome yet.');

  protected async openModal(): Promise<void> {
    const outcome = await this.modalService.open<SaveResult>(ModalComponentContent, {
      bindings: [inputBinding('heading', this.heading)],
      type: this.type
    }).outcome;
    this.lastOutcome.set(this.describeOutcome(outcome));
  }

  private describeOutcome(outcome: DfModalOutcome<SaveResult>): string {
    return outcome.status === 'closed'
      ? \`Closed with result: \${JSON.stringify(outcome.result)}\`
      : \`Dismissed with reason: \${outcome.reason}\`;
  }
}
`}];this.mainImport={name:`DfDemoModalComponent`,path:`modal-component`,tag:`df-demo-modal-component`};this.componentName=`Modal`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-component-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,ve,1,0,`ng-template`,null,0,JN),lS(2,Me,2,4,`df-portal-common-demo-compact`,1)(3,xe,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[Y,j,L$1,en],encapsulation:2})}};function be(a,l){if(a&1&&($s(0,`df-modal-header`),wN(1,`Unsaved changes`),bd(),$s(2,`df-modal-body`)(3,`p`),wN(4,`Your changes have not been saved. Save them before continuing.`),bd()(),$s(5,`df-modal-actions`)(6,`df-modal-secondary-actions`)(7,`button`,3),wN(8,`Cancel`),bd()(),$s(9,`button`,4),wN(10,`Save changes`),bd()()),a&2){let o=WS();ib(9),Sv(`dfModalClose`,o.result)}}var J=class a{constructor(){this.modalService=I(So);this.result={saved:!0};this.type=it(`warning`);this.lastOutcome=it(`No outcome yet.`)}async openModal(l){let o=await this.modalService.open(l,{type:this.type}).outcome;this.lastOutcome.set(this.describeOutcome(o))}describeOutcome(l){return l.status===`closed`?`Closed with result: ${JSON.stringify(l.result)}`:`Dismissed with reason: ${l.reason}`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-template`]],decls:6,vars:1,consts:[[`content`,``],[`dfButton`,``,3,`click`],[`aria-live`,`polite`,1,`mt-4`],[`dfButton`,``,`dfModalDismiss`,``,`appearance`,`outline`],[`dfButton`,``,`autofocus`,``,3,`dfModalClose`]],template:function(o,i){if(o&1){let N=TS();$s(0,`button`,1),Zv(`click`,function(){Sp(N);let R=JS(5);return Np(i.openModal(R))}),wN(1,`Open template modal`),bd(),$s(2,`p`,2),wN(3),bd(),fv(4,be,11,1,`ng-template`,null,0,JN)}o&2&&(ib(3),EE(i.lastOutcome()))},dependencies:[M,Co,bo,xo,To,vo,ho],encapsulation:2})}};function Ce(a,l){a&1&&Nv(0,`df-demo-modal-template`)}function Se(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Ee(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var K=class a{constructor(){this.title=k$(`Template content`);this.layout=k$(`default`);this.files=[{name:`modal-template.html`,code:`<button dfButton (click)="openModal(content)">Open template modal</button>
<p class="mt-4" aria-live="polite">{{ lastOutcome() }}</p>

<ng-template #content>
  <df-modal-header>Unsaved changes</df-modal-header>

  <df-modal-body>
    <p>Your changes have not been saved. Save them before continuing.</p>
  </df-modal-body>

  <df-modal-actions>
    <df-modal-secondary-actions>
      <button dfButton dfModalDismiss appearance="outline">Cancel</button>
    </df-modal-secondary-actions>
    <button dfButton [dfModalClose]="result" autofocus>Save changes</button>
  </df-modal-actions>
</ng-template>
`},{name:`modal-template.ts`,code:`import { Component, inject, signal, TemplateRef } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  type DfModalOutcome,
  DfModalSecondaryActions,
  DfModalService,
  type DfModalType
} from '@design-factory/angular/modal';

interface SaveResult {
  saved: boolean;
}

@Component({
  selector: 'df-demo-modal-template',
  templateUrl: './modal-template.html',
  imports: [DfButton, DfModalActions, DfModalBody, DfModalClose, DfModalDismiss, DfModalHeader, DfModalSecondaryActions]
})
export class DfDemoModalTemplate {
  private readonly modalService = inject(DfModalService);

  protected readonly result: SaveResult = { saved: true };
  protected readonly type = signal<DfModalType>('warning');
  protected readonly lastOutcome = signal('No outcome yet.');

  protected async openModal(content: TemplateRef<unknown>): Promise<void> {
    const outcome = await this.modalService.open<SaveResult>(content, { type: this.type }).outcome;
    this.lastOutcome.set(this.describeOutcome(outcome));
  }

  private describeOutcome(outcome: DfModalOutcome<SaveResult>): string {
    return outcome.status === 'closed'
      ? \`Closed with result: \${JSON.stringify(outcome.result)}\`
      : \`Dismissed with reason: \${outcome.reason}\`;
  }
}
`}];this.mainImport={name:`DfDemoModalTemplate`,path:`modal-template`,tag:`df-demo-modal-template`};this.componentName=`Modal`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-template-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,Ce,1,0,`ng-template`,null,0,JN),lS(2,Se,2,4,`df-portal-common-demo-compact`,1)(3,Ee,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[J,j,L$1,en],encapsulation:2})}};function we(a,l){if(a&1&&($s(0,`df-modal-header`),wN(1,`Unsaved changes`),bd(),$s(2,`df-modal-body`)(3,`p`),wN(4,`Your changes have not been saved. Save them before continuing.`),bd()(),$s(5,`df-modal-actions`)(6,`df-modal-secondary-actions`)(7,`button`,4),wN(8,`Cancel`),bd()(),$s(9,`button`,5),wN(10,`Save changes`),bd()()),a&2){let o=WS();ib(9),Sv(`dfModalClose`,o.result)}}var G=class a{constructor(){this.result={saved:!0};this.type=it(`warning`);this.lastOutcome=it(`No outcome yet.`)}onClosed(l){this.lastOutcome.set(`Closed with result: ${JSON.stringify(l)}`)}onDismissed(l){this.lastOutcome.set(`Dismissed with reason: ${l}`)}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-declarative`]],decls:7,vars:2,consts:[[`modal`,``],[`dfButton`,``,3,`click`],[`aria-live`,`polite`,1,`mt-4`],[3,`closed`,`dismissed`,`type`],[`dfButton`,``,`dfModalDismiss`,``,`appearance`,`outline`],[`dfButton`,``,`autofocus`,``,3,`dfModalClose`]],template:function(o,i){if(o&1){let N=TS();$s(0,`button`,1),Zv(`click`,function(){Sp(N);let R=JS(5);return Np(R.open())}),wN(1,`Open declarative modal`),bd(),$s(2,`p`,2),wN(3),bd(),$s(4,`df-modal`,3,0),Zv(`closed`,function(R){return i.onClosed(R)})(`dismissed`,function(R){return i.onDismissed(R)}),fv(6,we,11,1,`ng-template`),bd()}o&2&&(ib(3),EE(i.lastOutcome()),ib(),Sv(`type`,i.type()))},dependencies:[M,q,Co,bo,xo,To,vo,ho],encapsulation:2})}};function Te(a,l){a&1&&Nv(0,`df-demo-modal-declarative`)}function _e(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Ne(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var z=class a{constructor(){this.title=k$(`Declarative modal`);this.layout=k$(`default`);this.files=[{name:`modal-declarative.html`,code:`<button dfButton (click)="modal.open()">Open declarative modal</button>
<p class="mt-4" aria-live="polite">{{ lastOutcome() }}</p>

<df-modal #modal [type]="type()" (closed)="onClosed($event)" (dismissed)="onDismissed($event)">
  <ng-template>
    <df-modal-header>Unsaved changes</df-modal-header>

    <df-modal-body>
      <p>Your changes have not been saved. Save them before continuing.</p>
    </df-modal-body>

    <df-modal-actions>
      <df-modal-secondary-actions>
        <button dfButton dfModalDismiss appearance="outline">Cancel</button>
      </df-modal-secondary-actions>
      <button dfButton [dfModalClose]="result" autofocus>Save changes</button>
    </df-modal-actions>
  </ng-template>
</df-modal>
`},{name:`modal-declarative.ts`,code:`import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModal,
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  type DfModalDismissReason,
  DfModalHeader,
  DfModalSecondaryActions,
  type DfModalType
} from '@design-factory/angular/modal';

interface SaveResult {
  saved: boolean;
}

@Component({
  selector: 'df-demo-modal-declarative',
  templateUrl: './modal-declarative.html',
  imports: [
    DfButton,
    DfModal,
    DfModalActions,
    DfModalBody,
    DfModalClose,
    DfModalDismiss,
    DfModalHeader,
    DfModalSecondaryActions
  ]
})
export class DfDemoModalDeclarative {
  protected readonly result: SaveResult = { saved: true };
  protected readonly type = signal<DfModalType>('warning');
  protected readonly lastOutcome = signal('No outcome yet.');

  protected onClosed(result: SaveResult): void {
    this.lastOutcome.set(\`Closed with result: \${JSON.stringify(result)}\`);
  }

  protected onDismissed(reason: DfModalDismissReason): void {
    this.lastOutcome.set(\`Dismissed with reason: \${reason}\`);
  }
}
`}];this.mainImport={name:`DfDemoModalDeclarative`,path:`modal-declarative`,tag:`df-demo-modal-declarative`};this.componentName=`Modal`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-declarative-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,Te,1,0,`ng-template`,null,0,JN),lS(2,_e,2,4,`df-portal-common-demo-compact`,1)(3,Ne,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[G,j,L$1,en],encapsulation:2})}};var Q=class a{constructor(){this.result={saved:!0}}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-outcome-content`]],decls:11,vars:1,consts:[[`dfButton`,``,`dfModalDismiss`,``,`appearance`,`outline`],[`dfButton`,``,`autofocus`,``,3,`dfModalClose`]],template:function(o,i){o&1&&($s(0,`df-modal-header`),wN(1,`Save changes?`),bd(),$s(2,`df-modal-body`)(3,`p`),wN(4,`Complete the Modal or dismiss it using Cancel, the close button, Escape, or the backdrop.`),bd()(),$s(5,`df-modal-actions`)(6,`df-modal-secondary-actions`)(7,`button`,0),wN(8,`Cancel`),bd()(),$s(9,`button`,1),wN(10,`Save changes`),bd()()),o&2&&(ib(9),Sv(`dfModalClose`,i.result))},dependencies:[M,Co,bo,xo,To,vo,ho],encapsulation:2})}};var X=class a{constructor(){this.modalService=I(So);this.lastOutcome=it(`No outcome yet.`)}async openModal(){let o=await this.modalService.open(Q).outcome;o.status===`closed`?this.lastOutcome.set(`Closed with result: ${JSON.stringify(o.result)}`):this.lastOutcome.set(`Dismissed with reason: ${o.reason}`)}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-outcome`]],decls:4,vars:1,consts:[[`dfButton`,``,3,`click`],[`aria-live`,`polite`,1,`mt-4`]],template:function(o,i){o&1&&($s(0,`button`,0),Zv(`click`,function(){return i.openModal()}),wN(1,`Open outcome modal`),bd(),$s(2,`p`,1),wN(3),bd()),o&2&&(ib(3),EE(i.lastOutcome()))},dependencies:[M],encapsulation:2})}};function Be(a,l){a&1&&Nv(0,`df-demo-modal-outcome`)}function Oe(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function ke(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var Z=class a{constructor(){this.title=k$(`Closing, dismissing, and outcomes`);this.layout=k$(`default`);this.files=[{name:`modal-outcome-content.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  DfModalSecondaryActions
} from '@design-factory/angular/modal';

export interface SaveResult {
  saved: boolean;
}

@Component({
  selector: 'df-demo-modal-outcome-content',
  template: \`
    <df-modal-header>Save changes?</df-modal-header>

    <df-modal-body>
      <p>Complete the Modal or dismiss it using Cancel, the close button, Escape, or the backdrop.</p>
    </df-modal-body>

    <df-modal-actions>
      <df-modal-secondary-actions>
        <button dfButton dfModalDismiss appearance="outline">Cancel</button>
      </df-modal-secondary-actions>
      <button dfButton [dfModalClose]="result" autofocus>Save changes</button>
    </df-modal-actions>
  \`,
  imports: [DfButton, DfModalActions, DfModalBody, DfModalClose, DfModalDismiss, DfModalHeader, DfModalSecondaryActions]
})
export class ModalOutcomeContent {
  protected readonly result: SaveResult = { saved: true };
}
`},{name:`modal-outcome.ts`,code:`import { Component, inject, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModalService } from '@design-factory/angular/modal';
import { ModalOutcomeContent, type SaveResult } from './modal-outcome-content';

@Component({
  selector: 'df-demo-modal-outcome',
  template: \`
    <button dfButton (click)="openModal()">Open outcome modal</button>
    <p class="mt-4" aria-live="polite">{{ lastOutcome() }}</p>
  \`,
  imports: [DfButton]
})
export class DfDemoModalOutcome {
  private readonly modalService = inject(DfModalService);

  protected readonly lastOutcome = signal('No outcome yet.');

  protected async openModal(): Promise<void> {
    const modalRef = this.modalService.open<SaveResult>(ModalOutcomeContent);
    const outcome = await modalRef.outcome;

    if (outcome.status === 'closed') {
      this.lastOutcome.set(\`Closed with result: \${JSON.stringify(outcome.result)}\`);
    } else {
      this.lastOutcome.set(\`Dismissed with reason: \${outcome.reason}\`);
    }
  }
}
`}];this.mainImport={name:`DfDemoModalOutcome`,path:`modal-outcome`,tag:`df-demo-modal-outcome`};this.componentName=`Modal`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-outcome-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,Be,1,0,`ng-template`,null,0,JN),lS(2,Oe,2,4,`df-portal-common-demo-compact`,1)(3,ke,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[X,j,L$1,en],encapsulation:2})}};var ee=class a{static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-default`]],decls:11,vars:0,consts:[[`dfButton`,``,`dfModalDismiss`,``,`appearance`,`outline`],[`dfButton`,``,`dfModalClose`,``,`autofocus`,``]],template:function(o,i){o&1&&($s(0,`df-modal-header`),wN(1,`Default dismissal`),bd(),$s(2,`df-modal-body`)(3,`p`),wN(4,`Cancel, the close button, Escape, and the backdrop can dismiss this Modal.`),bd()(),$s(5,`df-modal-actions`)(6,`df-modal-secondary-actions`)(7,`button`,0),wN(8,`Cancel`),bd()(),$s(9,`button`,1),wN(10,`Save changes`),bd()())},dependencies:[M,Co,bo,xo,To,vo,ho],encapsulation:2})}};var te=class a{static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-required`]],decls:9,vars:0,consts:[[`aria-hidden`,`true`,1,`fa-solid`,`fa-cookie-bite`,`me-3`],[`dfButton`,``,`dfModalClose`,``,`autofocus`,``]],template:function(o,i){o&1&&($s(0,`df-modal-header`),Nv(1,`span`,0),wN(2,` We use cookies `),bd(),$s(3,`df-modal-body`)(4,`p`),wN(5,` We use essential cookies to make this service work. This Modal cannot be dismissed with the close button, Escape, or the backdrop. `),bd()(),$s(6,`df-modal-actions`)(7,`button`,1),wN(8,`Accept cookies`),bd()())},dependencies:[M,Co,bo,xo,vo],encapsulation:2})}};var ne=class a{static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-selective`]],decls:11,vars:0,consts:[[`dfButton`,``,`dfModalDismiss`,``,`appearance`,`outline`],[`dfButton`,``,`dfModalClose`,``,`autofocus`,``]],template:function(o,i){o&1&&($s(0,`df-modal-header`),wN(1,`Selective dismissal`),bd(),$s(2,`df-modal-body`)(3,`p`),wN(4,` Backdrop dismissal is disabled. Cancel, the close button, and Escape can still dismiss this Modal. Successful completion and programmatic dismissal bypass the policy. `),bd()(),$s(5,`df-modal-actions`)(6,`df-modal-secondary-actions`)(7,`button`,0),wN(8,`Cancel`),bd()(),$s(9,`button`,1),wN(10,`Save changes`),bd()())},dependencies:[M,Co,bo,xo,To,vo,ho],encapsulation:2})}};var oe=class a{constructor(){this.modalService=I(So)}openDefault(){this.modalService.open(ee)}openRequired(){this.modalService.open(te,{disableUserDismissal:!0})}openSelective(){this.modalService.open(ne,{disableUserDismissal:l=>l===`backdrop`})}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-dismissal`]],decls:7,vars:0,consts:[[1,`d-flex`,`flex-wrap`,`gap-3`],[`dfButton`,``,`appearance`,`outline`,3,`click`]],template:function(o,i){o&1&&($s(0,`div`,0)(1,`button`,1),Zv(`click`,function(){return i.openDefault()}),wN(2,`Default`),bd(),$s(3,`button`,1),Zv(`click`,function(){return i.openRequired()}),wN(4,`Require completion`),bd(),$s(5,`button`,1),Zv(`click`,function(){return i.openSelective()}),wN(6,`Selective dismissal`),bd()())},dependencies:[M],encapsulation:2})}};function Ie(a,l){a&1&&Nv(0,`df-demo-modal-dismissal`)}function Re(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Ae(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var ae=class a{constructor(){this.title=k$(`Controlling dismissal`);this.layout=k$(`default`);this.files=[{name:`modal-default.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  DfModalSecondaryActions
} from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-modal-default',
  template: \`
    <df-modal-header>Default dismissal</df-modal-header>

    <df-modal-body>
      <p>Cancel, the close button, Escape, and the backdrop can dismiss this Modal.</p>
    </df-modal-body>

    <df-modal-actions>
      <df-modal-secondary-actions>
        <button dfButton dfModalDismiss appearance="outline">Cancel</button>
      </df-modal-secondary-actions>
      <button dfButton dfModalClose autofocus>Save changes</button>
    </df-modal-actions>
  \`,
  imports: [DfButton, DfModalActions, DfModalBody, DfModalClose, DfModalDismiss, DfModalHeader, DfModalSecondaryActions]
})
export class ModalDefault {}
`},{name:`modal-dismissal.ts`,code:`import { Component, inject } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModalService } from '@design-factory/angular/modal';
import { ModalDefault } from './modal-default';
import { ModalRequired } from './modal-required';
import { ModalSelective } from './modal-selective';

@Component({
  selector: 'df-demo-modal-dismissal',
  template: \`
    <div class="d-flex flex-wrap gap-3">
      <button dfButton appearance="outline" (click)="openDefault()">Default</button>
      <button dfButton appearance="outline" (click)="openRequired()">Require completion</button>
      <button dfButton appearance="outline" (click)="openSelective()">Selective dismissal</button>
    </div>
  \`,
  imports: [DfButton]
})
export class DfDemoModalDismissal {
  private readonly modalService = inject(DfModalService);

  protected openDefault(): void {
    this.modalService.open(ModalDefault);
  }

  protected openRequired(): void {
    this.modalService.open(ModalRequired, { disableUserDismissal: true });
  }

  protected openSelective(): void {
    this.modalService.open(ModalSelective, { disableUserDismissal: (reason) => reason === 'backdrop' });
  }
}
`},{name:`modal-required.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-modal-required',
  template: \`
    <df-modal-header>
      <span class="fa-solid fa-cookie-bite me-3" aria-hidden="true"></span>
      We use cookies
    </df-modal-header>

    <df-modal-body>
      <p>
        We use essential cookies to make this service work. This Modal cannot be dismissed with the close button,
        Escape, or the backdrop.
      </p>
    </df-modal-body>

    <df-modal-actions>
      <button dfButton dfModalClose autofocus>Accept cookies</button>
    </df-modal-actions>
  \`,
  imports: [DfButton, DfModalActions, DfModalBody, DfModalClose, DfModalHeader]
})
export class ModalRequired {}
`},{name:`modal-selective.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  DfModalSecondaryActions
} from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-modal-selective',
  template: \`
    <df-modal-header>Selective dismissal</df-modal-header>

    <df-modal-body>
      <p>
        Backdrop dismissal is disabled. Cancel, the close button, and Escape can still dismiss this Modal. Successful
        completion and programmatic dismissal bypass the policy.
      </p>
    </df-modal-body>

    <df-modal-actions>
      <df-modal-secondary-actions>
        <button dfButton dfModalDismiss appearance="outline">Cancel</button>
      </df-modal-secondary-actions>
      <button dfButton dfModalClose autofocus>Save changes</button>
    </df-modal-actions>
  \`,
  imports: [DfButton, DfModalActions, DfModalBody, DfModalClose, DfModalDismiss, DfModalHeader, DfModalSecondaryActions]
})
export class ModalSelective {}
`}];this.mainImport={name:`DfDemoModalDismissal`,path:`modal-dismissal`,tag:`df-demo-modal-dismissal`};this.componentName=`Modal`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-dismissal-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,Ie,1,0,`ng-template`,null,0,JN),lS(2,Re,2,4,`df-portal-common-demo-compact`,1)(3,Ae,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[oe,j,L$1,en],encapsulation:2})}};function Pe(a,l){a&1&&($s(0,`df-modal-header`),wN(1,`Schedule changed`),bd(),$s(2,`df-modal-body`)(3,`p`),wN(4,`Your departure time has moved by 20 minutes. Review the updated itinerary before continuing.`),bd()(),$s(5,`df-modal-actions`)(6,`button`,3),wN(7,`Continue`),bd()())}var ie=class a{static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-presentation`]],decls:5,vars:0,consts:[[`modal`,``],[`dfButton`,``,3,`click`],[`type`,`info`,`width`,`lg`,`centered`,``],[`dfButton`,``,`dfModalClose`,``,`autofocus`,``]],template:function(o,i){if(o&1){let N=TS();$s(0,`button`,1),Zv(`click`,function(){Sp(N);let R=JS(3);return Np(R.open())}),wN(1,`Open informative modal`),bd(),$s(2,`df-modal`,2,0),fv(4,Pe,8,0,`ng-template`),bd()}},dependencies:[M,q,Co,bo,xo,vo],encapsulation:2})}};function je(a,l){a&1&&Nv(0,`df-demo-modal-presentation`)}function Ue(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function He(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var le=class a{constructor(){this.title=k$(`Type, width, and position`);this.layout=k$(`default`);this.files=[{name:`modal-presentation.html`,code:`<button dfButton (click)="modal.open()">Open informative modal</button>

<df-modal #modal type="info" width="lg" centered>
  <ng-template>
    <df-modal-header>Schedule changed</df-modal-header>

    <df-modal-body>
      <p>Your departure time has moved by 20 minutes. Review the updated itinerary before continuing.</p>
    </df-modal-body>

    <df-modal-actions>
      <button dfButton dfModalClose autofocus>Continue</button>
    </df-modal-actions>
  </ng-template>
</df-modal>
`},{name:`modal-presentation.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-modal-presentation',
  templateUrl: './modal-presentation.html',
  imports: [DfButton, DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader]
})
export class DfDemoModalPresentation {}
`}];this.mainImport={name:`DfDemoModalPresentation`,path:`modal-presentation`,tag:`df-demo-modal-presentation`};this.componentName=`Modal`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-presentation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,je,1,0,`ng-template`,null,0,JN),lS(2,Ue,2,4,`df-portal-common-demo-compact`,1)(3,He,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[ie,j,L$1,en],encapsulation:2})}};function Fe(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),a&2){let o=WS();Sv(`files`,o.files)(`url`,o.url())(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),aE(`max-width`,o.viewportwidth(),`px`),ib(),Sv(`url`,o.url())(`title`,o.title())(`height`,o.height())}}function qe(a,l){if(a&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),a&2){let o=WS();Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName)(`url`,o.url()),ib(),aE(`max-width`,o.viewportwidth(),`px`),ib(),Sv(`url`,o.url())(`title`,o.title())(`height`,o.height())}}var de=class a{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Mobile modal`);this.layout=k$(`default`);this.files=[{name:`modal-mobile.html`,code:`<p>This isolated viewport is narrow enough to activate the mobile modal layout.</p>
<button dfButton (click)="modal.open()">Open mobile modal</button>

<df-modal #modal>
  <ng-template>
    <df-modal-header>Review itinerary</df-modal-header>

    <df-modal-body>
      <p>Review the following details before confirming your trip.</p>
      <h3>Outbound flight</h3>
      <p>BKK to SIN<br />Monday, 4 May<br />09:40\u201310:10</p>
      <h3>Return flight</h3>
      <p>SIN to BKK<br />Wednesday, 6 May<br />18:25\u201320:50</p>
      <h3>Passenger</h3>
      <p>Marko Oleksiyenko<br />Economy class<br />One cabin bag</p>
    </df-modal-body>

    <df-modal-actions>
      <df-modal-secondary-actions>
        <button dfButton dfModalDismiss appearance="outline">Go back</button>
      </df-modal-secondary-actions>
      <button dfButton dfModalClose autofocus>Confirm trip</button>
    </df-modal-actions>
  </ng-template>
</df-modal>
`},{name:`modal-mobile.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModal,
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  DfModalSecondaryActions
} from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-modal-mobile',
  templateUrl: './modal-mobile.html',
  imports: [
    DfButton,
    DfModal,
    DfModalActions,
    DfModalBody,
    DfModalClose,
    DfModalDismiss,
    DfModalHeader,
    DfModalSecondaryActions
  ],
  host: { class: 'd-block p-5' }
})
export class DfDemoModalMobile {}
`}];this.mainImport={name:`DfDemoModalMobile`,path:`modal-mobile`,tag:`df-demo-modal-mobile`};this.componentName=`Modal`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-mobile-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(o,i){o&1&&lS(0,Fe,3,9,`df-portal-common-demo-compact`,0)(1,qe,3,10,`df-portal-common-demo`,1),o&2&&dS(i.layout()===`compact`?0:1)},dependencies:[j,L$1,c],encapsulation:2})}};var re=class a{constructor(){this.f1=`Basic usage`;this.f2=`<df-modal>
  <ng-template>
    <df-modal-header>Save changes?</df-modal-header>
    <df-modal-body>Modal content</df-modal-body>
    <df-modal-actions>
      <button dfButton dfModalClose autofocus>Save changes</button>
    </df-modal-actions>
  </ng-template>
</df-modal>`;this.f3=`angular-html`;this.f4=`Creation methods`;this.f5=`const modalRef = this.modalService.open<SaveResult>(SaveModalContent, {
  bindings: [inputBinding('heading', this.heading)],
  type: this.type
});

const outcome = await modalRef.outcome;`;this.f6=`angular-ts`;this.f7=`const modalRef = this.modalService.open<SaveResult>(content, {
  type: this.type
});

const outcome = await modalRef.outcome;`;this.f8=`<df-modal #modal [type]="type()" (closed)="onClosed($event)" (dismissed)="onDismissed($event)">
  <ng-template>
    <!-- Modal content -->
  </ng-template>
</df-modal>`;this.f9=`Closing, dismissing, outcome`;this.f10=`const modalRef = this.modalService.open<SaveResult>(ModalOutcomeContent);
const outcome = await modalRef.outcome;

if (outcome.status === 'closed') {
  this.save(outcome.result);
} else {
  this.trackDismissal(outcome.reason);
}`;this.f11=`const ref = this.modalService.open<SaveResult>(ModalOutcomeContent);
const outcome = await ref.outcome;

if (outcome.status === 'closed') {
  this.save(outcome.result);
}

await ref.hidden;
// The Modal is fully hidden; you can now move focus.
this.nextAction().nativeElement.focus();`;this.f12=`<df-modal (closed)="onClosed($event)" (dismissed)="onDismissed($event)">
  <ng-template>...</ng-template>
</df-modal>`;this.f13=`Dismissal control`;this.f14=`Control from content`;this.f15=`export class SaveAction {
  private readonly modal = injectDfModalApi();

  protected async save(): Promise<void> {
    const result = await this.persist();
    this.modal.close(result);
  }
}`;this.f16=`Component bindings`;this.f17=`this.modalService.open(SaveModalContent, {
  bindings: [
    inputBinding('heading', this.heading),
    outputBinding('hostActionRequested', () => this.handleHostAction())
  ],
  injector: this.injector
});`;this.f18=`Presentation`;this.f19=`Mobile behavior`;this.f20=`Dialog and focus`;this.f21=`d-block my-4`;this.f22=`warning`;this.f23=`Understand the lifecycle`;this.f24=`compact`;this.f25=`/demos/modal-mobile`;this.f26=`640`;this.f27=`390`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-modal-developer`]],decls:504,vars:41,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`],[`tabindex`,`0`,1,`table-responsive`],[1,`table`,2,`min-width`,`800px`],[3,`type`,`title`],[1,`mt-8`,`mb-6`],[3,`layout`],[`href`,`https://angular.dev/guide/components/programmatic-rendering#binding-inputs-outputs-and-setting-host-directives-at-creation`,`target`,`_blank`],[`routerLink`,`/components/modal/guidelines`,`fragment`,`main-variants-dodont`],[3,`layout`,`url`,`height`,`viewportwidth`],[`routerLink`,`/components/modal/accessibility`,`fragment`,`keyboard-navigation`],[`routerLink`,`/components/modal/accessibility`,`fragment`,`reading-order`]],template:function(o,i){o&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`A Modal consists of a header, a scrollable body, and actions. Always include `),$s(3,`code`),wN(4,`<df-modal-header>`),bd(),wN(5,`. It shows the heading
and gives the native dialog its accessible name. An `),$s(6,`code`),wN(7,`<ng-template>`),bd(),wN(8,` creates the content dynamically only when the Modal
opens.`),bd(),$s(9,`div`,1),wN(10,`Behind the scenes, `),$s(11,`code`),wN(12,`DfModal`),bd(),wN(13,` is built on the native HTML `),$s(14,`code`),wN(15,`<dialog>`),bd(),wN(16,` element.`),bd(),Nv(17,`df-portal-common-code`,2)(18,`df-demo-modal-basic`),$s(19,`div`,1),wN(20,`Use `),$s(21,`code`),wN(22,`<df-modal-secondary-actions>`),bd(),wN(23,` inside `),$s(24,`code`),wN(25,`<df-modal-actions>`),bd(),wN(26,` to separate secondary actions from the primary actions
on the right. Use native `),$s(27,`code`),wN(28,`autofocus`),bd(),wN(29,` to choose which element receives focus first.`),bd(),Nv(30,`df-portal-common-title`,0),$s(31,`div`,1),wN(32,`In most cases, use `),$s(33,`code`),wN(34,`DfModalService`),bd(),wN(35,` with a component. Choose another method when the current component or template
should own the content:`),bd(),$s(36,`div`,3)(37,`table`,4),wN(38,`
`),$s(39,`thead`),wN(40,`
`),$s(41,`tr`),wN(42,`
`),$s(43,`th`),wN(44,`Approach`),bd(),wN(45,`
`),$s(46,`th`),wN(47,`Use it when`),bd(),wN(48,`
`),bd(),wN(49,`
`),bd(),wN(50,`
`),$s(51,`tbody`)(52,`tr`),wN(53,`
`),$s(54,`td`)(55,`strong`)(56,`code`),wN(57,`DfModalService`),bd(),wN(58,` with a component (recommended)`),bd()(),wN(59,`
`),$s(60,`td`),wN(61,`The content is reusable, can be tested on its own, or has its own dependencies.`),bd(),wN(62,`
`),bd(),wN(63,`
`),$s(64,`tr`),wN(65,`
`),$s(66,`td`)(67,`code`),wN(68,`DfModalService`),bd(),wN(69,` with an `),$s(70,`code`),wN(71,`ng-template`),bd()(),wN(72,`
`),$s(73,`td`),wN(74,`You want to use template content without declaring `),$s(75,`code`),wN(76,`<df-modal>`),bd(),wN(77,`.`),bd(),wN(78,`
`),bd(),wN(79,`
`),$s(80,`tr`),wN(81,`
`),$s(82,`td`),wN(83,`Declarative `),$s(84,`code`),wN(85,`<df-modal>`),bd()(),wN(86,`
`),$s(87,`td`),wN(88,`The current component owns the Modal and binds its options and events in a template.`),bd(),wN(89,`
`),bd(),wN(90,`
`),bd()()(),wN(91,`
`),$s(92,`df-md-alert`,5)(93,`div`,1),wN(94,`A declarative `),$s(95,`code`),wN(96,`<df-modal>`),bd(),wN(97,` belongs to its parent component and is destroyed with it. Its content is created for each
opening and destroyed when the Modal is closed or dismissed.`),bd(),$s(98,`div`,1)(99,`code`),wN(100,`DfModalService`),bd(),wN(101,` creates an independent Modal. The Modal and its content are destroyed automatically when it is closed
or dismissed.`),bd()(),$s(102,`h3`,6),wN(103,`Component content`),bd(),$s(104,`div`,1),wN(105,`Pass a component type when the Modal content needs its own class, dependencies, and tests. This example passes a
signal-based heading through an Angular input binding and a signal-based warning type through the Modal options. Both
values update while the Modal is open.`),bd(),Nv(106,`df-portal-common-code`,2)(107,`df-demo-modal-component-wrapped`,7),$s(108,`h3`,6),wN(109,`Template content`),bd(),$s(110,`div`,1),wN(111,`Pass a `),$s(112,`code`),wN(113,`TemplateRef`),bd(),wN(114,` and any Modal options to `),$s(115,`code`),wN(116,`DfModalService.open()`),bd(),wN(117,`. Use the returned reference to get the outcome.
Options based on signals update while the Modal is open. The template can still use its component's properties and
methods. It also receives named `),$s(118,`code`),wN(119,`close`),bd(),wN(120,` and `),$s(121,`code`),wN(122,`dismiss`),bd(),wN(123,` functions for custom actions.`),bd(),Nv(124,`df-portal-common-code`,2)(125,`df-demo-modal-template-wrapped`,7),$s(126,`h3`,6),wN(127,`Declarative`),bd(),$s(128,`div`,1),wN(129,`Place the Modal content in an `),$s(130,`code`),wN(131,`<ng-template>`),bd(),wN(132,` directly inside `),$s(133,`code`),wN(134,`<df-modal>`),bd(),wN(135,`. Add a template reference to `),$s(136,`code`),wN(137,`<df-modal>`),bd(),wN(138,`
and call `),$s(139,`code`),wN(140,`open()`),bd(),wN(141,` on it. Use the `),$s(142,`code`),wN(143,`closed`),bd(),wN(144,` and `),$s(145,`code`),wN(146,`dismissed`),bd(),wN(147,` outputs to handle the outcome. Calling `),$s(148,`code`),wN(149,`open()`),bd(),wN(150,` while the same
Modal is already open returns its current reference instead of opening it again.`),bd(),Nv(151,`df-portal-common-code`,2)(152,`df-demo-modal-declarative-wrapped`,7)(153,`df-portal-common-title`,0),$s(154,`div`,1),wN(155,`Closing and dismissing have different meanings:`),bd(),$s(156,`ul`),wN(157,`
`),$s(158,`li`)(159,`code`),wN(160,`close(result)`),bd(),wN(161,` completes the task and can return a result.`),bd(),wN(162,`
`),$s(163,`li`)(164,`code`),wN(165,`dismiss(reason)`),bd(),wN(166,` cancels the task and includes the reason it was dismissed.`),bd(),wN(167,`
`),bd(),wN(168,`
`),$s(169,`div`,1),wN(170,`Use `),$s(171,`code`),wN(172,`dfModalClose`),bd(),wN(173,` and `),$s(174,`code`),wN(175,`dfModalDismiss`),bd(),wN(176,` for Modal action buttons. Without a bound value, `),$s(177,`code`),wN(178,`dfModalClose`),bd(),wN(179,` returns
`),$s(180,`code`),wN(181,`undefined`),bd(),wN(182,`. Bind a value when the caller needs a result. `),$s(183,`code`),wN(184,`dfModalDismiss`),bd(),wN(185,` uses the `),$s(186,`code`),wN(187,`cancel`),bd(),wN(188,` reason.`),bd(),$s(189,`div`,1),wN(190,`The available dismissal reasons are:`),bd(),$s(191,`ul`),wN(192,`
`),$s(193,`li`)(194,`code`),wN(195,`backdrop`),bd(),wN(196,`: the user clicks the backdrop outside the Modal.`),bd(),wN(197,`
`),$s(198,`li`)(199,`code`),wN(200,`escape`),bd(),wN(201,`: the user presses Escape.`),bd(),wN(202,`
`),$s(203,`li`)(204,`code`),wN(205,`close-button`),bd(),wN(206,`: the user clicks the standard close button in `),$s(207,`code`),wN(208,`<df-modal-header>`),bd(),wN(209,`.`),bd(),wN(210,`
`),$s(211,`li`)(212,`code`),wN(213,`cancel`),bd(),wN(214,`: an action with `),$s(215,`code`),wN(216,`dfModalDismiss`),bd(),wN(217,` dismisses the Modal.`),bd(),wN(218,`
`),$s(219,`li`)(220,`code`),wN(221,`programmatic`),bd(),wN(222,`: application code calls `),$s(223,`code`),wN(224,`dismiss()`),bd(),wN(225,` without another reason.`),bd(),wN(226,`
`),bd(),wN(227,`
`),$s(228,`div`,1),wN(229,`Every call to `),$s(230,`code`),wN(231,`open<TResult>()`),bd(),wN(232,` returns a typed `),$s(233,`code`),wN(234,`DfModalRef<TResult>`),bd(),wN(235,`. Its `),$s(236,`code`),wN(237,`outcome`),bd(),wN(238,` promise never rejects. It resolves
with either `),$s(239,`code`),wN(240,`{ status: 'closed', result }`),bd(),wN(241,` or `),$s(242,`code`),wN(243,`{ status: 'dismissed', reason }`),bd(),wN(244,`. Check `),$s(245,`code`),wN(246,`status`),bd(),wN(247,` when the caller needs to
handle both cases. Declarative Modals also provide `),$s(248,`code`),wN(249,`closed`),bd(),wN(250,` and `),$s(251,`code`),wN(252,`dismissed`),bd(),wN(253,` outputs for handling events in the template.`),bd(),Nv(254,`df-portal-common-code`,2),$s(255,`div`,1)(256,`code`),wN(257,`outcome`),bd(),wN(258,` provides the result before the Modal finishes closing. When you also need to wait until the Modal is fully
hidden, for example before focusing a specific element, await the reference's `),$s(259,`code`),wN(260,`hidden`),bd(),wN(261,` promise. It resolves after the
exit transition and native dialog closure; for service-created Modals, the dialog element has also been removed from
the DOM:`),bd(),Nv(262,`df-portal-common-code`,2)(263,`df-demo-modal-outcome-wrapped`,7),$s(264,`div`,1),wN(265,`For a declarative Modal, listen to the outputs:`),bd(),Nv(266,`df-portal-common-code`,2)(267,`df-portal-common-title`,0),$s(268,`div`,1),wN(269,`By default, the backdrop, Escape key, standard close button, and `),$s(270,`code`),wN(271,`dfModalDismiss`),bd(),wN(272,` can dismiss a Modal.`),bd(),$s(273,`div`,1),wN(274,`Set `),$s(275,`code`),wN(276,`disableUserDismissal`),bd(),wN(277,` to `),$s(278,`code`),wN(279,`true`),bd(),wN(280,` when the user must finish the task with an action. This blocks every way
the user can dismiss the Modal and hides the standard close button. You can still call `),$s(281,`code`),wN(282,`close(result)`),bd(),wN(283,` or `),$s(284,`code`),wN(285,`dismiss()`),bd(),wN(286,`
from your code.`),bd(),$s(287,`div`,1),wN(288,`To block only some dismissal methods, pass a synchronous function to `),$s(289,`code`),wN(290,`disableUserDismissal`),bd(),wN(291,`. The function receives a
dismissal reason and returns `),$s(292,`code`),wN(293,`true`),bd(),wN(294,` to block it. Blocking `),$s(295,`code`),wN(296,`close-button`),bd(),wN(297,` also hides the standard close button. Calls to
`),$s(298,`code`),wN(299,`dismiss()`),bd(),wN(300,` from your code do not run this function.`),bd(),$s(301,`div`,1),wN(302,`The following demo opens three component-based Modals to show default behavior, required completion, and selective
dismissal.`),bd(),Nv(303,`df-demo-modal-dismissal-wrapped`,7)(304,`df-portal-common-title`,0),$s(305,`div`,1),wN(306,`Choose the simplest API for the content:`),bd(),$s(307,`ul`),wN(308,`
`),$s(309,`li`),wN(310,`Use `),$s(311,`code`),wN(312,`dfModalClose`),bd(),wN(313,` and `),$s(314,`code`),wN(315,`dfModalDismiss`),bd(),wN(316,` for Modal action buttons. This is the recommended default.`),bd(),wN(317,`
`),$s(318,`li`),wN(319,`Use `),$s(320,`code`),wN(321,`injectDfModalApi()`),bd(),wN(322,` when a reusable nested component needs to control the Modal from TypeScript.`),bd(),wN(323,`
`),$s(324,`li`),wN(325,`Use `),$s(326,`code`),wN(327,`injectDfModalRef<TResult>()`),bd(),wN(328,` when service-created component content needs a typed reference.`),bd(),wN(329,`
`),bd(),wN(330,`
`),$s(331,`div`,1),wN(332,`Content inside a Modal can call `),$s(333,`code`),wN(334,`injectDfModalApi()`),bd(),wN(335,` to access `),$s(336,`code`),wN(337,`isOpen()`),bd(),wN(338,`, `),$s(339,`code`),wN(340,`close()`),bd(),wN(341,`, and `),$s(342,`code`),wN(343,`dismiss()`),bd(),wN(344,`:`),bd(),Nv(345,`df-portal-common-code`,2),$s(346,`div`,1)(347,`code`),wN(348,`injectDfModalRef<TResult>()`),bd(),wN(349,` is available only in component content opened by `),$s(350,`code`),wN(351,`DfModalService`),bd(),wN(352,`. Use it when `),$s(353,`code`),wN(354,`close()`),bd(),wN(355,`
needs a typed result or the content needs the `),$s(356,`code`),wN(357,`hidden`),bd(),wN(358,` promise. For a declarative Modal, use its `),$s(359,`code`),wN(360,`DfModal`),bd(),wN(361,` instance and
the reference returned by `),$s(362,`code`),wN(363,`open()`),bd(),wN(364,`.`),bd(),Nv(365,`df-portal-common-title`,0),$s(366,`div`,1),wN(367,`For component content opened by the service, use Angular
`),$s(368,`a`,8),wN(369,`runtime bindings`),bd(),wN(370,`
instead of changing the component instance after the Modal opens. `),$s(371,`code`),wN(372,`inputBinding()`),bd(),wN(373,`, `),$s(374,`code`),wN(375,`outputBinding()`),bd(),wN(376,`, and
`),$s(377,`code`),wN(378,`twoWayBinding()`),bd(),wN(379,` are Angular features, not Modal APIs. Bindings based on signals update while the Modal is open.`),bd(),wN(380,`
`),Nv(381,`df-portal-common-code`,2),$s(382,`div`,1),wN(383,`Use output bindings when the Modal content needs to notify its host or ask it to perform an action while the Modal stays
open. Do not add an output for the final result. Pass it to `),$s(384,`code`),wN(385,`close(result)`),bd(),wN(386,` and read it from the Modal outcome. Use
`),$s(387,`code`),wN(388,`twoWayBinding()`),bd(),wN(389,` when the caller and content both edit the same value.`),bd(),$s(390,`div`,1),wN(391,`Use the `),$s(392,`code`),wN(393,`injector`),bd(),wN(394,` option when the content component needs a specific parent injector. This option does not change the
injector used to create the Modal itself.`),bd(),Nv(395,`df-portal-common-title`,0),$s(396,`h3`,6),wN(397,`Type, width, position`),bd(),$s(398,`ul`),wN(399,`
`),$s(400,`li`)(401,`code`),wN(402,`type`),bd(),wN(403,` selects the default, informative, warning, or error style.`),bd(),wN(404,`
`),$s(405,`li`)(406,`code`),wN(407,`role`),bd(),wN(408,` defaults to `),$s(409,`code`),wN(410,`alertdialog`),bd(),wN(411,` for warning Modals and `),$s(412,`code`),wN(413,`dialog`),bd(),wN(414,` for other types. Change it only when the Modal has a
different purpose.`),bd(),wN(415,`
`),$s(416,`li`)(417,`code`),wN(418,`width`),bd(),wN(419,` sets the maximum width to `),$s(420,`code`),wN(421,`sm`),bd(),wN(422,`, `),$s(423,`code`),wN(424,`md`),bd(),wN(425,`, `),$s(426,`code`),wN(427,`lg`),bd(),wN(428,`, or `),$s(429,`code`),wN(430,`xl`),bd(),wN(431,`. The default is `),$s(432,`code`),wN(433,`md`),bd(),wN(434,`.`),bd(),wN(435,`
`),$s(436,`li`)(437,`code`),wN(438,`centered`),bd(),wN(439,` vertically centers short content.`),bd(),wN(440,`
`),$s(441,`li`)(442,`code`),wN(443,`animated`),bd(),wN(444,` controls the opening and closing transition.`),bd(),wN(445,`
`),bd(),wN(446,`
`),$s(447,`div`,1),wN(448,`This example uses the informative style at a large width and centers it vertically:`),bd(),Nv(449,`df-demo-modal-presentation-wrapped`,7),$s(450,`div`,1),wN(451,`See the `),$s(452,`a`,9),wN(453,`Modal guidelines`),bd(),wN(454,` for guidance on choosing a type.`),bd(),Nv(455,`df-portal-common-title`,0),$s(456,`div`,1)(457,`code`),wN(458,`<df-modal-body>`),bd(),wN(459,` scrolls when its content is too long. The header and actions stay visible. On a small viewport, the
Modal becomes a bottom sheet and uses the available width, regardless of the width set for larger screens.`),bd(),Nv(460,`df-demo-modal-mobile-wrapped`,10)(461,`df-portal-common-title`,0),$s(462,`div`,1)(463,`code`),wN(464,`DfModal`),bd(),wN(465,` renders a native `),$s(466,`code`),wN(467,`<dialog>`),bd(),wN(468,` and opens it with `),$s(469,`code`),wN(470,`showModal()`),bd(),wN(471,`. The browser places it in the top layer above other
page content, blocks interaction with the content behind it, and shows its backdrop. The component prevents page
scrolling until the last open Modal closes, so the application does not need another backdrop or focus trap.`),bd(),$s(472,`div`,1),wN(473,`Initial focus follows native `),$s(474,`code`),wN(475,`<dialog>`),bd(),wN(476,` behavior:`),bd(),$s(477,`ol`),wN(478,`
`),$s(479,`li`),wN(480,`The browser honors an element with native `),$s(481,`code`),wN(482,`autofocus`),bd(),wN(483,`.`),bd(),wN(484,`
`),$s(485,`li`),wN(486,`Otherwise, it follows the dialog's native focus order and moves to the first focusable element inside the dialog, or
to the dialog itself.`),bd(),wN(487,`
`),bd(),wN(488,`
`),$s(489,`div`,1),wN(490,`Focus normally returns to the element that opened the Modal when the native dialog closes. If that element is removed
or the workflow needs a different destination, await `),$s(491,`code`),wN(492,`ref.hidden`),bd(),wN(493,` before moving focus there. An open Modal prevents
focus from moving to the page behind it, including while its exit transition is running.`),bd(),$s(494,`div`,1),wN(495,`Components that open an overlay, such as dropdowns,
tooltips, and popovers, use the nearest open dialog as their container. This keeps the overlay in the native top layer.`),bd(),$s(496,`div`,1),wN(497,`See the Modal accessibility guidance for
`),$s(498,`a`,11),wN(499,`keyboard navigation`),bd(),wN(500,` and
`),$s(501,`a`,12),wN(502,`reading order`),bd(),wN(503,`.`),bd()),o&2&&(Sv(`title`,i.f1),ib(17),Sv(`code`,i.f2)(`language`,i.f3),ib(),pN(i.f21),ib(12),Sv(`title`,i.f4),ib(62),Sv(`type`,i.f22)(`title`,i.f23),ib(14),Sv(`code`,i.f5)(`language`,i.f6),ib(),Sv(`layout`,i.f24),ib(17),Sv(`code`,i.f7)(`language`,i.f6),ib(),Sv(`layout`,i.f24),ib(26),Sv(`code`,i.f8)(`language`,i.f3),ib(),Sv(`layout`,i.f24),ib(),Sv(`title`,i.f9),ib(101),Sv(`code`,i.f10)(`language`,i.f6),ib(8),Sv(`code`,i.f11)(`language`,i.f6),ib(),Sv(`layout`,i.f24),ib(3),Sv(`code`,i.f12)(`language`,i.f3),ib(),Sv(`title`,i.f13),ib(36),Sv(`layout`,i.f24),ib(),Sv(`title`,i.f14),ib(41),Sv(`code`,i.f15)(`language`,i.f6),ib(20),Sv(`title`,i.f16),ib(16),Sv(`code`,i.f17)(`language`,i.f6),ib(14),Sv(`title`,i.f18),ib(54),Sv(`layout`,i.f24),ib(6),Sv(`title`,i.f19),ib(5),Sv(`layout`,i.f24)(`url`,i.f25)(`height`,i.f26)(`viewportwidth`,i.f27),ib(),Sv(`title`,i.f20))},dependencies:[r,p,L,P,W,K,z,Z,ae,le,Lt,de],encapsulation:2})}};export{re as default};