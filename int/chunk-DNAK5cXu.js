import{t as c}from"./chunk-oNWWY4EL.js";import{n as j,t as L}from"./chunk-CJOUgAde.js";import{r as h,t as _}from"./chunk-6z4XMEwg.js";import{t as c$1}from"./chunk-7SEvf7cv.js";import"./chunk-LBq91PdH.js";import{a as So,c as xo,n as G$1,o as ko,s as wo,t as Co}from"./chunk-CIkO1aZA.js";import{t as a}from"./chunk-DvmKlyba.js";import{E as xs,h as bs,i as Ds,o as Ls,p as Ts,w as sr,y as js}from"./chunk-j32K1wyn.js";import{Ai as en,Bi as $$,Bo as aE,Bs as qS,Cs as lS,Fo as Zv,Go as cE,Ha as Pv,Ki as AT,Ko as cM,Na as Np,Ns as pN,Pa as Nv,Qi as EE,Ra as Ov,Ro as _o,Ta as Lo,Ui as $s,Us as sM,Wo as bd,Ws as sp,Yo as dM,Zn as M,Zo as dS,bs as ko$1,ca as Ht,eo as Sp,fc as zS,ga as JS,ha as JN,ho as WS,hs as ie,io as TS,ka as NC,ms as ib,na as Fe,pi as Lt,qo as ce,rs as fv,ss as gt$1,tc as wN,to as Sv,ua as I,vn as p,vs as jN,wa as LN,ys as k$}from"./main-R7BFCWA7.js";var b=(()=>{class o{constructor(){this._ngbConfig=I(a),this.autoClose=!0,this.placement=`auto`,this.popperOptions=t=>t,this.triggers=`click`,this.disablePopover=!1,this.openDelay=0,this.closeDelay=0}get animation(){return this._animation??this._ngbConfig.animation}set animation(t){this._animation=t}static{this.ɵfac=function(r){return new(r||o)}}static{this.ɵprov=ko$1({token:o,factory:o.ɵfac})}}return o})();var Ye=0;var Ze=(()=>{class o{isTitleTemplate(){return this.title instanceof _o}static{this.ɵfac=function(r){return new(r||o)}}static{this.ɵcmp=(function(){let t=[`*`];function r(x,R){if(x&1&&wN(0),x&2){let M=WS(2);EE(M.title)}}function s(x,R){}function I(x,R){if(x&1&&($s(0,`h3`,2),fv(1,r,1,1,`ng-template`,null,0,JN)(3,s,0,0,`ng-template`,4),bd()),x&2){let M=JS(2),k=WS();ib(3),Sv(`ngTemplateOutlet`,k.isTitleTemplate()?k.title:M)(`ngTemplateOutletContext`,k.context)}}return sM({type:o,selectors:[[`ngb-popover-window`]],hostAttrs:[`role`,`tooltip`],hostVars:7,hostBindings:function(R,M){R&1&&Zv(`mouseenter`,function(){return M.onMouseEnter()})(`mouseleave`,function(){return M.onMouseLeave()}),R&2&&(Pv(`id`,M.id),pN(`popover`+(M.popoverClass?` `+M.popoverClass:``)),aE(`position`,`absolute`),cE(`fade`,M.animation))},inputs:{animation:`animation`,title:`title`,id:`id`,popoverClass:`popoverClass`,context:`context`,onMouseEnter:`onMouseEnter`,onMouseLeave:`onMouseLeave`},ngContentSelectors:t,decls:4,vars:1,consts:[[`simpleTitle`,``],[`data-popper-arrow`,``,1,`popover-arrow`],[1,`popover-header`],[1,`popover-body`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(R,M){R&1&&(qS(),Nv(0,`div`,1),lS(1,I,4,2,`h3`,2),$s(2,`div`,3),zS(3),bd()),R&2&&(ib(),dS(M.title?1:-1))},dependencies:[en],encapsulation:2})})()}}return o})();var w=(()=>{class o{constructor(){this._config=I(b),this.animation=this._config.animation,this.autoClose=this._config.autoClose,this.placement=this._config.placement,this.popperOptions=this._config.popperOptions,this.triggers=this._config.triggers,this.container=this._config.container,this.disablePopover=this._config.disablePopover,this.popoverClass=this._config.popoverClass,this.openDelay=this._config.openDelay,this.closeDelay=this._config.closeDelay,this.shown=new gt$1,this.hidden=new gt$1,this._nativeElement=I(Lo).nativeElement,this._ngZone=I(Fe),this._document=I(Ht),this._changeDetector=I($$),this._injector=I(ie),this._ngbPopoverWindowId=`ngb-popover-${Ye++}`,this._popupService=new sr(Ze),this._windowRef=null,this._positioning=xs(),this._mouseEnterPopover=new ce,this._mouseLeavePopover=new ce,this._opening=!0,this._transitioning=!1}open(t){if(!this._opening&&this._transitioning&&(this._transitioning=!1,Ts(this._windowRef.location.nativeElement)),!this._windowRef&&!this._isDisabled()){let{windowRef:r,transition$:s}=this._popupService.open(this.ngbPopover,t??this.popoverContext,this.animation);this._opening=!0,this._transitioning=!0,this._windowRef=r,this._windowRef.setInput(`animation`,this.animation),this._windowRef.setInput(`title`,this.popoverTitle),this._windowRef.setInput(`context`,t??this.popoverContext),this._windowRef.setInput(`popoverClass`,this.popoverClass),this._windowRef.setInput(`id`,this._ngbPopoverWindowId),this._windowRef.setInput(`onMouseEnter`,()=>this._mouseEnterPopover.next()),this._windowRef.setInput(`onMouseLeave`,()=>this._mouseLeavePopover.next()),this._getPositionTargetElement().setAttribute(`aria-describedby`,this._ngbPopoverWindowId),this.container===`body`&&this._document.body.appendChild(this._windowRef.location.nativeElement),this._windowRef.changeDetectorRef.detectChanges(),this._windowRef.changeDetectorRef.markForCheck(),this._ngZone.runOutsideAngular(()=>{this._positioning.createPopper({hostElement:this._getPositionTargetElement(),targetElement:this._windowRef.location.nativeElement,placement:this.placement,baseClass:`bs-popover`,updatePopperOptions:I=>this.popperOptions(Ls([0,8])(I))}),Promise.resolve().then(()=>{this._positioning.update()}),this._afterRenderRef=NC({mixedReadWrite:()=>{this._positioning.update()}},{injector:this._injector})}),Ds(this._ngZone,this._document,this.autoClose,()=>this.close(),this.hidden,[this._windowRef.location.nativeElement]),s.subscribe(()=>{this._transitioning&&(this._transitioning=!1,this.shown.emit())})}}close(t=this.animation){this._opening&&this._transitioning&&(this._transitioning=!1,Ts(this._windowRef.location.nativeElement)),this._windowRef&&(this._getPositionTargetElement().removeAttribute(`aria-describedby`),this._opening=!1,this._transitioning=!0,this._popupService.close(t).subscribe(()=>{this._windowRef=null,this._positioning.destroy(),this._afterRenderRef?.destroy(),this._transitioning&&(this._transitioning=!1,this.hidden.emit()),this._changeDetector.markForCheck()}))}toggle(){this._windowRef?this.close():this.open()}isOpen(){return this._windowRef!=null}ngOnInit(){this._unregisterListenersFn=js(this._nativeElement,this.triggers,this.isOpen.bind(this),this.open.bind(this),this.close.bind(this),+this.openDelay,+this.closeDelay,this._mouseEnterPopover,this._mouseLeavePopover)}ngOnChanges({ngbPopover:t,popoverTitle:r,disablePopover:s,popoverClass:I}){I&&this.isOpen()&&this._windowRef.setInput(`popoverClass`,I.currentValue),(t||r||s)&&this._isDisabled()&&this.close()}ngOnDestroy(){this.close(!1),this._unregisterListenersFn?.()}_isDisabled(){return this.disablePopover?!0:!this.ngbPopover&&!this.popoverTitle}_getPositionTargetElement(){return(bs(this.positionTarget)?this._document.querySelector(this.positionTarget):this.positionTarget)||this._nativeElement}static{this.ɵfac=function(r){return new(r||o)}}static{this.ɵdir=dM({type:o,selectors:[[``,`ngbPopover`,``]],inputs:{animation:`animation`,autoClose:`autoClose`,ngbPopover:`ngbPopover`,popoverTitle:`popoverTitle`,placement:`placement`,popperOptions:`popperOptions`,triggers:`triggers`,positionTarget:`positionTarget`,container:`container`,disablePopover:`disablePopover`,popoverClass:`popoverClass`,popoverContext:`popoverContext`,openDelay:`openDelay`,closeDelay:`closeDelay`},outputs:{shown:`shown`,hidden:`hidden`},exportAs:[`ngbPopover`],features:[AT]})}}return o})();var He=(()=>{class o{static{this.ɵfac=function(r){return new(r||o)}}static{this.ɵmod=cM({type:o})}static{this.ɵinj=sp({})}}return o})();var C=class o extends b{constructor(){super(...arguments);this.autoClose=`outside`}static{this.ɵfac=function(r){return new(r||o)}}static{this.ɵprov=ko$1({token:o,factory:o.ɵfac,autoProvided:!1})}};(class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵmod=cM({type:o})}static{this.ɵinj=sp({providers:[{provide:b,useClass:C}],imports:[He]})}});function Ge(o,p){o&1&&($s(0,`p`,7),wN(1,`Vivamus sagittis lacus vel augue laoreet rutrum faucibus.`),bd(),$s(2,`p`,8)(3,`a`,9),wN(4,`Learn more`),bd()())}var W=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-basic`]],features:[LN([{provide:b,useClass:C}])],decls:20,vars:4,consts:[[`popContent`,``],[1,`row`,`g-3`],[1,`col-auto`],[`dfButton`,``,`appearance`,`outline`,`placement`,`right auto`,`popoverTitle`,`Popover Right`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`placement`,`bottom auto`,`popoverTitle`,`Popover Bottom`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`placement`,`top auto`,`popoverTitle`,`Popover Top`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`placement`,`left auto`,`popoverTitle`,`Popover Left`,1,`me-2`,3,`ngbPopover`],[1,`mb-3`],[1,`mb-0`],[`href`,`javascript:void(0);`]],template:function(t,r){if(t&1&&(fv(0,Ge,5,0,`ng-template`,null,0,JN),$s(2,`p`),wN(3,`Before using popovers, make sure to import `),$s(4,`code`),wN(5,`DfPopoverModule`),bd(),wN(6,` into your module.`),bd(),$s(7,`div`,1)(8,`div`,2)(9,`button`,3),wN(10,` Popover on right `),bd()(),$s(11,`div`,2)(12,`button`,4),wN(13,` Popover on bottom `),bd()(),$s(14,`div`,2)(15,`button`,5),wN(16,` Popover on top `),bd()(),$s(17,`div`,2)(18,`button`,6),wN(19,` Popover on left `),bd()()()),t&2){let s=JS(1);ib(9),Sv(`ngbPopover`,s),ib(3),Sv(`ngbPopover`,s),ib(3),Sv(`ngbPopover`,s),ib(3),Sv(`ngbPopover`,s)}},dependencies:[w,M],encapsulation:2})}};function $e(o,p){o&1&&Nv(0,`df-demo-popover-deprecated-basic`)}function qe(o,p){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Je(o,p){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var H=class o{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`popover-basic.html`,code:`<ng-template #popContent>
  <p class="mb-3">Vivamus sagittis lacus vel augue laoreet rutrum faucibus.</p>
  <p class="mb-0">
    <a href="javascript:void(0);">Learn more</a>
  </p>
