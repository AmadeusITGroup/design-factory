import{n as j$1,t as L}from"./chunk-BWSpLIur.js";import{r as h,t as _}from"./chunk-ClflXmld.js";import{t as c}from"./chunk-DjEJU0kE.js";import"./chunk-DTZ9i6Vn.js";import{t as i}from"./chunk-B7OWYpoE.js";import{t as a}from"./chunk-CFo_ZR7g.js";import{m as ao,v as ir}from"./chunk-Qetc0F35.js";import{Ai as en,Ao as ZS,Bs as qS,Cs as lS,Fo as Zv,Go as cE,Ki as AT,Na as Np,Ns as pN,Oa as Mv,Pa as Nv,Qi as EE,Ra as Ov,Ro as _o,So as YS,Ta as Lo,Ui as $s,Us as sM,Wo as bd,Yo as dM,Zn as M,Zo as dS,bs as ko,eo as Sp,fc as zS,ga as JS,gs as it,ha as JN,ho as WS,hs as ie,io as TS,is as gS,la as Hu,ls as hS,ma as Is,mc as r,ms as ib,na as Fe,oo as Tg,pi as Lt$1,rc as xN,rs as fv,ss as gt,tc as wN,to as Sv,ua as I,vo as Xv,ys as k$}from"./main-SGWUJFZ6.js";var St=(()=>{class e{constructor(){this._ngbConfig=I(a),this.autohide=!0,this.delay=5e3,this.ariaLive=`polite`}get animation(){return this._animation??this._ngbConfig.animation}set animation(t){this._animation=t}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵprov=ko({token:e,factory:e.ɵfac})}}return e})();var wt=(e,s)=>{let{classList:t}=e;if(s)t.add(`fade`);else{t.add(`show`);return}return ao(e),t.add(`show`,`showing`),()=>{t.remove(`showing`)}};var Mt=({classList:e})=>(e.add(`showing`),()=>{e.remove(`show`,`showing`)});var Et=(()=>{class e{static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵdir=dM({type:e,selectors:[[``,`ngbToastHeader`,``]]})}}return e})();var k=(()=>{class e{constructor(t){this.ariaLive=t,this._config=I(St),this._zone=I(Fe),this._injector=I(ie),this._element=I(Lo),this.animation=this._config.animation,this.delay=this._config.delay,this.autohide=this._config.autohide,this.contentHeaderTpl=null,this.shown=new gt,this.hidden=new gt,this.ariaLive??=this._config.ariaLive}ngAfterContentInit(){Hu({mixedReadWrite:()=>{this._init(),this.show()}},{injector:this._injector})}ngOnChanges(t){`autohide`in t&&(this._clearTimeout(),this._init())}hide(){this._clearTimeout();let t=ir(this._zone,this._element.nativeElement,Mt,{animation:this.animation,runningTransition:`stop`});return t.subscribe(()=>{this.hidden.emit()}),t}show(){let t=ir(this._zone,this._element.nativeElement,wt,{animation:this.animation,runningTransition:`continue`});return t.subscribe(()=>{this.shown.emit()}),t}_init(){this.autohide&&!this._timeoutID&&(this._timeoutID=setTimeout(()=>this.hide(),this.delay))}_clearTimeout(){this._timeoutID&&(clearTimeout(this._timeoutID),this._timeoutID=null)}static{this.ɵfac=function(i){return new(i||e)(Tg(`aria-live`))}}static{this.ɵcmp=(function(){let t=[`*`];function i(y,_){if(y&1&&($s(0,`strong`,3),wN(1),bd()),y&2){let g=WS();ib(),EE(g.header)}}function b(y,_){}function Q(y,_){if(y&1){let g=TS();$s(0,`div`,1),fv(1,b,0,0,`ng-template`,4),$s(2,`button`,5),Zv(`click`,function(){Sp(g);let B=WS();return Np(B.hide())}),bd()()}if(y&2){let g=WS(),L=JS(1);ib(),Sv(`ngTemplateOutlet`,g.contentHeaderTpl||L)}}return sM({type:e,selectors:[[`ngb-toast`]],contentQueries:function(_,g,L){if(_&1&&Xv(L,Et,7,_o),_&2){let B;YS(B=ZS())&&(g.contentHeaderTpl=B.first)}},hostAttrs:[`role`,`alert`,`aria-atomic`,`true`,1,`toast`],hostVars:3,hostBindings:function(_,g){_&2&&(Mv(`aria-live`,g.ariaLive),cE(`fade`,g.animation))},inputs:{animation:`animation`,delay:`delay`,autohide:`autohide`,header:`header`},outputs:{shown:`shown`,hidden:`hidden`},exportAs:[`ngbToast`],features:[AT],ngContentSelectors:t,decls:5,vars:1,consts:()=>{let y;return y=$localize`:@@ngb.toast.close-aria:Close`,[[`headerTpl`,``],[1,`toast-header`],[1,`toast-body`],[1,`me-auto`],[3,`ngTemplateOutlet`],[`type`,`button`,`aria-label`,y,1,`btn-close`,3,`click`]]},template:function(_,g){_&1&&(qS(),fv(0,i,2,1,`ng-template`,null,0,JN),lS(2,Q,3,1,`div`,1),$s(3,`div`,2),zS(4),bd()),_&2&&(ib(2),dS(g.contentHeaderTpl||g.header?2:-1))},dependencies:[en],styles:[`ngb-toast{display:block}ngb-toast .toast-header .close{margin-left:auto;margin-bottom:.25rem}
`],encapsulation:2,changeDetection:1})})()}}return e})();var j=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-toast-deprecated-basic`]],decls:30,vars:8,consts:[[1,`row`,`gy-2`,`gx-3`],[1,`col-auto`],[`dfInsertToastIcon`,``,1,`toast-success`,3,`autohide`],[`dfInsertToastIcon`,``,1,`toast-danger`,3,`autohide`],[`dfInsertToastIcon`,``,1,`toast-info`,3,`autohide`],[`dfInsertToastIcon`,``,1,`toast-warning`,3,`autohide`],[1,`mt-4`],[`dfInsertToastIcon`,``,1,`df-toast-subtle`,`toast-success`,3,`autohide`],[`dfInsertToastIcon`,``,1,`df-toast-subtle`,`toast-danger`,3,`autohide`],[`dfInsertToastIcon`,``,1,`df-toast-subtle`,`toast-info`,3,`autohide`],[`dfInsertToastIcon`,``,1,`df-toast-subtle`,`toast-warning`,3,`autohide`]],template:function(t,i){t&1&&($s(0,`h3`),wN(1,`Solid`),bd(),$s(2,`div`,0)(3,`div`,1)(4,`ngb-toast`,2),wN(5,` This is a success toast `),bd()(),$s(6,`div`,1)(7,`ngb-toast`,3),wN(8,` This is an error toast `),bd()(),$s(9,`div`,1)(10,`ngb-toast`,4),wN(11,` This is an info toast `),bd()(),$s(12,`div`,1)(13,`ngb-toast`,5),wN(14,` This is a warning toast `),bd()()(),$s(15,`h3`,6),wN(16,`Subtle`),bd(),$s(17,`div`,0)(18,`div`,1)(19,`ngb-toast`,7),wN(20,` This is a success toast `),bd()(),$s(21,`div`,1)(22,`ngb-toast`,8),wN(23,` This is an error toast `),bd()(),$s(24,`div`,1)(25,`ngb-toast`,9),wN(26,` This is an info toast `),bd()(),$s(27,`div`,1)(28,`ngb-toast`,10),wN(29,` This is a warning toast `),bd()()()),t&2&&(ib(4),Sv(`autohide`,!1),ib(3),Sv(`autohide`,!1),ib(3),Sv(`autohide`,!1),ib(3),Sv(`autohide`,!1),ib(6),Sv(`autohide`,!1),ib(3),Sv(`autohide`,!1),ib(3),Sv(`autohide`,!1),ib(3),Sv(`autohide`,!1))},dependencies:[i,k],encapsulation:2})}};function Ot(e,s){e&1&&Nv(0,`df-demo-toast-deprecated-basic`)}function kt(e,s){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),i=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function At(e,s){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),i=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var G=class e{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`toast-basic.html`,code:`<h3>Solid</h3>
<div class="row gy-2 gx-3">
  <div class="col-auto">
    <ngb-toast dfInsertToastIcon class="toast-success" [autohide]="false"> This is a success toast </ngb-toast>
  </div>
  <div class="col-auto">
    <ngb-toast dfInsertToastIcon class="toast-danger" [autohide]="false"> This is an error toast </ngb-toast>
  </div>
  <div class="col-auto">
    <ngb-toast dfInsertToastIcon class="toast-info" [autohide]="false"> This is an info toast </ngb-toast>
  </div>
  <div class="col-auto">
    <ngb-toast dfInsertToastIcon class="toast-warning" [autohide]="false"> This is a warning toast </ngb-toast>
  </div>
