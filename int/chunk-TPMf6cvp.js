import{t as oe$1}from"./chunk-CmafDWqU.js";import{n as j,t as L}from"./chunk-CSVoILkt.js";import{r as h,t as _}from"./chunk-HJRH4Z-D.js";import{t as c}from"./chunk-XL75pSTd.js";import"./chunk-BBv2B9Y_.js";import"./chunk-sVKikDLD.js";import{Ai as en,Ao as ZS,Bi as $$,Bo as aE,Cs as lS,Ct as ar,Fo as Zv,Fs as p_,Ha as Pv,Io as _N,Ki as AT,La as Od,Na as Np,Ns as pN,Oa as Mv,Pa as Nv,Ps as pS,Qi as EE,Ra as Ov,Ro as _o,So as YS,Ui as $s,Us as sM,Wo as bd,Zn as M$1,Zo as dS,bs as ko,bt as Vn,dc as zN,ds as h_,ec as wE,eo as Sp,fa as IE,ga as JS,gs as it$1,gt as Jn,ha as JN,ho as WS,io as TS,is as gS,ki as dn,ko as ZN,ls as hS,ms as ib,mt as Ce,n as Te,pi as Lt,ra as Fi,ro as TE,rs as fv,ss as gt$1,tc as wN,to as Sv,ua as I,vn as p,vo as Xv,wa as LN,wt as b,xt as X$1,ys as k$}from"./main-5OHVDNL4.js";import{D as ys}from"./chunk-CFAOHDf-.js";var Ue=(()=>{class t{constructor(){this.max=10,this.readonly=!1,this.resettable=!1,this.tabindex=0}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=ko({token:t,factory:t.ɵfac})}}return t})();var M=(()=>{class t{constructor(){this.contexts=[],this._config=I(Ue),this._changeDetectorRef=I($$),this.disabled=!1,this.max=this._config.max,this.readonly=this._config.readonly,this.resettable=this._config.resettable,this.tabindex=this._config.tabindex,this.hover=new gt$1,this.leave=new gt$1,this.rateChange=new gt$1(!0),this.onChange=e=>{},this.onTouched=()=>{}}ariaValueText(e,n){return`${e} out of ${n}`}isInteractive(){return!this.readonly&&!this.disabled}enter(e){this.isInteractive()&&this._updateState(e),this.hover.emit(e)}handleBlur(){this.onTouched()}handleClick(e){this.isInteractive()&&this.update(this.resettable&&this.rate===e?0:e)}handleKeyDown(e){switch(e.key){case`ArrowDown`:case`ArrowLeft`:this.update(this.rate-1);break;case`ArrowUp`:case`ArrowRight`:this.update(this.rate+1);break;case`Home`:this.update(0);break;case`End`:this.update(this.max);break;default:return}e.preventDefault()}ngOnChanges(e){e.rate&&this.update(this.rate),e.max&&this._updateMax()}ngOnInit(){this._setupContexts(),this._updateState(this.rate)}registerOnChange(e){this.onChange=e}registerOnTouched(e){this.onTouched=e}reset(){this.leave.emit(this.nextRate),this._updateState(this.rate)}setDisabledState(e){this.disabled=e}update(e,n=!0){let v=ys(e,this.max,0);this.isInteractive()&&this.rate!==v&&(this.rate=v,this.rateChange.emit(this.rate)),n&&(this.onChange(this.rate),this.onTouched()),this._updateState(this.rate)}writeValue(e){this.update(e,!1),this._changeDetectorRef.markForCheck()}_updateState(e){this.nextRate=e,this.contexts.forEach((n,v)=>n.fill=Math.round(ys(e-v,1,0)*100))}_updateMax(){this.max>0&&(this._setupContexts(),this.update(this.rate))}_setupContexts(){this.contexts=Array.from({length:this.max},(e,n)=>({fill:0,index:n}))}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=(function(){function e(s,F){if(s&1&&wN(0),s&2){let u=F.fill;EE(u===100?`★`:`☆`)}}function n(s,F){}function v(s,F){if(s&1){let u=TS();$s(0,`span`,1),wN(1),bd(),$s(2,`span`,2),Zv(`mouseenter`,function(){let $=Sp(u).$index,le=WS();return Np(le.enter($+1))})(`click`,function(){let $=Sp(u).$index,le=WS();return Np(le.handleClick($+1))}),fv(3,n,0,0,`ng-template`,3),bd()}if(s&2){let u=F.$index,B=WS(),$=JS(1);ib(),Od(`(`,u<B.nextRate?`*`:` `,`)`),ib(),aE(`cursor`,B.isInteractive()?`pointer`:`default`),ib(),Sv(`ngTemplateOutlet`,B.starTemplate||B.starTemplateFromContent||$)(`ngTemplateOutletContext`,B.contexts[u])}}return sM({type:t,selectors:[[`ngb-rating`]],contentQueries:function(F,u,B){if(F&1&&Xv(B,_o,5),F&2){let $;YS($=ZS())&&(u.starTemplateFromContent=$.first)}},hostAttrs:[`role`,`slider`,`aria-valuemin`,`0`,1,`d-inline-flex`],hostVars:6,hostBindings:function(F,u){F&1&&Zv(`blur`,function(){return u.handleBlur()})(`keydown`,function($){return u.handleKeyDown($)})(`mouseleave`,function(){return u.reset()}),F&2&&(Pv(`tabIndex`,u.disabled?-1:u.tabindex),Mv(`aria-valuemax`,u.max)(`aria-valuenow`,u.nextRate)(`aria-valuetext`,u.ariaValueText(u.nextRate,u.max))(`aria-readonly`,u.readonly&&!u.disabled?!0:null)(`aria-disabled`,u.disabled?!0:null))},inputs:{disabled:`disabled`,max:`max`,rate:`rate`,readonly:`readonly`,resettable:`resettable`,starTemplate:`starTemplate`,tabindex:`tabindex`,ariaValueText:`ariaValueText`},outputs:{hover:`hover`,leave:`leave`,rateChange:`rateChange`},features:[LN([{provide:b,useExisting:Fi(()=>t),multi:!0}]),AT],decls:4,vars:0,consts:[[`t`,``],[1,`visually-hidden`],[3,`mouseenter`,`click`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(F,u){F&1&&(fv(0,e,1,1,`ng-template`,null,0,JN),hS(2,v,4,5,null,null,pS)),F&2&&(ib(2),gS(u.contexts))},dependencies:[en],encapsulation:2})})()}}return t})();function He(t,o){if(t&1&&($s(0,`span`,3),Nv(1,`span`,4),bd()),t&2){let e=o.fill;ib(),aE(`width`,e,`%`)}}var q=class t{constructor(){this.currentRate=it$1(4)}ariaText(o,e){return`Rating: ${o} out of ${e} stars`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-basic`]],decls:6,vars:7,consts:[[1,`d-flex`,`align-items-center`],[1,`h3`,`mb-0`,`rating-label`],[`aria-label`,`basic rating`,1,`my-0`,3,`rateChange`,`rate`,`max`,`ariaValueText`],[1,`df-rating-decimal`,`fa-light`,`fa-star`],[1,`df-rating-decimal-half`,`fa-solid`,`fa-star`]],template:function(e,n){e&1&&($s(0,`div`,0)(1,`span`,1),wN(2),zN(3,`number`),bd(),$s(4,`ngb-rating`,2),wE(`rateChange`,function(s){return _N(n.currentRate,s)||(n.currentRate=s),s}),fv(5,He,2,2,`ng-template`),bd()()),e&2&&(ib(2),EE(ZN(3,4,n.currentRate(),`1.1`)),ib(2),TE(`rate`,n.currentRate),Sv(`max`,5)(`ariaValueText`,n.ariaText))},dependencies:[M,dn],styles:[`.rating-label[_ngcontent-%COMP%]{min-width:1.875rem}`]})}};function qe(t,o){t&1&&Nv(0,`df-demo-rating-deprecated-basic`)}function Qe(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function Ke(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var Q=class t{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`rating-basic.html`,code:`<div class="d-flex align-items-center">
  <span class="h3 mb-0 rating-label">{{ currentRate() | number: '1.1' }}</span>
  <ngb-rating [(rate)]="currentRate" [max]="5" class="my-0" aria-label="basic rating" [ariaValueText]="ariaText">
    <ng-template let-fill="fill">
      <span class="df-rating-decimal fa-light fa-star">
        <span class="df-rating-decimal-half fa-solid fa-star" [style.width.%]="fill"></span>
      </span>
    </ng-template>
  </ngb-rating>
</div>
`},{name:`rating-basic.ts`,code:`import { DecimalPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  selector: 'df-demo-rating-deprecated-basic',
  templateUrl: './rating-basic.html',
  imports: [NgbRating, DecimalPipe],
  styles: \`
    .rating-label {
      min-width: 1.875rem;
    }
  \`
})
export class NgbdRatingBasic {
  readonly currentRate = signal(4.0);

  ariaText(current: number, max: number): string {
    return \`Rating: \${current} out of \${max} stars\`;
  }
}
`}];this.mainImport={name:`NgbdRatingBasic`,path:`rating-basic`,tag:`df-demo-rating-deprecated-basic`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,qe,1,0,`ng-template`,null,0,JN),lS(2,Qe,2,4,`df-portal-common-demo-compact`,1)(3,Ke,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[q,j,L,en],encapsulation:2})}};function Ge(t,o){if(t&1&&($s(0,`span`,3),Nv(1,`span`,4),bd()),t&2){let e=o.fill;ib(),aE(`width`,e,`%`)}}var K=class t{constructor(){this.currentRate=2;this.max=5}ariaText(o,e){return`Rating: ${o} out of ${e} star`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-tiny`]],decls:5,vars:6,consts:[[1,`d-flex`,`align-items-center`],[`aria-label`,`tiny rating`,1,`my-0`,3,`ariaValueText`,`max`,`rate`,`readonly`],[1,`h3`,`mb-0`],[1,`df-rating-decimal`,`df-rating-tiny`,`fa-light`,`fa-star`],[1,`df-rating-decimal-half`,`fa-solid`,`fa-star`]],template:function(e,n){e&1&&($s(0,`div`,0)(1,`ngb-rating`,1),fv(2,Ge,2,2,`ng-template`),bd(),$s(3,`span`,2),wN(4),bd()()),e&2&&(ib(),Sv(`ariaValueText`,n.ariaText)(`max`,1)(`rate`,n.currentRate/n.max)(`readonly`,!0),ib(3),IE(``,n.currentRate,`/`,n.max))},dependencies:[M],encapsulation:2})}};function Je(t,o){t&1&&Nv(0,`df-demo-rating-deprecated-tiny`)}function Xe(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function Ye(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var G=class t{constructor(){this.title=k$(`Tiny Display (Readonly)`);this.layout=k$(`default`);this.files=[{name:`rating-tiny.html`,code:`<div class="d-flex align-items-center">
  <ngb-rating
    [ariaValueText]="ariaText"
    [max]="1"
    [rate]="currentRate / max"
    [readonly]="true"
    aria-label="tiny rating"
    class="my-0"
  >
    <ng-template let-fill="fill">
      <span class="df-rating-decimal df-rating-tiny fa-light fa-star">
        <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
      </span>
    </ng-template>
  </ngb-rating>
  <span class="h3 mb-0">{{ currentRate }}/{{ max }}</span>
</div>
`},{name:`rating-tiny.ts`,code:`import { Component } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  selector: 'df-demo-rating-deprecated-tiny',
  templateUrl: './rating-tiny.html',
  imports: [NgbRating]
})
export class NgbdRatingTiny {
  readonly currentRate = 2.0;
  readonly max = 5;