</ng-template>

<p>Before using popovers, make sure to import <code>DfPopoverModule</code> into your module.</p>
<div class="row g-3">
  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      placement="right auto"
      [ngbPopover]="popContent"
      popoverTitle="Popover Right"
    >
      Popover on right
    </button>
  </div>
  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      placement="bottom auto"
      [ngbPopover]="popContent"
      popoverTitle="Popover Bottom"
    >
      Popover on bottom
    </button>
  </div>
  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      placement="top auto"
      [ngbPopover]="popContent"
      popoverTitle="Popover Top"
    >
      Popover on top
    </button>
  </div>
  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      placement="left auto"
      [ngbPopover]="popContent"
      popoverTitle="Popover Left"
    >
      Popover on left
    </button>
  </div>
</div>
`},{name:`popover-basic.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopoverConfig } from '@design-factory/design-factory/popover';
import { NgbPopover, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'df-demo-popover-deprecated-basic',
  templateUrl: './popover-basic.html',
  imports: [NgbPopover, DfButton],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }] //add provider
})
export class DfdPopoverBasic {}
`}];this.mainImport={name:`DfdPopoverBasic`,path:`popover-basic`,tag:`df-demo-popover-deprecated-basic`};this.componentName=`Popover`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,$e,1,0,`ng-template`,null,0,JN),lS(2,qe,2,4,`df-portal-common-demo-compact`,1)(3,Je,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[W,j,L,en],encapsulation:2})}};function Ke(o,p){o&1&&($s(0,`p`,11),wN(1,`Vivamus sagittis lacus vel augue laoreet rutrum faucibus.`),bd(),$s(2,`p`,12)(3,`a`,13),wN(4,`Learn more`),bd()())}var Y=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-aligned`]],features:[LN([{provide:b,useClass:C}])],decls:27,vars:8,consts:[[`popContent`,``],[1,`row`,`g-3`],[1,`col-auto`],[`dfButton`,``,`appearance`,`outline`,`placement`,`top-left auto`,`popoverTitle`,`Popover Top-Left`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`placement`,`top-right auto`,`popoverTitle`,`Popover Top-Right`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`placement`,`bottom-left auto`,`popoverTitle`,`Popover Bottom-Left`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`placement`,`bottom-right auto`,`popoverTitle`,`Popover Bottom-Right`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`placement`,`left-top auto`,`popoverTitle`,`Popover Left-Top`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`placement`,`right-top auto`,`popoverTitle`,`Popover Right-Top`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`placement`,`left-bottom auto`,`popoverTitle`,`Popover Left-Bottom`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`placement`,`right-bottom auto`,`popoverTitle`,`Popover Right-Bottom`,1,`me-2`,3,`ngbPopover`],[1,`mb-3`],[1,`mb-0`],[`href`,`javascript:void(0);`]],template:function(t,r){if(t&1&&(fv(0,Ke,5,0,`ng-template`,null,0,JN),$s(2,`div`,1)(3,`div`,2)(4,`button`,3),wN(5,` Top-Left `),bd()(),$s(6,`div`,2)(7,`button`,4),wN(8,` Top-Right `),bd()(),$s(9,`div`,2)(10,`button`,5),wN(11,` Bottom-Left `),bd()(),$s(12,`div`,2)(13,`button`,6),wN(14,` Bottom-Right `),bd()(),$s(15,`div`,2)(16,`button`,7),wN(17,` Left-Top `),bd()(),$s(18,`div`,2)(19,`button`,8),wN(20,` Right-Top `),bd()(),$s(21,`div`,2)(22,`button`,9),wN(23,` Left-Bottom `),bd()(),$s(24,`div`,2)(25,`button`,10),wN(26,` Right-Bottom `),bd()()()),t&2){let s=JS(1);ib(4),Sv(`ngbPopover`,s),ib(3),Sv(`ngbPopover`,s),ib(3),Sv(`ngbPopover`,s),ib(3),Sv(`ngbPopover`,s),ib(3),Sv(`ngbPopover`,s),ib(3),Sv(`ngbPopover`,s),ib(3),Sv(`ngbPopover`,s),ib(3),Sv(`ngbPopover`,s)}},dependencies:[w,M],encapsulation:2})}};function Qe(o,p){o&1&&Nv(0,`df-demo-popover-deprecated-aligned`)}function Xe(o,p){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function et(o,p){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var Z=class o{constructor(){this.title=k$(`Alignement`);this.layout=k$(`default`);this.files=[{name:`popover-aligned.html`,code:`<ng-template #popContent>
  <p class="mb-3">Vivamus sagittis lacus vel augue laoreet rutrum faucibus.</p>
  <p class="mb-0">
    <a href="javascript:void(0);">Learn more</a>
  </p>
</ng-template>

<div class="row g-3">
  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      placement="top-left auto"
      [ngbPopover]="popContent"
      popoverTitle="Popover Top-Left"
    >
      Top-Left
    </button>
  </div>

  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      placement="top-right auto"
      [ngbPopover]="popContent"
      popoverTitle="Popover Top-Right"
    >
      Top-Right
    </button>
  </div>

  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      placement="bottom-left auto"
      [ngbPopover]="popContent"
      popoverTitle="Popover Bottom-Left"
    >
      Bottom-Left
    </button>
  </div>

  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      placement="bottom-right auto"
      [ngbPopover]="popContent"
      popoverTitle="Popover Bottom-Right"
    >
      Bottom-Right
    </button>
  </div>

  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      placement="left-top auto"
      [ngbPopover]="popContent"
      popoverTitle="Popover Left-Top"
    >
      Left-Top
    </button>
  </div>

  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      placement="right-top auto"
      [ngbPopover]="popContent"
      popoverTitle="Popover Right-Top"
    >
      Right-Top
    </button>
  </div>

  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      placement="left-bottom auto"
      [ngbPopover]="popContent"
      popoverTitle="Popover Left-Bottom"
    >
      Left-Bottom
    </button>
  </div>

  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      placement="right-bottom auto"
      [ngbPopover]="popContent"
      popoverTitle="Popover Right-Bottom"
    >
      Right-Bottom
    </button>
  </div>
</div>
`},{name:`popover-aligned.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopoverConfig } from '@design-factory/design-factory/popover';
import { NgbPopover, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'df-demo-popover-deprecated-aligned',
  templateUrl: './popover-aligned.html',
  imports: [NgbPopover, DfButton],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }] //add provider
})
export class DfdPopoverAligned {}
`}];this.mainImport={name:`DfdPopoverAligned`,path:`popover-aligned`,tag:`df-demo-popover-deprecated-aligned`};this.componentName=`Popover`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-aligned-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,Qe,1,0,`ng-template`,null,0,JN),lS(2,Xe,2,4,`df-portal-common-demo-compact`,1)(3,et,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[Y,j,L,en],encapsulation:2})}};function tt(o,p){o&1&&($s(0,`p`,6),wN(1,`Vivamus sagittis lacus vel augue laoreet rutrum faucibus.`),bd(),$s(2,`p`,7)(3,`a`,8),wN(4,`Learn more`),bd()())}var G=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-triggers`]],features:[LN([{provide:b,useClass:C}])],decls:21,vars:2,consts:[[`popContent`,``],[`p`,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`triggers`,`mouseenter:mouseleave`,`popoverTitle`,`Pop title`,3,`ngbPopover`],[1,`my-6`],[`dfButton`,``,`appearance`,`outline`,`placement`,`top auto`,`triggers`,`manual`,`popoverTitle`,`Pop title`,1,`me-2`,3,`click`,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,1,`me-2`,`mt-3`,3,`click`],[1,`mb-3`],[1,`mb-0`],[`href`,`javascript:void(0);`]],template:function(t,r){if(t&1){let s=TS();fv(0,tt,5,0,`ng-template`,null,0,JN),$s(2,`p`),wN(3,` You can easily override open and close triggers by specifying event names (separated by `),$s(4,`code`),wN(5,`:`),bd(),wN(6,`) in the `),$s(7,`code`),wN(8,`triggers`),bd(),wN(9,` property.
`),bd(),$s(10,`button`,2),wN(11,` Hover over me!
`),bd(),Nv(12,`df-separator`,3),$s(13,`p`),wN(14,`Alternatively you can take full manual control over popover opening / closing events.`),bd(),$s(15,`button`,4,1),Zv(`click`,function(){Sp(s);let x=JS(16);return Np(x.open())}),wN(17,` Click me to open a popover
`),bd(),Nv(18,`br`),$s(19,`button`,5),Zv(`click`,function(){Sp(s);let x=JS(16);return Np(x.close())}),wN(20,`Click me to close a popover`),bd()}if(t&2){let s=JS(1);ib(10),Sv(`ngbPopover`,s),ib(5),Sv(`ngbPopover`,s)}},dependencies:[w,M,p],encapsulation:2})}};function ot(o,p){o&1&&Nv(0,`df-demo-popover-deprecated-triggers`)}function nt(o,p){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function it(o,p){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var $=class o{constructor(){this.title=k$(`Custom triggers`);this.layout=k$(`default`);this.files=[{name:`popover-triggers.html`,code:`<ng-template #popContent>
  <p class="mb-3">Vivamus sagittis lacus vel augue laoreet rutrum faucibus.</p>
  <p class="mb-0">
    <a href="javascript:void(0);">Learn more</a>
  </p>