</div>

<h3 class="mt-4">Subtle</h3>
<div class="row gy-2 gx-3">
  <div class="col-auto">
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-success" [autohide]="false">
      This is a success toast
    </ngb-toast>
  </div>
  <div class="col-auto">
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-danger" [autohide]="false">
      This is an error toast
    </ngb-toast>
  </div>
  <div class="col-auto">
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" [autohide]="false">
      This is an info toast
    </ngb-toast>
  </div>
  <div class="col-auto">
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-warning" [autohide]="false">
      This is a warning toast
    </ngb-toast>
  </div>
</div>
`},{name:`toast-basic.ts`,code:`import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap/toast';

@Component({
  selector: 'df-demo-toast-deprecated-basic',
  templateUrl: './toast-basic.html',
  imports: [DfInsertIconDirective, NgbToast]
})
export class NgbdToastDeprecatedBasic {}
`}];this.mainImport={name:`NgbdToastDeprecatedBasic`,path:`toast-basic`,tag:`df-demo-toast-deprecated-basic`};this.componentName=`Toast`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-toast-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,i){t&1&&(fv(0,Ot,1,0,`ng-template`,null,0,JN),lS(2,kt,2,4,`df-portal-common-demo-compact`,1)(3,At,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[j,j$1,L,en],encapsulation:2})}};function Rt(e,s){if(e&1){let t=TS();$s(0,`ngb-toast`,2),wN(1,` This is a solid closable toast `),$s(2,`button`,5),Zv(`click`,function(){Sp(t);let b=WS();return Np(b.showClosableToastSolid.set(!1))}),bd()()}e&2&&Sv(`autohide`,!1)}function Pt(e,s){if(e&1){let t=TS();$s(0,`ngb-toast`,3),wN(1,` This is a subtle closable toast `),$s(2,`button`,6),Zv(`click`,function(){Sp(t);let b=WS();return Np(b.showClosableToastSubtle.set(!1))}),bd()()}e&2&&Sv(`autohide`,!1)}var V=class e{constructor(){this.showClosableToastSubtle=it(!0);this.showClosableToastSolid=it(!0)}reset(){this.showClosableToastSolid.set(!0),this.showClosableToastSubtle.set(!0)}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-toast-deprecated-closable`]],decls:7,vars:2,consts:[[1,`row`,`gy-2`,`gx-3`],[1,`col-auto`],[`dfInsertToastIcon`,``,1,`toast-success`,3,`autohide`],[`dfInsertToastIcon`,``,1,`df-toast-subtle`,`toast-success`,3,`autohide`],[`type`,`button`,1,`mt-3`,`btn`,`btn-primary`,3,`click`],[`type`,`button`,`aria-label`,`Close this toast message`,1,`btn`,`btn-sm`,`df-btn-outline-neutral-mirror`,`df-btn-tertiary`,`df-btn-icononly`,`fal`,`fa-xmark`,`ms-5`,3,`click`],[`type`,`button`,`aria-label`,`Close this toast message`,1,`btn`,`btn-sm`,`btn-outline-neutral`,`df-btn-tertiary`,`df-btn-icononly`,`fal`,`fa-xmark`,`ms-5`,3,`click`]],template:function(t,i){t&1&&($s(0,`div`,0)(1,`div`,1),lS(2,Rt,3,1,`ngb-toast`,2),bd(),$s(3,`div`,1),lS(4,Pt,3,1,`ngb-toast`,3),bd()(),$s(5,`button`,4),Zv(`click`,function(){return i.reset()}),wN(6,`Reset`),bd()),t&2&&(ib(2),dS(i.showClosableToastSolid()?2:-1),ib(2),dS(i.showClosableToastSubtle()?4:-1))},dependencies:[i,k],encapsulation:2})}};function Lt(e,s){e&1&&Nv(0,`df-demo-toast-deprecated-closable`)}function Bt(e,s){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),i=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Ft(e,s){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),i=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var H=class e{constructor(){this.title=k$(`Closable`);this.layout=k$(`default`);this.files=[{name:`toast-closable.html`,code:`<div class="row gy-2 gx-3">
  <div class="col-auto">
    @if (showClosableToastSolid()) {
      <ngb-toast dfInsertToastIcon class="toast-success" [autohide]="false">
        This is a solid closable toast
        <button
          type="button"
          aria-label="Close this toast message"
          class="btn btn-sm df-btn-outline-neutral-mirror df-btn-tertiary df-btn-icononly fal fa-xmark ms-5"
          (click)="showClosableToastSolid.set(false)"
        ></button>
      </ngb-toast>
    }
  </div>
  <div class="col-auto">
    @if (showClosableToastSubtle()) {
      <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-success" [autohide]="false">
        This is a subtle closable toast
        <button
          type="button"
          aria-label="Close this toast message"
          class="btn btn-sm btn-outline-neutral df-btn-tertiary df-btn-icononly fal fa-xmark ms-5"
          (click)="showClosableToastSubtle.set(false)"
        ></button>
      </ngb-toast>
    }
  </div>
</div>

<button type="button" class="mt-3 btn btn-primary" (click)="reset()">Reset</button>
`},{name:`toast-closable.ts`,code:`import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap/toast';

@Component({
  selector: 'df-demo-toast-deprecated-closable',
  templateUrl: './toast-closable.html',
  imports: [DfInsertIconDirective, NgbToast]
})
export class NgbdToastDeprecatedClosable {
  readonly showClosableToastSubtle = signal(true);
  readonly showClosableToastSolid = signal(true);

  reset() {
    this.showClosableToastSolid.set(true);
    this.showClosableToastSubtle.set(true);
  }
}
`}];this.mainImport={name:`NgbdToastDeprecatedClosable`,path:`toast-closable`,tag:`df-demo-toast-deprecated-closable`};this.componentName=`Toast`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-toast-deprecated-closable-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,i){t&1&&(fv(0,Lt,1,0,`ng-template`,null,0,JN),lS(2,Bt,2,4,`df-portal-common-demo-compact`,1)(3,Ft,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[V,j$1,L,en],encapsulation:2})}};function jt(e,s){if(e&1){let t=TS();$s(0,`ngb-toast`,5),wN(1,` This is a toast with action `),$s(2,`button`,7),Nv(3,`span`,4),wN(4,`Undo `),bd(),$s(5,`button`,8),Zv(`click`,function(){Sp(t);let b=WS();return Np(b.showClosableToast.set(!1))}),bd()()}e&2&&Sv(`autohide`,!1)}var U=class e{constructor(){this.showClosableToast=it(!0)}actionDemo(){window.alert(`Undo`)}reset(){this.showClosableToast.set(!0)}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-toast-deprecated-action`]],decls:11,vars:2,consts:[[1,`row`,`gy-2`,`gx-3`],[1,`col-auto`],[`dfInsertToastIcon`,``,1,`toast-info`,3,`autohide`],[`type`,`button`,1,`btn`,`df-btn-outline-neutral-mirror`,`df-btn-tertiary`,`btn-sm`,`ms-4`,`df-toast-action`],[1,`fa-light`,`fa-undo`],[`dfInsertToastIcon`,``,1,`df-toast-subtle`,`toast-info`,3,`autohide`],[`type`,`button`,1,`mt-3`,`btn`,`btn-primary`,3,`click`],[`type`,`button`,1,`btn`,`btn-outline-primary`,`df-btn-tertiary`,`btn-sm`,`ms-4`,`df-toast-action`],[`type`,`button`,`aria-label`,`Close this toast message`,1,`btn`,`btn-sm`,`btn-outline-neutral`,`df-btn-tertiary`,`df-btn-icononly`,`fal`,`fa-xmark`,`ms-2`,3,`click`]],template:function(t,i){t&1&&($s(0,`div`,0)(1,`div`,1)(2,`ngb-toast`,2),wN(3,` This is a toast with action `),$s(4,`button`,3),Nv(5,`span`,4),wN(6,`Undo `),bd()()(),$s(7,`div`,1),lS(8,jt,6,1,`ngb-toast`,5),bd()(),$s(9,`button`,6),Zv(`click`,function(){return i.reset()}),wN(10,`Reset`),bd()),t&2&&(ib(2),Sv(`autohide`,!1),ib(6),dS(i.showClosableToast()?8:-1))},dependencies:[i,k],encapsulation:2})}};function Gt(e,s){e&1&&Nv(0,`df-demo-toast-deprecated-action`)}function Vt(e,s){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),i=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Ht(e,s){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),i=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var $=class e{constructor(){this.title=k$(`With an action button`);this.layout=k$(`default`);this.files=[{name:`toast-action.html`,code:`<div class="row gy-2 gx-3">
  <div class="col-auto">
    <ngb-toast dfInsertToastIcon class="toast-info" [autohide]="false">
      This is a toast with action
      <button type="button" class="btn df-btn-outline-neutral-mirror df-btn-tertiary btn-sm ms-4 df-toast-action">
        <span class="fa-light fa-undo"></span>Undo
      </button>
    </ngb-toast>
  </div>
  <div class="col-auto">
    @if (showClosableToast()) {
      <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" [autohide]="false">
        This is a toast with action
        <button type="button" class="btn btn-outline-primary df-btn-tertiary btn-sm ms-4 df-toast-action">
          <span class="fa-light fa-undo"></span>Undo
        </button>
        <button
          type="button"
          aria-label="Close this toast message"
          class="btn btn-sm btn-outline-neutral df-btn-tertiary df-btn-icononly fal fa-xmark ms-2"
          (click)="showClosableToast.set(false)"
        ></button>
      </ngb-toast>
    }
  </div>
</div>

<button type="button" class="mt-3 btn btn-primary" (click)="reset()">Reset</button>
`},{name:`toast-action.ts`,code:`import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap/toast';

@Component({
  selector: 'df-demo-toast-deprecated-action',
  templateUrl: './toast-action.html',
  imports: [DfInsertIconDirective, NgbToast]
})
export class NgbdToastDeprecatedAction {
  readonly showClosableToast = signal(true);

  actionDemo() {
    window.alert('Undo');
  }

  reset() {
    this.showClosableToast.set(true);
  }
}
`}];this.mainImport={name:`NgbdToastDeprecatedAction`,path:`toast-action`,tag:`df-demo-toast-deprecated-action`};this.componentName=`Toast`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-toast-deprecated-action-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,i){t&1&&(fv(0,Gt,1,0,`ng-template`,null,0,JN),lS(2,Vt,2,4,`df-portal-common-demo-compact`,1)(3,Ht,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[U,j$1,L,en],encapsulation:2})}};var Ut=(e,s)=>s.id;function $t(e,s){if(e&1){let t=TS();$s(0,`ngb-toast`,3),Is(`collapse-leave`),Zv(`hidden`,function(){let b=Sp(t).$implicit,Q=WS();return Np(Q.removeToast(b.id))}),wN(1),bd()}if(e&2){let t=s.$implicit;pN(xN(`toast-`,t.type,` d-flex`)),Sv(`delay`,3e3),ib(),EE(t.text)}}var It=[{text:`This is a success message`,type:`success`},{text:`This is an error message`,type:`danger`},{text:`This is an info message`,type:`info`},{text:`This is a warning message`,type:`warning`}];var X=class e{constructor(){this.toastId=0;this.toastMsgs=it([])}displayNewSuccess(){this.toastMsgs().length>=5||this.toastMsgs.update(s=>{let t=r({id:`${this.toastId++}`},It[Math.floor(Math.random()*It.length)]);return[...s,t]})}removeToast(s){this.toastMsgs.update(t=>t.filter(i=>i.id!==s))}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-toast-deprecated-selfclosing`]],decls:7,vars:0,consts:[[`dfButton`,``,3,`click`],[1,`toast-container`,`position-fixed`,`end-0`,`p-5`,`p-sm-6`,`d-flex`,`flex-column`,`align-items-end`],[`dfInsertToastIcon`,``,3,`class`,`delay`],[`dfInsertToastIcon`,``,3,`hidden`,`delay`]],template:function(t,i){t&1&&($s(0,`p`),wN(1,`Launch random toast notifications that disappear after 3 seconds`),bd(),$s(2,`button`,0),Zv(`click`,function(){return i.displayNewSuccess()}),wN(3,`Display a new toast message`),bd(),$s(4,`div`,1),hS(5,$t,2,5,`ngb-toast`,2,Ut),bd()),t&2&&(ib(5),gS(i.toastMsgs()))},dependencies:[i,k,M],styles:[`.toast-container[_ngcontent-%COMP%]{top:112px}@media(max-width:991px){.toast-container[_ngcontent-%COMP%]{top:84px}}@keyframes _ngcontent-%COMP%_collapse-leave{0%{margin-bottom:auto;max-height:48px;min-height:48px}to{max-height:0px;min-height:0px;padding-top:0;padding-bottom:0;margin-bottom:0}}.collapse-leave[_ngcontent-%COMP%]{overflow:hidden;animation:_ngcontent-%COMP%_collapse-leave .15s ease-in-out}`]})}};function Xt(e,s){e&1&&Nv(0,`df-demo-toast-deprecated-selfclosing`)}function zt(e,s){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),i=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Qt(e,s){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),i=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var z=class e{constructor(){this.title=k$(`Self Closing`);this.layout=k$(`default`);this.files=[{name:`toast-selfclosing.html`,code:`<p>Launch random toast notifications that disappear after 3 seconds</p>

<button dfButton (click)="displayNewSuccess()">Display a new toast message</button>

<div class="toast-container position-fixed end-0 p-5 p-sm-6 d-flex flex-column align-items-end">
  @for (toast of toastMsgs(); track toast.id) {
    <ngb-toast
      dfInsertToastIcon
      class="toast-{{ toast.type }} d-flex"
      [delay]="3000"
      (hidden)="removeToast(toast.id)"
      animate.leave="collapse-leave"
      >{{ toast.text }}</ngb-toast
    >
  }
</div>
`},{name:`toast-selfclosing.ts`,code:`import { Component, signal } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap/toast';
import { DfButton } from '@design-factory/angular/button';

interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'danger' | 'info' | 'warning';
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
  selector: 'df-demo-toast-deprecated-selfclosing',
  templateUrl: './toast-selfclosing.html',
  imports: [DfInsertIconDirective, NgbToast, DfButton],
  styles: [
    \`
      .toast-container {
        top: 112px;
        @media (max-width: 991px) {
          top: 84px;
        }
      }
      @keyframes collapse-leave {
        from {
          margin-bottom: auto;
          max-height: 48px;
          min-height: 48px;
        }
        to {
          max-height: 0px;
          min-height: 0px;
          padding-top: 0;
          padding-bottom: 0;
          margin-bottom: 0;
        }
      }
      .collapse-leave {
        overflow: hidden;

        animation: collapse-leave 150ms ease-in-out;
      }
    \`
  ]
})
export class DfDemoToastDeprecatedSelfClosing {
  toastId = 0;

  readonly toastMsgs = signal<ToastMessage[]>([]);

  displayNewSuccess() {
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
`}];this.mainImport={name:`DfDemoToastDeprecatedSelfClosing`,path:`toast-selfclosing`,tag:`df-demo-toast-deprecated-selfclosing`};this.componentName=`Toast`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-toast-deprecated-selfclosing-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,i){t&1&&(fv(0,Xt,1,0,`ng-template`,null,0,JN),lS(2,zt,2,4,`df-portal-common-demo-compact`,1)(3,Qt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[X,j$1,L,en],encapsulation:2})}};var q=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`md-route-components-toast-deprecated-examples`]],decls:71,vars:0,consts:[[`routerLink`,`/components/alert`]],template:function(t,i){t&1&&(Nv(0,`df-demo-toast-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Use toasts for `),$s(8,`strong`),wN(9,`brief, non-intrusive notifications and immediate feedback`),bd()(),wN(10,`
`),$s(11,`li`),wN(12,`Be `),$s(13,`strong`),wN(14,`very concise`),bd(),wN(15,` in the length of messages`),bd(),wN(16,`
`),$s(17,`li`),wN(18,`Adapt toast placement to be closer to its context if applicable (e.g. below a notification icon, top right of the screen)`),bd(),wN(19,`
`),$s(20,`li`),wN(21,`Make sure toast's action and "X" buttons are `),$s(22,`strong`),wN(23,`accessible via keyboard`),bd()(),wN(24,`
`),bd(),wN(25,`
`),bd(),wN(26,`
`),$s(27,`df-md-donts`)(28,`ul`),wN(29,`
`),$s(30,`li`),wN(31,`Don't put an action inside a toast that disappears automatically if it cannot be accessed from somewhere else after the disappearance`),bd(),wN(32,`
`),$s(33,`li`),wN(34,`Don't use toasts for critical information that requires immediate action`),bd(),wN(35,`
`),$s(36,`li`),wN(37,`Don't rely on toasts for messages that need user acknowledgment, use the `),$s(38,`a`,0),wN(39,`alert`),bd(),wN(40,` instead`),bd(),wN(41,`
`),bd(),wN(42,`
`),bd(),wN(43,`
`),bd(),Nv(44,`df-demo-toast-deprecated-closable-wrapped`)(45,`df-demo-toast-deprecated-action-wrapped`)(46,`df-demo-toast-deprecated-selfclosing-wrapped`),$s(47,`df-md-col-2`),wN(48,`
`),$s(49,`df-md-dos`)(50,`ul`),wN(51,`
`),$s(52,`li`),wN(53,`Use self-closing toasts only when the content can be accessed in another way`),bd(),wN(54,`
`),$s(55,`li`),wN(56,`Use self-closing toasts for notifications usecases`),bd(),wN(57,`
`),$s(58,`li`),wN(59,`Be very concise in the length of messages`),bd(),wN(60,`
`),bd(),wN(61,`
`),bd(),wN(62,`
`),$s(63,`df-md-donts`)(64,`ul`),wN(65,`
`),$s(66,`li`),wN(67,`Don't put an action inside a toast that disappears automatically if it cannot be accessed from somewhere else after the disappearance`),bd(),wN(68,`
`),bd(),wN(69,`
`),bd(),wN(70,`
`),bd())},dependencies:[G,c,_,h,Lt$1,H,$,z],encapsulation:2})}};export{q as default};