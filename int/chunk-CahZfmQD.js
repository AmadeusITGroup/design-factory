import{n as j$1,t as L$1}from"./chunk-DQ_bwbke.js";import{t as p}from"./chunk-DYdvGfdk.js";import{t as r}from"./chunk-BKdn3dbU.js";import"./chunk-CdRqmBsF.js";import"./chunk-CcTkcwmP.js";import{Ai as en,Cr as Ut,Cs as lS,Fo as Zv,Na as Np,Pa as Nv,Qi as EE,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zn as M,Zo as dS,eo as Sp,ga as JS,gs as it$1,ha as JN,ho as WS,io as TS,is as gS,ls as hS,mc as r$1,ms as ib,on as Ce,rs as fv,sn as xe,tc as wN,to as Sv,ys as k$}from"./main-X2NEG5BR.js";var B=class a{static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-toast-basic`]],decls:9,vars:0,consts:[[1,`d-flex`,`flex-wrap`,`gap-5`],[`type`,`success`],[`type`,`danger`],[`type`,`info`],[`type`,`warning`]],template:function(t,i){t&1&&($s(0,`div`,0)(1,`df-toast`,1),wN(2,`This is a success toast`),bd(),$s(3,`df-toast`,2),wN(4,`This is a danger toast`),bd(),$s(5,`df-toast`,3),wN(6,`This is an info toast`),bd(),$s(7,`df-toast`,4),wN(8,`This is a warning toast`),bd()())},dependencies:[xe],encapsulation:2})}};var O=class a{static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-toast-closable`]],decls:5,vars:0,consts:[[`toast`,``],[`type`,`success`,`closable`,``],[`dfButton`,``,`appearance`,`outline`,1,`mt-5`,3,`click`]],template:function(t,i){if(t&1){let g=TS();$s(0,`df-toast`,1,0),wN(2,`This is a closable toast`),bd(),$s(3,`button`,2),Zv(`click`,function(){Sp(g);let C=JS(1);return Np(C.open())}),wN(4,`Reset`),bd()}},dependencies:[M,xe],encapsulation:2})}};function Y(a,s){a&1&&Nv(0,`df-demo-toast-closable`)}function Z(a,s){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function tt(a,s){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var P=class a{constructor(){this.title=k$(`Closable`);this.layout=k$(`default`);this.files=[{name:`toast-closable.html`,code:`<df-toast #toast type="success" closable>This is a closable toast</df-toast>

<button dfButton appearance="outline" class="mt-5" (click)="toast.open()">Reset</button>
`},{name:`toast-closable.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfToast } from '@design-factory/angular/toast';

@Component({
  selector: 'df-demo-toast-closable',
  templateUrl: './toast-closable.html',
  imports: [DfButton, DfToast]
})
export class DfDemoToastClosable {}
`}];this.mainImport={name:`DfDemoToastClosable`,path:`toast-closable`,tag:`df-demo-toast-closable`};this.componentName=`Toast`}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-toast-closable-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,i){t&1&&(fv(0,Y,1,0,`ng-template`,null,0,JN),lS(2,Z,2,4,`df-portal-common-demo-compact`,1)(3,tt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[O,j$1,L$1,en],encapsulation:2})}};var V=class a{static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-toast-action`]],decls:15,vars:0,consts:[[`toast`,``],[`closableToast`,``],[1,`d-flex`,`flex-wrap`,`gap-5`],[`type`,`info`],[`dfToastAction`,``,3,`click`],[1,`fa-light`,`fa-undo`],[`type`,`info`,`closable`,``],[`dfButton`,``,`appearance`,`outline`,1,`mt-5`,3,`click`]],template:function(t,i){if(t&1){let g=TS();$s(0,`div`,2)(1,`df-toast`,3,0),wN(3,` This is a toast with an action `),$s(4,`button`,4),Zv(`click`,function(){Sp(g);let C=JS(2);return Np(C.close())}),Nv(5,`df-icon`,5),wN(6,`Undo`),bd()(),$s(7,`df-toast`,6,1),wN(9,` This is a closable toast with an action `),$s(10,`button`,4),Zv(`click`,function(){Sp(g);let C=JS(8);return Np(C.close())}),Nv(11,`df-icon`,5),wN(12,`Undo`),bd()()(),$s(13,`button`,7),Zv(`click`,function(){Sp(g);let C=JS(2),Q=JS(8);return C.open(),Np(Q.open())}),wN(14,`Reset`),bd()}},dependencies:[M,Ut,xe,Ce],encapsulation:2})}};function et(a,s){a&1&&Nv(0,`df-demo-toast-action`)}function ot(a,s){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function nt(a,s){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var U=class a{constructor(){this.title=k$(`With an action button`);this.layout=k$(`default`);this.files=[{name:`toast-action.html`,code:`<div class="d-flex flex-wrap gap-5">
  <df-toast #toast type="info">
    This is a toast with an action
    <button dfToastAction (click)="toast.close()"><df-icon class="fa-light fa-undo" />Undo</button>
  </df-toast>

  <df-toast #closableToast type="info" closable>
    This is a closable toast with an action
    <button dfToastAction (click)="closableToast.close()"><df-icon class="fa-light fa-undo" />Undo</button>
  </df-toast>
</div>

<button dfButton appearance="outline" class="mt-5" (click)="toast.open(); closableToast.open()">Reset</button>
`},{name:`toast-action.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import { DfToast, DfToastAction } from '@design-factory/angular/toast';

@Component({
  selector: 'df-demo-toast-action',
  templateUrl: './toast-action.html',
  imports: [DfButton, DfIcon, DfToast, DfToastAction]
})
export class DfDemoToastAction {}
`}];this.mainImport={name:`DfDemoToastAction`,path:`toast-action`,tag:`df-demo-toast-action`};this.componentName=`Toast`}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-toast-action-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,i){t&1&&(fv(0,et,1,0,`ng-template`,null,0,JN),lS(2,ot,2,4,`df-portal-common-demo-compact`,1)(3,nt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[V,j$1,L$1,en],encapsulation:2})}};var at=(a,s)=>s.id;function it(a,s){if(a&1){let t=TS();$s(0,`df-toast`,3),Zv(`closed`,function(){let g=Sp(t).$implicit,A=WS();return Np(A.removeToast(g.id))}),wN(1),bd()}if(a&2){let t=s.$implicit;Sv(`type`,t.type)(`delay`,3e3),ib(),EE(t.text)}}var K=[{text:`This is a success message`,type:`success`},{text:`This is an error message`,type:`danger`},{text:`This is an info message`,type:`info`},{text:`This is a warning message`,type:`warning`}];var L=class a{constructor(){this.toastId=0;this.toastMsgs=it$1([])}displayNewToast(){this.toastMsgs().length>=5||this.toastMsgs.update(s=>{let t=r$1({id:`${this.toastId++}`},K[Math.floor(Math.random()*K.length)]);return[...s,t]})}removeToast(s){this.toastMsgs.update(t=>t.filter(i=>i.id!==s))}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-toast-selfclosing`]],decls:5,vars:0,consts:[[`dfButton`,``,3,`click`],[1,`toast-container`,`position-fixed`,`end-0`,`p-5`,`p-sm-6`,`d-flex`,`flex-column`,`align-items-end`],[`autoHide`,``,3,`type`,`delay`],[`autoHide`,``,3,`closed`,`type`,`delay`]],template:function(t,i){t&1&&($s(0,`button`,0),Zv(`click`,function(){return i.displayNewToast()}),wN(1,`Display a new toast message`),bd(),$s(2,`div`,1),hS(3,it,2,3,`df-toast`,2,at),bd()),t&2&&(ib(3),gS(i.toastMsgs()))},dependencies:[M,xe],styles:[`.toast-container[_ngcontent-%COMP%]{top:112px;gap:var(--%NS%df-spacing-6)}@media(max-width:991px){.toast-container[_ngcontent-%COMP%]{top:84px}}`]})}};function st(a,s){a&1&&Nv(0,`df-demo-toast-selfclosing`)}function mt(a,s){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function lt(a,s){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var F=class a{constructor(){this.title=k$(`Self Closing`);this.layout=k$(`default`);this.files=[{name:`toast-selfclosing.html`,code:`<button dfButton (click)="displayNewToast()">Display a new toast message</button>

<div class="toast-container position-fixed end-0 p-5 p-sm-6 d-flex flex-column align-items-end">
  @for (toast of toastMsgs(); track toast.id) {
    <df-toast [type]="toast.type" autoHide [delay]="3000" (closed)="removeToast(toast.id)">{{ toast.text }}</df-toast>
  }
</div>
`},{name:`toast-selfclosing.ts`,code:`import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfToast, type DfToastType } from '@design-factory/angular/toast';

interface ToastMessage {
  id: string;
  text: string;
  type: DfToastType;
}
const EXAMPLE_MESSAGES: Omit<ToastMessage, 'id'>[] = [
  {
    text: 'This is a success message',
    type: 'success'
  },
  {
    text: 'This is an error message',
    type: 'danger'
  },
  {
    text: 'This is an info message',
    type: 'info'
  },
  {
    text: 'This is a warning message',
    type: 'warning'
  }
] as const;

@Component({
  selector: 'df-demo-toast-selfclosing',
  templateUrl: './toast-selfclosing.html',
  imports: [DfButton, DfToast],
  styles: [
    \`
      .toast-container {
        top: 112px;
        gap: var(--df-spacing-6);
        @media (max-width: 991px) {
          top: 84px;
        }
      }
    \`
  ]
})
export class DfDemoToastSelfClosing {
  toastId = 0;

  readonly toastMsgs = signal<ToastMessage[]>([]);

  displayNewToast() {
    if (this.toastMsgs().length >= 5) {
      return;
    }
    this.toastMsgs.update((msgs) => {
      const newMsg = {
        id: \`\${this.toastId++}\`,
        ...EXAMPLE_MESSAGES[Math.floor(Math.random() * EXAMPLE_MESSAGES.length)]
      };
      return [...msgs, newMsg];
    });
  }

  removeToast(toastId: string) {
    this.toastMsgs.update((msgs) => msgs.filter((msg) => msg.id !== toastId));
  }
}
`}];this.mainImport={name:`DfDemoToastSelfClosing`,path:`toast-selfclosing`,tag:`df-demo-toast-selfclosing`};this.componentName=`Toast`}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-toast-selfclosing-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,i){t&1&&(fv(0,st,1,0,`ng-template`,null,0,JN),lS(2,mt,2,4,`df-portal-common-demo-compact`,1)(3,lt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[L,j$1,L$1,en],encapsulation:2})}};var j=class a{constructor(){this.f1=`Basic Usage`;this.f2=`<df-toast type="success">This is a success toast</df-toast>
<df-toast type="danger">This is a danger toast</df-toast>
<df-toast type="info">This is an info toast</df-toast>
<df-toast type="warning">This is a warning toast</df-toast>`;this.f3=`angular-html`;this.f4=`Closable`;this.f5=`<df-toast type="success" closable>Changes saved</df-toast>`;this.f6=`With an action button`;this.f7=`<df-toast #toast type="info" closable>
  Item deleted
  <button dfToastAction (click)="undo(); toast.close()"><df-icon class="fa-light fa-undo" />Undo</button>
</df-toast>`;this.f8=`Self closing`;this.f9=`compact`}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-toast-developer`]],decls:84,vars:13,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`],[3,`layout`]],template:function(t,i){t&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use `),$s(3,`code`),wN(4,`<df-toast>`),bd(),wN(5,` with a `),$s(6,`code`),wN(7,`type`),bd(),wN(8,` to set the semantic meaning of the message. The type selects the icon and the colors, and
it also drives the announcement urgency: `),$s(9,`code`),wN(10,`success`),bd(),wN(11,` and `),$s(12,`code`),wN(13,`info`),bd(),wN(14,` are announced politely, `),$s(15,`code`),wN(16,`warning`),bd(),wN(17,` and `),$s(18,`code`),wN(19,`danger`),bd(),wN(20,`
assertively.`),bd(),$s(21,`div`,1),wN(22,`N.B. The toast renders where it is placed and does not position or stack itself, so spacing and placement
belong to the surrounding layout.`),bd(),Nv(23,`df-portal-common-code`,2),$s(24,`div`,1),Nv(25,`br`)(26,`df-demo-toast-basic`),bd(),Nv(27,`df-portal-common-title`,0),$s(28,`div`,1),wN(29,`Add `),$s(30,`code`),wN(31,`closable`),bd(),wN(32,` to render the close button: it is integrated in the toast itself, so
no extra button needs to be added to the content. Its accessible name comes from `),$s(33,`code`),wN(34,`ariaCloseButtonLabel`),bd(),wN(35,`.`),bd(),$s(36,`div`,1),wN(37,`A closed toast stays in place and is only hidden. Reopen it with `),$s(38,`code`),wN(39,`open()`),bd(),wN(40,` on the toast reference, or bind `),$s(41,`code`),wN(42,`[(visible)]`),bd(),wN(43,`
when your own code also controls its visibility. `),$s(44,`code`),wN(45,`(closed)`),bd(),wN(46,` is emitted once the closing transition has finished.`),bd(),Nv(47,`df-portal-common-code`,2),$s(48,`div`,1),Nv(49,`br`)(50,`df-demo-toast-closable-wrapped`,3),bd(),Nv(51,`df-portal-common-title`,0),$s(52,`div`,1),wN(53,`Use `),$s(54,`code`),wN(55,`dfToastAction`),bd(),wN(56,` on a `),$s(57,`code`),wN(58,`<button>`),bd(),wN(59,` to add an action to the toast to apply the toast action style.
N.B. Action doesn't close the toast by default - you should explicitly call `),$s(60,`code`),wN(61,`toast.close()`),bd(),wN(62,` if this is a desired behaviour.`),bd(),Nv(63,`df-portal-common-code`,2),$s(64,`div`,1),Nv(65,`br`)(66,`df-demo-toast-action-wrapped`,3),bd(),Nv(67,`df-portal-common-title`,0),$s(68,`div`,1),wN(69,`Use `),$s(70,`code`),wN(71,`autoHide`),bd(),wN(72,` to close the toast automatically after `),$s(73,`code`),wN(74,`delay`),bd(),wN(75,` in milliseconds. The timer pauses while the
pointer is over the toast or the focus is inside it, and resumes with the remaining time.`),bd(),$s(76,`div`,1),wN(77,`The toast does not remove itself from the page: listen to `),$s(78,`code`),wN(79,`(closed)`),bd(),wN(80,`, emitted after the closing transition, and remove it
from your own state. In the demo below, toasts are rendered in a fixed container and each one disappears after 3
seconds.`),bd(),$s(81,`div`,1),wN(82,`Only use self closing toasts when their content can be accessed in another way, and avoid putting an action in them.`),bd(),Nv(83,`df-demo-toast-selfclosing-wrapped`,3)),t&2&&(Sv(`title`,i.f1),ib(23),Sv(`code`,i.f2)(`language`,i.f3),ib(4),Sv(`title`,i.f4),ib(20),Sv(`code`,i.f5)(`language`,i.f3),ib(3),Sv(`layout`,i.f9),ib(),Sv(`title`,i.f6),ib(12),Sv(`code`,i.f7)(`language`,i.f3),ib(3),Sv(`layout`,i.f9),ib(),Sv(`title`,i.f8),ib(16),Sv(`layout`,i.f9))},dependencies:[r,p,B,P,U,F],encapsulation:2})}};export{j as default};