</ng-template>

<p>
  You can easily override open and close triggers by specifying event names (separated by <code>:</code>) in the
  <code>triggers</code> property.
</p>

<button
  dfButton
  appearance="outline"
  [ngbPopover]="popContent"
  triggers="mouseenter:mouseleave"
  popoverTitle="Pop title"
>
  Hover over me!
</button>

<df-separator class="my-6" />
<p>Alternatively you can take full manual control over popover opening / closing events.</p>

<button
  dfButton
  appearance="outline"
  class="me-2"
  placement="top auto"
  [ngbPopover]="popContent"
  triggers="manual"
  #p="ngbPopover"
  (click)="p.open()"
  popoverTitle="Pop title"
>
  Click me to open a popover
</button>
<br />
<button dfButton appearance="outline" class="me-2 mt-3" (click)="p.close()">Click me to close a popover</button>
`},{name:`popover-triggers.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfPopoverConfig } from '@design-factory/design-factory/popover';
import { NgbPopover, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'df-demo-popover-deprecated-triggers',
  templateUrl: './popover-triggers.html',
  imports: [NgbPopover, DfButton, DfSeparator],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }] //add provider
})
export class DfdPopoverTriggers {}
`}];this.mainImport={name:`DfdPopoverTriggers`,path:`popover-triggers`,tag:`df-demo-popover-deprecated-triggers`};this.componentName=`Popover`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-triggers-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,ot,1,0,`ng-template`,null,0,JN),lS(2,nt,2,4,`df-portal-common-demo-compact`,1)(3,it,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[G,j,L,en],encapsulation:2})}};var at=()=>[`top`,`bottom`,`auto`];function pt(o,p){o&1&&($s(0,`p`,5),wN(1,`Vivamus sagittis lacus vel augue laoreet rutrum faucibus.`),bd(),$s(2,`p`,6)(3,`a`,7),wN(4,`Learn more`),bd()())}var q=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-placement`]],features:[LN([{provide:b,useClass:C}])],decls:13,vars:4,consts:[[`popContent`,``],[1,`row`,`g-3`],[1,`col-auto`],[`dfButton`,``,`appearance`,`outline`,`popoverTitle`,`Popover Default`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`popoverTitle`,`Popover Top or Bottom`,1,`me-2`,3,`placement`,`ngbPopover`],[1,`mb-3`],[1,`mb-0`],[`href`,`javascript:void(0);`]],template:function(t,r){if(t&1&&(fv(0,pt,5,0,`ng-template`,null,0,JN),$s(2,`p`),wN(3,`If you don't specify a placement, the default top placement is applied.`),bd(),$s(4,`p`),wN(5,`You can specify several placements and the applied one will depend on the position of the element that opens it.`),bd(),$s(6,`div`,1)(7,`div`,2)(8,`button`,3),wN(9,` Default (Top) `),bd()(),$s(10,`div`,2)(11,`button`,4),wN(12,` Top or Bottom `),bd()()()),t&2){let s=JS(1);ib(8),Sv(`ngbPopover`,s),ib(3),Sv(`placement`,jN(3,at))(`ngbPopover`,s)}},dependencies:[w,M],encapsulation:2})}};function rt(o,p){o&1&&Nv(0,`df-demo-popover-deprecated-placement`)}function mt(o,p){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function lt(o,p){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var J=class o{constructor(){this.title=k$(`Multiple placements`);this.layout=k$(`default`);this.files=[{name:`popover-placement.html`,code:`<ng-template #popContent>
  <p class="mb-3">Vivamus sagittis lacus vel augue laoreet rutrum faucibus.</p>
  <p class="mb-0">
    <a href="javascript:void(0);">Learn more</a>
  </p>
</ng-template>

<p>If you don't specify a placement, the default top placement is applied.</p>

<p>You can specify several placements and the applied one will depend on the position of the element that opens it.</p>

<div class="row g-3">
  <div class="col-auto">
    <button dfButton appearance="outline" class="me-2" [ngbPopover]="popContent" popoverTitle="Popover Default">
      Default (Top)
    </button>
  </div>
  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      [placement]="['top', 'bottom', 'auto']"
      [ngbPopover]="popContent"
      popoverTitle="Popover Top or Bottom"
    >
      Top or Bottom
    </button>
  </div>
</div>
`},{name:`popover-placement.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopoverConfig } from '@design-factory/design-factory/popover';
import { NgbPopover, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'df-demo-popover-deprecated-placement',
  templateUrl: './popover-placement.html',
  imports: [NgbPopover, DfButton],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }] //add provider
})
export class DfdPopoverPlacement {}
`}];this.mainImport={name:`DfdPopoverPlacement`,path:`popover-placement`,tag:`df-demo-popover-deprecated-placement`};this.componentName=`Popover`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-placement-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,rt,1,0,`ng-template`,null,0,JN),lS(2,mt,2,4,`df-portal-common-demo-compact`,1)(3,lt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[q,j,L,en],encapsulation:2})}};function st(o,p){o&1&&($s(0,`p`,7),wN(1,`Vivamus sagittis lacus vel augue laoreet rutrum faucibus.`),bd(),$s(2,`p`,8)(3,`a`,9),wN(4,`Learn more`),bd()())}var K=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-container`]],features:[LN([{provide:b,useClass:C}])],decls:18,vars:2,consts:[[`popContent`,``],[1,`row`],[1,`col-auto`],[1,`card`,`p-7`],[1,`card-body`,`flex-column`,`d-flex`,`gap-3`],[`dfButton`,``,`appearance`,`outline`,`popoverTitle`,`Default Popover`,1,`mb-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`popoverTitle`,`Body Popover`,`container`,`body`,3,`ngbPopover`],[1,`mb-3`],[1,`mb-0`],[`href`,`javascript:void(0);`]],template:function(t,r){if(t&1&&(fv(0,st,5,0,`ng-template`,null,0,JN),$s(2,`p`),wN(3,` Set the `),$s(4,`code`),wN(5,`container`),bd(),wN(6,` property to "body" to have the popover be appended to the body instead of the triggering element's parent. This option is useful if the element triggering the popover is inside an element that clips its contents (i.e. `),$s(7,`code`),wN(8,`overflow: hidden`),bd(),wN(9,`).
`),bd(),$s(10,`div`,1)(11,`div`,2)(12,`div`,3)(13,`div`,4)(14,`button`,5),wN(15,` Default popover `),bd(),$s(16,`button`,6),wN(17,` Popover appended to body `),bd()()()()()),t&2){let s=JS(1);ib(14),Sv(`ngbPopover`,s),ib(2),Sv(`ngbPopover`,s)}},dependencies:[w,M],styles:[`.card[_ngcontent-%COMP%]{overflow:hidden}`]})}};function dt(o,p){o&1&&Nv(0,`df-demo-popover-deprecated-container`)}function ct(o,p){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function ut(o,p){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var Q=class o{constructor(){this.title=k$(`Popover not limited by container`);this.layout=k$(`default`);this.files=[{name:`popover-container.html`,code:`<ng-template #popContent>
  <p class="mb-3">Vivamus sagittis lacus vel augue laoreet rutrum faucibus.</p>
  <p class="mb-0">
    <a href="javascript:void(0);">Learn more</a>
  </p>
</ng-template>

<p>
  Set the <code>container</code> property to "body" to have the popover be appended to the body instead of the
  triggering element's parent. This option is useful if the element triggering the popover is inside an element that
  clips its contents (i.e. <code>overflow: hidden</code>).
</p>

<div class="row">
  <div class="col-auto">
    <div class="card p-7">
      <div class="card-body flex-column d-flex gap-3">
        <button dfButton appearance="outline" class="mb-2" [ngbPopover]="popContent" popoverTitle="Default Popover">
          Default popover
        </button>
        <button dfButton appearance="outline" [ngbPopover]="popContent" popoverTitle="Body Popover" container="body">
          Popover appended to body
        </button>
      </div>
    </div>
  </div>
</div>
`},{name:`popover-container.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopoverConfig } from '@design-factory/design-factory/popover';
import { NgbPopover, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'df-demo-popover-deprecated-container',
  templateUrl: './popover-container.html',
  styles: ['.card { overflow: hidden }'],
  imports: [NgbPopover, DfButton],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }] //add provider
})
export class DfdPopoverContainer {}
`}];this.mainImport={name:`DfdPopoverContainer`,path:`popover-container`,tag:`df-demo-popover-deprecated-container`};this.componentName=`Popover`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-container-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,dt,1,0,`ng-template`,null,0,JN),lS(2,ct,2,4,`df-portal-common-demo-compact`,1)(3,ut,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[K,j,L,en],encapsulation:2})}};function ft(o,p){o&1&&($s(0,`df-button-group`,7)(1,`button`,8),wN(2,`Categories`),bd(),$s(3,`button`,9),wN(4,`Search`),bd(),$s(5,`button`,9),wN(6,`Alphabetically`),bd()(),$s(7,`h5`,10),wN(8,`Categories`),bd(),$s(9,`ul`,11)(10,`li`,12),wN(11,`Adults`),bd(),$s(12,`li`,13),wN(13,`Agents`),bd(),$s(14,`li`,13),wN(15,`Airline`),bd(),$s(16,`li`,13),wN(17,`Baggage`),bd(),$s(18,`li`,13),wN(19,`Cards`),bd()(),$s(20,`h5`,10),wN(21,`Passenger type code`),bd(),$s(22,`ul`,11)(23,`li`,12),wN(24,`Adult`),bd(),$s(25,`li`,13),wN(26,`Adult standby`),bd(),$s(27,`li`,13),wN(28,`Adult with age restriction`),bd()())}function vt(o,p){o&1&&Ov(0)}function gt(o,p){if(o&1&&($s(0,`h2`),wN(1,`Passenger type codes`),bd(),fv(2,vt,1,0,`ng-container`,14),$s(3,`button`,15),wN(4,`Save`),bd(),$s(5,`button`,16),wN(6,`Cancel`),bd()),o&2){WS();let t=JS(3);ib(2),Sv(`ngTemplateOutlet`,t)}}function yt(o,p){o&1&&Ov(0)}function bt(o,p){if(o&1&&($s(0,`df-modal-header`),wN(1,`Passenger type codes`),bd(),$s(2,`df-modal-body`),fv(3,yt,1,0,`ng-container`,14),bd(),$s(4,`df-modal-actions`)(5,`button`,17),wN(6,`Cancel`),bd(),$s(7,`button`,18),wN(8,`Save`),bd()()),o&2){WS();let t=JS(3);ib(3),Sv(`ngTemplateOutlet`,t)}}var X=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-modal`]],features:[LN([{provide:b,useClass:C}])],decls:16,vars:1,consts:[[`content`,``],[`popoverContent`,``],[`modal`,``],[1,`row`,`g-3`],[1,`col-auto`],[`dfButton`,``,`appearance`,`outline`,1,`d-none`,`d-sm-block`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,1,`d-sm-none`,3,`click`],[`aria-label`,`Basic example`],[`dfButton`,``,`appearance`,`solid`],[`dfButton`,``],[1,`mt-3`],[1,`list-group`],[1,`list-group-item`,`active`],[1,`list-group-item`],[4,`ngTemplateOutlet`],[`dfButton`,``,1,`my-3`,`me-3`,`float-right`],[`dfButton`,``,`appearance`,`outline`,1,`my-3`,`me-3`,`float-right`],[`dfButton`,``,`dfModalDismiss`,``,`appearance`,`outline`],[`dfButton`,``,`dfModalClose`,``]],template:function(t,r){if(t&1){let s=TS();$s(0,`p`),wN(1,`Consider using a modal instead of popover on small viewports to display the content fullscreen.`),bd(),fv(2,ft,29,0,`ng-template`,null,0,JN)(4,gt,7,1,`ng-template`,null,1,JN),$s(6,`df-modal`,null,2),fv(8,bt,9,1,`ng-template`),bd(),$s(9,`div`,3)(10,`div`,4)(11,`button`,5),wN(12,` Click me to open a popover `),bd()(),$s(13,`div`,4)(14,`button`,6),Zv(`click`,function(){Sp(s);let x=JS(7);return Np(x.open())}),wN(15,`Click me to open a modal`),bd()()()}if(t&2){let s=JS(5);ib(11),Sv(`ngbPopover`,s)}},dependencies:[M,c,G$1,xo,Co,So,w,en,ko,wo],encapsulation:2})}};function Ct(o,p){o&1&&Nv(0,`df-demo-popover-deprecated-modal`)}function ht(o,p){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Pt(o,p){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var ee=class o{constructor(){this.title=k$(`Using modal from a specific breakpoint`);this.layout=k$(`default`);this.files=[{name:`popover-modal.html`,code:`<p>Consider using a modal instead of popover on small viewports to display the content fullscreen.</p>

