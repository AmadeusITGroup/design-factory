import{t as i}from"./chunk-CY4Zu4g0.js";import{n as j$1,t as L$1}from"./chunk-DQ_bwbke.js";import{t as p}from"./chunk-DYdvGfdk.js";import{t as r}from"./chunk-BKdn3dbU.js";import{a as ce$1,n as M,r as Ue,t as C}from"./chunk-DKutFlIs.js";import"./chunk-CdRqmBsF.js";import"./chunk-CcTkcwmP.js";import{A as M$1,Ai as en,Cs as lS,Fs as p_,Io as _N,K as rr,N as g,Pa as Nv,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zo as dS,ct as nt,ds as h_,ec as wE,ga as JS,gs as it,ha as JN,ho as WS,k as F,ms as ib,ro as TE,rs as fv,st as mt,tc as wN,to as Sv,ys as k$,z as Qt}from"./main-X2NEG5BR.js";var G=class a{constructor(){this.accepted=it(!0)}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-basic`]],decls:2,vars:1,consts:[[3,`checkedChange`,`checked`]],template:function(e,i){e&1&&($s(0,`df-checkbox`,0),wE(`checkedChange`,function(R){return _N(i.accepted,R)||(i.accepted=R),R}),wN(1,` Accept terms and conditions `),bd()),e&2&&TE(`checked`,i.accepted)},dependencies:[M],encapsulation:2})}};var L=class a{constructor(){this.model=it(!1);this.accepted=mt(this.model,l=>Qt(l))}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-mandatory`]],decls:5,vars:1,consts:[[3,`formField`],[`on`,`required`]],template:function(e,i){e&1&&($s(0,`df-form-field`)(1,`df-checkbox`,0),p_(),wN(2,`Accept terms`),bd(),$s(3,`df-error`,1),wN(4,`You must accept the terms.`),bd()()),e&2&&(ib(),Sv(`formField`,i.accepted),h_())},dependencies:[M,F,g,rr],encapsulation:2})}};function oe(a,l){a&1&&Nv(0,`df-demo-checkbox-mandatory`)}function te(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function ne(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var P=class a{constructor(){this.title=k$(`Mandatory`);this.layout=k$(`default`);this.files=[{name:`checkbox-mandatory.ts`,code:`import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfError, DfFormField } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-checkbox-mandatory',
  template: \`
    <df-form-field>
      <df-checkbox [formField]="accepted">Accept terms</df-checkbox>
      <df-error on="required">You must accept the terms.</df-error>
    </df-form-field>
  \`,
  imports: [DfCheckbox, DfError, DfFormField, FormField]
})
export class DfDemoCheckboxMandatory {
  private readonly model = signal(false);
  readonly accepted = form(this.model, (schemaPath) => required(schemaPath));
}
`}];this.mainImport={name:`DfDemoCheckboxMandatory`,path:`checkbox-mandatory`,tag:`df-demo-checkbox-mandatory`};this.componentName=`Checkbox`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-mandatory-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,oe,1,0,`ng-template`,null,0,JN),lS(2,te,2,4,`df-portal-common-demo-compact`,1)(3,ne,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[L,j$1,L$1,en],encapsulation:2})}};var A=class a{constructor(){this.model=it({channels:{option1:!1,option2:!1,option3:!1}});this.preferences=mt(this.model)}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-group-simple`]],decls:10,vars:3,consts:[[3,`formField`]],template:function(e,i){e&1&&($s(0,`df-form-field`)(1,`df-label`),wN(2,`Select your option(s)`),bd(),$s(3,`df-checkbox-group`)(4,`df-checkbox`,0),p_(),wN(5,`Option 1`),bd(),$s(6,`df-checkbox`,0),p_(),wN(7,`Option 2`),bd(),$s(8,`df-checkbox`,0),p_(),wN(9,`Option 3`),bd()()()),e&2&&(ib(4),Sv(`formField`,i.preferences.channels.option1),h_(),ib(2),Sv(`formField`,i.preferences.channels.option2),h_(),ib(2),Sv(`formField`,i.preferences.channels.option3),h_())},dependencies:[M,ce$1,g,M$1,rr],encapsulation:2})}};function ae(a,l){a&1&&Nv(0,`df-demo-checkbox-group-simple`)}function ie(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function me(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var j=class a{constructor(){this.title=k$(`Simple group`);this.layout=k$(`default`);this.files=[{name:`checkbox-group-simple.html`,code:`<df-form-field>
  <df-label>Select your option(s)</df-label>
  <df-checkbox-group>
    <df-checkbox [formField]="preferences.channels.option1">Option 1</df-checkbox>
    <df-checkbox [formField]="preferences.channels.option2">Option 2</df-checkbox>
    <df-checkbox [formField]="preferences.channels.option3">Option 3</df-checkbox>
  </df-checkbox-group>
</df-form-field>
`},{name:`checkbox-group-simple.ts`,code:`import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfCheckbox, DfCheckboxGroup } from '@design-factory/angular/checkbox';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-checkbox-group-simple',
  templateUrl: './checkbox-group-simple.html',
  imports: [DfCheckbox, DfCheckboxGroup, DfFormField, DfLabel, FormField]
})
export class DfDemoCheckboxGroupSimple {
  protected readonly model = signal({
    channels: { option1: false, option2: false, option3: false }
  });

