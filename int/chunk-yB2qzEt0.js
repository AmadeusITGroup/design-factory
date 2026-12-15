import{n as j$1,t as L}from"./chunk-Cm9LYJln.js";import{r as h,t as _}from"./chunk-C8CDb_4z.js";import{t as c}from"./chunk-DDZz5_Wx.js";import"./chunk-bKv5zsFQ.js";import"./chunk-nbDyqapC.js";import{$a as Sv,$s as wN,Fo as _d,Ho as bd,Ia as Ov,Ma as Nv,Ms as pS,Oi as en,Qa as Sp,Ta as Md,Vi as $s,Vs as sM,Wa as R$,Xi as EE,Yo as dS,_s as k$,di as Lt,fs as ib,ja as Np,ma as JS,no as TS,ns as gS,pa as JN,po as WS,rc as xv,ss as hS,ts as fv,xs as lS,ya as Kv}from"./main-WZZTA22C.js";import"./chunk-jfgWq12I.js";var I=class n{static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-breadcrumbs-deprecated-basic`]],decls:13,vars:0,consts:[[`aria-label`,`Breadcrumb example`],[1,`breadcrumb`],[1,`breadcrumb-item`],[`href`,`javascript:void(0);`,1,`df-breadcrumb-icon`],[`href`,`javascript:void(0);`],[`aria-current`,`page`,1,`breadcrumb-item`,`active`]],template:function(t,l){t&1&&(_d(0,`nav`,0)(1,`ul`,1)(2,`li`,2)(3,`a`,3),wN(4,` Previous Level`),Md()(),_d(5,`li`,2)(6,`a`,4),wN(7,`Level 1`),Md()(),_d(8,`li`,2)(9,`a`,4),wN(10,`Level 2`),Md()(),_d(11,`li`,5),wN(12,`Current Page`),Md()()())},encapsulation:2})}};function K(n,o){n&1&&Nv(0,`df-demo-breadcrumbs-deprecated-basic`)}function Q(n,o){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function X(n,o){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var N=class n{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`breadcrumbs-basic.html`,code:`<nav aria-label="Breadcrumb example">
  <ul class="breadcrumb">
    <li class="breadcrumb-item">
      <a class="df-breadcrumb-icon" href="javascript:void(0);"> Previous Level</a>
    </li>
    <li class="breadcrumb-item">
      <a href="javascript:void(0);">Level 1</a>
    </li>
    <li class="breadcrumb-item">
      <a href="javascript:void(0);">Level 2</a>
    </li>
    <li class="breadcrumb-item active" aria-current="page">Current Page</li>
  </ul>
</nav>
`},{name:`breadcrumbs-basic.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-breadcrumbs-deprecated-basic',
  templateUrl: './breadcrumbs-basic.html'
})
export class NgbdBreadcrumbsBasic {}
`}];this.mainImport={name:`NgbdBreadcrumbsBasic`,path:`breadcrumbs-basic`,tag:`df-demo-breadcrumbs-deprecated-basic`};this.componentName=`Breadcrumb`}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-breadcrumbs-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,K,1,0,`ng-template`,null,0,JN),lS(2,Q,2,4,`df-portal-common-demo-compact`,1)(3,X,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[I,j$1,L,en],encapsulation:2})}};function Y(n,o){if(n&1){let t=TS();_d(0,`li`,1)(1,`a`,4),Kv(`click`,function(){Sp(t);let O=WS().$implicit,J=WS();return Np(J.onItemClick(O))}),wN(2),Md()()}if(n&2){let t=WS().$implicit;ib(2),EE(t)}}function Z(n,o){if(n&1&&(_d(0,`li`,3),wN(1),Md()),n&2){let t=WS().$implicit;ib(),EE(t)}}function ee(n,o){if(n&1&&lS(0,Y,3,1,`li`,1)(1,Z,2,1,`li`,3),n&2){let t=o.$index,l=o.$count;dS(t!==l-1?0:1)}}var T=class n{constructor(){this.hierarchy=k$([`Level 1`,`Level 2`,`Level 3`,`Current Page`]);this.itemSelection=R$();this.activeItemIndex=0}onItemClick(o){this.activeItemIndex=this.hierarchy().indexOf(o),this.itemSelection.emit(o)}onArrowClick(){this.itemSelection.emit(this.hierarchy()[this.activeItemIndex>0?this.activeItemIndex-1:0])}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-breadcrumbs-deprecated-basic-in-out`]],inputs:{hierarchy:[1,`hierarchy`]},outputs:{itemSelection:`itemSelection`},decls:7,vars:0,consts:[[1,`breadcrumb`],[1,`breadcrumb-item`],[`href`,`javascript:void(0);`,1,`df-breadcrumb-icon`,3,`click`],[`aria-current`,`page`,1,`breadcrumb-item`,`active`],[`href`,`javascript:void(0);`,3,`click`]],template:function(t,l){t&1&&(_d(0,`div`)(1,`ul`,0)(2,`li`,1)(3,`a`,2),Kv(`click`,function(){return l.onArrowClick()}),wN(4,`Previous Level`),Md()(),hS(5,ee,2,1,null,null,pS),Md()()),t&2&&(ib(5),gS(l.hierarchy()))},encapsulation:2})}};function te(n,o){n&1&&Nv(0,`df-demo-breadcrumbs-deprecated-basic-in-out`)}function ne(n,o){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function ae(n,o){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var B=class n{constructor(){this.title=k$(`Using input/output`);this.layout=k$(`default`);this.files=[{name:`breadcrumbs-basic-in-out.html`,code:`<div>
  <ul class="breadcrumb">
    <li class="breadcrumb-item">
      <a class="df-breadcrumb-icon" href="javascript:void(0);" (click)="onArrowClick()">Previous Level</a>
    </li>
    @for (item of hierarchy(); track item; let lastItem = $last) {
      @if (!lastItem) {
        <li class="breadcrumb-item">
          <a href="javascript:void(0);" (click)="onItemClick(item)">{{ item }}</a>
        </li>
      } @else {
        <li class="breadcrumb-item active" aria-current="page">{{ item }}</li>
      }
    }
  </ul>
</div>
`},{name:`breadcrumbs-basic-in-out.ts`,code:`import { Component, input, output } from '@angular/core';

@Component({
  selector: 'df-demo-breadcrumbs-deprecated-basic-in-out',
  templateUrl: './breadcrumbs-basic-in-out.html'
})
export class NgbdBreadcrumbsBasicInOut {
  // Array of items to be displayed
  readonly hierarchy = input(['Level 1', 'Level 2', 'Level 3', 'Current Page']);
  // Event triggered on item click
  readonly itemSelection = output<string>();
  // Active item index
  private activeItemIndex = 0;

  onItemClick(item: string) {
    this.activeItemIndex = this.hierarchy().indexOf(item);
    this.itemSelection.emit(item);
  }

  onArrowClick() {
    this.itemSelection.emit(this.hierarchy()[this.activeItemIndex > 0 ? this.activeItemIndex - 1 : 0]);
  }
}
`}];this.mainImport={name:`NgbdBreadcrumbsBasicInOut`,path:`breadcrumbs-basic-in-out`,tag:`df-demo-breadcrumbs-deprecated-basic-in-out`};this.componentName=`Breadcrumb`}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-breadcrumbs-deprecated-basic-in-out-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,te,1,0,`ng-template`,null,0,JN),lS(2,ne,2,4,`df-portal-common-demo-compact`,1)(3,ae,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[T,j$1,L,en],encapsulation:2})}};var j=class n{static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-breadcrumbs-deprecated-sizes`]],decls:114,vars:0,consts:[[1,`breadcrumb`,`breadcrumb-sm`],[1,`breadcrumb-item`],[`href`,`javascript:void(0);`,1,`df-breadcrumb-icon`],[`href`,`javascript:void(0);`],[`aria-current`,`page`,1,`breadcrumb-item`,`active`],[1,`df-breadcrumb-item-icon`,`fa-light`,`fa-home`,`me-1`],[1,`breadcrumb`],[1,`df-breadcrumb-item-icon`,`fa-light`,`fa-home`],[1,`breadcrumb`,`breadcrumb-lg`]],template:function(t,l){t&1&&(_d(0,`h3`),wN(1,`Small`),Md(),_d(2,`ul`,0)(3,`li`,1)(4,`a`,2),wN(5,`Previous Level`),Md()(),_d(6,`li`,1)(7,`a`,3),wN(8,`Level 1`),Md()(),_d(9,`li`,1)(10,`a`,3),wN(11,`Level 2`),Md()(),_d(12,`li`,1)(13,`a`,3),wN(14,`Level 3`),Md()(),_d(15,`li`,4),wN(16,`Current Page`),Md()(),_d(17,`h3`),wN(18,`Small with icons`),Md(),_d(19,`ul`,0)(20,`li`,1)(21,`a`,2),wN(22,`Previous Level`),Md()(),_d(23,`li`,1)(24,`a`,3),xv(25,`span`,5),wN(26,`Level 1`),Md()(),_d(27,`li`,1)(28,`a`,3),xv(29,`span`,5),wN(30,`Level 2`),Md()(),_d(31,`li`,1)(32,`a`,3),xv(33,`span`,5),wN(34,`Level 3`),Md()(),_d(35,`li`,4),xv(36,`span`,5),wN(37,`Current Page `),Md()(),_d(38,`h3`),wN(39,`Default`),Md(),_d(40,`ul`,6)(41,`li`,1)(42,`a`,2),wN(43,`Previous Level`),Md()(),_d(44,`li`,1)(45,`a`,3),wN(46,`Level 1`),Md()(),_d(47,`li`,1)(48,`a`,3),wN(49,`Level 2`),Md()(),_d(50,`li`,1)(51,`a`,3),wN(52,`Level 3`),Md()(),_d(53,`li`,4),wN(54,`Current Page`),Md()(),_d(55,`h3`),wN(56,`Default with icons`),Md(),_d(57,`ul`,6)(58,`li`,1)(59,`a`,2),wN(60,`Previous Level`),Md()(),_d(61,`li`,1)(62,`a`,3),xv(63,`span`,7),wN(64,`Level 1`),Md()(),_d(65,`li`,1)(66,`a`,3),xv(67,`span`,7),wN(68,`Level 2`),Md()(),_d(69,`li`,1)(70,`a`,3),xv(71,`span`,7),wN(72,`Level 3`),Md()(),_d(73,`li`,4),xv(74,`span`,7),wN(75,`Current Page `),Md()(),_d(76,`h3`),wN(77,`Large`),Md(),_d(78,`ul`,8)(79,`li`,1)(80,`a`,2),wN(81,`Previous Level`),Md()(),_d(82,`li`,1)(83,`a`,3),wN(84,`Level 1`),Md()(),_d(85,`li`,1)(86,`a`,3),wN(87,`Level 2`),Md()(),_d(88,`li`,1)(89,`a`,3),wN(90,`Level 3`),Md()(),_d(91,`li`,4),wN(92,`Current Page`),Md()(),_d(93,`h3`),wN(94,`Large with icons`),Md(),_d(95,`ul`,8)(96,`li`,1)(97,`a`,2),wN(98,`Previous Level`),Md()(),_d(99,`li`,1)(100,`a`,3),xv(101,`span`,7),wN(102,`Level 1`),Md()(),_d(103,`li`,1)(104,`a`,3),xv(105,`span`,7),wN(106,`Level 2`),Md()(),_d(107,`li`,1)(108,`a`,3),xv(109,`span`,7),wN(110,`Level 3`),Md()(),_d(111,`li`,4),xv(112,`span`,7),wN(113,`Current Page `),Md()())},encapsulation:2})}};function ie(n,o){n&1&&Nv(0,`df-demo-breadcrumbs-deprecated-sizes`)}function me(n,o){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let t=WS(),l=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}function re(n,o){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let t=WS(),l=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,l)}}var P=class n{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`breadcrumbs-sizes.html`,code:`<h3>Small</h3>
<ul class="breadcrumb breadcrumb-sm">
  <li class="breadcrumb-item">
    <a class="df-breadcrumb-icon" href="javascript:void(0);">Previous Level</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);">Level 1</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);">Level 2</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);">Level 3</a>
  </li>
  <li class="breadcrumb-item active" aria-current="page">Current Page</li>
