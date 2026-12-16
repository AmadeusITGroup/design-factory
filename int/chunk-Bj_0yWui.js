import{t as i}from"./chunk-Ct3j778U.js";import{n as j,t as L}from"./chunk-D0B-WZGl.js";import{t as r}from"./chunk-BOx_ioIp.js";import"./chunk-BlxqUgW7.js";import{$a as Sv,$r as zn,$s as wN,A as M$1,An as I,Br as ms,Cr as Vn,Ea as Mv,Fn as d,Fr as h,Ho as bd,Ia as Ov,K as rr,Ls as q$,M as U,Ma as Nv,Mn as R,Mr as f,N as g,Nn as _,No as Zv,Ns as p_,Oi as en,On as C,P as u$1,Po as _N,Qa as Sp,Qr as y,Qs as wE,Rn as ne$1,Ro as aE,Sa as LN,Sr as Ut$1,Tr as Yr,Ts as me,Uo as cE,Us as ss,Vi as $s,Vr as nn,Vs as sM,Wa as R$,Xi as EE,Yo as dS,Yr as wn,Ys as uv,Zr as xn,_s as k$,es as fS,fc as r$1,fs as ib,gr as N,hc as u,hr as M,ia as HN,ir as Ct,j as S,ja as Np,k as F,kn as G,ls as h_,ma as JS,ms as it,na as G$,no as TS,ns as gS,pa as JN,pc as s,po as WS,pr as Le,sr as Et$1,ss as hS,st as mt,to as TE,ts as fv,ur as Kn,wr as Wr,xa as L$,xs as lS,yr as Sn,z as Qt}from"./main-MGELUJF5.js";import"./chunk-CFxr_YuU.js";var _t={value:0,tabindex:0,max:5,disabled:!1,readonly:!1,resettable:!1,ariaValueText:(t,m)=>`${t} out of ${m}`,onHover:N,onLeave:N,onValueChange:N,className:``,ariaLabel:`Rating`,ariaLabelledBy:``};var Tt={value:I,tabindex:I,max:{normalizeValue:t=>d(t)?Math.max(0,Math.round(t)):Le},disabled:C,readonly:C,resettable:C,ariaValueText:G,onHover:G,onLeave:G,onValueChange:G,className:_,ariaLabel:_,ariaLabelledBy:_};var yt=ne$1(`rating`,t=>{let[Gt,...Nt]=Sn(_t,t,Tt),Ne=Gt,{value$:m,tabindex$:e,ariaValueText$:o,onHover$:s$1,onLeave$:R$1,onValueChange$:v}=Ne,bt=u(Ne,[`value$`,`tabindex$`,`ariaValueText$`,`onHover$`,`onLeave$`,`onValueChange$`]),[Dt]=Nt,_e=bt,{readonly$:oe}=_e,xe=u(_e,[`readonly$`]),{ariaLabel$:xt,ariaLabelledBy$:Ct,className$:ht,disabled$:O,max$:F,resettable$:Rt}=xe,Ce=f(()=>O()?-1:e()),he=g=>R(g,F(),0),U=wn(m,v,he),P=h(0),W=g=>{y(()=>{P.set(0),U.set(g)})},re=g=>W(g(U())),L=f(()=>!O()&&!oe()),A=f(()=>{let g=P();return L()&&g!==0?g:U()}),Re=f(()=>o()(A(),F())),St=f(()=>{let g=A();return Array.from({length:F()},(b,M)=>Math.round(R(g-M,1,0)*100))}),Se=s(r$1({},xn(r$1({ariaValueText$:Re,interactive$:L,value$:U,readonly$:oe,stars$:St,tabindex$:Ce,visibleValue$:A},xe))),{patch:Dt,directives:{containerDirective:nn(()=>({events:{keydown:g=>{if(L()){let{key:b}=g;switch(b){case`ArrowLeft`:case`ArrowDown`:re(M=>M-1);break;case`ArrowRight`:case`ArrowUp`:re(M=>M+1);break;case`Home`:case`PageDown`:W(0);break;case`End`:case`PageUp`:W(F());break;default:return}g.preventDefault()}},mouseleave:()=>{L()&&Se.api.leave()}},attributes:{role:M(`slider`),class:ht,"aria-valuemin":M(0),tabindex:Ce,"aria-valuemax":F,"aria-valuenow":A,"aria-valuetext":Re,"aria-readonly":f(()=>oe()&&!O()?`true`:void 0),"aria-disabled":f(()=>O()?`true`:void 0),"aria-label":xt,"aria-labelledby":f(()=>Ct()||void 0)}})),starDirective:nn(g=>({events:{mouseenter:()=>{let b=g()+1;L()&&b>0&&b<=F()&&(P.set(b),s$1()(b))},click:()=>{let b=g()+1;L()&&b>0&&b<=F()&&re(M=>M===b&&Rt()?0:b)}}}))},api:{setValue(g){W(g)},hover(g){s$1()(g),L()&&P.set(he(g))},leave(){R$1()(A()),P.set(0)}}});return Se});var wt=(t,m)=>[t,m];function Vt(t,m){if(t&1&&($s(0,`span`,0),wN(1),bd()),t&2){let e=WS();ib(),EE(e.state.value())}}function Et(t,m){if(t&1&&($s(0,`span`,1),Nv(1,`df-icon`,2)(2,`df-icon`,3),bd()),t&2){let e=m.$implicit,o=m.$index,s=WS();Sv(`dfUse`,HN(5,wt,s.directives.starDirective,o)),ib(),Sv(`icon`,s.starIcon),ib(),aE(`width`,e,`%`),Sv(`icon`,s.solidStarIcon)}}var It={ariaLabel:$localize`:@@df.rating.label:Rating`,ariaValueText:(t,m)=>$localize`:@@df.rating.value:${t}:value: out of ${m}:max:`};var V=class t extends U{constructor(){super();this.starIcon=Yr;this.solidStarIcon=ms;this.value=L$(null);this.max=k$(5,{transform:Wr});this.showValue=k$(!1,{transform:G$});this.readonly=k$(!1,{transform:G$});this.disabled=k$(!1,{transform:G$});this.resettable=k$(!1,{transform:G$});this.tabindex=k$(0,{transform:q$});this.ariaLabel=k$(void 0,{alias:`aria-label`});this.ariaLabelledBy=k$(void 0,{alias:`aria-labelledby`});this.ariaValueText=k$();this.touch=R$();this.hover=R$();this.leave=R$();this.ariaLabelledByApplied=me(()=>this.ariaLabelledBy()??this.associatedLabelId()??``);this.widget=zn(yt,{defaultConfig:It,events:{onHover:e=>this.hover.emit(e),onLeave:e=>this.leave.emit(e)}});this.state=this.widget.state;this.directives=this.widget.directives;Et$1(this.directives.containerDirective),ss(()=>{let e=this.value()??0;this.widget.patch({value:e,max:this.max(),readonly:this.readonly(),disabled:this.disabled(),resettable:this.resettable(),tabindex:this.tabindex(),ariaLabel:this.ariaLabel(),ariaLabelledBy:this.ariaLabelledByApplied(),ariaValueText:this.ariaValueText()})}),ss(()=>{this.value.set(this.state.value()||null)})}static{this.ɵfac=function(o){return new(o||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-rating`]],hostAttrs:[1,`df-rating`],hostVars:10,hostBindings:function(o,s){o&1&&Zv(`blur`,function(){return s.touch.emit()}),o&2&&(Mv(`id`,s.id())(`aria-describedby`,s.ariaDescribedByApplied())(`aria-required`,s.requiredApplied()||null)(`aria-invalid`,s.touchedInvalid()?`true`:null),cE(`df-rating-sm`,s.sizeApplied()===`sm`)(`df-rating-lg`,s.sizeApplied()===`lg`)(`df-rating-invalid`,s.touchedInvalid()))},inputs:{value:[1,`value`],max:[1,`max`],showValue:[1,`showValue`],readonly:[1,`readonly`],disabled:[1,`disabled`],resettable:[1,`resettable`],tabindex:[1,`tabindex`],ariaLabel:[1,`aria-label`,`ariaLabel`],ariaLabelledBy:[1,`aria-labelledby`,`ariaLabelledBy`],ariaValueText:[1,`ariaValueText`]},outputs:{value:`valueChange`,touch:`touch`,hover:`hover`,leave:`leave`},features:[LN([{provide:u$1,useExisting:t}]),uv],decls:3,vars:1,consts:[[1,`df-rating-value`],[1,`df-rating-star`,3,`dfUse`],[1,`df-rating-star-icon`,3,`icon`],[1,`df-rating-star-icon-filled`,3,`icon`]],template:function(o,s){o&1&&(lS(0,Vt,2,1,`span`,0),hS(1,Et,3,8,`span`,1,fS)),o&2&&(dS(s.showValue()?0:-1),ib(),gS(s.state.stars()))},dependencies:[Ut$1,Ct],styles:[`.df-rating{display:inline-flex;align-items:center;gap:var(--%NS%df-spacing-2);color:var(--%NS%df-color-neutral-alt-default-foreground);background-color:transparent;border-radius:2px;outline:2px solid transparent;outline-offset:2px;font-size:var(--%NS%df-icons-sizing-default);line-height:1.5;vertical-align:middle;cursor:pointer}.df-rating .df-rating-value{min-inline-size:1em;color:var(--%NS%df-color-neutral-alt-default-foreground);font-size:inherit;font-weight:var(--%NS%df-typo-weight-medium);text-align:center}.df-rating .df-rating-star{position:relative;display:inline-block;inline-size:1em;color:var(--%NS%df-color-primary-alt-default-foreground);font-size:inherit;line-height:1;text-align:center;cursor:inherit}.df-rating .df-rating-star>.df-icon{display:block}.df-rating .df-rating-star .df-rating-star-icon-filled{position:absolute;inset-block:0;inset-inline-start:0;overflow:hidden;white-space:nowrap}.df-rating:not([aria-disabled=true],[aria-readonly=true],.df-rating-invalid):hover .df-rating-star-icon-filled{color:var(--%NS%df-color-primary-alt-hovered-foreground)}.df-rating:not([aria-disabled=true],[aria-readonly=true],.df-rating-invalid):active .df-rating-star-icon-filled{color:var(--%NS%df-color-primary-alt-pressed-foreground)}.df-rating:not([aria-disabled=true],.df-rating-invalid):focus-visible{outline-color:var(--%NS%df-color-primary-alt-default-border)}.df-rating:not([aria-disabled=true],[aria-readonly=true],.df-rating-invalid):hover:focus-visible{outline-color:var(--%NS%df-color-primary-alt-hovered-border)}.df-rating:not([aria-disabled=true],[aria-readonly=true],.df-rating-invalid):active:focus-visible{outline-color:var(--%NS%df-color-primary-alt-pressed-border)}.df-rating[aria-readonly=true]{cursor:default}.df-rating[aria-readonly=true] .df-rating-star{color:var(--%NS%df-color-neutral-alt-default-foreground)}.df-rating.df-rating-sm{font-size:var(--%NS%df-icons-sizing-small)}.df-rating.df-rating-lg{font-size:var(--%NS%df-icons-sizing-large)}.df-rating.df-rating-invalid .df-rating-star{color:var(--%NS%df-color-danger-alt-default-foreground)}.df-rating.df-rating-invalid:not([aria-disabled=true]):focus-visible{outline-color:var(--%NS%df-color-danger-alt-default-border)}.df-rating[aria-disabled=true]{cursor:not-allowed}.df-rating[aria-disabled=true] .df-rating-star,.df-rating[aria-disabled=true] .df-rating-value{color:var(--%NS%df-color-disabled-main-foreground)}
`],encapsulation:2})}};var vt=`rating`;Vn(vt);Kn(vt);var Y=class t{constructor(){this.rating=it(3);this.resettableRating=it(3)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-basic`]],decls:20,vars:6,consts:[[`defaultRating`,``],[`resettable`,``],[1,`d-flex`,`flex-column`,`gap-5`],[1,`mb-2`,3,`for`],[3,`valueChange`,`value`],[1,`mb-0`],[`resettable`,``,3,`valueChange`,`value`]],template:function(e,o){if(e&1){let s=TS();$s(0,`div`,2)(1,`div`)(2,`df-label`,3),wN(3,`Default`),bd(),$s(4,`df-rating`,4,0),wE(`valueChange`,function(v){return Sp(s),_N(o.rating,v)||(o.rating=v),Np(v)}),bd(),$s(6,`p`,5),wN(7,` Value: `),$s(8,`strong`),wN(9),bd()()(),$s(10,`div`)(11,`df-label`,3),wN(12,`Resettable`),bd(),$s(13,`df-rating`,6,1),wE(`valueChange`,function(v){return Sp(s),_N(o.resettableRating,v)||(o.resettableRating=v),Np(v)}),bd(),$s(15,`p`,5),wN(16,` Value: `),$s(17,`strong`),wN(18),bd(),wN(19,`. Select the current value again to clear it. `),bd()()()}if(e&2){let s=JS(5),R=JS(14);ib(2),Sv(`for`,s),ib(2),TE(`value`,o.rating),ib(5),EE(o.rating()),ib(2),Sv(`for`,R),ib(2),TE(`value`,o.resettableRating),ib(5),EE(o.resettableRating()??`null`)}},dependencies:[M$1,V],encapsulation:2})}};function Ft(t,m){t&1&&Nv(0,`df-demo-rating-basic`)}function Lt(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Mt(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var J=class t{constructor(){this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`rating-basic.html`,code:`<div class="d-flex flex-column gap-5">
  <div>
    <df-label class="mb-2" [for]="defaultRating">Default</df-label>
    <df-rating #defaultRating [(value)]="rating" />
    <p class="mb-0">
      Value: <strong>{{ rating() }}</strong>
    </p>
  </div>

  <div>
    <df-label class="mb-2" [for]="resettable">Resettable</df-label>
    <df-rating #resettable [(value)]="resettableRating" resettable />
    <p class="mb-0">
      Value: <strong>{{ resettableRating() ?? 'null' }}</strong>. Select the current value again to clear it.
    </p>
  </div>
</div>
`},{name:`rating-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  selector: 'df-demo-rating-basic',
  templateUrl: './rating-basic.html',
  imports: [DfLabel, DfRating]
})
export class DfDemoRatingBasic {
  readonly rating = signal<number | null>(3);
  readonly resettableRating = signal<number | null>(3);
}
`}];this.mainImport={name:`DfDemoRatingBasic`,path:`rating-basic`,tag:`df-demo-rating-basic`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,o){e&1&&(fv(0,Ft,1,0,`ng-template`,null,0,JN),lS(2,Lt,2,4,`df-portal-common-demo-compact`,1)(3,Mt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[Y,j,L,en],encapsulation:2})}};var Q=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-displayed-value`]],decls:16,vars:8,consts:[[`hiddenValue`,``],[`visibleValue`,``],[`decimalRating`,``],[1,`d-flex`,`flex-column`,`gap-5`],[1,`mb-2`,3,`for`],[3,`max`,`value`],[`showValue`,``,3,`max`,`value`],[`readonly`,``,3,`value`]],template:function(e,o){if(e&1&&($s(0,`div`,3)(1,`div`)(2,`df-label`,4),wN(3,`Hidden (default)`),bd(),Nv(4,`df-rating`,5,0),bd(),$s(6,`div`)(7,`df-label`,4),wN(8,`Visible`),bd(),Nv(9,`df-rating`,6,1),bd(),$s(11,`div`)(12,`df-label`,4),wN(13,`Read-only decimal`),bd(),Nv(14,`df-rating`,7,2),bd()()),e&2){let s=JS(5),R=JS(10),v=JS(15);ib(2),Sv(`for`,s),ib(2),Sv(`max`,7)(`value`,3),ib(3),Sv(`for`,R),ib(2),Sv(`max`,7)(`value`,3),ib(3),Sv(`for`,v),ib(2),Sv(`value`,2.5)}},dependencies:[M$1,V],encapsulation:2})}};function zt(t,m){t&1&&Nv(0,`df-demo-rating-displayed-value`)}function Pt(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function At(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var X=class t{constructor(){this.title=k$(`Displayed Value`);this.layout=k$(`default`);this.files=[{name:`rating-displayed-value.html`,code:`<div class="d-flex flex-column gap-5">
  <div>
    <df-label class="mb-2" [for]="hiddenValue">Hidden (default)</df-label>
    <df-rating #hiddenValue [max]="7" [value]="3" />
  </div>

  <div>
    <df-label class="mb-2" [for]="visibleValue">Visible</df-label>
    <df-rating #visibleValue [max]="7" [value]="3" showValue />
  </div>

  <div>
    <df-label class="mb-2" [for]="decimalRating">Read-only decimal</df-label>
    <df-rating #decimalRating readonly [value]="2.5" />
  </div>
</div>
`},{name:`rating-displayed-value.ts`,code:`import { Component } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  selector: 'df-demo-rating-displayed-value',
  templateUrl: './rating-displayed-value.html',
  imports: [DfLabel, DfRating]
})
export class DfDemoRatingDisplayedValue {}
`}];this.mainImport={name:`DfDemoRatingDisplayedValue`,path:`rating-displayed-value`,tag:`df-demo-rating-displayed-value`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-displayed-value-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,o){e&1&&(fv(0,zt,1,0,`ng-template`,null,0,JN),lS(2,Pt,2,4,`df-portal-common-demo-compact`,1)(3,At,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[Q,j,L,en],encapsulation:2})}};var Z=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-sizes`]],decls:16,vars:6,consts:[[`smallRating`,``],[`mediumRating`,``],[`largeRating`,``],[1,`d-flex`,`flex-column`,`gap-5`],[1,`mb-2`,3,`for`],[`showValue`,``,`size`,`sm`,3,`value`],[`showValue`,``,`size`,`md`,3,`value`],[`showValue`,``,`size`,`lg`,3,`value`]],template:function(e,o){if(e&1&&($s(0,`div`,3)(1,`div`)(2,`df-label`,4),wN(3,`Small`),bd(),Nv(4,`df-rating`,5,0),bd(),$s(6,`div`)(7,`df-label`,4),wN(8,`Medium (default)`),bd(),Nv(9,`df-rating`,6,1),bd(),$s(11,`div`)(12,`df-label`,4),wN(13,`Large`),bd(),Nv(14,`df-rating`,7,2),bd()()),e&2){let s=JS(5),R=JS(10),v=JS(15);ib(2),Sv(`for`,s),ib(2),Sv(`value`,3),ib(3),Sv(`for`,R),ib(2),Sv(`value`,3),ib(3),Sv(`for`,v),ib(2),Sv(`value`,3)}},dependencies:[M$1,V],encapsulation:2})}};function Bt(t,m){t&1&&Nv(0,`df-demo-rating-sizes`)}function $t(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function kt(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var ee=class t{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`rating-sizes.html`,code:`<div class="d-flex flex-column gap-5">
  <div>
    <df-label class="mb-2" [for]="smallRating">Small</df-label>
    <df-rating #smallRating showValue size="sm" [value]="3" />
  </div>

  <div>
    <df-label class="mb-2" [for]="mediumRating">Medium (default)</df-label>
    <df-rating #mediumRating showValue size="md" [value]="3" />
  </div>

  <div>
    <df-label class="mb-2" [for]="largeRating">Large</df-label>
    <df-rating #largeRating showValue size="lg" [value]="3" />
  </div>
</div>
`},{name:`rating-sizes.ts`,code:`import { Component } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  selector: 'df-demo-rating-sizes',
  templateUrl: './rating-sizes.html',
  imports: [DfLabel, DfRating]
})
export class DfDemoRatingSizes {}
`}];this.mainImport={name:`DfDemoRatingSizes`,path:`rating-sizes`,tag:`df-demo-rating-sizes`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,o){e&1&&(fv(0,Bt,1,0,`ng-template`,null,0,JN),lS(2,$t,2,4,`df-portal-common-demo-compact`,1)(3,kt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[Z,j,L,en],encapsulation:2})}};var te=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-compact`]],decls:3,vars:0,consts:[[`role`,`img`,`aria-label`,`Rating: 4.3 out of 5`,1,`rating-summary`],[1,`fa-solid`,`fa-star`]],template:function(e,o){e&1&&($s(0,`span`,0),Nv(1,`df-icon`,1),wN(2,` 4.3 `),bd())},dependencies:[Ut$1],styles:[`.rating-summary[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:var(--%NS%df-spacing-2);color:var(--%NS%df-color-neutral-alt-default-foreground);font-size:var(--%NS%df-typo-sizing-default);font-weight:var(--%NS%df-typo-weight-medium);line-height:1.5}.rating-summary[_ngcontent-%COMP%]   df-icon[_ngcontent-%COMP%]{line-height:1}`]})}};function Ot(t,m){t&1&&Nv(0,`df-demo-rating-compact`)}function Ut(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Wt(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var ne=class t{constructor(){this.title=k$(`Compact View`);this.layout=k$(`default`);this.files=[{name:`rating-compact.ts`,code:`import { Component } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'df-demo-rating-compact',
  imports: [DfIcon],
  styles: \`
    .rating-summary {
      display: inline-flex;
      align-items: center;
      gap: var(--df-spacing-2);
      color: var(--df-color-neutral-alt-default-foreground);
      font-size: var(--df-typo-sizing-default);
      font-weight: var(--df-typo-weight-medium);
      line-height: 1.5;

      df-icon {
        line-height: 1;
      }
    }
  \`,
  template: \`
    <span class="rating-summary" role="img" aria-label="Rating: 4.3 out of 5">
      <df-icon class="fa-solid fa-star" />
      4.3
    </span>
  \`
})
export class DfDemoRatingCompact {}
`}];this.mainImport={name:`DfDemoRatingCompact`,path:`rating-compact`,tag:`df-demo-rating-compact`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-compact-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,o){e&1&&(fv(0,Ot,1,0,`ng-template`,null,0,JN),lS(2,Ut,2,4,`df-portal-common-demo-compact`,1)(3,Wt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[te,j,L,en],encapsulation:2})}};var ae=class t{constructor(){this.model=it({rating:null});this.ratingForm=mt(this.model,m=>{Qt(m.rating)})}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-signal-forms`]],decls:12,vars:2,consts:[[`resettable`,``,`showValue`,``,3,`formField`],[`on`,`required`],[1,`mb-0`,`mt-3`]],template:function(e,o){e&1&&($s(0,`df-form-field`)(1,`df-label`),wN(2,`Product rating`),bd(),$s(3,`df-rating`,0),p_(),bd(),$s(4,`df-hint`),wN(5,`Select between one and five stars.`),bd(),$s(6,`df-error`,1),wN(7,`A rating is required.`),bd()(),$s(8,`p`,2),wN(9,` Form value: `),$s(10,`strong`),wN(11),bd()()),e&2&&(ib(3),Sv(`formField`,o.ratingForm.rating),h_(),ib(8),EE(o.ratingForm.rating().value()??`null`))},dependencies:[F,g,S,M$1,V,rr],encapsulation:2})}};function jt(t,m){t&1&&Nv(0,`df-demo-rating-signal-forms`)}function Ht(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function qt(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var ie=class t{constructor(){this.title=k$(`Forms Integration`);this.layout=k$(`default`);this.files=[{name:`rating-signal-forms.html`,code:`<df-form-field>
  <df-label>Product rating</df-label>
  <df-rating resettable showValue [formField]="ratingForm.rating" />
  <df-hint>Select between one and five stars.</df-hint>
  <df-error on="required">A rating is required.</df-error>
</df-form-field>

<p class="mb-0 mt-3">
  Form value: <strong>{{ ratingForm.rating().value() ?? 'null' }}</strong>
</p>
`},{name:`rating-signal-forms.ts`,code:`import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  selector: 'df-demo-rating-signal-forms',
  templateUrl: './rating-signal-forms.html',
  imports: [DfError, DfFormField, DfHint, DfLabel, DfRating, FormField]
})
export class DfDemoRatingSignalForms {
  private readonly model = signal<{ rating: number | null }>({ rating: null });