<ng-template #content>
  <df-button-group aria-label="Basic example">
    <button dfButton appearance="solid">Categories</button>
    <button dfButton>Search</button>
    <button dfButton>Alphabetically</button>
  </df-button-group>
  <h5 class="mt-3">Categories</h5>
  <ul class="list-group">
    <li class="list-group-item active">Adults</li>
    <li class="list-group-item">Agents</li>
    <li class="list-group-item">Airline</li>
    <li class="list-group-item">Baggage</li>
    <li class="list-group-item">Cards</li>
  </ul>
  <h5 class="mt-3">Passenger type code</h5>
  <ul class="list-group">
    <li class="list-group-item active">Adult</li>
    <li class="list-group-item">Adult standby</li>
    <li class="list-group-item">Adult with age restriction</li>
  </ul>
</ng-template>

<ng-template #popoverContent>
  <h2>Passenger type codes</h2>
  <ng-container *ngTemplateOutlet="content" />
  <button dfButton class="my-3 me-3 float-right">Save</button>
  <button dfButton appearance="outline" class="my-3 me-3 float-right">Cancel</button>
</ng-template>

<df-modal #modal>
  <ng-template>
    <df-modal-header>Passenger type codes</df-modal-header>
    <df-modal-body>
      <ng-container *ngTemplateOutlet="content" />
    </df-modal-body>
    <df-modal-actions>
      <button dfButton dfModalDismiss appearance="outline">Cancel</button>
      <button dfButton dfModalClose>Save</button>
    </df-modal-actions>
  </ng-template>