</ul>

<h3>Small with icons</h3>
<ul class="breadcrumb breadcrumb-sm">
  <li class="breadcrumb-item">
    <a class="df-breadcrumb-icon" href="javascript:void(0);">Previous Level</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);"><span class="df-breadcrumb-item-icon fa-light fa-home me-1"></span>Level 1</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);"><span class="df-breadcrumb-item-icon fa-light fa-home me-1"></span>Level 2</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);"><span class="df-breadcrumb-item-icon fa-light fa-home me-1"></span>Level 3</a>
  </li>
  <li class="breadcrumb-item active" aria-current="page">
    <span class="df-breadcrumb-item-icon fa-light fa-home me-1"></span>Current Page
  </li>
</ul>

<h3>Default</h3>
<ul class="breadcrumb">
  <li class="breadcrumb-item">
    <a class="df-breadcrumb-icon" href="javascript:void(0);">Previous Level</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);">Level 1</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);">Level 2</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);">Level 3</a>
  </li>
  <li class="breadcrumb-item active" aria-current="page">Current Page</li>
</ul>

<h3>Default with icons</h3>
<ul class="breadcrumb">
  <li class="breadcrumb-item">
    <a class="df-breadcrumb-icon" href="javascript:void(0);">Previous Level</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);"><span class="df-breadcrumb-item-icon fa-light fa-home"></span>Level 1</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);"><span class="df-breadcrumb-item-icon fa-light fa-home"></span>Level 2</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);"><span class="df-breadcrumb-item-icon fa-light fa-home"></span>Level 3</a>
  </li>
  <li class="breadcrumb-item active" aria-current="page">
    <span class="df-breadcrumb-item-icon fa-light fa-home"></span>Current Page
  </li>