  ariaText(current: number, max: number): string {
    return \`Rating: \${current} out of \${max} star\`;
  }
}
`}];this.mainImport={name:`NgbdRatingTiny`,path:`rating-tiny`,tag:`df-demo-rating-deprecated-tiny`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-tiny-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,Je,1,0,`ng-template`,null,0,JN),lS(2,Xe,2,4,`df-portal-common-demo-compact`,1)(3,Ye,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[K,j,L,en],encapsulation:2})}};function Ze(t,o){if(t&1&&($s(0,`span`,6),Nv(1,`span`,7),bd()),t&2){let e=o.fill;ib(),aE(`width`,e,`%`)}}function et(t,o){if(t&1&&($s(0,`span`,6),Nv(1,`span`,7),bd()),t&2){let e=o.fill;ib(),aE(`width`,e,`%`)}}function tt(t,o){if(t&1&&($s(0,`span`,6),Nv(1,`span`,7),bd()),t&2){let e=o.fill;ib(),aE(`width`,e,`%`)}}var J=class t{constructor(){this.currentRating=it$1(2);this.readonlyRating=2;this.hovered=it$1(0)}ariaText(o,e){return`Rating: ${o} out of ${e} stars`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-events`]],decls:29,vars:26,consts:[[1,`d-flex`,`align-items-center`,`mb-3`],[1,`h3`,`mb-0`,`rating-label`],[`aria-label`,`rating with binding`,1,`my-0`,3,`hover`,`leave`,`rateChange`,`rate`,`ariaValueText`,`max`],[`aria-label`,`readonly rating`,1,`my-0`,3,`ariaValueText`,`max`,`rate`,`readonly`],[1,`d-flex`,`align-items-center`],[`aria-label`,`readonly rating`,1,`my-0`,3,`ariaValueText`,`max`,`rate`,`disabled`],[1,`df-rating-decimal`,`fa-light`,`fa-star`],[1,`df-rating-decimal-half`,`fa-solid`,`fa-star`]],template:function(e,n){e&1&&($s(0,`div`,0)(1,`span`,1),wN(2),zN(3,`number`),bd(),$s(4,`ngb-rating`,2),Zv(`hover`,function(s){return n.hovered.set(s)})(`leave`,function(){return n.hovered.set(0)}),wE(`rateChange`,function(s){return _N(n.currentRating,s)||(n.currentRating=s),s}),fv(5,Ze,2,2,`ng-template`),bd(),wN(6,` (enabled)
`),bd(),$s(7,`pre`),wN(8,`  Current Rating: `),$s(9,`strong`),wN(10),bd(),wN(11,`
  Hovered: `),$s(12,`strong`),wN(13),bd(),wN(14,`
`),bd(),$s(15,`div`,0)(16,`span`,1),wN(17),zN(18,`number`),bd(),$s(19,`ngb-rating`,3),fv(20,et,2,2,`ng-template`),bd(),wN(21,` (readonly)
`),bd(),$s(22,`div`,4)(23,`span`,1),wN(24),zN(25,`number`),bd(),$s(26,`ngb-rating`,5),fv(27,tt,2,2,`ng-template`),bd(),wN(28,` (disabled)
`),bd()),e&2&&(ib(2),EE(ZN(3,17,n.currentRating(),`1.1`)),ib(2),TE(`rate`,n.currentRating),Sv(`ariaValueText`,n.ariaText)(`max`,5),ib(6),EE(n.currentRating()),ib(3),EE(n.hovered()),ib(4),EE(ZN(18,20,n.readonlyRating,`1.1`)),ib(2),Sv(`ariaValueText`,n.ariaText)(`max`,5)(`rate`,n.readonlyRating)(`readonly`,!0),Mv(`tabindex`,-1),ib(5),EE(ZN(25,23,n.readonlyRating,`1.1`)),ib(2),Sv(`ariaValueText`,n.ariaText)(`max`,5)(`rate`,n.readonlyRating)(`disabled`,!0))},dependencies:[M,dn],styles:[`.rating-label[_ngcontent-%COMP%]{min-width:1.875rem}`]})}};function nt(t,o){t&1&&Nv(0,`df-demo-rating-deprecated-events`)}function at(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function it(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var X=class t{constructor(){this.title=k$(`States`);this.layout=k$(`default`);this.files=[{name:`rating-events.html`,code:`<div class="d-flex align-items-center mb-3">
  <span class="h3 mb-0 rating-label">{{ currentRating() | number: '1.1' }}</span>
  <ngb-rating
    (hover)="hovered.set($event)"
    (leave)="hovered.set(0)"
    [(rate)]="currentRating"
    [ariaValueText]="ariaText"
    [max]="5"
    aria-label="rating with binding"
    class="my-0"
  >
    <ng-template let-fill="fill">
      <span class="df-rating-decimal fa-light fa-star">
        <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
      </span>
    </ng-template>
  </ngb-rating>
  (enabled)
</div>
<pre>
  Current Rating: <strong>{{currentRating()}}</strong>
  Hovered: <strong>{{hovered()}}</strong>
</pre>
<div class="d-flex align-items-center mb-3">
  <span class="h3 mb-0 rating-label">{{ readonlyRating | number: '1.1' }}</span>
  <ngb-rating
    [ariaValueText]="ariaText"
    [attr.tabindex]="-1"
    [max]="5"
    [rate]="readonlyRating"
    [readonly]="true"
    aria-label="readonly rating"
    class="my-0"
  >
    <ng-template let-fill="fill">
      <span class="df-rating-decimal fa-light fa-star">
        <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
      </span>
    </ng-template>
  </ngb-rating>
  (readonly)
</div>

<div class="d-flex align-items-center">
  <span class="h3 mb-0 rating-label">{{ readonlyRating | number: '1.1' }}</span>
  <ngb-rating
    [ariaValueText]="ariaText"
    [max]="5"
    [rate]="readonlyRating"
    [disabled]="true"
    aria-label="readonly rating"
    class="my-0"
  >
    <ng-template let-fill="fill">
      <span class="df-rating-decimal fa-light fa-star">
        <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
      </span>
    </ng-template>
  </ngb-rating>
  (disabled)
</div>
`},{name:`rating-events.ts`,code:`import { Component, signal } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'df-demo-rating-deprecated-events',
  templateUrl: './rating-events.html',
  imports: [NgbRating, DecimalPipe],
  styles: \`
    .rating-label {
      min-width: 1.875rem;
    }
  \`
})
export class NgbdRatingEvents {
  readonly currentRating = signal(2);
  readonly readonlyRating = 2;
  readonly hovered = signal(0);

  ariaText(current: number, max: number): string {
    return \`Rating: \${current} out of \${max} stars\`;
  }
}
`}];this.mainImport={name:`NgbdRatingEvents`,path:`rating-events`,tag:`df-demo-rating-deprecated-events`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-events-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,nt,1,0,`ng-template`,null,0,JN),lS(2,at,2,4,`df-portal-common-demo-compact`,1)(3,it,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[J,j,L,en],encapsulation:2})}};function rt(t,o){if(t&1&&($s(0,`span`,3),Nv(1,`span`,4),bd()),t&2){let e=o.fill;ib(),aE(`width`,e,`%`)}}var Y=class t{constructor(){this.currentRate=it$1(3)}ariaText(o,e){return`Rating: ${o} out of ${e} hearts`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-template`]],decls:15,vars:7,consts:[[1,`d-flex`,`align-items-center`],[1,`h3`,`mb-0`,`rating-label`],[`aria-label`,`rating with custom template`,1,`my-0`,3,`rateChange`,`rate`,`ariaValueText`,`max`],[1,`df-rating-decimal`,`fa-light`,`fa-heart`],[1,`df-rating-decimal-half`,`fa-solid`,`fa-heart`]],template:function(e,n){e&1&&($s(0,`p`),wN(1,`Custom rating template provided as child element`),bd(),$s(2,`div`,0)(3,`span`,1),wN(4),zN(5,`number`),bd(),$s(6,`ngb-rating`,2),wE(`rateChange`,function(s){return _N(n.currentRate,s)||(n.currentRate=s),s}),fv(7,rt,2,2,`ng-template`),bd()(),$s(8,`div`),wN(9,`In the customisation above the filled character `),$s(10,`em`),wN(11,`shall overlap`),bd(),wN(12,` the empty one.`),bd(),$s(13,`div`),wN(14,`This depends on how the operating system renders the font.`),bd()),e&2&&(ib(4),EE(ZN(5,4,n.currentRate(),`1.1`)),ib(2),TE(`rate`,n.currentRate),Sv(`ariaValueText`,n.ariaText)(`max`,5))},dependencies:[M,dn],styles:[`ngb-rating[_ngcontent-%COMP%]{--%NS%df-box-shadow-color: var(--%NS%df-color-chromatic2-alt-default-border);color:var(--%NS%df-color-chromatic2-alt-default-foreground);background-color:var(--%NS%df-color-chromatic2-alt-default-background)}ngb-rating[_ngcontent-%COMP%]:not([aria-disabled=true]):not([aria-readonly=true]):hover{color:var(--%NS%df-color-chromatic2-alt-hovered-foreground);--%NS%df-box-shadow-color: var(--%NS%df-color-chromatic2-alt-hovered-border)}ngb-rating[_ngcontent-%COMP%]:not([aria-disabled=true]):not([aria-readonly=true]):active{color:var(--%NS%df-color-chromatic2-alt-pressed-foreground);--%NS%df-box-shadow-color: var(--%NS%df-color-chromatic2-alt-pressed-border)}.rating-label[_ngcontent-%COMP%]{min-width:1.875rem}`]})}};function ot(t,o){t&1&&Nv(0,`df-demo-rating-deprecated-template`)}function mt(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function lt(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var Z=class t{constructor(){this.title=k$(`Custom style`);this.layout=k$(`default`);this.files=[{name:`rating-template.html`,code:`<p>Custom rating template provided as child element</p>

<div class="d-flex align-items-center">
  <span class="h3 mb-0 rating-label">{{ currentRate() | number: '1.1' }}</span>
  <ngb-rating
    [(rate)]="currentRate"
    [ariaValueText]="ariaText"
    [max]="5"
    aria-label="rating with custom template"
    class="my-0"
  >
    <ng-template let-fill="fill">
      <span class="df-rating-decimal fa-light fa-heart">
        <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-heart"></span>
      </span>
    </ng-template>
  </ngb-rating>
</div>

<div>In the customisation above the filled character <em>shall overlap</em> the empty one.</div>
<div>This depends on how the operating system renders the font.</div>
`},{name:`rating-template.ts`,code:`import { Component, signal } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'df-demo-rating-deprecated-template',
  templateUrl: './rating-template.html',
  styles: [
    \`
      ngb-rating {
        --df-box-shadow-color: var(--df-color-chromatic2-alt-default-border);

        color: var(--df-color-chromatic2-alt-default-foreground);
        background-color: var(--df-color-chromatic2-alt-default-background);

        &:not([aria-disabled='true']):not([aria-readonly='true']):hover {
          color: var(--df-color-chromatic2-alt-hovered-foreground);
          --df-box-shadow-color: var(--df-color-chromatic2-alt-hovered-border);
        }

        &:not([aria-disabled='true']):not([aria-readonly='true']):active {
          color: var(--df-color-chromatic2-alt-pressed-foreground);
          --df-box-shadow-color: var(--df-color-chromatic2-alt-pressed-border);
        }
      }
      .rating-label {
        min-width: 1.875rem;
      }
    \`
  ],
  imports: [NgbRating, DecimalPipe]
})
export class DfRatingTemplate {
  readonly currentRate = signal(3);

  ariaText(current: number, max: number): string {
    return \`Rating: \${current} out of \${max} hearts\`;
  }
}
`}];this.mainImport={name:`DfRatingTemplate`,path:`rating-template`,tag:`df-demo-rating-deprecated-template`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-template-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,ot,1,0,`ng-template`,null,0,JN),lS(2,mt,2,4,`df-portal-common-demo-compact`,1)(3,lt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[Y,j,L,en],encapsulation:2})}};function st(t,o){if(t&1&&($s(0,`span`,3),Nv(1,`span`,4),bd()),t&2){let e=o.fill;ib(),aE(`width`,e,`%`)}}var ee=class t{constructor(){this.currentRate=it$1(3.65)}ariaText(o,e){return`Rating: ${o} out of ${e} stars`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-decimal`]],decls:13,vars:4,consts:[[`aria-label`,`decimal rating`,3,`rateChange`,`rate`,`max`,`ariaValueText`],[1,`my-6`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,1,`me-2`,3,`click`],[1,`df-rating-decimal`,`fa-light`,`fa-star`],[1,`df-rating-decimal-half`,`fa-solid`,`fa-star`]],template:function(e,n){e&1&&($s(0,`p`),wN(1,`Custom rating template provided via a variable. Shows fine-grained rating display`),bd(),$s(2,`ngb-rating`,0),wE(`rateChange`,function(s){return _N(n.currentRate,s)||(n.currentRate=s),s}),fv(3,st,2,2,`ng-template`),bd(),Nv(4,`df-separator`,1),$s(5,`pre`),wN(6,`Rate: `),$s(7,`strong`),wN(8),bd()(),$s(9,`button`,2),Zv(`click`,function(){return n.currentRate.set(1.35)}),wN(10,`1.35`),bd(),$s(11,`button`,2),Zv(`click`,function(){return n.currentRate.set(4.51)}),wN(12,`4.51`),bd()),e&2&&(ib(2),TE(`rate`,n.currentRate),Sv(`max`,5)(`ariaValueText`,n.ariaText),ib(6),EE(n.currentRate()))},dependencies:[M,M$1,p],encapsulation:2})}};function dt(t,o){t&1&&Nv(0,`df-demo-rating-deprecated-decimal`)}function pt(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function ct(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var te=class t{constructor(){this.title=k$(`Decimal value`);this.layout=k$(`default`);this.files=[{name:`rating-decimal.html`,code:`<p>Custom rating template provided via a variable. Shows fine-grained rating display</p>
<ngb-rating [(rate)]="currentRate" [max]="5" aria-label="decimal rating" [ariaValueText]="ariaText">
  <ng-template let-fill="fill" let-index="index">
    <span class="df-rating-decimal fa-light fa-star">
      <span class="df-rating-decimal-half fa-solid fa-star" [style.width.%]="fill"></span>
    </span>
  </ng-template>
</ngb-rating>

<df-separator class="my-6" />
<pre>Rate: <strong>{{currentRate()}}</strong></pre>
<button dfButton appearance="outline" size="sm" class="me-2" (click)="currentRate.set(1.35)">1.35</button>
<button dfButton appearance="outline" size="sm" class="me-2" (click)="currentRate.set(4.51)">4.51</button>
`},{name:`rating-decimal.ts`,code:`import { Component, signal } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-rating-deprecated-decimal',
  templateUrl: './rating-decimal.html',
  imports: [NgbRating, DfButton, DfSeparator]
})
export class NgbdRatingDecimal {
  readonly currentRate = signal(3.65);