</df-modal>

<div class="row g-3">
  <div class="col-auto">
    <button dfButton appearance="outline" class="d-none d-sm-block" [ngbPopover]="popoverContent">
      Click me to open a popover
    </button>
  </div>
  <div class="col-auto">
    <button dfButton appearance="outline" class="d-sm-none" (click)="modal.open()">Click me to open a modal</button>
  </div>
</div>
`},{name:`popover-modal.ts`,code:`import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopoverConfig } from '@design-factory/design-factory/popover';
import { NgbPopover, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';
import {
  DfModal,
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader
} from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-popover-deprecated-modal',
  templateUrl: './popover-modal.html',
  imports: [
    DfButton,
    DfButtonGroup,
    DfModal,
    DfModalActions,
    DfModalBody,
    DfModalClose,
    NgbPopover,
    NgTemplateOutlet,
    DfModalDismiss,
    DfModalHeader
  ],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }] //add provider
})
export class DfdPopoverModal {}
`}];this.mainImport={name:`DfdPopoverModal`,path:`popover-modal`,tag:`df-demo-popover-deprecated-modal`};this.componentName=`Popover`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-modal-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,Ct,1,0,`ng-template`,null,0,JN),lS(2,ht,2,4,`df-portal-common-demo-compact`,1)(3,Pt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[X,j,L,en],encapsulation:2})}};function xt(o,p){o&1&&($s(0,`p`,8),wN(1,`Vivamus sagittis lacus vel augue laoreet rutrum faucibus.`),bd(),$s(2,`p`,9)(3,`a`,10),wN(4,`Learn more`),bd()())}function Dt(o,p){o&1&&($s(0,`p`,8),wN(1,`Vivamus sagittis lacus vel augue laoreet rutrum faucibus.`),bd(),$s(2,`p`,9)(3,`a`,10),wN(4,`Learn more`),bd()())}function _t(o,p){o&1&&($s(0,`p`,11),wN(1,`Vivamus sagittis lacus vel augue laoreet rutrum faucibus.`),bd(),$s(2,`p`,9)(3,`a`,10),wN(4,`Learn more`),bd()())}var te=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-sizes`]],features:[LN([{provide:b,useClass:C}])],decls:16,vars:3,consts:[[`popContentDefault`,``],[`popContentSmall`,``],[`popContentLarge`,``],[1,`row`,`g-3`],[1,`col-auto`],[`dfButton`,``,`appearance`,`outline`,`popoverTitle`,`Pop title`,`popoverClass`,`popover-sm`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`popoverTitle`,`Pop title`,1,`me-2`,3,`ngbPopover`],[`dfButton`,``,`appearance`,`outline`,`popoverTitle`,`Pop title`,`popoverClass`,`popover-lg`,1,`me-2`,3,`ngbPopover`],[1,`mb-3`],[1,`mb-0`],[`href`,`javascript:void(0);`],[1,`mb-4`]],template:function(t,r){if(t&1&&(fv(0,xt,5,0,`ng-template`,null,0,JN)(2,Dt,5,0,`ng-template`,null,1,JN)(4,_t,5,0,`ng-template`,null,2,JN),$s(6,`div`,3)(7,`div`,4)(8,`button`,5),wN(9,` Small `),bd()(),$s(10,`div`,4)(11,`button`,6),wN(12,` Default `),bd()(),$s(13,`div`,4)(14,`button`,7),wN(15,` Large `),bd()()()),t&2){let s=JS(1),I=JS(3),x=JS(5);ib(8),Sv(`ngbPopover`,I),ib(3),Sv(`ngbPopover`,s),ib(3),Sv(`ngbPopover`,x)}},dependencies:[w,M],encapsulation:2})}};function Tt(o,p){o&1&&Nv(0,`df-demo-popover-deprecated-sizes`)}function Et(o,p){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Nt(o,p){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let t=WS(),r=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var oe=class o{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`popover-sizes.html`,code:`<ng-template #popContentDefault>
  <p class="mb-3">Vivamus sagittis lacus vel augue laoreet rutrum faucibus.</p>
  <p class="mb-0">
    <a href="javascript:void(0);">Learn more</a>
  </p>
</ng-template>

<ng-template #popContentSmall>
  <p class="mb-3">Vivamus sagittis lacus vel augue laoreet rutrum faucibus.</p>
  <p class="mb-0">
    <a href="javascript:void(0);">Learn more</a>
  </p>
</ng-template>

<ng-template #popContentLarge>
  <p class="mb-4">Vivamus sagittis lacus vel augue laoreet rutrum faucibus.</p>
  <p class="mb-0">
    <a href="javascript:void(0);">Learn more</a>
  </p>
</ng-template>

<div class="row g-3">
  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      [ngbPopover]="popContentSmall"
      popoverTitle="Pop title"
      popoverClass="popover-sm"
    >
      Small
    </button>
  </div>
  <div class="col-auto">
    <button dfButton appearance="outline" class="me-2" [ngbPopover]="popContentDefault" popoverTitle="Pop title">
      Default
    </button>
  </div>
  <div class="col-auto">
    <button
      dfButton
      appearance="outline"
      class="me-2"
      [ngbPopover]="popContentLarge"
      popoverTitle="Pop title"
      popoverClass="popover-lg"
    >
      Large
    </button>
  </div>
</div>
`},{name:`popover-sizes.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopoverConfig } from '@design-factory/design-factory/popover';
import { NgbPopover, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'df-demo-popover-deprecated-sizes',
  templateUrl: './popover-sizes.html',
  imports: [NgbPopover, DfButton],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }] //add provider
})
export class DfdPopoverSizes {}
`}];this.mainImport={name:`DfdPopoverSizes`,path:`popover-sizes`,tag:`df-demo-popover-deprecated-sizes`};this.componentName=`Popover`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-popover-deprecated-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,r){t&1&&(fv(0,Tt,1,0,`ng-template`,null,0,JN),lS(2,Et,2,4,`df-portal-common-demo-compact`,1)(3,Nt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[te,j,L,en],encapsulation:2})}};var re=class o{static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`md-route-components-popover-deprecated-examples`]],decls:138,vars:0,consts:[[`routerLink`,`/components/tooltip`],[`routerLink`,`/components/alert`],[`routerLink`,`/components/modal`]],template:function(t,r){t&1&&(Nv(0,`df-demo-popover-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Use popover to provide `),$s(8,`strong`),wN(9,`additional and structured information`),bd()(),wN(10,`
`),$s(11,`li`),wN(12,`Use popover for text with `),$s(13,`strong`),wN(14,`interactive elements`),bd(),wN(15,`. For small pieces of text only, use a `),$s(16,`a`,0),wN(17,`tooltip`),bd(),wN(18,` instead`),bd(),wN(19,`
`),$s(20,`li`),wN(21,`Popover can contain `),$s(22,`strong`),wN(23,`multiple lines`),bd(),wN(24,` of information`),bd(),wN(25,`
`),$s(26,`li`),wN(27,`Popover can appear on `),$s(28,`strong`),wN(29,`click only, or on click and mouse over`),bd()(),wN(30,`
`),$s(31,`li`),wN(32,`Popover can be positioned at the `),$s(33,`strong`),wN(34,`top, bottom, left or right`),bd(),wN(35,` of any element`),bd(),wN(36,`
`),$s(37,`li`),wN(38,`A `),$s(39,`strong`),wN(40,`popover's arrow`),bd(),wN(41,` should point as directly as possible to the element that revealed it`),bd(),wN(42,`
`),$s(43,`li`),wN(44,`Pay attention to the `),$s(45,`strong`),wN(46,`position of the popover`),bd(),wN(47,` according to the element, and its position on a different breakpoint for each layout`),bd(),wN(48,`
`),$s(49,`li`),wN(50,`You can use `),$s(51,`strong`),wN(52,`any type of content`),bd(),wN(53,` you want inside the popover. Behavior is different depending on the complexity of the content`),bd(),wN(54,`
`),$s(55,`li`),wN(56,`Display one popover `),$s(57,`strong`),wN(58,`on screen at a time`),bd()(),wN(59,`
`),$s(60,`li`)(61,`strong`),wN(62,`Max width: 50%`),bd(),wN(63,` for all breakpoints other than mobile`),bd(),wN(64,`
`),$s(65,`li`),wN(66,`Popover should appear on focus using `),$s(67,`strong`),wN(68,`Tab`),bd(),wN(69,` keyboard navigation, and can be removed with `),$s(70,`strong`),wN(71,`Esc`),bd(),wN(72,` key`),bd(),wN(73,`
`),bd(),wN(74,`
`),bd(),wN(75,`
`),$s(76,`df-md-donts`)(77,`ul`),wN(78,`
`),$s(79,`li`),wN(80,`Don't use a popover to `),$s(81,`strong`),wN(82,`explain a visual element or an action`),bd(),wN(83,`. Use a `),$s(84,`a`,0),wN(85,`tooltip`),bd(),wN(86,` instead`),bd(),wN(87,`
`),$s(88,`li`),wN(89,`Don't make `),$s(90,`strong`),wN(91,`popover too big`),bd(),wN(92,` (more than 50% of the screen)`),bd(),wN(93,`
`),$s(94,`li`),wN(95,`Don't `),$s(96,`strong`),wN(97,`trigger popover on mouse hover only`),bd(),wN(98,`. A popover appears on mouse click`),bd(),wN(99,`
`),$s(100,`li`),wN(101,`Avoid `),$s(102,`strong`),wN(103,`mixing too many different popover alignments`),bd()(),wN(104,`
`),$s(105,`li`),wN(106,`Don't use a popover `),$s(107,`strong`),wN(108,`as an `),$s(109,`a`,1),wN(110,`alert`),bd()()(),wN(111,`
`),$s(112,`li`),wN(113,`Don't use popovers `),$s(114,`strong`),wN(115,`bigger than 50% on mobile`),bd(),wN(116,`. If it exceeds max-width: 270px, use a `),$s(117,`a`,2),wN(118,`modal`),bd(),wN(119,` on mobile`),bd(),wN(120,`
`),$s(121,`li`),wN(122,`Don't display `),$s(123,`strong`),wN(124,`popover on mobile`),bd(),wN(125,`. Use `),$s(126,`a`,2),wN(127,`modals`),bd(),wN(128,` instead`),bd(),wN(129,`
`),bd(),wN(130,`
`),bd(),wN(131,`
`),bd(),Nv(132,`df-demo-popover-deprecated-aligned-wrapped`)(133,`df-demo-popover-deprecated-triggers-wrapped`)(134,`df-demo-popover-deprecated-placement-wrapped`)(135,`df-demo-popover-deprecated-container-wrapped`)(136,`df-demo-popover-deprecated-modal-wrapped`)(137,`df-demo-popover-deprecated-sizes-wrapped`))},dependencies:[H,c$1,_,Lt,h,Z,$,J,Q,ee,oe],encapsulation:2})}};export{re as default};