</ul>

<h3>Large</h3>
<ul class="breadcrumb breadcrumb-lg">
  <li class="breadcrumb-item">
    <a class="df-breadcrumb-icon" href="javascript:void(0);">Previous Level</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);">Level 1</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);">Level 2</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);">Level 3</a>
  </li>
  <li class="breadcrumb-item active" aria-current="page">Current Page</li>
</ul>

<h3>Large with icons</h3>
<ul class="breadcrumb breadcrumb-lg">
  <li class="breadcrumb-item">
    <a class="df-breadcrumb-icon" href="javascript:void(0);">Previous Level</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);"><span class="df-breadcrumb-item-icon fa-light fa-home"></span>Level 1</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);"><span class="df-breadcrumb-item-icon fa-light fa-home"></span>Level 2</a>
  </li>
  <li class="breadcrumb-item">
    <a href="javascript:void(0);"><span class="df-breadcrumb-item-icon fa-light fa-home"></span>Level 3</a>
  </li>
  <li class="breadcrumb-item active" aria-current="page">
    <span class="df-breadcrumb-item-icon fa-light fa-home"></span>Current Page
  </li>
</ul>
`},{name:`breadcrumbs-sizes.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-breadcrumbs-deprecated-sizes',
  templateUrl: './breadcrumbs-sizes.html'
})
export class NgbdBreadcrumbsSizes {}
`}];this.mainImport={name:`NgbdBreadcrumbsSizes`,path:`breadcrumbs-sizes`,tag:`df-demo-breadcrumbs-deprecated-sizes`};this.componentName=`Breadcrumb`}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-breadcrumbs-deprecated-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,l){t&1&&(fv(0,ie,1,0,`ng-template`,null,0,JN),lS(2,me,2,4,`df-portal-common-demo-compact`,1)(3,re,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(l.layout()===`compact`?2:3))},dependencies:[j,j$1,L,en],encapsulation:2})}};var M=class n{static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`md-route-components-breadcrumb-deprecated-examples`]],decls:87,vars:0,consts:[[`routerLink`,`/components/link`],[`routerLink`,`/components/tabset`]],template:function(t,l){t&1&&(Nv(0,`df-demo-breadcrumbs-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Include the `),$s(8,`strong`),wN(9,`full navigational path`),bd(),wN(10,` from the homepage to the current page for desktop breakpoint.`),bd(),wN(11,`
`),$s(12,`li`),wN(13,`Use breadcrumb when a website hierarchy has `),$s(14,`strong`),wN(15,`3 or more levels`),bd(),wN(16,` of navigation.`),bd(),wN(17,`
`),$s(18,`li`),wN(19,`Place breadcrumb `),$s(20,`strong`),wN(21,`under the navigation bar`),bd(),wN(22,`.`),bd(),wN(23,`
`),$s(24,`li`)(25,`strong`),wN(26,`Left align`),bd(),wN(27,` breadcrumb with the first menu item.`),bd(),wN(28,`
`),$s(29,`li`),wN(30,`Have a `),$s(31,`strong`)(32,`a`,0),wN(33,`link`),bd(),wN(34,` for each level`),bd(),wN(35,` (except for the current page).`),bd(),wN(36,`
`),$s(37,`li`),wN(38,`Have a simple, `),$s(39,`strong`),wN(40,`one-character separator`),bd(),wN(41,` between each level. We use slash (/) character for that.`),bd(),wN(42,`
`),$s(43,`li`),wN(44,`Use the same `),$s(45,`strong`),wN(46,`page title`),bd(),wN(47,` in the breadcrumb.`),bd(),wN(48,`
`),$s(49,`li`),wN(50,`Use a `),$s(51,`strong`),wN(52,`text label`),bd(),wN(53,` instead of a link to indicate the page the user is on.`),bd(),wN(54,`
`),$s(55,`li`),wN(56,`Use the `),$s(57,`strong`),wN(58,`mobile version`),bd(),wN(59,` of the breadcrumb. The `),$s(60,`strong`)(61,`a`,0),wN(62,`link`),bd(),wN(63,` with the chevron`),bd(),wN(64,` allows user `),$s(65,`strong`),wN(66,`to go back to the previous visited page`),bd(),wN(67,`.`),bd(),wN(68,`
`),bd(),wN(69,`
`),bd(),wN(70,`
`),$s(71,`df-md-donts`)(72,`ul`),wN(73,`
`),$s(74,`li`),wN(75,`Don't use breadcrumb to `),$s(76,`strong`),wN(77,`replace navigation elements`),bd(),wN(78,` like primary, `),$s(79,`a`,1),wN(80,`tabset`),bd(),wN(81,` or others.`),bd(),wN(82,`
`),bd(),wN(83,`
`),bd(),wN(84,`
`),bd(),Nv(85,`df-demo-breadcrumbs-deprecated-basic-in-out-wrapped`)(86,`df-demo-breadcrumbs-deprecated-sizes-wrapped`))},dependencies:[N,c,_,Lt,h,B,P],encapsulation:2})}};export{M as default};