import{n as j,t as L$1}from"./chunk-BL94Qgjs.js";import{t as p}from"./chunk-fYs_ROAZ.js";import{t as r}from"./chunk-DfW5aPUY.js";import"./chunk-C_AR7Xhu.js";import{$a as Sv,$s as wN,$t as h,Ho as bd,Ia as Ov,Ma as Nv,Oi as en,Vi as $s,Vs as sM,Yo as dS,Zn as M,_s as k$,fs as ib,ma as JS,ni as c,pa as JN,po as WS,ts as fv,xs as lS}from"./main-OTSKUBYY.js";import"./chunk-Dv0UD48p.js";function W(d,l){d&1&&($s(0,`button`,1),wN(1,`Cancel`),bd())}var u=class d{constructor(){this.isMd=h(`md`)}static{this.ɵfac=function(o){return new(o||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`df-demo-mediaqueries-basic`]],decls:3,vars:2,consts:[[`dfButton`,``,3,`appearance`],[`dfButton`,``,`appearance`,`outline`,1,`ms-2`]],template:function(o,i){o&1&&($s(0,`button`,0),wN(1,`Apply`),bd(),lS(2,W,2,0,`button`,1)),o&2&&(Sv(`appearance`,i.isMd()?`solid`:`outline`),ib(2),dS(i.isMd()?2:-1))},dependencies:[M],encapsulation:2})}};var y=class d{constructor(){this.isSm=h(`sm`);this.isMd=h(`md`);this.isLg=h(`lg`);this.isXl=h(`xl`);this.isXxl=h(`xxl`)}static{this.ɵfac=function(o){return new(o||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`df-demo-mediaqueries-breakpoints`]],decls:11,vars:5,consts:[[1,`d-flex`,`flex-wrap`,`gap-3`],[`size`,`sm`,3,`type`]],template:function(o,i){o&1&&($s(0,`div`,0)(1,`df-badge`,1),wN(2,`sm: 576px`),bd(),$s(3,`df-badge`,1),wN(4,`md: 768px`),bd(),$s(5,`df-badge`,1),wN(6,`lg: 992px`),bd(),$s(7,`df-badge`,1),wN(8,`xl: 1200px`),bd(),$s(9,`df-badge`,1),wN(10,`xxl: 1400px`),bd()()),o&2&&(ib(),Sv(`type`,i.isSm()?`success`:`danger`),ib(2),Sv(`type`,i.isMd()?`success`:`danger`),ib(2),Sv(`type`,i.isLg()?`success`:`danger`),ib(2),Sv(`type`,i.isXl()?`success`:`danger`),ib(2),Sv(`type`,i.isXxl()?`success`:`danger`))},dependencies:[c],encapsulation:2})}};function _(d,l){d&1&&Nv(0,`df-demo-mediaqueries-breakpoints`)}function L(d,l){if(d&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),d&2){let o=WS(),i=JS(1);Sv(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function O(d,l){if(d&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),d&2){let o=WS(),i=JS(1);Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var g=class d{constructor(){this.title=k$(`Breakpoints`);this.layout=k$(`default`);this.files=[{name:`mediaqueries-breakpoints.ts`,code:`import { Component } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';
import { trackWindow } from '@design-factory/angular/breakpoints';

@Component({
  selector: 'df-demo-mediaqueries-breakpoints',
  imports: [DfBadge],
  template: \`
    <div class="d-flex flex-wrap gap-3">
      <df-badge size="sm" [type]="isSm() ? 'success' : 'danger'">sm: 576px</df-badge>
      <df-badge size="sm" [type]="isMd() ? 'success' : 'danger'">md: 768px</df-badge>
      <df-badge size="sm" [type]="isLg() ? 'success' : 'danger'">lg: 992px</df-badge>
      <df-badge size="sm" [type]="isXl() ? 'success' : 'danger'">xl: 1200px</df-badge>
      <df-badge size="sm" [type]="isXxl() ? 'success' : 'danger'">xxl: 1400px</df-badge>
    </div>
  \`
})
export class DfDemoMediaqueriesBreakpoints {
  readonly isSm = trackWindow('sm');
  readonly isMd = trackWindow('md');
  readonly isLg = trackWindow('lg');
  readonly isXl = trackWindow('xl');
  readonly isXxl = trackWindow('xxl');
}
`}];this.mainImport={name:`DfDemoMediaqueriesBreakpoints`,path:`mediaqueries-breakpoints`,tag:`df-demo-mediaqueries-breakpoints`};this.componentName=`MediaQueries`}static{this.ɵfac=function(o){return new(o||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`df-demo-mediaqueries-breakpoints-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(o,i){o&1&&(fv(0,_,1,0,`ng-template`,null,0,JN),lS(2,L,2,4,`df-portal-common-demo-compact`,1)(3,O,2,5,`df-portal-common-demo`,2)),o&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[y,j,L$1,en],encapsulation:2})}};var k=class d{constructor(){this.f1=`Basic Usage`;this.f2=`import { Component } from '@angular/core';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfButton } from '@design-factory/angular/button';

@Component({
  imports: [DfButton],
  template: \`
    <button dfButton [appearance]="isMd() ? 'solid' : 'outline'">Apply</button>
    @if (isMd()) {
      <button dfButton appearance="outline" class="ms-2">Cancel</button>
    }
  \`
})
export class DfDemoMediaqueriesBasic {
  readonly isMd = trackWindow('md');
}`;this.f3=`angular-ts`;this.f4=`Breakpoints`;this.f5=`Server Rendering`;this.f6=`readonly isLg = trackWindow('lg', true);`;this.f7=`typescript`;this.f8=`Conditional Display: CSS or JavaScript?`;this.f9=`<div class="d-md-none">Content hidden at md and larger breakpoints</div>`;this.f10=`html`;this.f11=`import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-hidden-containee',
  template: \`Hidden content\`
})
export class HiddenContainee implements OnInit {
  ngOnInit() {
    console.log('I am hidden but am still running!');
    // potential negative side-effect
  }
}

@Component({
  imports: [HiddenContainee],
  template: \`
    <div class="d-md-none">
      <app-hidden-containee />
    </div>
  \`
})
export class Container {}`;this.f12=`@Component({
  imports: [HiddenContainee],
  template: \`
    @if (!isMd()) {
      <app-hidden-containee />
    }
  \`
})
export class Container {
  readonly isMd = trackWindow('md');
}`;this.f13=`compact`}static{this.ɵfac=function(o){return new(o||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`md-route-components-mediaqueries-developer`]],decls:105,vars:15,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`],[3,`layout`]],template:function(o,i){o&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use `),$s(3,`code`),wN(4,`trackWindow`),bd(),wN(5,` from `),$s(6,`code`),wN(7,`@design-factory/angular/breakpoints`),bd(),wN(8,` to create a signal that returns `),$s(9,`code`),wN(10,`true`),bd(),wN(11,` when the viewport is at least the given breakpoint.`),Nv(12,`br`),wN(13,`The signal can be used to conditionally show elements, change appearances and more.`),bd(),$s(14,`div`,1),wN(15,`Note that `),$s(16,`code`),wN(17,`trackWindow`),bd(),wN(18,` must be called from an Angular injection context, such as a component, directive or service field.`),bd(),Nv(19,`df-portal-common-code`,2),$s(20,`div`,1),Nv(21,`br`)(22,`df-demo-mediaqueries-basic`),bd(),Nv(23,`df-portal-common-title`,0),$s(24,`div`,1)(25,`code`),wN(26,`trackWindow`),bd(),wN(27,` supports the following breakpoints:`),bd(),$s(28,`ul`),wN(29,`
`),$s(30,`li`)(31,`strong`),wN(32,`sm:`),bd(),wN(33,` >= 576px`),bd(),wN(34,`
`),$s(35,`li`)(36,`strong`),wN(37,`md:`),bd(),wN(38,` >= 768px`),bd(),wN(39,`
`),$s(40,`li`)(41,`strong`),wN(42,`lg:`),bd(),wN(43,` >= 992px`),bd(),wN(44,`
`),$s(45,`li`)(46,`strong`),wN(47,`xl:`),bd(),wN(48,` >= 1200px`),bd(),wN(49,`
`),$s(50,`li`)(51,`strong`),wN(52,`xxl:`),bd(),wN(53,` >= 1400px`),bd(),wN(54,`
`),bd(),wN(55,`
`),Nv(56,`df-demo-mediaqueries-breakpoints-wrapped`,3)(57,`df-portal-common-title`,0),$s(58,`div`,1),wN(59,`On the server, `),$s(60,`code`),wN(61,`trackWindow`),bd(),wN(62,` returns `),$s(63,`code`),wN(64,`false`),bd(),wN(65,` by default because there is no viewport to measure.
Pass an optional second boolean argument to choose a different server-rendered layout:`),bd(),Nv(66,`df-portal-common-code`,2),$s(67,`div`,1),wN(68,`In the browser, this argument is ignored and the signal tracks the actual viewport.`),bd(),Nv(69,`df-portal-common-title`,0),$s(70,`div`,1),wN(71,`Bootstrap lets you conditionally show content using CSS classes.`),bd(),Nv(72,`df-portal-common-code`,2),$s(73,`div`,1),Nv(74,`br`),wN(75,`So, when to use CSS classes vs `),$s(76,`code`),wN(77,`trackWindow`),bd(),wN(78,`?`),Nv(79,`br`),wN(80,`CSS classes should generally be used when the content is `),$s(81,`strong`),wN(82,`native HTML`),bd(),wN(83,` and does not include Angular components.`),bd(),$s(84,`div`,1),wN(85,`Indeed, Angular components inside of `),$s(86,`code`),wN(87,`d-none`),bd(),wN(88,` utilities will still be created and their lifecycle executed, potentially creating unwanted side effects.`),Nv(89,`br`),wN(90,`Here is an example where an unwanted `),$s(91,`code`),wN(92,`console.log`),bd(),wN(93,` still runs in a component hidden at `),$s(94,`code`),wN(95,`md`),bd(),wN(96,` and larger breakpoints:`),bd(),Nv(97,`df-portal-common-code`,2),$s(98,`div`,1),Nv(99,`br`),wN(100,`In this context, `),$s(101,`code`),wN(102,`trackWindow`),bd(),wN(103,` and Angular's control flow are recommended:`),bd(),Nv(104,`df-portal-common-code`,2)),o&2&&(Sv(`title`,i.f1),ib(19),Sv(`code`,i.f2)(`language`,i.f3),ib(4),Sv(`title`,i.f4),ib(33),Sv(`layout`,i.f13),ib(),Sv(`title`,i.f5),ib(9),Sv(`code`,i.f6)(`language`,i.f7),ib(3),Sv(`title`,i.f8),ib(3),Sv(`code`,i.f9)(`language`,i.f10),ib(25),Sv(`code`,i.f11)(`language`,i.f3),ib(7),Sv(`code`,i.f12)(`language`,i.f3))},dependencies:[r,p,u,g],encapsulation:2})}};export{k as default};