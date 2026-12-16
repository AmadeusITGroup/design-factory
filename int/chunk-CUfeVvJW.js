import{n as j,t as L}from"./chunk-CJlljEtL.js";import{t as p}from"./chunk-sNa5cuS_.js";import{t as r}from"./chunk-C5MLUZS2.js";import"./chunk-CXkIf4Zi.js";import{$a as Sv,$s as wN,Ba as Pv,Ea as Mv,Fa as Od,Fo as _d,Gs as tE,Ho as bd,Ia as Ov,Ma as Nv,No as Zv,Oi as en,Pr as gt,Ro as aE,Rs as qS,Ss as le,Ta as Md,Ts as me,Uo as cE,Vi as $s,Vs as sM,Yo as dS,Zn as M$1,_s as k$,ca as I$1,fs as ib,hs as j$,ma as JS,ms as it,pa as JN,po as WS,rc as xv,ts as fv,uc as zS,va as KS,xs as lS}from"./main-DZ5NSPC2.js";import"./chunk-C14FkI3O.js";var ee=[`*`];var re=[`*`,[[`df-progress-bar-description`]]];var te=[`*`,`df-progress-bar-description`];var c=class t{constructor(){this.id=k$(gt())}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-progress-bar-description`]],hostAttrs:[1,`df-progress-bar-description`],hostVars:1,hostBindings:function(e,r){e&2&&Pv(`id`,r.id())},inputs:{id:[1,`id`]},ngContentSelectors:ee,decls:1,vars:0,template:function(e,r){e&1&&(qS(),zS(0))},encapsulation:2})}};var b=class t{constructor(){this.value=k$();this.max=k$(100);this.ariaLabelledby=k$(void 0,{alias:`aria-labelledby`});this.ariaDescribedby=k$(void 0,{alias:`aria-describedby`});this.normalizedMax=me(()=>{let n=this.max();return Number.isFinite(n)?Math.max(0,n):100});this.clampedValue=me(()=>{let n=this.value()??0;return Number.isFinite(n)?Math.max(0,Math.min(n,this.normalizedMax())):0});this.percentage=me(()=>{let n=this.normalizedMax();return n>0?Math.max(0,Math.min(this.clampedValue()*100/n,100)):0});this.labelId=gt();this.description=j$(c)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-progress-bar`]],contentQueries:function(e,r,k){e&1&&tE(k,r.description,c,5),e&2&&KS()},hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,1,`df-progress-bar`],hostVars:4,hostBindings:function(e,r){e&2&&Mv(`aria-valuemax`,r.normalizedMax())(`aria-valuenow`,r.value()===void 0?null:r.clampedValue())(`aria-labelledby`,r.ariaLabelledby()??r.labelId)(`aria-describedby`,r.ariaDescribedby()??r.description()?.id())},inputs:{value:[1,`value`],max:[1,`max`],ariaLabelledby:[1,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[1,`aria-describedby`,`ariaDescribedby`]},ngContentSelectors:te,decls:5,vars:5,consts:[[1,`df-progress-bar-label`,3,`id`],[1,`df-progress-bar-track`],[1,`df-progress-bar-fill`]],template:function(e,r){e&1&&(qS(re),_d(0,`div`,0),zS(1),Md(),_d(2,`div`,1),xv(3,`div`,2),Md(),zS(4,1)),e&2&&(Pv(`id`,r.labelId),ib(2),cE(`df-progress-bar-indeterminate`,r.value()===void 0),ib(),aE(`inline-size`,r.value()===void 0?null:r.percentage(),`%`))},styles:[`.df-progress-bar{color:var(--%NS%df-color-inert-neutral-main-foreground);font-family:var(--%NS%df-typo-font-primaryFamily),var(--%NS%df-typo-font-secondaryFamily);font-size:var(--%NS%df-typo-sizing-default);font-weight:var(--%NS%df-typo-weight-regular);line-height:1.25;display:flex;flex-direction:column;gap:var(--%NS%df-spacing-3)}.df-progress-bar .df-progress-bar-label:empty{display:none}.df-progress-bar .df-progress-bar-track{position:relative;container-type:inline-size;overflow:hidden;block-size:5px;background:var(--%NS%df-color-primary-soft-default-background);border-radius:var(--%NS%df-borderRadius-main-rounded)}.df-progress-bar .df-progress-bar-fill{block-size:100%;background:var(--%NS%df-color-primary-main-default-background);border-radius:var(--%NS%df-borderRadius-main-rounded)}.df-progress-bar .df-progress-bar-track:after,.df-progress-bar .df-progress-bar-indeterminate:before{content:"";position:absolute;inset-block:0;inline-size:8px;border-radius:var(--%NS%df-borderRadius-main-rounded);background:var(--%NS%df-color-primary-main-default-background)}.df-progress-bar .df-progress-bar-track:after{inset-inline-end:0}.df-progress-bar .df-progress-bar-indeterminate:before{inset-inline-start:0}.df-progress-bar .df-progress-bar-indeterminate .df-progress-bar-fill{--%NS%df-internal-progress-direction: 1;inline-size:50%;animation:df-progress-bar-slide 1.5s linear infinite}.df-progress-bar .df-progress-bar-indeterminate .df-progress-bar-fill:dir(rtl){--%NS%df-internal-progress-direction: -1}.df-progress-bar .df-progress-bar-description{display:block;color:var(--%NS%df-color-subtext-foreground)}@keyframes df-progress-bar-slide{0%{transform:translate(calc(-50cqi * var(--%NS%df-internal-progress-direction)))}to{transform:translate(calc(100cqi * var(--%NS%df-internal-progress-direction)))}}@media(prefers-reduced-motion:reduce){.df-progress-bar .df-progress-bar-indeterminate .df-progress-bar-fill{animation-duration:4s}}
`],encapsulation:2})}};var T=class t{constructor(){this.value=it(0);this.running=it(!1);I$1(le).onDestroy(()=>this.stop())}start(){this.running()||(this.value()===100&&this.value.set(0),this.running.set(!0),this.timer=setInterval(()=>{this.value.update(n=>n+1),this.value()===100&&this.stop()},200))}stop(){clearInterval(this.timer),this.timer=void 0,this.running.set(!1)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-progressindicator-progress-bar`]],decls:14,vars:8,consts:[[1,`d-flex`,`flex-column`,`gap-6`],[3,`value`,`max`],[3,`value`],[1,`d-flex`,`gap-2`,`mt-4`],[`dfButton`,``,3,`click`,`disabled`],[`dfButton`,``,`appearance`,`outline`,3,`click`,`disabled`],[`aria-label`,`Upload progress`,`aria-valuetext`,`5 of 8 files`,3,`value`,`max`]],template:function(e,r){e&1&&($s(0,`div`,0)(1,`df-progress-bar`,1),wN(2,` Uploading files `),$s(3,`df-progress-bar-description`),wN(4,`3 of 8 files`),bd()(),$s(5,`div`)(6,`df-progress-bar`,2),wN(7),bd(),$s(8,`div`,3)(9,`button`,4),Zv(`click`,function(){return r.start()}),wN(10,`Start`),bd(),$s(11,`button`,5),Zv(`click`,function(){return r.stop()}),wN(12,`Stop`),bd()()(),Nv(13,`df-progress-bar`,6),bd()),e&2&&(ib(),Sv(`value`,3)(`max`,8),ib(5),Sv(`value`,r.value()),ib(),Od(`Uploading… `,r.value(),`%`),ib(2),Sv(`disabled`,r.running()),ib(2),Sv(`disabled`,!r.running()),ib(2),Sv(`value`,5)(`max`,8))},dependencies:[M$1,b,c],encapsulation:2})}};function ne(t,n){t&1&&Nv(0,`df-demo-progressindicator-progress-bar`)}function oe(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function ae(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var M=class t{constructor(){this.title=k$(`Progress bar`);this.layout=k$(`default`);this.files=[{name:`progressindicator-progress-bar.html`,code:`<div class="d-flex flex-column gap-6">
  <df-progress-bar [value]="3" [max]="8">
    Uploading files
    <df-progress-bar-description>3 of 8 files</df-progress-bar-description>
  </df-progress-bar>

  <div>
    <df-progress-bar [value]="value()">Uploading\u2026 {{ value() }}%</df-progress-bar>
    <div class="d-flex gap-2 mt-4">
      <button dfButton [disabled]="running()" (click)="start()">Start</button>
      <button dfButton appearance="outline" [disabled]="!running()" (click)="stop()">Stop</button>
    </div>
  </div>

  <df-progress-bar [value]="5" [max]="8" aria-label="Upload progress" aria-valuetext="5 of 8 files" />
</div>
`},{name:`progressindicator-progress-bar.ts`,code:`import { Component, DestroyRef, inject, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfProgressBar, DfProgressBarDescription } from '@design-factory/angular/progressindicator/progressbar';

@Component({
  selector: 'df-demo-progressindicator-progress-bar',
  templateUrl: './progressindicator-progress-bar.html',
  imports: [DfButton, DfProgressBar, DfProgressBarDescription]
})
export class DfDemoProgressindicatorProgressBar {
  protected readonly value = signal(0);
  protected readonly running = signal(false);
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  protected start() {
    if (this.running()) {
      return;
    }
    if (this.value() === 100) {
      this.value.set(0);
    }
    this.running.set(true);
    this.timer = setInterval(() => {
      this.value.update((value) => value + 1);
      if (this.value() === 100) {
        this.stop();
      }
    }, 200);
  }

  protected stop() {
    clearInterval(this.timer);
    this.timer = undefined;
    this.running.set(false);
  }
}
`}];this.mainImport={name:`DfDemoProgressindicatorProgressBar`,path:`progressindicator-progress-bar`,tag:`df-demo-progressindicator-progress-bar`};this.componentName=`Progress indicator`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-progressindicator-progress-bar-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,ne,1,0,`ng-template`,null,0,JN),lS(2,oe,2,4,`df-portal-common-demo-compact`,1)(3,ae,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[T,j,L,en],encapsulation:2})}};var I=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-progressindicator-progress-bar-indeterminate`]],decls:8,vars:0,consts:[[1,`d-flex`,`flex-column`,`gap-6`],[`aria-label`,`Upload progress`]],template:function(e,r){e&1&&($s(0,`div`,0)(1,`df-progress-bar`),wN(2,`Uploading files`),bd(),$s(3,`df-progress-bar`),wN(4,` Preparing files `),$s(5,`df-progress-bar-description`),wN(6,`This may take a few minutes`),bd()(),Nv(7,`df-progress-bar`,1),bd())},dependencies:[b,c],encapsulation:2})}};function ie(t,n){t&1&&Nv(0,`df-demo-progressindicator-progress-bar-indeterminate`)}function se(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function de(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var E=class t{constructor(){this.title=k$(`Progress bar indeterminate`);this.layout=k$(`default`);this.files=[{name:`progressindicator-progress-bar-indeterminate.html`,code:`<div class="d-flex flex-column gap-6">
  <df-progress-bar>Uploading files</df-progress-bar>

  <df-progress-bar>
    Preparing files
    <df-progress-bar-description>This may take a few minutes</df-progress-bar-description>
  </df-progress-bar>

  <df-progress-bar aria-label="Upload progress" />
</div>
`},{name:`progressindicator-progress-bar-indeterminate.ts`,code:`import { Component } from '@angular/core';
import { DfProgressBar, DfProgressBarDescription } from '@design-factory/angular/progressindicator/progressbar';

@Component({
  selector: 'df-demo-progressindicator-progress-bar-indeterminate',
  templateUrl: './progressindicator-progress-bar-indeterminate.html',
  imports: [DfProgressBar, DfProgressBarDescription]
})
export class DfDemoProgressindicatorProgressBarIndeterminate {}
`}];this.mainImport={name:`DfDemoProgressindicatorProgressBarIndeterminate`,path:`progressindicator-progress-bar-indeterminate`,tag:`df-demo-progressindicator-progress-bar-indeterminate`};this.componentName=`Progress indicator`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-progressindicator-progress-bar-indeterminate-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,ie,1,0,`ng-template`,null,0,JN),lS(2,se,2,4,`df-portal-common-demo-compact`,1)(3,de,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[I,j,L,en],encapsulation:2})}};var O=class t{constructor(){this.f1=`Progress bar`;this.f2=`<df-progress-bar [value]="3" [max]="8">
  Uploading files
  <df-progress-bar-description>3 of 8 files</df-progress-bar-description>
</df-progress-bar>`;this.f3=`angular-html`;this.f4=`Progress bar indeterminate`;this.f5=`<df-progress-bar>
  Preparing files
  <df-progress-bar-description>This may take a few minutes</df-progress-bar-description>
</df-progress-bar>`;this.f6=`compact`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-progressindicator-developer`]],decls:44,vars:8,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`],[3,`layout`]],template:function(e,r){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Set `),$s(3,`code`),wN(4,`value`),bd(),wN(5,` and `),$s(6,`code`),wN(7,`max`),bd(),wN(8,` to show determinate progress (`),$s(9,`code`),wN(10,`max`),bd(),wN(11,` defaults to `),$s(12,`code`),wN(13,`100`),bd(),wN(14,`), and project a title with an optional `),$s(15,`code`),wN(16,`df-progress-bar-description`),bd(),wN(17,`.
Interpolate a percentage in the title when needed; for a bar without a visible title, provide `),$s(18,`code`),wN(19,`aria-label`),bd(),wN(20,` and use `),$s(21,`code`),wN(22,`aria-valuetext`),bd(),wN(23,` for a meaningful accessible value.`),bd(),Nv(24,`df-portal-common-code`,2),$s(25,`div`,1),Nv(26,`br`)(27,`df-demo-progressindicator-progress-bar-wrapped`,3),bd(),Nv(28,`df-portal-common-title`,0),$s(29,`div`,1),wN(30,`Omit `),$s(31,`code`),wN(32,`value`),bd(),wN(33,` to show indeterminate progress.
As with a determinate bar, project a title and an optional `),$s(34,`code`),wN(35,`df-progress-bar-description`),bd(),wN(36,`, or use `),$s(37,`code`),wN(38,`aria-label`),bd(),wN(39,` without a visible title.`),bd(),Nv(40,`df-portal-common-code`,2),$s(41,`div`,1),Nv(42,`br`)(43,`df-demo-progressindicator-progress-bar-indeterminate-wrapped`,3),bd()),e&2&&(Sv(`title`,r.f1),ib(24),Sv(`code`,r.f2)(`language`,r.f3),ib(3),Sv(`layout`,r.f6),ib(),Sv(`title`,r.f4),ib(12),Sv(`code`,r.f5)(`language`,r.f3),ib(3),Sv(`layout`,r.f6))},dependencies:[r,p,M,E],encapsulation:2})}};export{O as default};