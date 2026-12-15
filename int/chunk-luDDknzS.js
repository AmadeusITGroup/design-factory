import{t as c}from"./chunk-DdU3vX_E.js";import{n as j,t as L}from"./chunk-BYjrM6Vd.js";import{t as p}from"./chunk-C7fLrJap.js";import{t as P}from"./chunk-cxUW3Eif.js";import{t as r}from"./chunk-D8AHBVe_.js";import"./chunk-DVRlXJ5W.js";import{$a as Sv,$s as wN,Ho as bd,Ls as q$,Ma as Nv,Ro as aE,Vi as $s,Vs as sM,Yo as dS,_s as k$,di as Lt,fs as ib,po as WS,xs as lS}from"./main-QVZUXMDL.js";import"./chunk-CRxrZgbS.js";function I(o,p){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function T(o,p){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var y=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Basic with icon`);this.layout=k$(`default`);this.files=[{name:`routes.ts`,code:`import { Component } from '@angular/core';
import type { Routes } from '@angular/router';

@Component({
  template: \`Home Page\`
})
export class Home {}

@Component({
  template: \`Sub Link 1 Page\`
})
export class SubLink1 {}

@Component({
  template: \`Sub Sub Link 1 Page\`
})
export class SubSubLink1 {}

@Component({
  template: \`Sub Link 2 Page\`
})
export class SubLink2 {}

@Component({
  template: \`Sub Sub Link 2 Page\`
})
export class SubSubLink2 {}

@Component({
  template: \`Link 1 Page\`
})
export class Link1 {}

export const childRoutes: Routes = [
  { path: '', component: Home },
  { path: 'item-1/sub-link-1', component: SubLink1 },
  { path: 'item-1/sub-item-1/sub-sub-link-1', component: SubSubLink1 },
  { path: 'item-2/sub-link-2', component: SubLink2 },
  { path: 'item-2/sub-item-2/sub-sub-link-2', component: SubSubLink2 },
  { path: 'link-1', component: Link1 }
];
`},{name:`sidenav-basic-with-icon.html`,code:`<!-- such a div is used to content the whole app including sidenav and topnav -->
<div class="df-app-container d-flex flex-column w-100 vh-100">
  <df-topnav
    mainNavStyle="mirror"
    showToggle
    [navExpanded]="!sidenav.isMinimized()"
    (navExpandedChange)="sidenav.toggleMinimize(!$event)"
  >
    <df-topnav-brand product="Design Factory" />
  </df-topnav>

  <div class="d-flex flex-grow-1 w-100" style="min-height: 0">
    <df-sidenav #sidenav class="df-sidenav-light-sky">
      <df-sidenav-item label="Item 1" icon="fa-home">
        <df-sidenav-link label="Home" linkPath="." [routerLinkActiveOptions]="{ exact: true }" />
        <df-sidenav-link label="Sub Link 1" linkPath="./item-1/sub-link-1" />
        <df-sidenav-item label="Sub item 1">
          <df-sidenav-link label="Sub Sub Link 1" linkPath="./item-1/sub-item-1/sub-sub-link-1" />
        </df-sidenav-item>
      </df-sidenav-item>
      <df-sidenav-item label="Item 2" icon="fa-cheese-swiss">
        <df-sidenav-link label="Sub Link 2" linkPath="./item-2/sub-link-2" />
        <df-sidenav-item label="Sub item 2">
          <df-sidenav-link label="Sub Sub Link 2" linkPath="./item-2/sub-item-2/sub-sub-link-2" />
        </df-sidenav-item>
      </df-sidenav-item>
      <df-sidenav-link label="Link 1" linkPath="./link-1" icon="fa-star" />
    </df-sidenav>
    <main class="main-content p-7">
      <h1>Main content</h1>
      <router-outlet />
    </main>
  </div>
</div>
`},{name:`sidenav-basic-with-icon.ts`,code:`import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent } from '@design-factory/angular/sidenav';
import { DfTopNav, DfTopNavBrand } from '@design-factory/angular/topnav';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-sidenav-basic-with-icon',
  templateUrl: './sidenav-basic-with-icon.html',
  imports: [DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent, DfTopNav, DfTopNavBrand, RouterOutlet]
})
export class DfDemoSidenavBasicWithIcon {}
`}];this.mainImport={name:`DfDemoSidenavBasicWithIcon`,path:`sidenav-basic-with-icon`,tag:`df-demo-sidenav-basic-with-icon`};this.componentName=`Sidenav`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-sidenav-basic-with-icon-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,m){e&1&&lS(0,I,3,9,`df-portal-common-demo-compact`,0)(1,T,3,10,`df-portal-common-demo`,1),e&2&&dS(m.layout()===`compact`?0:1)},dependencies:[j,L,c],encapsulation:2})}};function E(o,p){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function M(o,p){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var x=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Basic no icon`);this.layout=k$(`default`);this.files=[{name:`routes.ts`,code:`import { Component } from '@angular/core';
import type { Routes } from '@angular/router';

@Component({
  template: \`Home Page\`
})
export class Home {}

@Component({
  template: \`Sub Link 1 Page\`
})
export class SubLink1 {}

@Component({
  template: \`Sub Sub Link 1 Page\`
})
export class SubSubLink1 {}

@Component({
  template: \`Sub Link 2 Page\`
})
export class SubLink2 {}

@Component({
  template: \`Sub Sub Link 2 Page\`
})
export class SubSubLink2 {}

@Component({
  template: \`Link 1 Page\`
})
export class Link1 {}

@Component({
  template: \`Link 2 Page\`
})
export class Link2 {}

@Component({
  template: \`Link 3 Page\`
})
export class Link3 {}

@Component({
  template: \`Link 4 Page\`
})
export class Link4 {}

@Component({
  template: \`Link 5 Page\`
})
export class Link5 {}

@Component({
  template: \`Link 6 Page\`
})
export class Link6 {}

@Component({
  template: \`Link 7 Page\`
})
export class Link7 {}

@Component({
  template: \`Link 8 Page\`
})
export class Link8 {}

@Component({
  template: \`Link 9 Page\`
})
export class Link9 {}

@Component({
  template: \`Link 10 Page\`
})
export class Link10 {}

export const childRoutes: Routes = [
  { path: '', component: Home },
  { path: 'item-1/sub-link-1', component: SubLink1 },
  { path: 'item-1/sub-item-1/sub-sub-link-1', component: SubSubLink1 },
  { path: 'item-2/sub-link-2', component: SubLink2 },
  { path: 'item-2/sub-item-2/sub-sub-link-2', component: SubSubLink2 },
  { path: 'link-1', component: Link1 },
  { path: 'link-2', component: Link2 },
  { path: 'link-3', component: Link3 },
  { path: 'link-4', component: Link4 },
  { path: 'link-5', component: Link5 },
  { path: 'link-6', component: Link6 },
  { path: 'link-7', component: Link7 },
  { path: 'link-8', component: Link8 },
  { path: 'link-9', component: Link9 },
  { path: 'link-10', component: Link10 }
];
`},{name:`sidenav-basic-no-icon.html`,code:`<!-- such a div is used to content the whole app including sidenav and topnav -->
<div class="df-app-container d-flex flex-column w-100 vh-100">
  <df-topnav
    mainNavStyle="mirror"
    showToggle
    [navExpanded]="!sidenav.isMinimized()"
    (navExpandedChange)="sidenav.toggleMinimize(!$event)"
  >
    <df-topnav-brand product="Design Factory" />
  </df-topnav>

  <div class="d-flex flex-grow-1 w-100" style="min-height: 0">
    <df-sidenav #sidenav>
      <df-sidenav-item label="Item 1">
        <df-sidenav-link label="Home" linkPath="." [routerLinkActiveOptions]="{ exact: true }" />
        <df-sidenav-item label="Sub item 1">
          <df-sidenav-link label="Sub Sub Link 1" linkPath="./item-1/sub-item-1/sub-sub-link-1" />
        </df-sidenav-item>
      </df-sidenav-item>
      <df-sidenav-item label="Item 2">
        <df-sidenav-link label="Sub Link 2" linkPath="./item-2/sub-link-2" />
        <df-sidenav-item label="Sub item 2">
          <df-sidenav-link label="Sub Sub Link 2" linkPath="./item-2/sub-item-2/sub-sub-link-2" />
        </df-sidenav-item>
      </df-sidenav-item>
      <df-sidenav-link label="Link 1" linkPath="./link-1" />
      <df-sidenav-link label="Link 2" linkPath="./link-2" />
      <df-sidenav-link label="Link 3" linkPath="./link-3" />
      <df-sidenav-link label="Link 4" linkPath="./link-4" />
      <df-sidenav-link label="Link 5" linkPath="./link-5" />
      <df-sidenav-link label="Link 6" linkPath="./link-6" />
      <df-sidenav-link label="Link 7" linkPath="./link-7" />
      <df-sidenav-link label="Link 8" linkPath="./link-8" />
      <df-sidenav-link label="Link 9" linkPath="./link-9" />
      <df-sidenav-link label="Link 10" linkPath="./link-10" />
    </df-sidenav>
    <main class="main-content p-7">
      <h1>Main content</h1>
      <router-outlet />
    </main>
  </div>
</div>
`},{name:`sidenav-basic-no-icon.ts`,code:`import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent } from '@design-factory/angular/sidenav';
import { DfTopNav, DfTopNavBrand } from '@design-factory/angular/topnav';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-sidenav-basic-no-icon',
  templateUrl: './sidenav-basic-no-icon.html',
  imports: [DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent, DfTopNav, DfTopNavBrand, RouterOutlet]
})
export class DfDemoSidenavBasicNoIcon {}
`}];this.mainImport={name:`DfDemoSidenavBasicNoIcon`,path:`sidenav-basic-no-icon`,tag:`df-demo-sidenav-basic-no-icon`};this.componentName=`Sidenav`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-sidenav-basic-no-icon-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,m){e&1&&lS(0,E,3,9,`df-portal-common-demo-compact`,0)(1,M,3,10,`df-portal-common-demo`,1),e&2&&dS(m.layout()===`compact`?0:1)},dependencies:[j,L,c],encapsulation:2})}};var S=class o{constructor(){this.f1=`Basic Usage`;this.f2=`<!-- Angular Router navigation (default) -->
<df-sidenav-link linkPath="/settings" label="Settings" />

<!-- Native same-tab link; does not require Angular Router providers -->
<df-sidenav-link linkMode="href" linkPath="/settings" label="Settings" [active]="isSettingsPage()" />

<!-- Native external link; opens in a new tab and shows the external-link affordance -->
<df-sidenav-link linkMode="external" linkPath="https://example.com" label="Help" />`;this.f3=`html`;this.f4=`tip`;this.f5=`Please note that all examples of the Sidenav are responsive and adaptive.`;this.f6=`Example with icon`;this.f7=`/demos/sidenav-basic-with-icon`;this.f8=`500`;this.f9=`Example without icon`;this.f10=`/demos/sidenav-basic-no-icon`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`md-route-components-sidenav-developer`]],decls:68,vars:11,consts:[[3,`type`,`title`],[1,`mb-5`],[3,`title`],[`routerLink`,`/components/topnav/overview`],[`routerLink`,`/patterns/navigation-pattern/overview`],[`href`,`https://github.com/AmadeusITGroup/design-factory/blob/main/projects/angular/components/src/sidenav/sidenav-item/sidenav-item.component.ts`,`target`,`_blank`],[`href`,`https://github.com/AmadeusITGroup/design-factory/blob/main/projects/angular/components/src/sidenav/sidenav-link.component.ts`,`target`,`_blank`],[3,`title`,`url`,`height`],[1,`mt-8`,`mb-6`],[3,`code`,`language`]],template:function(e,m){e&1&&($s(0,`df-md-alert`,0)(1,`div`,1),wN(2,`Open them in a new tab with the button `),$s(3,`strong`),wN(4,`Open in new tab`),bd(),wN(5,` to observe the layout on different screen breakpoints.`),Nv(6,`br`),wN(7,`If you toggle `),$s(8,`code`),wN(9,`Device toolbar`),bd(),wN(10,` in the `),$s(11,`strong`),wN(12,`Developer Tools`),bd(),wN(13,` and refresh the page the Sidenav will use the mobile layout.`),bd()(),Nv(14,`df-portal-common-title`,2),$s(15,`div`,1),wN(16,`SideNav should be used together with `),$s(17,`a`,3),wN(18,`TopNav`),bd(),wN(19,` as a part of the `),$s(20,`a`,4),wN(21,`Navigation Pattern`),bd(),wN(22,`.`),bd(),$s(23,`div`,1),wN(24,`SideNav has two main elements:`),bd(),$s(25,`ul`),wN(26,`
`),$s(27,`li`)(28,`a`,5),wN(29,`SidenavItemComponent`),bd(),wN(30,` - should be nested inside the SideNav and is a container for the Links`),bd(),wN(31,`
`),$s(32,`li`)(33,`a`,6),wN(34,`SidenavLinkComponent`),bd(),wN(35,` - should be nested inside the SideNav and is a leaf component that handles navigation`),bd(),wN(36,`
`),bd(),wN(37,`
`),$s(38,`div`,1),wN(39,`Both of these elements can contain icon, although it is allowed only on the root level (not nested). When collapsed the presense of the icon impacts the display by showing only respecive icon and having a bigger width. Below you can observe examples with and without icons respectively.`),bd(),Nv(40,`df-demo-sidenav-basic-with-icon-wrapped`,7)(41,`df-demo-sidenav-basic-no-icon-wrapped`,7),$s(42,`h3`,8),wN(43,`Link navigation modes`),bd(),$s(44,`div`,1)(45,`code`),wN(46,`df-sidenav-link`),bd(),wN(47,` uses Angular Router navigation by default. Use `),$s(48,`code`),wN(49,`linkMode`),bd(),wN(50,` to select a different navigation model:`),bd(),Nv(51,`df-portal-common-code`,9),$s(52,`div`,1)(53,`code`),wN(54,`href`),bd(),wN(55,` and `),$s(56,`code`),wN(57,`external`),bd(),wN(58,` links do not derive their active state from Angular Router. Provide the optional `),$s(59,`code`),wN(60,`active`),bd(),wN(61,` input when the active link should be highlighted or its parent section should be expanded. The existing `),$s(62,`code`),wN(63,`external`),bd(),wN(64,` input forces external-link behavior and takes precedence over `),$s(65,`code`),wN(66,`linkMode`),bd(),wN(67,`.`),bd()),e&2&&(Sv(`type`,m.f4)(`title`,m.f5),ib(14),Sv(`title`,m.f1),ib(26),Sv(`title`,m.f6)(`url`,m.f7)(`height`,m.f8),ib(),Sv(`title`,m.f9)(`url`,m.f10)(`height`,m.f8),ib(10),Sv(`code`,m.f2)(`language`,m.f3))},dependencies:[r,p,P,Lt,y,x],encapsulation:2})}};export{S as default};