  readonly ratingForm = form(this.model, (path) => {
    required(path.rating);
  });
}
`}];this.mainImport={name:`DfDemoRatingSignalForms`,path:`rating-signal-forms`,tag:`df-demo-rating-signal-forms`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-signal-forms-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,o){e&1&&(fv(0,jt,1,0,`ng-template`,null,0,JN),lS(2,Ht,2,4,`df-portal-common-demo-compact`,1)(3,qt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[ae,j,L,en],encapsulation:2})}};var De=class t{constructor(){this.f1=`Basic Usage`;this.f2=`Display Options`;this.f3=`Compact View`;this.f4=`Forms Integration`;this.f5=`compact`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-rating-developer`]],decls:90,vars:9,consts:[[3,`title`],[1,`mb-5`],[3,`layout`],[1,`mt-8`,`mb-6`]],template:function(e,o){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use two-way `),$s(3,`code`),wN(4,`[(value)]`),bd(),wN(5,` binding when the application owns the selected rating. The default maximum is five stars.`),bd(),$s(6,`div`,1),wN(7,`Add `),$s(8,`code`),wN(9,`resettable`),bd(),wN(10,` when selecting the current value again should clear the rating. A cleared rating emits `),$s(11,`code`),wN(12,`null`),bd(),wN(13,`, which
also represents an empty value in forms.`),bd(),Nv(14,`df-demo-rating-basic-wrapped`,2)(15,`df-portal-common-title`,0),$s(16,`div`,1),wN(17,`The star icons are fixed and cannot be replaced or customized with a template.`),bd(),$s(18,`div`,1),wN(19,`Fractional values partially fill the next star by the corresponding percentage. User interactions still select whole
stars.`),bd(),$s(20,`div`,1),wN(21,`You can configure:`),bd(),$s(22,`ul`),wN(23,`
`),$s(24,`li`)(25,`code`),wN(26,`showValue`),bd(),wN(27,` — Displays the committed numeric value before the stars.`),bd(),wN(28,`
`),$s(29,`li`)(30,`code`),wN(31,`max`),bd(),wN(32,` — Controls the number of stars.`),bd(),wN(33,`
`),$s(34,`li`)(35,`code`),wN(36,`size`),bd(),wN(37,` — Sets the control size to `),$s(38,`code`),wN(39,`sm`),bd(),wN(40,`, `),$s(41,`code`),wN(42,`md`),bd(),wN(43,` or `),$s(44,`code`),wN(45,`lg`),bd(),wN(46,`.`),bd(),wN(47,`
`),bd(),wN(48,`
`),$s(49,`h3`,3),wN(50,`Displayed Value`),bd(),$s(51,`div`,1),wN(52,`The numeric value is hidden by default. Add `),$s(53,`code`),wN(54,`showValue`),bd(),wN(55,` to display the committed value before the stars. The displayed
value does not change while the user previews another value by hovering.`),bd(),$s(56,`div`,1),wN(57,`Use a read-only rating to display calculated fractional values. The fractional star is filled according to its
percentage.`),bd(),Nv(58,`df-demo-rating-displayed-value-wrapped`,2),$s(59,`h3`,3),wN(60,`Sizes`),bd(),Nv(61,`df-demo-rating-sizes-wrapped`,2)(62,`df-portal-common-title`,0),$s(63,`div`,1),wN(64,`The rating component always renders the full set of stars. If you need to display a compact, read-only rating summary,
compose the numeric value with a decorative star icon using DF label typography. This is a presentational pattern and
should not use `),$s(65,`code`),wN(66,`<df-rating>`),bd(),wN(67,`. Provide the complete rating through an accessible label.`),bd(),Nv(68,`df-demo-rating-compact-wrapped`,2)(69,`df-portal-common-title`,0),$s(70,`div`,1)(71,`code`),wN(72,`<df-rating>`),bd(),wN(73,` implements the Signal Forms `),$s(74,`code`),wN(75,`FormValueControl<number | null>`),bd(),wN(76,` contract. Bind a field with `),$s(77,`code`),wN(78,`[formField]`),bd(),wN(79,`
to synchronize its value, disabled state and touched state. Use `),$s(80,`code`),wN(81,`null`),bd(),wN(82,` as the empty form value.`),bd(),Nv(83,`df-demo-rating-signal-forms-wrapped`,2),wN(84,`
`),$s(85,`df-md-caption`),wN(86,`NB: errors show on `),$s(87,`code`),wN(88,`touched`),bd(),wN(89,` state by default`),bd()),e&2&&(Sv(`title`,o.f1),ib(14),Sv(`layout`,o.f5),ib(),Sv(`title`,o.f2),ib(43),Sv(`layout`,o.f5),ib(3),Sv(`layout`,o.f5),ib(),Sv(`title`,o.f3),ib(6),Sv(`layout`,o.f5),ib(),Sv(`title`,o.f4),ib(14),Sv(`layout`,o.f5))},dependencies:[r,J,X,ee,ne,ie,i],encapsulation:2})}};export{De as default};