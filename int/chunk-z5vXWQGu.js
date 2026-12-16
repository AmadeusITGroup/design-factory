import{n as N,r as R}from"./chunk-CXGDwGxt.js";import{t as i}from"./chunk-Ct3j778U.js";import{n as j$1,t as L$1}from"./chunk-D0B-WZGl.js";import{t as p}from"./chunk-DVtiWbv3.js";import{t as r}from"./chunk-BOx_ioIp.js";import"./chunk-BlxqUgW7.js";import{$a as Sv,$s as wN,A as M,Fa as Od,Ho as bd,Ia as Ov,K as rr,Ma as Nv,N as g,No as Zv,Ns as p_,Oi as en,Po as _N,Qs as wE,Vi as $s,Vs as sM,Yo as dS,Zn as M$1,_s as k$,fs as ib,k as F,ls as h_,ma as JS,ms as it,pa as JN,po as WS,st as mt,to as TE,ts as fv,xs as lS,z as Qt}from"./main-MGELUJF5.js";import"./chunk-CFxr_YuU.js";var z=class i{constructor(){this.selectedOption=it(`standard`)}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-radio-basic`]],decls:13,vars:2,consts:[[1,`d-flex`,`flex-column`,`gap-2`],[3,`valueChange`,`value`],[`value`,`standard`],[`value`,`flex`],[`value`,`premium`],[1,`small`,`mt-3`,`text-muted`]],template:function(e,a){e&1&&($s(0,`div`,0)(1,`df-form-field`)(2,`df-label`),wN(3,`Flight fare`),bd(),$s(4,`df-radio-group`,1),wE(`valueChange`,function(l){return _N(a.selectedOption,l)||(a.selectedOption=l),l}),$s(5,`df-radio`,2),wN(6,`Standard`),bd(),$s(7,`df-radio`,3),wN(8,`Flex`),bd(),$s(9,`df-radio`,4),wN(10,`Premium`),bd()()(),$s(11,`span`,5),wN(12),bd()()),e&2&&(ib(4),TE(`value`,a.selectedOption),ib(8),Od(`Selected: `,a.selectedOption()))},dependencies:[g,M,R,N],encapsulation:2})}};function te(i,r){i&1&&Nv(0,`df-demo-radio-basic`)}function oe(i,r){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function ne(i,r){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var L=class i{constructor(){this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`radio-basic.html`,code:`<div class="d-flex flex-column gap-2">
  <df-form-field>
    <df-label>Flight fare</df-label>
    <df-radio-group [(value)]="selectedOption">
      <df-radio value="standard">Standard</df-radio>
      <df-radio value="flex">Flex</df-radio>
      <df-radio value="premium">Premium</df-radio>
    </df-radio-group>
  </df-form-field>
  <span class="small mt-3 text-muted">Selected: {{ selectedOption() }}</span>
</div>
`},{name:`radio-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';

@Component({
  selector: 'df-demo-radio-basic',
  templateUrl: './radio-basic.html',
  imports: [DfFormField, DfLabel, DfRadioGroup, DfRadio]
})
export class DfDemoRadioBasic {
  readonly selectedOption = signal('standard');
}
`}];this.mainImport={name:`DfDemoRadioBasic`,path:`radio-basic`,tag:`df-demo-radio-basic`};this.componentName=`Radio`}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-radio-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,te,1,0,`ng-template`,null,0,JN),lS(2,oe,2,4,`df-portal-common-demo-compact`,1)(3,ne,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[z,j$1,L$1,en],encapsulation:2})}};var P=class i{constructor(){this.selectedOption=it(`standard`);this.selectedOptionWithDisabledItem=it(`standard`)}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-radio-disabled`]],decls:21,vars:4,consts:[[1,`d-flex`,`flex-column`,`gap-6`],[3,`valueChange`,`value`,`disabled`],[`value`,`standard`],[`value`,`flex`],[`value`,`premium`],[3,`valueChange`,`value`],[`value`,`flex`,3,`disabled`]],template:function(e,a){e&1&&($s(0,`div`,0)(1,`df-form-field`)(2,`df-label`),wN(3,`Group disabled`),bd(),$s(4,`df-radio-group`,1),wE(`valueChange`,function(l){return _N(a.selectedOption,l)||(a.selectedOption=l),l}),$s(5,`df-radio`,2),wN(6,`Standard`),bd(),$s(7,`df-radio`,3),wN(8,`Flex`),bd(),$s(9,`df-radio`,4),wN(10,`Premium`),bd()()(),$s(11,`df-form-field`)(12,`df-label`),wN(13,`Single option disabled`),bd(),$s(14,`df-radio-group`,5),wE(`valueChange`,function(l){return _N(a.selectedOptionWithDisabledItem,l)||(a.selectedOptionWithDisabledItem=l),l}),$s(15,`df-radio`,2),wN(16,`Standard`),bd(),$s(17,`df-radio`,6),wN(18,`Flex (unavailable)`),bd(),$s(19,`df-radio`,4),wN(20,`Premium`),bd()()()()),e&2&&(ib(4),TE(`value`,a.selectedOption),Sv(`disabled`,!0),ib(10),TE(`value`,a.selectedOptionWithDisabledItem),ib(3),Sv(`disabled`,!0))},dependencies:[g,M,R,N],encapsulation:2})}};function ae(i,r){i&1&&Nv(0,`df-demo-radio-disabled`)}function ie(i,r){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function de(i,r){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var W=class i{constructor(){this.title=k$(`Disabled State`);this.layout=k$(`default`);this.files=[{name:`radio-disabled.html`,code:`<div class="d-flex flex-column gap-6">
  <df-form-field>
    <df-label>Group disabled</df-label>
    <df-radio-group [(value)]="selectedOption" [disabled]="true">
      <df-radio value="standard">Standard</df-radio>
      <df-radio value="flex">Flex</df-radio>
      <df-radio value="premium">Premium</df-radio>
    </df-radio-group>
  </df-form-field>

  <df-form-field>
    <df-label>Single option disabled</df-label>
    <df-radio-group [(value)]="selectedOptionWithDisabledItem">
      <df-radio value="standard">Standard</df-radio>
      <df-radio value="flex" [disabled]="true">Flex (unavailable)</df-radio>
      <df-radio value="premium">Premium</df-radio>
    </df-radio-group>
  </df-form-field>
</div>
`},{name:`radio-disabled.ts`,code:`import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';

@Component({
  selector: 'df-demo-radio-disabled',
  templateUrl: './radio-disabled.html',
  imports: [DfFormField, DfLabel, DfRadioGroup, DfRadio]
})
export class DfDemoRadioDisabled {
  readonly selectedOption = signal('standard');
  readonly selectedOptionWithDisabledItem = signal('standard');
}
`}];this.mainImport={name:`DfDemoRadioDisabled`,path:`radio-disabled`,tag:`df-demo-radio-disabled`};this.componentName=`Radio`}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-radio-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,ae,1,0,`ng-template`,null,0,JN),lS(2,ie,2,4,`df-portal-common-demo-compact`,1)(3,de,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[P,j$1,L$1,en],encapsulation:2})}};var B=class i{constructor(){this.model=it(``);this.form=mt(this.model,r=>{Qt(r)})}reset(){this.model.set(``)}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-radio-mandatory`]],decls:15,vars:1,consts:[[`novalidate`,``],[3,`formField`],[`value`,`option1`],[`value`,`option2`],[`value`,`option3`],[`on`,`required`],[`dfButton`,``,`appearance`,`outline`,1,`mt-4`,3,`click`]],template:function(e,a){e&1&&($s(0,`form`,0)(1,`df-form-field`)(2,`df-label`),wN(3,`Preference`),bd(),$s(4,`df-radio-group`,1),p_(),$s(5,`df-radio`,2),wN(6,`Option 1`),bd(),$s(7,`df-radio`,3),wN(8,`Option 2`),bd(),$s(9,`df-radio`,4),wN(10,`Option 3`),bd()(),$s(11,`df-error`,5),wN(12,`Please select one option.`),bd()(),$s(13,`button`,6),Zv(`click`,function(){return a.reset()}),wN(14,`Reset`),bd()()),e&2&&(ib(4),Sv(`formField`,a.form),h_())},dependencies:[M$1,g,M,R,N,F,rr],encapsulation:2})}};function me(i,r){i&1&&Nv(0,`df-demo-radio-mandatory`)}function re(i,r){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function le(i,r){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var k=class i{constructor(){this.title=k$(`Mandatory Field`);this.layout=k$(`default`);this.files=[{name:`radio-mandatory.html`,code:`<form novalidate>
  <df-form-field>
    <df-label>Preference</df-label>
    <df-radio-group [formField]="form">
      <df-radio value="option1">Option 1</df-radio>
      <df-radio value="option2">Option 2</df-radio>
      <df-radio value="option3">Option 3</df-radio>
    </df-radio-group>
    <df-error on="required">Please select one option.</df-error>
  </df-form-field>

  <button dfButton class="mt-4" appearance="outline" (click)="reset()">Reset</button>
</form>
`},{name:`radio-mandatory.ts`,code:`import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { DfButton } from '@design-factory/angular/button';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';

@Component({
  selector: 'df-demo-radio-mandatory',
  templateUrl: './radio-mandatory.html',
  imports: [DfButton, DfFormField, DfLabel, DfRadioGroup, DfRadio, DfError, FormField]
})
export class DfDemoRadioMandatory {
  private readonly model = signal('');

  readonly form = form(this.model, (schemaPath) => {
    required(schemaPath);
  });

  reset() {
    this.model.set('');
  }
}
`}];this.mainImport={name:`DfDemoRadioMandatory`,path:`radio-mandatory`,tag:`df-demo-radio-mandatory`};this.componentName=`Radio`}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-radio-mandatory-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,me,1,0,`ng-template`,null,0,JN),lS(2,re,2,4,`df-portal-common-demo-compact`,1)(3,le,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[B,j$1,L$1,en],encapsulation:2})}};var G=class i{constructor(){this.smallSelection=it(`option1`);this.mediumSelection=it(`option1`);this.largeSelection=it(`option1`)}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-radio-sizes`]],decls:31,vars:6,consts:[[1,`d-flex`,`flex-column`,`gap-6`],[`size`,`sm`],[3,`valueChange`,`value`],[`value`,`option1`],[`value`,`option2`],[`value`,`option3`,3,`disabled`],[`size`,`md`],[`size`,`lg`]],template:function(e,a){e&1&&($s(0,`div`,0)(1,`df-form-field`,1)(2,`df-label`),wN(3,`Small`),bd(),$s(4,`df-radio-group`,2),wE(`valueChange`,function(l){return _N(a.smallSelection,l)||(a.smallSelection=l),l}),$s(5,`df-radio`,3),wN(6,`Option 1`),bd(),$s(7,`df-radio`,4),wN(8,`Option 2`),bd(),$s(9,`df-radio`,5),wN(10,`Disabled option`),bd()()(),$s(11,`df-form-field`,6)(12,`df-label`),wN(13,`Medium`),bd(),$s(14,`df-radio-group`,2),wE(`valueChange`,function(l){return _N(a.mediumSelection,l)||(a.mediumSelection=l),l}),$s(15,`df-radio`,3),wN(16,`Option 1`),bd(),$s(17,`df-radio`,4),wN(18,`Option 2`),bd(),$s(19,`df-radio`,5),wN(20,`Disabled option`),bd()()(),$s(21,`df-form-field`,7)(22,`df-label`),wN(23,`Large`),bd(),$s(24,`df-radio-group`,2),wE(`valueChange`,function(l){return _N(a.largeSelection,l)||(a.largeSelection=l),l}),$s(25,`df-radio`,3),wN(26,`Option 1`),bd(),$s(27,`df-radio`,4),wN(28,`Option 2`),bd(),$s(29,`df-radio`,5),wN(30,`Disabled option`),bd()()()()),e&2&&(ib(4),TE(`value`,a.smallSelection),ib(5),Sv(`disabled`,!0),ib(5),TE(`value`,a.mediumSelection),ib(5),Sv(`disabled`,!0),ib(5),TE(`value`,a.largeSelection),ib(5),Sv(`disabled`,!0))},dependencies:[g,M,R,N],encapsulation:2})}};function pe(i,r){i&1&&Nv(0,`df-demo-radio-sizes`)}function fe(i,r){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function se(i,r){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var j=class i{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`radio-sizes.html`,code:`<div class="d-flex flex-column gap-6">
  <df-form-field size="sm">
    <df-label>Small</df-label>
    <df-radio-group [(value)]="smallSelection">
      <df-radio value="option1">Option 1</df-radio>
      <df-radio value="option2">Option 2</df-radio>
      <df-radio value="option3" [disabled]="true">Disabled option</df-radio>
    </df-radio-group>
  </df-form-field>

  <df-form-field size="md">
    <df-label>Medium</df-label>
    <df-radio-group [(value)]="mediumSelection">
      <df-radio value="option1">Option 1</df-radio>
      <df-radio value="option2">Option 2</df-radio>
      <df-radio value="option3" [disabled]="true">Disabled option</df-radio>
    </df-radio-group>
  </df-form-field>

  <df-form-field size="lg">
    <df-label>Large</df-label>
    <df-radio-group [(value)]="largeSelection">
      <df-radio value="option1">Option 1</df-radio>
      <df-radio value="option2">Option 2</df-radio>
      <df-radio value="option3" [disabled]="true">Disabled option</df-radio>
    </df-radio-group>
  </df-form-field>
</div>
`},{name:`radio-sizes.ts`,code:`import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';

@Component({
  selector: 'df-demo-radio-sizes',
  templateUrl: './radio-sizes.html',
  imports: [DfFormField, DfLabel, DfRadioGroup, DfRadio]
})
export class DfDemoRadioSizes {
  readonly smallSelection = signal('option1');
  readonly mediumSelection = signal('option1');
  readonly largeSelection = signal('option1');
}
`}];this.mainImport={name:`DfDemoRadioSizes`,path:`radio-sizes`,tag:`df-demo-radio-sizes`};this.componentName=`Radio`}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-radio-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,pe,1,0,`ng-template`,null,0,JN),lS(2,fe,2,4,`df-portal-common-demo-compact`,1)(3,se,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[G,j$1,L$1,en],encapsulation:2})}};var U=class i$1{constructor(){this.f1=`Basic Usage`;this.f2=`<df-radio-group [(value)]="selectedOption">
  <df-radio value="standard">Standard</df-radio>
  <df-radio value="flex">Flex</df-radio>
  <df-radio value="premium">Premium</df-radio>
</df-radio-group>`;this.f3=`angular-html`;this.f4=`Disabled State`;this.f5=`Mandatory Field`;this.f6=`Sizes`;this.f7=`compact`}static{this.ɵfac=function(e){return new(e||i$1)}}static{this.ɵcmp=sM({type:i$1,selectors:[[`md-route-components-radio-developer`]],decls:69,vars:10,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`],[3,`layout`]],template:function(e,a){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use `),$s(3,`code`),wN(4,`df-radio-group`),bd(),wN(5,` to render mutually exclusive options. Each option is a `),$s(6,`code`),wN(7,`df-radio`),bd(),wN(8,` inside the group and selection is
owned by the group's `),$s(9,`code`),wN(10,`value`),bd(),wN(11,` model. Note that the value can have any type, comparison is done by reference for objects.`),bd(),Nv(12,`df-portal-common-code`,2),$s(13,`div`,1),Nv(14,`br`)(15,`df-demo-radio-basic-wrapped`,3),bd(),Nv(16,`df-portal-common-title`,0),$s(17,`div`,1),wN(18,`Set `),$s(19,`code`),wN(20,`[disabled]`),bd(),wN(21,` on `),$s(22,`code`),wN(23,`df-radio-group`),bd(),wN(24,` to disable all options. The group's disabled state can also be controlled through Angular forms.`),bd(),$s(25,`div`,1),wN(26,`Set `),$s(27,`code`),wN(28,`[disabled]`),bd(),wN(29,` on a single `),$s(30,`code`),wN(31,`df-radio`),bd(),wN(32,` to disable only that option.`),bd(),Nv(33,`df-demo-radio-disabled-wrapped`,3)(34,`df-portal-common-title`,0),$s(35,`div`,1),wN(36,`Apply validation at the group level. With signal forms, bind `),$s(37,`code`),wN(38,`[formField]`),bd(),wN(39,` on `),$s(40,`code`),wN(41,`df-radio-group`),bd(),wN(42,` and declare
`),$s(43,`code`),wN(44,`required(...)`),bd(),wN(45,` on the field schema.`),bd(),Nv(46,`df-demo-radio-mandatory-wrapped`,3),wN(47,`
`),$s(48,`df-md-caption`),wN(49,`NB: errors show on `),$s(50,`code`),wN(51,`touched`),bd(),wN(52,` state by default`),bd(),Nv(53,`df-portal-common-title`,0),$s(54,`div`,1),wN(55,`Set `),$s(56,`code`),wN(57,`size`),bd(),wN(58,` on the group or the containing form-field (`),$s(59,`code`),wN(60,`sm`),bd(),wN(61,`, `),$s(62,`code`),wN(63,`md`),bd(),wN(64,`, `),$s(65,`code`),wN(66,`lg`),bd(),wN(67,`) to apply size consistently to all options.`),bd(),Nv(68,`df-demo-radio-sizes-wrapped`,3)),e&2&&(Sv(`title`,a.f1),ib(12),Sv(`code`,a.f2)(`language`,a.f3),ib(3),Sv(`layout`,a.f7),ib(),Sv(`title`,a.f4),ib(17),Sv(`layout`,a.f7),ib(),Sv(`title`,a.f5),ib(12),Sv(`layout`,a.f7),ib(7),Sv(`title`,a.f6),ib(15),Sv(`layout`,a.f7))},dependencies:[r,p,L,W,k,i,j],encapsulation:2})}};export{U as default};