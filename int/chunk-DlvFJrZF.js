import{p as x,r as b,s as m}from"./chunk-Ck6kTube.js";import"./chunk-s7s9vGNu.js";import{n as j$1,t as L}from"./chunk-BWSpLIur.js";import{t as p}from"./chunk-D9wNlx6c.js";import{t as r}from"./chunk-DTZ9i6Vn.js";import"./chunk-CGwCiNQj.js";import"./chunk-CFo_ZR7g.js";import"./chunk-Qetc0F35.js";import{Ai as en,Bo as aE,Bs as qS,Cs as lS,Da as Md,Ds as me,Fo as Zv,Go as cE,Ha as Pv,Ir as gt,La as Od,Lo as _d,Na as Np,Oa as Mv,Pa as Nv,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zn as M,Zo as dS,_s as j$,ac as xv,ba as KS,eo as Sp,fc as zS,ga as JS,gs as it,ha as JN,ho as WS,io as TS,js as nx,ms as ib,qs as tE,rs as fv,tc as wN,to as Sv,ua as I,ws as le,ys as k$}from"./main-SGWUJFZ6.js";import{n as h,t as X}from"./chunk-1waX86V6.js";var fe=[`*`];var ge=[`*`,[[`df-progress-bar-description`]]];var ue=[`*`,`df-progress-bar-description`];var _=class t{constructor(){this.id=k$(gt())}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-progress-bar-description`]],hostAttrs:[1,`df-progress-bar-description`],hostVars:1,hostBindings:function(e,o){e&2&&Pv(`id`,o.id())},inputs:{id:[1,`id`]},ngContentSelectors:fe,decls:1,vars:0,template:function(e,o){e&1&&(qS(),zS(0))},encapsulation:2})}};var B=class t{constructor(){this.value=k$();this.max=k$(100);this.ariaLabelledby=k$(void 0,{alias:`aria-labelledby`});this.ariaDescribedby=k$(void 0,{alias:`aria-describedby`});this.normalizedMax=me(()=>{let n=this.max();return Number.isFinite(n)?Math.max(0,n):100});this.clampedValue=me(()=>{let n=this.value()??0;return Number.isFinite(n)?Math.max(0,Math.min(n,this.normalizedMax())):0});this.percentage=me(()=>{let n=this.normalizedMax();return n>0?Math.max(0,Math.min(this.clampedValue()*100/n,100)):0});this.labelId=gt();this.description=j$(_)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-progress-bar`]],contentQueries:function(e,o,T){e&1&&tE(T,o.description,_,5),e&2&&KS()},hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,1,`df-progress-bar`],hostVars:4,hostBindings:function(e,o){e&2&&Mv(`aria-valuemax`,o.normalizedMax())(`aria-valuenow`,o.value()===void 0?null:o.clampedValue())(`aria-labelledby`,o.ariaLabelledby()??o.labelId)(`aria-describedby`,o.ariaDescribedby()??o.description()?.id())},inputs:{value:[1,`value`],max:[1,`max`],ariaLabelledby:[1,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[1,`aria-describedby`,`ariaDescribedby`]},ngContentSelectors:ue,decls:5,vars:5,consts:[[1,`df-progress-bar-label`,3,`id`],[1,`df-progress-bar-track`],[1,`df-progress-bar-fill`]],template:function(e,o){e&1&&(qS(ge),_d(0,`div`,0),zS(1),Md(),_d(2,`div`,1),xv(3,`div`,2),Md(),zS(4,1)),e&2&&(Pv(`id`,o.labelId),ib(2),cE(`df-progress-bar-indeterminate`,o.value()===void 0),ib(),aE(`inline-size`,o.value()===void 0?null:o.percentage(),`%`))},styles:[`.df-progress-bar{color:var(--%NS%df-color-inert-neutral-main-foreground);font-family:var(--%NS%df-typo-font-primaryFamily),var(--%NS%df-typo-font-secondaryFamily);font-size:var(--%NS%df-typo-sizing-default);font-weight:var(--%NS%df-typo-weight-regular);line-height:1.25;display:flex;flex-direction:column;gap:var(--%NS%df-spacing-3)}.df-progress-bar .df-progress-bar-label:empty{display:none}.df-progress-bar .df-progress-bar-track{position:relative;container-type:inline-size;overflow:hidden;block-size:5px;background:var(--%NS%df-color-primary-soft-default-background);border-radius:var(--%NS%df-borderRadius-main-rounded)}.df-progress-bar .df-progress-bar-fill{block-size:100%;background:var(--%NS%df-color-primary-main-default-background);border-radius:var(--%NS%df-borderRadius-main-rounded)}.df-progress-bar .df-progress-bar-track:after,.df-progress-bar .df-progress-bar-indeterminate:before{content:"";position:absolute;inset-block:0;inline-size:8px;border-radius:var(--%NS%df-borderRadius-main-rounded);background:var(--%NS%df-color-primary-main-default-background)}.df-progress-bar .df-progress-bar-track:after{inset-inline-end:0}.df-progress-bar .df-progress-bar-indeterminate:before{inset-inline-start:0}.df-progress-bar .df-progress-bar-indeterminate .df-progress-bar-fill{--%NS%df-internal-progress-direction: 1;inline-size:50%;animation:df-progress-bar-slide 1.5s linear infinite}.df-progress-bar .df-progress-bar-indeterminate .df-progress-bar-fill:dir(rtl){--%NS%df-internal-progress-direction: -1}.df-progress-bar .df-progress-bar-description{display:block;color:var(--%NS%df-color-subtext-foreground)}@keyframes df-progress-bar-slide{0%{transform:translate(calc(-50cqi * var(--%NS%df-internal-progress-direction)))}to{transform:translate(calc(100cqi * var(--%NS%df-internal-progress-direction)))}}@media(prefers-reduced-motion:reduce){.df-progress-bar .df-progress-bar-indeterminate .df-progress-bar-fill{animation-duration:4s}}
`],encapsulation:2})}};var E=class t{constructor(){this.value=it(0);this.running=it(!1);I(le).onDestroy(()=>this.stop())}start(){this.running()||(this.value()===100&&this.value.set(0),this.running.set(!0),this.timer=setInterval(()=>{this.value.update(n=>n+1),this.value()===100&&this.stop()},200))}stop(){clearInterval(this.timer),this.timer=void 0,this.running.set(!1)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-progressindicator-progress-bar`]],decls:14,vars:8,consts:[[1,`d-flex`,`flex-column`,`gap-6`],[3,`value`,`max`],[3,`value`],[1,`d-flex`,`gap-2`,`mt-4`],[`dfButton`,``,3,`click`,`disabled`],[`dfButton`,``,`appearance`,`outline`,3,`click`,`disabled`],[`aria-label`,`Upload progress`,`aria-valuetext`,`5 of 8 files`,3,`value`,`max`]],template:function(e,o){e&1&&($s(0,`div`,0)(1,`df-progress-bar`,1),wN(2,` Uploading files `),$s(3,`df-progress-bar-description`),wN(4,`3 of 8 files`),bd()(),$s(5,`div`)(6,`df-progress-bar`,2),wN(7),bd(),$s(8,`div`,3)(9,`button`,4),Zv(`click`,function(){return o.start()}),wN(10,`Start`),bd(),$s(11,`button`,5),Zv(`click`,function(){return o.stop()}),wN(12,`Stop`),bd()()(),Nv(13,`df-progress-bar`,6),bd()),e&2&&(ib(),Sv(`value`,3)(`max`,8),ib(5),Sv(`value`,o.value()),ib(),Od(`Uploading… `,o.value(),`%`),ib(2),Sv(`disabled`,o.running()),ib(2),Sv(`disabled`,!o.running()),ib(2),Sv(`value`,5)(`max`,8))},dependencies:[M,B,_],encapsulation:2})}};function ye(t,n){t&1&&Nv(0,`df-demo-progressindicator-progress-bar`)}function be(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function ve(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var R=class t{constructor(){this.title=k$(`Progress bar`);this.layout=k$(`default`);this.files=[{name:`progressindicator-progress-bar.html`,code:`<div class="d-flex flex-column gap-6">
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
`}];this.mainImport={name:`DfDemoProgressindicatorProgressBar`,path:`progressindicator-progress-bar`,tag:`df-demo-progressindicator-progress-bar`};this.componentName=`Progress indicator`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-progressindicator-progress-bar-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,o){e&1&&(fv(0,ye,1,0,`ng-template`,null,0,JN),lS(2,be,2,4,`df-portal-common-demo-compact`,1)(3,ve,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[E,j$1,L,en],encapsulation:2})}};var j=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-progressindicator-progress-bar-indeterminate`]],decls:8,vars:0,consts:[[1,`d-flex`,`flex-column`,`gap-6`],[`aria-label`,`Upload progress`]],template:function(e,o){e&1&&($s(0,`div`,0)(1,`df-progress-bar`),wN(2,`Uploading files`),bd(),$s(3,`df-progress-bar`),wN(4,` Preparing files `),$s(5,`df-progress-bar-description`),wN(6,`This may take a few minutes`),bd()(),Nv(7,`df-progress-bar`,1),bd())},dependencies:[B,_],encapsulation:2})}};function De(t,n){t&1&&Nv(0,`df-demo-progressindicator-progress-bar-indeterminate`)}function Ce(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function he(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var O=class t{constructor(){this.title=k$(`Progress bar indeterminate`);this.layout=k$(`default`);this.files=[{name:`progressindicator-progress-bar-indeterminate.html`,code:`<div class="d-flex flex-column gap-6">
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
`}];this.mainImport={name:`DfDemoProgressindicatorProgressBarIndeterminate`,path:`progressindicator-progress-bar-indeterminate`,tag:`df-demo-progressindicator-progress-bar-indeterminate`};this.componentName=`Progress indicator`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-progressindicator-progress-bar-indeterminate-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,o){e&1&&(fv(0,De,1,0,`ng-template`,null,0,JN),lS(2,Ce,2,4,`df-portal-common-demo-compact`,1)(3,he,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[j,j$1,L,en],encapsulation:2})}};function xe(t,n){t&1&&($s(0,`df-loader`),wN(1,`Loading seat availability`),bd())}function Pe(t,n){if(t&1){let e=TS();$s(0,`p`,3),wN(1),bd(),$s(2,`button`,4),Zv(`click`,function(){Sp(e);let T=WS();return Np(T.availability.reload())}),wN(3,`Check availability`),bd()}if(t&2){let e=WS();ib(),Od(``,e.availability.value(),` seats available`)}}var U=class t{constructor(){this.availability=nx({loader:async()=>(await new Promise(n=>setTimeout(n,2e3)),Math.floor(Math.random()*12)+2)})}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-progressindicator-loader`]],decls:11,vars:1,consts:[[1,`d-flex`,`flex-wrap`,`align-items-start`,`gap-5`,`mb-5`],[`aria-label`,`Loading booking`],[1,`seat-availability`],[1,`mb-0`],[`dfButton`,``,`appearance`,`outline`,3,`click`]],template:function(e,o){e&1&&($s(0,`div`,0)(1,`df-loader`),wN(2,`Loading flights`),bd(),Nv(3,`df-loader`,1),bd(),$s(4,`df-card`)(5,`df-card-header`),wN(6,`Seat availability`),bd(),$s(7,`df-card-body`)(8,`div`,2),lS(9,xe,2,0,`df-loader`)(10,Pe,4,1),bd()()()),e&2&&(ib(9),dS(o.availability.isLoading()?9:10))},dependencies:[M,x,m,b,h],styles:[`.seat-availability[_ngcontent-%COMP%]{display:grid;place-items:center;min-block-size:5rem}`]})}};function _e(t,n){t&1&&Nv(0,`df-demo-progressindicator-loader`)}function Ne(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Te(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var z=class t{constructor(){this.title=k$(`Loader`);this.layout=k$(`default`);this.files=[{name:`progressindicator-loader.html`,code:`<div class="d-flex flex-wrap align-items-start gap-5 mb-5">
  <df-loader>Loading flights</df-loader>
  <df-loader aria-label="Loading booking" />
</div>

<df-card>
  <df-card-header>Seat availability</df-card-header>
  <df-card-body>
    <div class="seat-availability">
      @if (availability.isLoading()) {
        <df-loader>Loading seat availability</df-loader>
      } @else {
        <p class="mb-0">{{ availability.value() }} seats available</p>
        <button dfButton appearance="outline" (click)="availability.reload()">Check availability</button>
      }
    </div>
  </df-card-body>
</df-card>
`},{name:`progressindicator-loader.ts`,code:`import { Component, resource } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';
import { DfLoader } from '@design-factory/angular/progressindicator/loader';

@Component({
  selector: 'df-demo-progressindicator-loader',
  imports: [DfButton, DfCard, DfCardBody, DfCardHeader, DfLoader],
  templateUrl: './progressindicator-loader.html',
  styles: \`
    .seat-availability {
      display: grid;
      place-items: center;
      min-block-size: 5rem;
    }
  \`
})
export class DfDemoProgressindicatorLoader {
  protected readonly availability = resource({
    loader: async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return Math.floor(Math.random() * 12) + 2;
    }
  });
}
`}];this.mainImport={name:`DfDemoProgressindicatorLoader`,path:`progressindicator-loader`,tag:`df-demo-progressindicator-loader`};this.componentName=`Progress indicator`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-progressindicator-loader-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,o){e&1&&(fv(0,_e,1,0,`ng-template`,null,0,JN),lS(2,Ne,2,4,`df-portal-common-demo-compact`,1)(3,Te,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[U,j$1,L,en],encapsulation:2})}};var F=class t{constructor(){this.pageLoader=I(X);I(le).onDestroy(()=>{this.loaderRef?.close()})}async openPageLoader(){if(this.loaderRef)return;let n=this.pageLoader.open();this.loaderRef=n;try{await this.fetchBooking()}finally{n.close(),this.loaderRef=void 0}}async fetchBooking(){await new Promise(n=>setTimeout(n,5e3))}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-progressindicator-page-loader`]],decls:4,vars:0,consts:[[`dfButton`,``,3,`click`]],template:function(e,o){e&1&&($s(0,`p`),wN(1,`The page loader closes after five seconds.`),bd(),$s(2,`button`,0),Zv(`click`,function(){return o.openPageLoader()}),wN(3,`Open page loader`),bd())},dependencies:[M],encapsulation:2})}};function Se(t,n){t&1&&Nv(0,`df-demo-progressindicator-page-loader`)}function Be(t,n){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Ie(t,n){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),o=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var V=class t{constructor(){this.title=k$(`Page loader`);this.layout=k$(`default`);this.files=[{name:`progressindicator-page-loader.ts`,code:`import { Component, DestroyRef, inject } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPageLoader, type DfPageLoaderRef } from '@design-factory/angular/progressindicator/loader';

@Component({
  selector: 'df-demo-progressindicator-page-loader',
  imports: [DfButton],
  template: \`
    <p>The page loader closes after five seconds.</p>
    <button dfButton (click)="openPageLoader()">Open page loader</button>
  \`
})
export class DfDemoProgressindicatorPageLoader {
  private readonly pageLoader = inject(DfPageLoader);
  private loaderRef?: DfPageLoaderRef;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.loaderRef?.close();
    });
  }

  protected async openPageLoader(): Promise<void> {
    if (this.loaderRef) {
      return;
    }

    const ref = this.pageLoader.open();
    this.loaderRef = ref;
    try {
      await this.fetchBooking();
    } finally {
      ref.close();
      this.loaderRef = undefined;
    }
  }

  private async fetchBooking(): Promise<void> {
    // Simulate fetching booking data with a delay of 5 seconds
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }
}
`}];this.mainImport={name:`DfDemoProgressindicatorPageLoader`,path:`progressindicator-page-loader`,tag:`df-demo-progressindicator-page-loader`};this.componentName=`Progress indicator`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-progressindicator-page-loader-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,o){e&1&&(fv(0,Se,1,0,`ng-template`,null,0,JN),lS(2,Be,2,4,`df-portal-common-demo-compact`,1)(3,Ie,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[F,j$1,L,en],encapsulation:2})}};var K=class t{constructor(){this.f1=`Progress bar`;this.f2=`<df-progress-bar [value]="3" [max]="8">
  Uploading files
  <df-progress-bar-description>3 of 8 files</df-progress-bar-description>
</df-progress-bar>`;this.f3=`angular-html`;this.f4=`Progress bar indeterminate`;this.f5=`<df-progress-bar>
  Preparing files
  <df-progress-bar-description>This may take a few minutes</df-progress-bar-description>
</df-progress-bar>`;this.f6=`Loader`;this.f7=`<df-loader>Loading flights</df-loader> <df-loader aria-label="Loading booking" />`;this.f8=`Page loader`;this.f9=`compact`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-progressindicator-developer`]],decls:70,vars:14,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`],[3,`layout`]],template:function(e,o){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Set `),$s(3,`code`),wN(4,`value`),bd(),wN(5,` and `),$s(6,`code`),wN(7,`max`),bd(),wN(8,` to show determinate progress (`),$s(9,`code`),wN(10,`max`),bd(),wN(11,` defaults to `),$s(12,`code`),wN(13,`100`),bd(),wN(14,`), and project a title with an optional `),$s(15,`code`),wN(16,`df-progress-bar-description`),bd(),wN(17,`.
Interpolate a percentage in the title when needed; for a bar without a visible title, provide `),$s(18,`code`),wN(19,`aria-label`),bd(),wN(20,` and use `),$s(21,`code`),wN(22,`aria-valuetext`),bd(),wN(23,` for a meaningful accessible value.`),bd(),Nv(24,`df-portal-common-code`,2),$s(25,`div`,1),Nv(26,`br`)(27,`df-demo-progressindicator-progress-bar-wrapped`,3),bd(),Nv(28,`df-portal-common-title`,0),$s(29,`div`,1),wN(30,`Omit `),$s(31,`code`),wN(32,`value`),bd(),wN(33,` to show indeterminate progress.
As with a determinate bar, project a title and an optional `),$s(34,`code`),wN(35,`df-progress-bar-description`),bd(),wN(36,`, or use `),$s(37,`code`),wN(38,`aria-label`),bd(),wN(39,` without a visible title.`),bd(),Nv(40,`df-portal-common-code`,2),$s(41,`div`,1),Nv(42,`br`)(43,`df-demo-progressindicator-progress-bar-indeterminate-wrapped`,3),bd(),Nv(44,`df-portal-common-title`,0),$s(45,`div`,1),wN(46,`Use `),$s(47,`code`),wN(48,`<df-loader>`),bd(),wN(49,` while a section is loading. Project text for a visible label or use `),$s(50,`code`),wN(51,`aria-label`),bd(),wN(52,` to name an icon-only loader.`),bd(),Nv(53,`df-portal-common-code`,2),$s(54,`div`,1),Nv(55,`br`)(56,`df-demo-progressindicator-loader-wrapped`,3),bd(),Nv(57,`df-portal-common-title`,0),$s(58,`div`,1),wN(59,`Use the `),$s(60,`code`),wN(61,`open`),bd(),wN(62,` method of the `),$s(63,`code`),wN(64,`DfPageLoader`),bd(),wN(65,` service while an operation needs to block interaction with the whole page.
Close the returned ref when the operation finishes.
It is recommended to close the loader in a `),$s(66,`code`),wN(67,`finally`),bd(),wN(68,` block to ensure the loader is closed when the operation finishes, even if an exception is thrown.`),bd(),Nv(69,`df-demo-progressindicator-page-loader-wrapped`,3)),e&2&&(Sv(`title`,o.f1),ib(24),Sv(`code`,o.f2)(`language`,o.f3),ib(3),Sv(`layout`,o.f9),ib(),Sv(`title`,o.f4),ib(12),Sv(`code`,o.f5)(`language`,o.f3),ib(3),Sv(`layout`,o.f9),ib(),Sv(`title`,o.f6),ib(9),Sv(`code`,o.f7)(`language`,o.f3),ib(3),Sv(`layout`,o.f9),ib(),Sv(`title`,o.f8),ib(12),Sv(`layout`,o.f9))},dependencies:[r,p,R,O,z,V],encapsulation:2})}};export{K as default};