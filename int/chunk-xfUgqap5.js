import{t as c}from"./chunk-B-KmAyg-.js";import{n as j,t as L}from"./chunk-Dg8-btgR.js";import{Bo as aE,Cs as lS,Pa as Nv,Ui as $s,Us as sM,Wo as bd,Zo as dS,ho as WS,ms as ib,to as Sv,ys as k$,zs as q$}from"./main-UKKWR5MP.js";function x(n,a){if(n&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),n&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function P(n,a){if(n&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),n&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var b=class n{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Overlay Basic`);this.layout=k$(`default`);this.files=[{name:`drawer-overlay-basic.html`,code:`<df-drawer #drawer resizable [position]="drawerPosition()">
  <ng-template dfDrawerHeader>
    <h2>Title goes here</h2>
    <button
      dfIconButton
      appearance="text"
      class="ms-auto fa-xmark"
      (click)="drawer.close()"
      aria-label="Close Drawer"
    ></button>
  </ng-template>

  <ng-template dfDrawerFooter>
    <button dfButton appearance="outline" class="m-3">Secondary</button>
    <button dfButton class="m-3">Primary</button>
  </ng-template>
</df-drawer>
<div class="p-7">
  <div class="d-flex align-items-center">
    <df-label [for]="positionSelect" class="me-3">Position:</df-label>
    <df-select #positionSelect class="w-auto" [options]="drawerPositions" [formField]="drawerPositionForm" />
  </div>

  <button dfButton class="mt-3" (click)="drawer.open()">Toggle Drawer</button>
</div>
`},{name:`drawer-overlay-basic.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal, ViewEncapsulation } from '@angular/core';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import {
  DfDrawer,
  DfDrawerFooterTemplate,
  DfDrawerHeaderTemplate,
  DfDrawerPosition
} from '@design-factory/angular/drawer';
import { DfSelect } from '@design-factory/angular/select';
import { FormField, form } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-drawer-overlay-basic',
  templateUrl: './drawer-overlay-basic.html',
  imports: [
    DfDrawer,
    DfDrawerHeaderTemplate,
    DfDrawerFooterTemplate,
    FormField,
    DfButton,
    DfIconButton,
    DfLabel,
    DfSelect
  ],
  encapsulation: ViewEncapsulation.None,
  styles: \`
    .df-drawer.df-inline-start {
      --df-drawer-min-size: 250px;
    }
  \`
})
export class DfDemoDrawerOverlayBasic {
  readonly drawerPositions: readonly DfDrawerPosition[] = ['inline-start', 'inline-end', 'block-start', 'block-end'];
  readonly drawerPosition = signal<DfDrawerPosition>('inline-start');
  readonly drawerPositionForm = form(this.drawerPosition);
}
`}];this.mainImport={name:`DfDemoDrawerOverlayBasic`,path:`drawer-overlay-basic`,tag:`df-demo-drawer-overlay-basic`};this.componentName=`Drawer`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-drawer-overlay-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,D){e&1&&lS(0,x,3,9,`df-portal-common-demo-compact`,0)(1,P,3,10,`df-portal-common-demo`,1),e&2&&dS(D.layout()===`compact`?0:1)},dependencies:[j,L,c],encapsulation:2})}};function N(n,a){if(n&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),n&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function T(n,a){if(n&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),n&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var h=class n{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Inline Basic`);this.layout=k$(`default`);this.files=[{name:`drawer-inline-basic.html`,code:`<div class="p-7">
  <div class="d-flex align-items-center">
    <df-label [for]="positionSelect" class="me-3">Position:</df-label>
    <df-select #positionSelect class="w-auto" [options]="drawerPositions" [formField]="drawerPositionForm" />
  </div>

  <button dfButton class="mt-3" (click)="toggleDrawer()">Toggle Drawer</button>
</div>

<div class="d-flex demo-inline-drawer" [class.flex-column]="drawerPosition().includes('block')">
  <df-drawer
    #drawer
    [position]="drawerPosition()"
    configuration="inline"
    [(visible)]="drawerVisible"
    [style.order]="drawerPosition().endsWith('end') ? 2 : 1"
    [size]="drawerPosition().startsWith('inline') ? 300 : 200"
  >
    <ng-template dfDrawerHeader>
      <h2>Title goes here</h2>
      <button
        dfIconButton
        appearance="text"
        class="ms-auto fa-xmark"
        (click)="drawer.close()"
        aria-label="Close Drawer"
      ></button>
    </ng-template>
    <ng-template dfDrawerFooter>
      <button dfButton appearance="outline" class="m-3">Secondary</button>
      <button dfButton class="m-3">Primary</button>
    </ng-template>
  </df-drawer>

  <div
    class="flex-grow-1 p-7"
    [style.order]="drawerPosition() === 'inline-end' || drawerPosition() === 'block-end' ? 1 : 2"
  >
    <h6>Main Page Content</h6>
  </div>
</div>
`},{name:`drawer-inline-basic.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import {
  DfDrawer,
  DfDrawerFooterTemplate,
  DfDrawerHeaderTemplate,
  DfDrawerPosition
} from '@design-factory/angular/drawer';
import { DfSelect } from '@design-factory/angular/select';
import { FormField, form } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-drawer-inline-basic',
  templateUrl: './drawer-inline-basic.html',
  imports: [
    DfDrawer,
    DfDrawerHeaderTemplate,
    DfDrawerFooterTemplate,
    FormField,
    DfButton,
    DfIconButton,
    DfLabel,
    DfSelect
  ],
  styles: \`
    .demo-inline-drawer {
      padding: 1rem;
    }

    .main-content {
      background: var(--df-color-primary-main-active-background);
    }
  \`
})
export class DfDemoDrawerInlineBasic {
  readonly drawerPositions: readonly DfDrawerPosition[] = ['inline-start', 'inline-end', 'block-start', 'block-end'];
  readonly drawerPosition = signal<DfDrawerPosition>('inline-start');
  readonly drawerPositionForm = form(this.drawerPosition);
  readonly drawerVisible = signal(false);

  toggleDrawer() {
    this.drawerVisible.update((v) => !v);
  }
}
`}];this.mainImport={name:`DfDemoDrawerInlineBasic`,path:`drawer-inline-basic`,tag:`df-demo-drawer-inline-basic`};this.componentName=`Drawer`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-drawer-inline-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,D){e&1&&lS(0,N,3,9,`df-portal-common-demo-compact`,0)(1,T,3,10,`df-portal-common-demo`,1),e&2&&dS(D.layout()===`compact`?0:1)},dependencies:[j,L,c],encapsulation:2})}};export{h as n,b as t};