  ariaText(current: number, max: number): string {
    return \`Rating: \${current} out of \${max} stars\`;
  }
}
`}];this.mainImport={name:`NgbdRatingDecimal`,path:`rating-decimal`,tag:`df-demo-rating-deprecated-decimal`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-decimal-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,dt,1,0,`ng-template`,null,0,JN),lS(2,pt,2,4,`df-portal-common-demo-compact`,1)(3,ct,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[ee,j,L,en],encapsulation:2})}};function gt(t,o){if(t&1&&($s(0,`span`,9),Nv(1,`span`,10),bd()),t&2){let e=o.fill;ib(),aE(`width`,e,`%`)}}function ft(t,o){if(t&1&&($s(0,`span`,9),Nv(1,`span`,10),bd()),t&2){let e=o.fill;ib(),aE(`width`,e,`%`)}}function ut(t,o){if(t&1&&($s(0,`span`,9),Nv(1,`span`,10),bd()),t&2){let e=o.fill;ib(),aE(`width`,e,`%`)}}var ne=class t{constructor(){this.currentRate=it$1(0);this.currentRateSmall=it$1(0);this.currentRateLarge=it$1(0)}ariaText(o,e){return`Rating: ${o} out of ${e} stars`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-sizes`]],decls:26,vars:21,consts:[[`type`,`info`],[1,`mt-7`],[1,`fs-sm`,`align-items-center`,`d-flex`,`mb-5`],[1,`h3`,`mb-0`,`rating-label`],[`aria-label`,`rating small size`,1,`my-0`,3,`rateChange`,`rate`,`ariaValueText`,`max`],[1,`d-flex`,`align-items-center`,`mb-5`],[`aria-label`,`rating default size`,1,`my-0`,3,`rateChange`,`rate`,`ariaValueText`,`max`],[1,`fs-lg`,`d-flex`,`align-items-center`],[`aria-label`,`rating large size`,1,`my-0`,3,`rateChange`,`rate`,`ariaValueText`,`max`],[1,`df-rating-decimal`,`fa-light`,`fa-star`],[1,`df-rating-decimal-half`,`fa-solid`,`fa-star`]],template:function(e,n){e&1&&($s(0,`df-alert`,0),wN(1,`Rating element size depends on font size `),bd(),$s(2,`h3`,1),wN(3,`Small`),bd(),$s(4,`div`,2)(5,`span`,3),wN(6),zN(7,`number`),bd(),$s(8,`ngb-rating`,4),wE(`rateChange`,function(s){return _N(n.currentRateSmall,s)||(n.currentRateSmall=s),s}),fv(9,gt,2,2,`ng-template`),bd()(),$s(10,`h3`),wN(11,`Default`),bd(),$s(12,`div`,5)(13,`span`,3),wN(14),zN(15,`number`),bd(),$s(16,`ngb-rating`,6),wE(`rateChange`,function(s){return _N(n.currentRate,s)||(n.currentRate=s),s}),fv(17,ft,2,2,`ng-template`),bd()(),$s(18,`h3`),wN(19,`Large`),bd(),$s(20,`div`,7)(21,`span`,3),wN(22),zN(23,`number`),bd(),$s(24,`ngb-rating`,8),wE(`rateChange`,function(s){return _N(n.currentRateLarge,s)||(n.currentRateLarge=s),s}),fv(25,ut,2,2,`ng-template`),bd()()),e&2&&(ib(6),EE(ZN(7,12,n.currentRateSmall(),`1.1`)),ib(2),TE(`rate`,n.currentRateSmall),Sv(`ariaValueText`,n.ariaText)(`max`,5),ib(6),EE(ZN(15,15,n.currentRate(),`1.1`)),ib(2),TE(`rate`,n.currentRate),Sv(`ariaValueText`,n.ariaText)(`max`,5),ib(6),EE(ZN(23,18,n.currentRateLarge(),`1.1`)),ib(2),TE(`rate`,n.currentRateLarge),Sv(`ariaValueText`,n.ariaText)(`max`,5))},dependencies:[M,Te,dn],styles:[`.rating-label[_ngcontent-%COMP%]{min-width:1.6em}`]})}};function yt(t,o){t&1&&Nv(0,`df-demo-rating-deprecated-sizes`)}function bt(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function ht(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var ae=class t{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`rating-sizes.html`,code:`<df-alert type="info">Rating element size depends on font size </df-alert>

<h3 class="mt-7">Small</h3>
<div class="fs-sm align-items-center d-flex mb-5">
  <span class="h3 mb-0 rating-label">{{ currentRateSmall() | number: '1.1' }}</span>
  <ngb-rating
    [(rate)]="currentRateSmall"
    [ariaValueText]="ariaText"
    [max]="5"
    aria-label="rating small size"
    class="my-0"
  >
    <ng-template let-fill="fill">
      <span class="df-rating-decimal fa-light fa-star">
        <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
      </span>
    </ng-template>
  </ngb-rating>
</div>

<h3>Default</h3>
<div class="d-flex align-items-center mb-5">
  <span class="h3 mb-0 rating-label">{{ currentRate() | number: '1.1' }}</span>
  <ngb-rating [(rate)]="currentRate" [ariaValueText]="ariaText" [max]="5" aria-label="rating default size" class="my-0">
    <ng-template let-fill="fill">
      <span class="df-rating-decimal fa-light fa-star">
        <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
      </span>
    </ng-template>
  </ngb-rating>
</div>

<h3>Large</h3>
<div class="fs-lg d-flex align-items-center">
  <span class="h3 mb-0 rating-label">{{ currentRateLarge() | number: '1.1' }}</span>
  <ngb-rating
    [(rate)]="currentRateLarge"
    [ariaValueText]="ariaText"
    [max]="5"
    aria-label="rating large size"
    class="my-0"
  >
    <ng-template let-fill="fill">
      <span class="df-rating-decimal fa-light fa-star">
        <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
      </span>
    </ng-template>
  </ngb-rating>
</div>
`},{name:`rating-sizes.ts`,code:`import { Component, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';
import { DfAlert } from '@design-factory/angular/alert';

@Component({
  selector: 'df-demo-rating-deprecated-sizes',
  templateUrl: './rating-sizes.html',
  imports: [NgbRating, DecimalPipe, DfAlert],
  styles: \`
    .rating-label {
      min-width: 1.6em;
    }
  \`
})
export class NgbdRatingSizes {
  readonly currentRate = signal(0);
  readonly currentRateSmall = signal(0);
  readonly currentRateLarge = signal(0);

  ariaText(current: number, max: number): string {
    return \`Rating: \${current} out of \${max} stars\`;
  }
}
`}];this.mainImport={name:`NgbdRatingSizes`,path:`rating-sizes`,tag:`df-demo-rating-deprecated-sizes`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,yt,1,0,`ng-template`,null,0,JN),lS(2,bt,2,4,`df-portal-common-demo-compact`,1)(3,ht,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[ne,j,L,en],encapsulation:2})}};function xt(t,o){if(t&1&&($s(0,`span`,10),Nv(1,`span`,11),bd()),t&2){let e=o.fill;ib(),aE(`width`,e,`%`)}}var ie=class t{constructor(){this.ctrl=new X$1(null,{validators:Ce.required});this.model=it$1(this.ctrl);this.form=oe$1(this.model);this.form().markAsTouched()}clear(){this.ctrl.setValue(null)}ariaText(o,e){return`Rating: ${o} out of ${e} stars`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-form`]],decls:25,vars:11,consts:[[1,`my-6`],[1,`mb-5`],[`id`,`rating-mandatory-label`,1,`form-label`],[`aria-hidden`,`true`,1,`mandatory-indicator`],[1,`d-flex`,`align-items-center`],[1,`h3`,`mb-0`,`rating-label`],[`aria-required`,`true`,`aria-labelledby`,`rating-mandatory-label`,1,`my-0`,3,`ariaValueText`,`formControl`,`max`],[`id`,`rating-mandatory-validmessage`,1,`valid-feedback`,`mt-0`],[`id`,`rating-mandatory-errormessage`,1,`invalid-feedback`,`mt-0`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,1,`me-2`,3,`click`],[1,`df-rating-decimal`,`fa-light`,`fa-star`],[1,`df-rating-decimal-half`,`fa-solid`,`fa-star`]],template:function(e,n){e&1&&($s(0,`p`),wN(1,`NgModel and reactive forms can be used without the 'rate' binding`),bd(),Nv(2,`df-separator`,0),$s(3,`div`,1)(4,`span`,2),wN(5,`Rate us`),$s(6,`span`,3),wN(7,`*`),bd()(),$s(8,`div`,4)(9,`span`,5),wN(10),zN(11,`number`),bd(),$s(12,`ngb-rating`,6),p_(),fv(13,xt,2,2,`ng-template`),bd()(),$s(14,`div`,7),wN(15,`Thanks!`),bd(),$s(16,`div`,8),wN(17,`Please rate us`),bd()(),Nv(18,`df-separator`,0),$s(19,`pre`),wN(20,`Model: `),$s(21,`strong`),wN(22),bd()(),$s(23,`button`,9),Zv(`click`,function(){return n.clear()}),wN(24,`Clear`),bd()),e&2&&(ib(8),pN(n.form().valid()?`is-valid`:`is-invalid`),ib(2),EE(ZN(11,8,n.form().value()||0,`1.1`)),ib(2),Sv(`ariaValueText`,n.ariaText)(`formControl`,n.ctrl)(`max`,5),Mv(`aria-describedby`,n.form().valid()?`rating-mandatory-validmessage`:`rating-mandatory-errormessage`),h_(),ib(10),EE(n.form().value()))},dependencies:[M,ar,Jn,Vn,M$1,p,dn],styles:[`.h3[_ngcontent-%COMP%]{margin-bottom:0}ngb-rating[_ngcontent-%COMP%]{margin-bottom:0}.rating-label[_ngcontent-%COMP%]{min-width:1.875rem}`]})}};function vt(t,o){t&1&&Nv(0,`df-demo-rating-deprecated-form`)}function Ct(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function _t(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var re=class t{constructor(){this.title=k$(`Validation`);this.layout=k$(`default`);this.files=[{name:`rating-form.html`,code:`<p>NgModel and reactive forms can be used without the 'rate' binding</p>

<df-separator class="my-6" />

<div class="mb-5">
  <span id="rating-mandatory-label" class="form-label"
    >Rate us<span class="mandatory-indicator" aria-hidden="true">*</span></span
  >
  <div class="d-flex align-items-center" [class]="form().valid() ? 'is-valid' : 'is-invalid'">
    <span class="h3 mb-0 rating-label">{{ form().value() || 0 | number: '1.1' }}</span>
    <ngb-rating
      [ariaValueText]="ariaText"
      [formControl]="ctrl"
      [max]="5"
      aria-required="true"
      class="my-0"
      aria-labelledby="rating-mandatory-label"
      [attr.aria-describedby]="form().valid() ? 'rating-mandatory-validmessage' : 'rating-mandatory-errormessage'"
    >
      <ng-template let-fill="fill">
        <span class="df-rating-decimal fa-light fa-star">
          <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
        </span>
      </ng-template>
    </ngb-rating>
  </div>
  <div class="valid-feedback mt-0" id="rating-mandatory-validmessage">Thanks!</div>
  <div class="invalid-feedback mt-0" id="rating-mandatory-errormessage">Please rate us</div>
</div>

<df-separator class="my-6" />
<pre>Model: <strong>{{ form().value() }}</strong></pre>
<button dfButton appearance="outline" size="sm" class="me-2" (click)="clear()">Clear</button>
`},{name:`rating-form.ts`,code:`import { Component, signal } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';
import { DecimalPipe } from '@angular/common';
import { compatForm } from '@angular/forms/signals/compat';
import { FieldTree } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-rating-deprecated-form',
  templateUrl: './rating-form.html',
  styles: [
    \`
      .h3 {
        margin-bottom: 0px;
      }
      ngb-rating {
        margin-bottom: 0px;
      }
      .rating-label {
        min-width: 1.875rem;
      }
    \`
  ],
  imports: [NgbRating, DecimalPipe, ReactiveFormsModule, DfButton, DfSeparator]
})
export class NgbdRatingForm {
  readonly ctrl = new FormControl<number | null>(null, { validators: Validators.required });
  private readonly model = signal(this.ctrl);
  readonly form: FieldTree<FormControl<number | null>> = compatForm(this.model);

  constructor() {
    this.form().markAsTouched();
  }

  clear() {
    this.ctrl.setValue(null);
  }

  ariaText(current: number, max: number): string {
    return \`Rating: \${current} out of \${max} stars\`;
  }
}
`}];this.mainImport={name:`NgbdRatingForm`,path:`rating-form`,tag:`df-demo-rating-deprecated-form`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-form-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,vt,1,0,`ng-template`,null,0,JN),lS(2,Ct,2,4,`df-portal-common-demo-compact`,1)(3,_t,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[ie,j,L,en],encapsulation:2})}};function Tt(t,o){if(t&1&&($s(0,`span`,3),Nv(1,`span`,4),bd()),t&2){let e=o.fill;ib(),aE(`width`,e,`%`)}}var oe=class t{constructor(){this.currentRate=it$1(0);this.count=it$1(0)}review(){this.count.update(o=>o+1)}ariaText(o,e){return`Rating: ${o} out of ${e} stars`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-review`]],decls:8,vars:8,consts:[[1,`d-flex`,`align-items-center`],[1,`h3`,`mb-0`,`rating-label`],[`aria-label`,`rating reviews`,1,`my-0`,3,`click`,`keyup.enter`,`rateChange`,`rate`,`ariaValueText`,`max`],[1,`df-rating-decimal`,`fa-light`,`fa-star`],[1,`df-rating-decimal-half`,`fa-solid`,`fa-star`]],template:function(e,n){e&1&&($s(0,`div`,0)(1,`span`,1),wN(2),zN(3,`number`),bd(),$s(4,`ngb-rating`,2),Zv(`click`,function(){return n.review()})(`keyup.enter`,function(){return n.review()}),wE(`rateChange`,function(s){return _N(n.currentRate,s)||(n.currentRate=s),s}),fv(5,Tt,2,2,`ng-template`),bd(),$s(6,`span`),wN(7),bd()()),e&2&&(ib(2),EE(ZN(3,5,n.currentRate(),`1.1`)),ib(2),TE(`rate`,n.currentRate),Sv(`ariaValueText`,n.ariaText)(`max`,5),ib(3),Od(`(`,n.count(),` reviews)`))},dependencies:[M,dn],styles:[`.rating-label[_ngcontent-%COMP%]{min-width:1.875rem}`]})}};function Rt(t,o){t&1&&Nv(0,`df-demo-rating-deprecated-review`)}function Nt(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function Dt(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var me=class t{constructor(){this.title=k$(`With review`);this.layout=k$(`default`);this.files=[{name:`rating-reviews.html`,code:`<div class="d-flex align-items-center">
  <span class="h3 mb-0 rating-label">{{ currentRate() | number: '1.1' }}</span>
  <ngb-rating
    (click)="review()"
    (keyup.enter)="review()"
    [(rate)]="currentRate"
    [ariaValueText]="ariaText"
    [max]="5"
    aria-label="rating reviews"
    class="my-0"
  >
    <ng-template let-fill="fill">
      <span class="df-rating-decimal fa-light fa-star">
        <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
      </span>
    </ng-template>
  </ngb-rating>
  <span>({{ count() }} reviews)</span>
</div>
`},{name:`rating-reviews.ts`,code:`import { Component, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  selector: 'df-demo-rating-deprecated-review',
  templateUrl: './rating-reviews.html',
  imports: [NgbRating, DecimalPipe],
  styles: \`
    .rating-label {
      min-width: 1.875rem;
    }
  \`
})
export class NgbdRatingReview {
  readonly currentRate = signal(0);
  readonly count = signal(0);

  review() {
    this.count.update((c) => c + 1);
  }

  ariaText(current: number, max: number): string {
    return \`Rating: \${current} out of \${max} stars\`;
  }
}
`}];this.mainImport={name:`NgbdRatingReview`,path:`rating-reviews`,tag:`df-demo-rating-deprecated-review`};this.componentName=`Rating`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-rating-deprecated-review-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,Rt,1,0,`ng-template`,null,0,JN),lS(2,Nt,2,4,`df-portal-common-demo-compact`,1)(3,Dt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[oe,j,L,en],encapsulation:2})}};var ge=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-rating-deprecated-examples`]],decls:104,vars:0,consts:[[`routerLink`,`/components/button`]],template:function(e,n){e&1&&(Nv(0,`df-demo-rating-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Ask for a rating `),$s(8,`strong`),wN(9,`only after the user has demonstrated engagement`),bd(),wN(10,` with the object you are rating.`),bd(),wN(11,`
`),$s(12,`li`),wN(13,`Let the user edit the rating.`),bd(),wN(14,`
`),$s(15,`li`),wN(16,`Use the conventional star rating scale.`),bd(),wN(17,`
`),$s(18,`li`),wN(19,`Use the "`),$s(20,`strong`),wN(21,`decimal rating`),bd(),wN(22,`" to display the rating with decimal values.`),bd(),wN(23,`
`),$s(24,`li`),wN(25,`For mobile, use the `),$s(26,`strong`),wN(27,`large size for the touch target`),bd(),wN(28,`.`),bd(),wN(29,`
`),$s(30,`li`),wN(31,`For mobile, prefer the `),$s(32,`strong`),wN(33,`system-provided prompt`),bd(),wN(34,`. The system's rating prompt offers a familiar, efficient experience designed to engage the user with minimal impact.`),bd(),wN(35,`
`),bd(),wN(36,`
`),bd(),wN(37,`
`),$s(38,`df-md-donts`)(39,`ul`),wN(40,`
`),$s(41,`li`),wN(42,`Don't ask for a rating on `),$s(43,`strong`),wN(44,`first launch`),bd(),wN(45,` or during `),$s(46,`strong`),wN(47,`onboarding`),bd(),wN(48,`.`),bd(),wN(49,`
`),$s(50,`li`),wN(51,`Don't use `),$s(52,`a`,0),wN(53,`buttons`),bd(),wN(54,` or `),$s(55,`strong`),wN(56,`other controls`),bd(),wN(57,` to request feedback.`),bd(),wN(58,`
`),$s(59,`li`),wN(60,`Don't change the `),$s(61,`strong`),wN(62,`number of stars`),bd(),wN(63,`: star ratings should always have 5 available stars.`),bd(),wN(64,`
`),bd(),wN(65,`
`),bd(),wN(66,`
`),bd(),Nv(67,`df-demo-rating-deprecated-tiny-wrapped`),$s(68,`df-md-col-2`),wN(69,`
`),$s(70,`df-md-dos`)(71,`ul`),wN(72,`
`),$s(73,`li`),wN(74,`Use the "tiny display" to display the rating in `),$s(75,`strong`),wN(76,`limited spaces`),bd(),wN(77,`.`),bd(),wN(78,`
`),bd(),wN(79,`
`),bd(),wN(80,`
`),$s(81,`df-md-donts`)(82,`ul`),wN(83,`
`),$s(84,`li`),wN(85,`Don't use it without having an `),$s(86,`strong`),wN(87,`edit mode`),bd(),wN(88,` (basic version).`),bd(),wN(89,`
`),$s(90,`li`),wN(91,`Don't use it with `),$s(92,`strong`),wN(93,`interaction`),bd(),wN(94,`. It's only used for read only.`),bd(),wN(95,`
`),bd(),wN(96,`
`),bd(),wN(97,`
`),bd(),Nv(98,`df-demo-rating-deprecated-events-wrapped`)(99,`df-demo-rating-deprecated-template-wrapped`)(100,`df-demo-rating-deprecated-decimal-wrapped`)(101,`df-demo-rating-deprecated-sizes-wrapped`)(102,`df-demo-rating-deprecated-form-wrapped`)(103,`df-demo-rating-deprecated-review-wrapped`))},dependencies:[Q,c,_,h,Lt,G,X,Z,te,ae,re,me],encapsulation:2})}};export{ge as default};