  readonly preferences = form(this.model);
}
`}];this.mainImport={name:`DfDemoCheckboxGroupSimple`,path:`checkbox-group-simple`,tag:`df-demo-checkbox-group-simple`};this.componentName=`Checkbox`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-group-simple-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,ae,1,0,`ng-template`,null,0,JN),lS(2,ie,2,4,`df-portal-common-demo-compact`,1)(3,me,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[A,j$1,L$1,en],encapsulation:2})}};var B=class a{constructor(){this.model=it({channels:{option1:!0,option2:!1,option3:!0}});this.preferences=mt(this.model,l=>{nt(l.channels,Ue)})}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-group-select-all`]],decls:14,vars:4,consts:[[`required`,``],[3,`formField`],[`on`,`atLeastOneChecked`]],template:function(e,i){e&1&&($s(0,`df-form-field`)(1,`df-label`,0),wN(2,`Select notification preferences`),bd(),$s(3,`df-checkbox-group`,1),p_(),$s(4,`df-checkbox-group-parent`),wN(5,`Select all`),bd(),$s(6,`df-checkbox`,1),p_(),wN(7,`Option 1`),bd(),$s(8,`df-checkbox`,1),p_(),wN(9,`Option 2`),bd(),$s(10,`df-checkbox`,1),p_(),wN(11,`Option 3`),bd()(),$s(12,`df-error`,2),wN(13,`Select at least one option.`),bd()()),e&2&&(ib(3),Sv(`formField`,i.preferences.channels),h_(),ib(3),Sv(`formField`,i.preferences.channels.option1),h_(),ib(2),Sv(`formField`,i.preferences.channels.option2),h_(),ib(2),Sv(`formField`,i.preferences.channels.option3),h_())},dependencies:[M,ce$1,C,F,g,M$1,rr],encapsulation:2})}};function re(a,l){a&1&&Nv(0,`df-demo-checkbox-group-select-all`)}function le(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function ce(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var q=class a{constructor(){this.title=k$(`Select-all checkbox`);this.layout=k$(`default`);this.files=[{name:`checkbox-group-select-all.html`,code:`<df-form-field>
  <df-label required>Select notification preferences</df-label>
  <df-checkbox-group [formField]="preferences.channels">
    <df-checkbox-group-parent>Select all</df-checkbox-group-parent>
    <df-checkbox [formField]="preferences.channels.option1">Option 1</df-checkbox>
    <df-checkbox [formField]="preferences.channels.option2">Option 2</df-checkbox>
    <df-checkbox [formField]="preferences.channels.option3">Option 3</df-checkbox>
  </df-checkbox-group>
  <df-error on="atLeastOneChecked">Select at least one option.</df-error>
</df-form-field>
`},{name:`checkbox-group-select-all.ts`,code:`import { Component, signal } from '@angular/core';
import { apply, form, FormField } from '@angular/forms/signals';
import {
  atLeastOneChecked,
  DfCheckbox,
  DfCheckboxGroup,
  DfCheckboxGroupParent
} from '@design-factory/angular/checkbox';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-checkbox-group-select-all',
  templateUrl: './checkbox-group-select-all.html',
  imports: [DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent, DfError, DfFormField, DfLabel, FormField]
})
export class DfDemoCheckboxGroupSelectAll {
  protected readonly model = signal({
    channels: { option1: true, option2: false, option3: true }
  });

  readonly preferences = form(this.model, (schemaPath) => {
    apply(schemaPath.channels, atLeastOneChecked);
  });
}
`}];this.mainImport={name:`DfDemoCheckboxGroupSelectAll`,path:`checkbox-group-select-all`,tag:`df-demo-checkbox-group-select-all`};this.componentName=`Checkbox`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-group-select-all-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,re,1,0,`ng-template`,null,0,JN),lS(2,le,2,4,`df-portal-common-demo-compact`,1)(3,ce,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[B,j$1,L$1,en],encapsulation:2})}};var U=class a{static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-disabled`]],decls:21,vars:0,consts:[[1,`d-flex`,`flex-column`,`gap-6`],[`disabled`,``]],template:function(e,i){e&1&&($s(0,`div`,0)(1,`df-form-field`)(2,`df-label`),wN(3,`Whole group disabled`),bd(),$s(4,`df-checkbox-group`,1)(5,`df-checkbox`),wN(6,`Option 1`),bd(),$s(7,`df-checkbox`),wN(8,`Option 2`),bd(),$s(9,`df-checkbox`),wN(10,`Option 3`),bd()()(),$s(11,`df-form-field`)(12,`df-label`),wN(13,`One option disabled`),bd(),$s(14,`df-checkbox-group`)(15,`df-checkbox`),wN(16,`Option 1`),bd(),$s(17,`df-checkbox`,1),wN(18,`Option 2`),bd(),$s(19,`df-checkbox`),wN(20,`Option 3`),bd()()()())},dependencies:[M,ce$1,g,M$1],encapsulation:2})}};function pe(a,l){a&1&&Nv(0,`df-demo-checkbox-disabled`)}function de(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function fe(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var W=class a{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`checkbox-disabled.html`,code:`<div class="d-flex flex-column gap-6">
  <df-form-field>
    <df-label>Whole group disabled</df-label>
    <df-checkbox-group disabled>
      <df-checkbox>Option 1</df-checkbox>
      <df-checkbox>Option 2</df-checkbox>
      <df-checkbox>Option 3</df-checkbox>
    </df-checkbox-group>
  </df-form-field>

  <df-form-field>
    <df-label>One option disabled</df-label>
    <df-checkbox-group>
      <df-checkbox>Option 1</df-checkbox>
      <df-checkbox disabled>Option 2</df-checkbox>
      <df-checkbox>Option 3</df-checkbox>
    </df-checkbox-group>
  </df-form-field>
</div>
`},{name:`checkbox-disabled.ts`,code:`import { Component } from '@angular/core';
import { DfCheckbox, DfCheckboxGroup } from '@design-factory/angular/checkbox';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-checkbox-disabled',
  templateUrl: './checkbox-disabled.html',
  imports: [DfCheckbox, DfCheckboxGroup, DfFormField, DfLabel]
})
export class DfDemoCheckboxDisabled {}
`}];this.mainImport={name:`DfDemoCheckboxDisabled`,path:`checkbox-disabled`,tag:`df-demo-checkbox-disabled`};this.componentName=`Checkbox`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,pe,1,0,`ng-template`,null,0,JN),lS(2,de,2,4,`df-portal-common-demo-compact`,1)(3,fe,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[U,j$1,L$1,en],encapsulation:2})}};var Y=class a{constructor(){this.f1=`Basic Usage`;this.f2=`<df-checkbox [(checked)]="accepted">Accept terms</df-checkbox>`;this.f3=`angular-html`;this.f4=`Mandatory`;this.f5=`Groups`;this.f6=`Disabled`;this.f7=`compact`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-checkbox-developer`]],decls:77,vars:10,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`],[3,`layout`],[1,`mt-8`,`mb-6`]],template:function(e,i){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Bind `),$s(3,`code`),wN(4,`[(checked)]`),bd(),wN(5,` when the checkbox state is owned by a signal.`),bd(),Nv(6,`df-portal-common-code`,2)(7,`df-demo-checkbox-basic`)(8,`df-portal-common-title`,0),$s(9,`div`,1),wN(10,`Use a Signal Forms validator when a user must select a checkbox. Bind the field with `),$s(11,`code`),wN(12,`[formField]`),bd(),wN(13,`, add the `),$s(14,`code`),wN(15,`required`),bd(),wN(16,`
validator, and project `),$s(17,`code`),wN(18,`df-error`),bd(),wN(19,` into the form field.`),bd(),Nv(20,`df-demo-checkbox-mandatory-wrapped`,3),wN(21,`
`),$s(22,`df-md-caption`),wN(23,`NB: errors show on `),$s(24,`code`),wN(25,`touched`),bd(),wN(26,` state by default`),bd(),Nv(27,`df-portal-common-title`,0),$s(28,`div`,1),wN(29,`Use `),$s(30,`code`),wN(31,`<df-checkbox-group>`),bd(),wN(32,` inside `),$s(33,`code`),wN(34,`<df-form-field>`),bd(),wN(35,` with a sibling `),$s(36,`code`),wN(37,`<df-label>`),bd(),wN(38,` to name the group. The group provides
`),$s(39,`code`),wN(40,`role="group"`),bd(),wN(41,` semantics while the application continues to own each checkbox value.`),bd(),$s(42,`h3`,4),wN(43,`Simple group`),bd(),$s(44,`div`,1),wN(45,`For a flat set of related choices, project the checkboxes directly into the group, it will apply the proper spacing and appropriate accessiblity semantics to the checkboxes.`),bd(),Nv(46,`df-demo-checkbox-group-simple-wrapped`,3),$s(47,`h3`,4),wN(48,`Select-all checkbox`),bd(),$s(49,`div`,1),wN(50,`For a nested checkbox group use `),$s(51,`code`),wN(52,`<df-checkbox-group-parent>`),bd(),wN(53,` inside the group, it will derive the state from the children and also can be used in a select-all manner.
Use shipped `),$s(54,`code`),wN(55,`atLeastOneChecked`),bd(),wN(56,` validator for validation and error handling.`),bd(),Nv(57,`df-demo-checkbox-group-select-all-wrapped`,3)(58,`df-portal-common-title`,0),$s(59,`div`,1),wN(60,`Disable an entire checkbox group by setting `),$s(61,`code`),wN(62,`disabled`),bd(),wN(63,` on `),$s(64,`code`),wN(65,`<df-checkbox-group>`),bd(),wN(66,`; the state cascades to all projected
`),$s(67,`code`),wN(68,`df-checkbox`),bd(),wN(69,` controls. `),$s(70,`code`),wN(71,`<df-checkbox>`),bd(),wN(72,` itself has the `),$s(73,`code`),wN(74,`disabled`),bd(),wN(75,` input that can be used to disable one checkbox.`),bd(),Nv(76,`df-demo-checkbox-disabled-wrapped`,3)),e&2&&(Sv(`title`,i.f1),ib(6),Sv(`code`,i.f2)(`language`,i.f3),ib(2),Sv(`title`,i.f4),ib(12),Sv(`layout`,i.f7),ib(7),Sv(`title`,i.f5),ib(19),Sv(`layout`,i.f7),ib(11),Sv(`layout`,i.f7),ib(),Sv(`title`,i.f6),ib(18),Sv(`layout`,i.f7))},dependencies:[r,p,G,P,i,j,q,W],encapsulation:2})}};export{Y as default};