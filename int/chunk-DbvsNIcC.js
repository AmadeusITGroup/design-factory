import{t as c}from"./chunk-DTvDyG2L.js";import{n as j,t as L$1}from"./chunk-BWSpLIur.js";import{t as p}from"./chunk-D9wNlx6c.js";import{t as r}from"./chunk-DTZ9i6Vn.js";import"./chunk-CFo_ZR7g.js";import"./chunk-Qetc0F35.js";import{Ai as en,Cr as Ut,Cs as lS,Pa as Nv,Qi as EE,Ra as Ov,Sn as te$1,Ui as $s,Us as sM,Wo as bd,Zn as M$1,Zo as dS,bn as de$1,ga as JS,ha as JN,ho as WS,is as gS,ls as hS,ms as ib,pi as Lt,rs as fv,tc as wN,to as Sv,vn as p$1,xn as ne$1,yn as H,ys as k$}from"./main-SGWUJFZ6.js";var _=class i{static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-dropdown-basic`]],decls:13,vars:1,consts:[[`menu`,``],[3,`dfDropdownToggle`],[`dfDropdownItem`,``],[`dfDropdownItem`,``,`href`,`components/dropdown`,`active`,``],[`dfDropdownItem`,``,`disabled`,``]],template:function(t,a){if(t&1&&($s(0,`button`,1),wN(1,`Actions`),bd(),$s(2,`df-dropdown`,null,0)(4,`button`,2),wN(5,`Refresh`),bd(),$s(6,`button`,2),wN(7,`Duplicate`),bd(),Nv(8,`df-separator`),$s(9,`a`,3),wN(10,`Dropdown documentation`),bd(),$s(11,`button`,4),wN(12,`Unavailable action`),bd()()),t&2){let E=JS(3);Sv(`dfDropdownToggle`,E)}},dependencies:[H,te$1,de$1,ne$1,p$1],encapsulation:2})}};function V(i,d){i&1&&Nv(0,`df-demo-dropdown-basic`)}function X(i,d){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Y(i,d){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var z=class i{constructor(){this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`dropdown-basic.html`,code:`<button [dfDropdownToggle]="menu">Actions</button>
<df-dropdown #menu>
  <button dfDropdownItem>Refresh</button>
  <button dfDropdownItem>Duplicate</button>
  <df-separator />
  <a dfDropdownItem href="components/dropdown" active>Dropdown documentation</a>
  <button dfDropdownItem disabled>Unavailable action</button>
</df-dropdown>
`},{name:`dropdown-basic.ts`,code:`import { Component } from '@angular/core';
import {
  DfDropdown,
  DfDropdownItemButton,
  DfDropdownItemLink,
  DfDropdownToggle
} from '@design-factory/angular/dropdown';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-dropdown-basic',
  templateUrl: './dropdown-basic.html',
  imports: [DfDropdown, DfDropdownItemButton, DfDropdownItemLink, DfDropdownToggle, DfSeparator]
})
export class DfDemoDropdownBasic {}
`}];this.mainImport={name:`DfDemoDropdownBasic`,path:`dropdown-basic`,tag:`df-demo-dropdown-basic`};this.componentName=`Dropdown`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-dropdown-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,V,1,0,`ng-template`,null,0,JN),lS(2,X,2,4,`df-portal-common-demo-compact`,1)(3,Y,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[_,j,L$1,en],encapsulation:2})}};var N=class i{static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-dropdown-toggle`]],decls:26,vars:3,consts:[[`solidMenu`,``],[`outlineMenu`,``],[`iconMenu`,``],[1,`d-flex`,`flex-column`,`flex-sm-row`,`align-items-start`,`gap-3`],[`appearance`,`solid`,3,`dfDropdownToggle`],[`dfDropdownItem`,``],[`appearance`,`outline`,3,`dfDropdownToggle`],[1,`icon-df-bluetooth`]],template:function(t,a){if(t&1&&($s(0,`div`,3)(1,`button`,4),wN(2,`Solid`),bd(),$s(3,`df-dropdown`,null,0)(5,`button`,5),wN(6,`Primary action`),bd(),$s(7,`button`,5),wN(8,`Secondary action`),bd()(),$s(9,`button`,6),wN(10,`Outline`),bd(),$s(11,`df-dropdown`,null,1)(13,`button`,5),wN(14,`Primary action`),bd(),$s(15,`button`,5),wN(16,`Secondary action`),bd()(),$s(17,`button`,6),Nv(18,`df-icon`,7),wN(19,` With icon `),bd(),$s(20,`df-dropdown`,null,2)(22,`button`,5),wN(23,`Primary action`),bd(),$s(24,`button`,5),wN(25,`Secondary action`),bd()()()),t&2){let E=JS(4),K=JS(12),Q=JS(21);ib(),Sv(`dfDropdownToggle`,E),ib(8),Sv(`dfDropdownToggle`,K),ib(8),Sv(`dfDropdownToggle`,Q)}},dependencies:[H,te$1,ne$1,Ut],encapsulation:2})}};function Z(i,d){i&1&&Nv(0,`df-demo-dropdown-toggle`)}function ee(i,d){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function te(i,d){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var M=class i{constructor(){this.title=k$(`Toggle Appearance`);this.layout=k$(`default`);this.files=[{name:`dropdown-toggle.html`,code:`<div class="d-flex flex-column flex-sm-row align-items-start gap-3">
  <button [dfDropdownToggle]="solidMenu" appearance="solid">Solid</button>
  <df-dropdown #solidMenu>
    <button dfDropdownItem>Primary action</button>
    <button dfDropdownItem>Secondary action</button>
  </df-dropdown>

  <button [dfDropdownToggle]="outlineMenu" appearance="outline">Outline</button>
  <df-dropdown #outlineMenu>
    <button dfDropdownItem>Primary action</button>
    <button dfDropdownItem>Secondary action</button>
  </df-dropdown>

  <button [dfDropdownToggle]="iconMenu" appearance="outline">
    <df-icon class="icon-df-bluetooth" />
    With icon
  </button>
  <df-dropdown #iconMenu>
    <button dfDropdownItem>Primary action</button>
    <button dfDropdownItem>Secondary action</button>
  </df-dropdown>
</div>
`},{name:`dropdown-toggle.ts`,code:`import { Component } from '@angular/core';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'df-demo-dropdown-toggle',
  templateUrl: './dropdown-toggle.html',
  imports: [DfDropdown, DfDropdownItemButton, DfDropdownToggle, DfIcon]
})
export class DfDemoDropdownToggle {}
`}];this.mainImport={name:`DfDemoDropdownToggle`,path:`dropdown-toggle`,tag:`df-demo-dropdown-toggle`};this.componentName=`Dropdown`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-dropdown-toggle-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,Z,1,0,`ng-template`,null,0,JN),lS(2,ee,2,4,`df-portal-common-demo-compact`,1)(3,te,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[N,j,L$1,en],encapsulation:2})}};var oe=(i,d)=>d.size;function ne(i,d){if(i&1&&($s(0,`button`,2),wN(1),bd(),$s(2,`df-dropdown`,3,0)(4,`button`,4),wN(5,`First item`),bd(),$s(6,`button`,4),wN(7,`Second item`),bd()()),i&2){let t=d.$implicit,a=JS(3);Sv(`dfDropdownToggle`,a)(`size`,t.size),ib(),EE(t.label),ib(),Sv(`size`,t.size)}}var B=class i{constructor(){this.sizes=[{label:`Small`,size:`sm`},{label:`Default`,size:`md`},{label:`Large`,size:`lg`}]}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-dropdown-sizes`]],decls:3,vars:0,consts:[[`menu`,``],[1,`d-flex`,`flex-column`,`flex-sm-row`,`align-items-start`,`gap-3`],[3,`dfDropdownToggle`,`size`],[3,`size`],[`dfDropdownItem`,``]],template:function(t,a){t&1&&($s(0,`div`,1),hS(1,ne,8,4,null,null,oe),bd()),t&2&&(ib(),gS(a.sizes))},dependencies:[H,te$1,ne$1],encapsulation:2})}};function ie(i,d){i&1&&Nv(0,`df-demo-dropdown-sizes`)}function ae(i,d){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function me(i,d){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var k=class i{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`dropdown-sizes.html`,code:`<div class="d-flex flex-column flex-sm-row align-items-start gap-3">
  @for (demo of sizes; track demo.size) {
    <button [dfDropdownToggle]="menu" [size]="demo.size">{{ demo.label }}</button>
    <df-dropdown #menu [size]="demo.size">
      <button dfDropdownItem>First item</button>
      <button dfDropdownItem>Second item</button>
    </df-dropdown>
  }
</div>
`},{name:`dropdown-sizes.ts`,code:`import { Component } from '@angular/core';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import type { DfDropdownSize } from '@design-factory/angular/dropdown';

interface DropdownSizeDemo {
  label: string;
  size: DfDropdownSize;
}

@Component({
  selector: 'df-demo-dropdown-sizes',
  templateUrl: './dropdown-sizes.html',
  imports: [DfDropdown, DfDropdownItemButton, DfDropdownToggle]
})
export class DfDemoDropdownSizes {
  readonly sizes: DropdownSizeDemo[] = [
    { label: 'Small', size: 'sm' },
    { label: 'Default', size: 'md' },
    { label: 'Large', size: 'lg' }
  ];
}
`}];this.mainImport={name:`DfDemoDropdownSizes`,path:`dropdown-sizes`,tag:`df-demo-dropdown-sizes`};this.componentName=`Dropdown`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-dropdown-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,ie,1,0,`ng-template`,null,0,JN),lS(2,ae,2,4,`df-portal-common-demo-compact`,1)(3,me,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[B,j,L$1,en],encapsulation:2})}};var O=class i{static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-dropdown-split`]],decls:12,vars:1,consts:[[`menu`,``],[`aria-label`,`Split button`],[`dfButton`,``],[`aria-label`,`More save options`,3,`dfDropdownToggle`],[`dfDropdownItem`,``]],template:function(t,a){if(t&1&&($s(0,`df-button-group`,1)(1,`button`,2),wN(2,`Save`),bd(),Nv(3,`button`,3),bd(),$s(4,`df-dropdown`,null,0)(6,`button`,4),wN(7,`Save and close`),bd(),$s(8,`button`,4),wN(9,`Save as draft`),bd(),$s(10,`button`,4),wN(11,`Save as template`),bd()()),t&2){let E=JS(5);ib(3),Sv(`dfDropdownToggle`,E)}},dependencies:[M$1,c,H,te$1,ne$1],encapsulation:2})}};function re(i,d){i&1&&Nv(0,`df-demo-dropdown-split`)}function de(i,d){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function pe(i,d){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var P=class i{constructor(){this.title=k$(`Split Button`);this.layout=k$(`default`);this.files=[{name:`dropdown-split.html`,code:`<df-button-group aria-label="Split button">
  <button dfButton>Save</button>
  <button [dfDropdownToggle]="menu" aria-label="More save options"></button>
</df-button-group>
<df-dropdown #menu>
  <button dfDropdownItem>Save and close</button>
  <button dfDropdownItem>Save as draft</button>
  <button dfDropdownItem>Save as template</button>
</df-dropdown>
`},{name:`dropdown-split.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';

@Component({
  selector: 'df-demo-dropdown-split',
  templateUrl: './dropdown-split.html',
  imports: [DfButton, DfButtonGroup, DfDropdown, DfDropdownItemButton, DfDropdownToggle]
})
export class DfDemoDropdownSplit {}
`}];this.mainImport={name:`DfDemoDropdownSplit`,path:`dropdown-split`,tag:`df-demo-dropdown-split`};this.componentName=`Dropdown`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-dropdown-split-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,re,1,0,`ng-template`,null,0,JN),lS(2,de,2,4,`df-portal-common-demo-compact`,1)(3,pe,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[O,j,L$1,en],encapsulation:2})}};var L=class i{constructor(){this.f1=`Basic Usage`;this.f2=`<button [dfDropdownToggle]="menu">Actions</button>
<df-dropdown #menu>
  <button dfDropdownItem>Refresh</button>
  <a dfDropdownItem href="/settings">Settings</a>
</df-dropdown>`;this.f3=`angular-html`;this.f4=`Toggle Appearance`;this.f5=`Sizes`;this.f6=`Split Button`;this.f7=`<df-button-group aria-label="Split button">
  <button dfButton>Save</button>
  <button [dfDropdownToggle]="menu" aria-label="More save options"></button>
</df-button-group>
<df-dropdown #menu>
  <button dfDropdownItem>Save and close</button>
  <button dfDropdownItem>Save as draft</button>
</df-dropdown>`;this.f8=`Controlled State`;this.f9=`<button [dfDropdownToggle]="menu">Actions</button>
<df-dropdown #menu [opened]="opened" (openedChange)="opened = $event">...</df-dropdown>`;this.f10=`Accessibility`;this.f11=`<button [dfDropdownToggle]="menu">Choose color</button>
<df-dropdown #menu role="listbox">
  <button dfDropdownItem aria-selected="true">Red</button>
  <button dfDropdownItem aria-selected="false">Green</button>
  <button dfDropdownItem aria-selected="false">Blue</button>
</df-dropdown>`;this.f12=`compact`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`md-route-components-dropdown-developer`]],decls:128,vars:18,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`],[3,`layout`],[`routerLink`,`/components/buttongroup`]],template:function(t,a){t&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use `),$s(3,`code`),wN(4,`<df-dropdown>`),bd(),wN(5,` for the menu content and connect it to a native button with `),$s(6,`code`),wN(7,`[dfDropdownToggle]`),bd(),wN(8,`. Use
`),$s(9,`code`),wN(10,`button[dfDropdownItem]`),bd(),wN(11,` for commands and `),$s(12,`code`),wN(13,`a[dfDropdownItem]`),bd(),wN(14,` for navigation items.`),bd(),Nv(15,`df-portal-common-code`,2)(16,`df-demo-dropdown-basic-wrapped`,3)(17,`df-portal-common-title`,0),$s(18,`div`,1),wN(19,`The dropdown toggle uses the DF button styling inputs. Set `),$s(20,`code`),wN(21,`appearance`),bd(),wN(22,`, `),$s(23,`code`),wN(24,`variant`),bd(),wN(25,`, `),$s(26,`code`),wN(27,`size`),bd(),wN(28,`, `),$s(29,`code`),wN(30,`transparent`),bd(),wN(31,` and `),$s(32,`code`),wN(33,`mirror`),bd(),wN(34,`
on the toggle button the same way you would for a regular button.`),bd(),Nv(35,`df-demo-dropdown-toggle-wrapped`,3)(36,`df-portal-common-title`,0),$s(37,`div`,1),wN(38,`Set `),$s(39,`code`),wN(40,`size`),bd(),wN(41,` on both the toggle and the dropdown menu when the entire control needs to render in a different size.`),bd(),Nv(42,`df-demo-dropdown-sizes-wrapped`,3)(43,`df-portal-common-title`,0),$s(44,`div`,1),wN(45,`Pair a primary action with a dropdown of related actions by composing the toggle with
`),$s(46,`a`,4)(47,`code`),wN(48,`df-button-group`),bd()(),wN(49,`. The toggle inherits the group `),$s(50,`code`),wN(51,`appearance`),bd(),wN(52,`, `),$s(53,`code`),wN(54,`size`),bd(),wN(55,` and `),$s(56,`code`),wN(57,`mirror`),bd(),wN(58,`, so
they only need to be set once on the group.`),bd(),Nv(59,`df-portal-common-code`,2)(60,`df-demo-dropdown-split-wrapped`,3)(61,`df-portal-common-title`,0),$s(62,`div`,1),wN(63,`Use `),$s(64,`code`),wN(65,`[opened]`),bd(),wN(66,` and `),$s(67,`code`),wN(68,`(openedChange)`),bd(),wN(69,` when the open state is owned by the parent component. Use `),$s(70,`code`),wN(71,`open()`),bd(),wN(72,`, `),$s(73,`code`),wN(74,`close()`),bd(),wN(75,` or
`),$s(76,`code`),wN(77,`toggle()`),bd(),wN(78,` when you need to open or close the menu programmatically.`),bd(),Nv(79,`df-portal-common-code`,2)(80,`df-portal-common-title`,0),$s(81,`div`,1),wN(82,`When `),$s(83,`code`),wN(84,`role`),bd(),wN(85,` is set, the component applies its value as `),$s(86,`code`),wN(87,`aria-haspopup`),bd(),wN(88,` on the toggle and as `),$s(89,`code`),wN(90,`role`),bd(),wN(91,` on the rendered
popup. Items automatically receive `),$s(92,`code`),wN(93,`menuitem`),bd(),wN(94,` for `),$s(95,`code`),wN(96,`menu`),bd(),wN(97,`, `),$s(98,`code`),wN(99,`option`),bd(),wN(100,` for `),$s(101,`code`),wN(102,`listbox`),bd(),wN(103,`, and `),$s(104,`code`),wN(105,`treeitem`),bd(),wN(106,` for `),$s(107,`code`),wN(108,`tree`),bd(),wN(109,`.
An explicit item role takes precedence; use `),$s(110,`code`),wN(111,`[role]`),bd(),wN(112,` for dynamic overrides. For `),$s(113,`code`),wN(114,`grid`),bd(),wN(115,` and `),$s(116,`code`),wN(117,`dialog`),bd(),wN(118,`, supply the
appropriate item roles and structure.
Leave `),$s(119,`code`),wN(120,`role`),bd(),wN(121,` unset for other content, such as a form or a list of links. Provide any additional states required by
the chosen pattern, such as `),$s(122,`code`),wN(123,`aria-selected`),bd(),wN(124,` for listbox options.`),bd(),$s(125,`div`,1),wN(126,`For example:`),bd(),Nv(127,`df-portal-common-code`,2)),t&2&&(Sv(`title`,a.f1),ib(15),Sv(`code`,a.f2)(`language`,a.f3),ib(),Sv(`layout`,a.f12),ib(),Sv(`title`,a.f4),ib(18),Sv(`layout`,a.f12),ib(),Sv(`title`,a.f5),ib(6),Sv(`layout`,a.f12),ib(),Sv(`title`,a.f6),ib(16),Sv(`code`,a.f7)(`language`,a.f3),ib(),Sv(`layout`,a.f12),ib(),Sv(`title`,a.f8),ib(18),Sv(`code`,a.f9)(`language`,a.f3),ib(),Sv(`title`,a.f10),ib(47),Sv(`code`,a.f11)(`language`,a.f3))},dependencies:[r,p,z,M,k,Lt,P],encapsulation:2})}};export{L as default};