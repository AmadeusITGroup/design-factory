import{n as j$1,t as L}from"./chunk-D97RCcSM.js";import{r as h,t as _}from"./chunk-DQL-1P31.js";import{t as c}from"./chunk-BRE1pY0p.js";import"./chunk-CB5Fyd-h.js";import"./chunk-NiWE3u5T.js";import{Ai as en,Cs as lS,Da as Md,Ds as me$1,F,Fo as Zv,Fs as p_,Go as cE,Ha as Pv,K as rr,Lo as _d,Oa as Mv,Pa as Nv,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zn as M,Zo as dS,ac as xv,ds as h_,ft as yt,ga as JS,gs as it,ha as JN,ho as WS,ms as ib,pi as Lt,rs as fv,st as mt,tc as wN,to as Sv,vn as p,ys as k$,z as Qt}from"./main-YKGU6HH7.js";import"./chunk-CVVa4J66.js";var B=class a{constructor(){this.inder=it(!0);this.inder2=it(!0)}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-deprecated-basic`]],decls:25,vars:2,consts:[[1,`form-check`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlCheck0`,`checked`,``,1,`form-check-input`],[`for`,`defaultControlCheck0`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlCheck1`,1,`form-check-input`],[`for`,`defaultControlCheck1`,1,`form-check-label`],[1,`my-6`],[1,`mt-2`,`fst-italic`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlCheck2`,`aria-label`,`Example of a checkbox without label`,1,`form-check-input`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlCheck3`,`checked`,``,1,`form-check-input`,3,`click`,`indeterminate`],[`for`,`defaultControlCheck3`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlCheck4`,1,`form-check-input`,3,`click`,`indeterminate`],[`for`,`defaultControlCheck4`,1,`form-check-label`],[`dfButton`,``,1,`mt-3`,3,`click`]],template:function(e,i){e&1&&($s(0,`form`)(1,`div`,0),Nv(2,`input`,1),$s(3,`label`,2),wN(4,`Default checkbox`),bd()(),$s(5,`div`,0),Nv(6,`input`,3),$s(7,`label`,4),wN(8,` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `),bd()(),Nv(9,`df-separator`,5),$s(10,`div`,6),wN(11,` NB: This example cannot be used alone but in a specific context. It must be approved by a Designer Champion. `),bd(),$s(12,`div`),Nv(13,`input`,7),bd(),Nv(14,`df-separator`,5),$s(15,`div`,0)(16,`input`,8),Zv(`click`,function(){return i.inder.set(!1)}),bd(),$s(17,`label`,9),wN(18,`Default partial checkbox (in checked state)`),bd()(),$s(19,`div`,0)(20,`input`,10),Zv(`click`,function(){return i.inder2.set(!1)}),bd(),$s(21,`label`,11),wN(22,`Default partial checkbox`),bd()(),$s(23,`button`,12),Zv(`click`,function(){return i.inder.set(!0),i.inder2.set(!0)}),wN(24,`Clear indeterminate`),bd()()),e&2&&(ib(16),Sv(`indeterminate`,i.inder()),ib(4),Sv(`indeterminate`,i.inder2()))},dependencies:[M,p],encapsulation:2})}};function ce(a,l){a&1&&Nv(0,`df-demo-checkbox-deprecated-basic`)}function re(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function me(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var P=class a{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`checkbox-basic.html`,code:`<form>
  <div class="form-check">
    <input class="form-check-input" type="checkbox" value="" id="defaultControlCheck0" checked />
    <label class="form-check-label" for="defaultControlCheck0">Default checkbox</label>
  </div>
  <div class="form-check">
    <input class="form-check-input" type="checkbox" value="" id="defaultControlCheck1" />
    <label class="form-check-label" for="defaultControlCheck1">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
      consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    </label>
  </div>
  <df-separator class="my-6" />
  <div class="mt-2 fst-italic">
    NB: This example cannot be used alone but in a specific context. It must be approved by a Designer Champion.
  </div>
  <div>
    <input
      class="form-check-input"
      type="checkbox"
      value=""
      id="defaultControlCheck2"
      aria-label="Example of a checkbox without label"
    />
  </div>
  <df-separator class="my-6" />
  <!-- Logic for the indeterminate state should be handle by the application (todo put this in doc part)-->
  <div class="form-check">
    <input
      class="form-check-input"
      type="checkbox"
      value=""
      id="defaultControlCheck3"
      checked
      (click)="inder.set(false)"
      [indeterminate]="inder()"
    />
    <label class="form-check-label" for="defaultControlCheck3">Default partial checkbox (in checked state)</label>
  </div>
  <!-- Indeterminate can be in both checked or not, this is up to the dev to know what they need in their app -->
  <div class="form-check">
    <input
      class="form-check-input"
      type="checkbox"
      value=""
      id="defaultControlCheck4"
      (click)="inder2.set(false)"
      [indeterminate]="inder2()"
    />
    <label class="form-check-label" for="defaultControlCheck4">Default partial checkbox</label>
  </div>
  <button dfButton class="mt-3" (click)="inder.set(true); inder2.set(true)">Clear indeterminate</button>
</form>
`},{name:`checkbox-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-checkbox-deprecated-basic',
  templateUrl: './checkbox-basic.html',
  imports: [DfButton, DfSeparator]
})
export class NgbdCheckboxBasic {
  readonly inder = signal(true);
  readonly inder2 = signal(true);
}
`}];this.mainImport={name:`NgbdCheckboxBasic`,path:`checkbox-basic`,tag:`df-demo-checkbox-deprecated-basic`};this.componentName=`Checkbox`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,ce,1,0,`ng-template`,null,0,JN),lS(2,re,2,4,`df-portal-common-demo-compact`,1)(3,me,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[B,j$1,L,en],encapsulation:2})}};var G=class a{static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-deprecated-disabled`]],decls:17,vars:2,consts:[[1,`form-check`],[`type`,`checkbox`,`value`,``,`id`,`defaultStateCheck1`,`disabled`,``,1,`form-check-input`],[`for`,`defaultStateCheck1`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`defaultStateCheck2`,`disabled`,``,`checked`,``,1,`form-check-input`],[`for`,`defaultStateCheck2`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`defaultStateCheck5`,`disabled`,``,1,`form-check-input`,3,`indeterminate`],[`for`,`defaultStateCheck5`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`defaultStateCheck6`,`disabled`,``,`checked`,``,1,`form-check-input`,3,`indeterminate`],[`for`,`defaultStateCheck6`,1,`form-check-label`]],template:function(e,i){e&1&&(_d(0,`form`)(1,`div`,0),xv(2,`input`,1),_d(3,`label`,2),wN(4,`Disabled checkbox`),Md()(),_d(5,`div`,0),xv(6,`input`,3),_d(7,`label`,4),wN(8,`Disabled checkbox`),Md()(),_d(9,`div`,0),xv(10,`input`,5),_d(11,`label`,6),wN(12,`Disabled partial checkbox`),Md()(),_d(13,`div`,0),xv(14,`input`,7),_d(15,`label`,8),wN(16,`Disabled partial checkbox (in checked state)`),Md()()()),e&2&&(ib(10),Pv(`indeterminate`,!0),ib(4),Pv(`indeterminate`,!0))},encapsulation:2})}};function de(a,l){a&1&&Nv(0,`df-demo-checkbox-deprecated-disabled`)}function se(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function pe(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var q=class a{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`checkbox-disabled.html`,code:`<form>
  <div class="form-check">
    <input class="form-check-input" type="checkbox" value="" id="defaultStateCheck1" disabled />
    <label class="form-check-label" for="defaultStateCheck1">Disabled checkbox</label>
  </div>
  <div class="form-check">
    <input class="form-check-input" type="checkbox" value="" id="defaultStateCheck2" disabled checked />
    <label class="form-check-label" for="defaultStateCheck2">Disabled checkbox</label>
  </div>
  <div class="form-check">
    <input class="form-check-input" type="checkbox" value="" id="defaultStateCheck5" disabled [indeterminate]="true" />
    <label class="form-check-label" for="defaultStateCheck5">Disabled partial checkbox</label>
  </div>
  <!-- Indeterminate can be in both checked or not, this is up to the dev to know what they need in their app -->
  <div class="form-check">
    <input
      class="form-check-input"
      type="checkbox"
      value=""
      id="defaultStateCheck6"
      disabled
      checked
      [indeterminate]="true"
    />
    <label class="form-check-label" for="defaultStateCheck6">Disabled partial checkbox (in checked state)</label>
  </div>
</form>
`},{name:`checkbox-disabled.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-checkbox-deprecated-disabled',
  templateUrl: './checkbox-disabled.html'
})
export class NgbdCheckboxDisabled {}
`}];this.mainImport={name:`NgbdCheckboxDisabled`,path:`checkbox-disabled`,tag:`df-demo-checkbox-deprecated-disabled`};this.componentName=`Checkbox`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-deprecated-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,de,1,0,`ng-template`,null,0,JN),lS(2,se,2,4,`df-portal-common-demo-compact`,1)(3,pe,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[G,j$1,L,en],encapsulation:2})}};var U=class a{static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-deprecated-mandatory`]],decls:7,vars:0,consts:[[1,`form-check`],[`type`,`checkbox`,`value`,``,`id`,`defaultStateCheck3`,`required`,``,1,`form-check-input`],[`for`,`defaultStateCheck3`,1,`form-check-label`],[`aria-hidden`,`true`,1,`mandatory-indicator`]],template:function(e,i){e&1&&(_d(0,`form`)(1,`div`,0),xv(2,`input`,1),_d(3,`label`,2),wN(4,`Mandatory checkbox `),_d(5,`span`,3),wN(6,`*`),Md()()()())},encapsulation:2})}};function fe(a,l){a&1&&Nv(0,`df-demo-checkbox-deprecated-mandatory`)}function ue(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function be(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var j=class a{constructor(){this.title=k$(`Mandatory`);this.layout=k$(`default`);this.files=[{name:`checkbox-mandatory.html`,code:`<form>
  <div class="form-check">
    <input class="form-check-input" type="checkbox" value="" id="defaultStateCheck3" required />
    <label class="form-check-label" for="defaultStateCheck3"
      >Mandatory checkbox
      <span class="mandatory-indicator" aria-hidden="true">*</span>
    </label>
  </div>
</form>
`},{name:`checkbox-mandatory.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-checkbox-deprecated-mandatory',
  templateUrl: './checkbox-mandatory.html'
})
export class NgbdCheckboxMandatory {}
`}];this.mainImport={name:`NgbdCheckboxMandatory`,path:`checkbox-mandatory`,tag:`df-demo-checkbox-deprecated-mandatory`};this.componentName=`Checkbox`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-deprecated-mandatory-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,fe,1,0,`ng-template`,null,0,JN),lS(2,ue,2,4,`df-portal-common-demo-compact`,1)(3,be,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[U,j$1,L,en],encapsulation:2})}};var R=class a{constructor(){this.model=it(!1);this.form=mt(this.model,l=>{Qt(l)});this.form().markAsTouched()}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-deprecated-validation`]],decls:9,vars:2,consts:[[`novalidate`,``],[1,`form-check`],[`type`,`checkbox`,`id`,`defaultStateCheck4`,1,`form-check-input`,3,`formField`],[`for`,`defaultStateCheck4`,1,`form-check-label`],[`aria-hidden`,`true`,1,`mandatory-indicator`],[`id`,`error-defaultStateCheck4`,1,`invalid-feedback`,`small`]],template:function(e,i){e&1&&($s(0,`form`,0)(1,`div`,1)(2,`input`,2),p_(),bd(),$s(3,`label`,3),wN(4,`Checkbox with error helptext `),$s(5,`span`,4),wN(6,`*`),bd()(),$s(7,`div`,5),wN(8,`Error message goes here`),bd()()()),e&2&&(ib(2),Sv(`formField`,i.form),Mv(`aria-describedby`,i.form().invalid()?`error-defaultStateCheck4`:void 0),h_())},dependencies:[rr],encapsulation:2})}};function he(a,l){a&1&&Nv(0,`df-demo-checkbox-deprecated-validation`)}function ke(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function xe(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var V=class a{constructor(){this.title=k$(`Validation`);this.layout=k$(`default`);this.files=[{name:`checkbox-validation.html`,code:`<form novalidate>
  <div class="form-check">
    <input
      class="form-check-input"
      type="checkbox"
      id="defaultStateCheck4"
      [formField]="form"
      [attr.aria-describedby]="form().invalid() ? 'error-defaultStateCheck4' : undefined"
    />
    <label class="form-check-label" for="defaultStateCheck4"
      >Checkbox with error helptext
      <span class="mandatory-indicator" aria-hidden="true">*</span>
    </label>
    <div class="invalid-feedback small" id="error-defaultStateCheck4">Error message goes here</div>
  </div>
</form>
`},{name:`checkbox-validation.ts`,code:`import { Component, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-checkbox-deprecated-validation',
  templateUrl: './checkbox-validation.html',
  imports: [FormField]
})
export class NgbdCheckboxValidation {
  private readonly model = signal(false);
  readonly form = form(this.model, (schemaPath) => {
    required(schemaPath);
  });

  constructor() {
    this.form().markAsTouched();
  }
}
`}];this.mainImport={name:`NgbdCheckboxValidation`,path:`checkbox-validation`,tag:`df-demo-checkbox-deprecated-validation`};this.componentName=`Checkbox`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-deprecated-validation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,he,1,0,`ng-template`,null,0,JN),lS(2,ke,2,4,`df-portal-common-demo-compact`,1)(3,xe,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[R,j$1,L,en],encapsulation:2})}};var $=class a{constructor(){this.model=it({checkboxArray:[!0,!1,!0]});this.form=mt(this.model,l=>{F(l.checkboxArray,({value:e})=>e().find(i=>i)?null:{kind:`customError`,message:`At least one option must be selected`}),yt(l.checkboxArray,e=>{F(e,()=>this.form.checkboxArray().value().find(i=>i)?null:{kind:`customError`,message:`At least one option must be selected`})})});this.exampleChecked=me$1(()=>this.model().checkboxArray.every(l=>l));this.exampleIndeterminate=me$1(()=>!this.exampleChecked()&&this.model().checkboxArray.some(l=>l));this.noOptionSelected=me$1(()=>this.form.checkboxArray().invalid());this.checkboxDescribedby=me$1(()=>this.noOptionSelected()?`checkbox-group-example-errormessage`:void 0)}onMasterCheckboxExampleClick(l){this.model.set({checkboxArray:this.model().checkboxArray.map(()=>l.target.checked)}),this.form().markAsTouched()}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-deprecated-group`]],decls:51,vars:11,consts:[[1,`row`],[1,`col-lg-5`,`mb-lg-auto`,`mb-5`,`col-12`],[1,`ms-2`],[1,`form-check`],[`type`,`checkbox`,`value`,``,`id`,`checkGroup1`,`checked`,``,1,`form-check-input`],[`for`,`checkGroup1`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`checkGroup2`,`checked`,``,1,`form-check-input`],[`for`,`checkGroup2`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`checkGroup3`,`checked`,``,1,`form-check-input`],[`for`,`checkGroup3`,1,`form-check-label`],[1,`col-lg-7`,`mb-lg-auto`,`mb-5`,`col-12`],[`novalidate`,``],[`aria-hidden`,`true`,1,`mandatory-indicator`],[`type`,`checkbox`,`id`,`exampleMaster`,1,`form-check-input`,3,`click`,`checked`,`indeterminate`],[`for`,`exampleMaster`,1,`form-check-label`],[1,`mt-3`],[`type`,`checkbox`,`id`,`examplecheckbox1`,1,`form-check-input`,3,`formField`],[`for`,`examplecheckbox1`,1,`form-check-label`],[`type`,`checkbox`,`id`,`examplecheckbox2`,1,`form-check-input`,3,`formField`],[`for`,`examplecheckbox2`,1,`form-check-label`],[`type`,`checkbox`,`id`,`examplecheckbox3`,1,`form-check-input`,3,`formField`],[`for`,`examplecheckbox3`,1,`form-check-label`],[`id`,`checkbox-group-example-errormessage`,1,`invalid-feedback`,`small`],[1,`form-text`,`text-muted`]],template:function(e,i){e&1&&($s(0,`div`,0)(1,`div`,1)(2,`form`)(3,`fieldset`)(4,`legend`),wN(5,`Select your option(s)`),bd(),$s(6,`div`,2)(7,`div`,3),Nv(8,`input`,4),$s(9,`label`,5),wN(10,`Option 1`),bd()(),$s(11,`div`,3),Nv(12,`input`,6),$s(13,`label`,7),wN(14,`Option 2`),bd()(),$s(15,`div`,3),Nv(16,`input`,8),$s(17,`label`,9),wN(18,`Option 3`),bd()()()()()(),$s(19,`div`,10)(20,`form`,11)(21,`fieldset`)(22,`legend`),wN(23,`Select your option(s)`),$s(24,`span`,12),wN(25,`*`),bd()(),$s(26,`div`,3)(27,`input`,13),Zv(`click`,function(le){return i.onMasterCheckboxExampleClick(le)}),bd(),$s(28,`label`,14),wN(29,`Options summary`),bd(),$s(30,`div`,15)(31,`div`,3)(32,`input`,16),p_(),bd(),$s(33,`label`,17),wN(34,`Option 1`),bd()(),$s(35,`div`,3)(36,`input`,18),p_(),bd(),$s(37,`label`,19),wN(38,`Option 2`),bd()(),$s(39,`div`,3)(40,`input`,20),p_(),bd(),$s(41,`label`,21),wN(42,`Option 3`),bd()()(),$s(43,`div`,22),wN(44,`Error message goes here`),bd()()(),$s(45,`div`,23)(46,`span`,12),wN(47,`*`),bd(),wN(48,`Select at least 1 option.`),Nv(49,`br`),wN(50,` This is a help message. `),bd()()()()),e&2&&(ib(27),cE(`is-invalid`,i.noOptionSelected()),Sv(`checked`,i.exampleChecked())(`indeterminate`,i.exampleIndeterminate()),Mv(`aria-describedby`,i.checkboxDescribedby()),ib(5),Sv(`formField`,i.form.checkboxArray[0]),Mv(`aria-describedby`,i.checkboxDescribedby()),h_(),ib(4),Sv(`formField`,i.form.checkboxArray[1]),Mv(`aria-describedby`,i.checkboxDescribedby()),h_(),ib(4),Sv(`formField`,i.form.checkboxArray[2]),Mv(`aria-describedby`,i.checkboxDescribedby()),h_())},dependencies:[rr],encapsulation:2})}};function ye(a,l){a&1&&Nv(0,`df-demo-checkbox-deprecated-group`)}function ge(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Ce(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var H=class a{constructor(){this.title=k$(`Group`);this.layout=k$(`default`);this.files=[{name:`checkbox-group.html`,code:`<div class="row">
  <div class="col-lg-5 mb-lg-auto mb-5 col-12">
    <form>
      <fieldset>
        <legend>Select your option(s)</legend>
        <div class="ms-2">
          <div class="form-check">
            <input class="form-check-input" type="checkbox" value="" id="checkGroup1" checked />
            <label class="form-check-label" for="checkGroup1">Option 1</label>
          </div>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" value="" id="checkGroup2" checked />
            <label class="form-check-label" for="checkGroup2">Option 2</label>
          </div>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" value="" id="checkGroup3" checked />
            <label class="form-check-label" for="checkGroup3">Option 3</label>
          </div>
        </div>
      </fieldset>
    </form>
  </div>

  <div class="col-lg-7 mb-lg-auto mb-5 col-12">
    <form novalidate>
      <fieldset>
        <legend>Select your option(s)<span class="mandatory-indicator" aria-hidden="true">*</span></legend>
        <div class="form-check">
          <input
            class="form-check-input"
            type="checkbox"
            id="exampleMaster"
            [checked]="exampleChecked()"
            [indeterminate]="exampleIndeterminate()"
            (click)="onMasterCheckboxExampleClick($event)"
            [class.is-invalid]="noOptionSelected()"
            [attr.aria-describedby]="checkboxDescribedby()"
          />
          <label class="form-check-label" for="exampleMaster">Options summary</label>

          <div class="mt-3">
            <div class="form-check">
              <input
                class="form-check-input"
                type="checkbox"
                id="examplecheckbox1"
                [formField]="form.checkboxArray[0]"
                [attr.aria-describedby]="checkboxDescribedby()"
              />
              <label class="form-check-label" for="examplecheckbox1">Option 1</label>
            </div>
            <div class="form-check">
              <input
                class="form-check-input"
                type="checkbox"
                id="examplecheckbox2"
                [formField]="form.checkboxArray[1]"
                [attr.aria-describedby]="checkboxDescribedby()"
              />
              <label class="form-check-label" for="examplecheckbox2">Option 2</label>
            </div>
            <div class="form-check">
              <input
                class="form-check-input"
                type="checkbox"
                id="examplecheckbox3"
                [formField]="form.checkboxArray[2]"
                [attr.aria-describedby]="checkboxDescribedby()"
              />
              <label class="form-check-label" for="examplecheckbox3">Option 3</label>
            </div>
          </div>
          <div class="invalid-feedback small" id="checkbox-group-example-errormessage">Error message goes here</div>
        </div>
      </fieldset>
      <div class="form-text text-muted">
        <span class="mandatory-indicator" aria-hidden="true">*</span>Select at least 1 option.<br />
        This is a help message.
      </div>
    </form>
  </div>
</div>
`},{name:`checkbox-group.ts`,code:`import { Component, computed, signal } from '@angular/core';
import { applyEach, form, FormField, validate } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-checkbox-deprecated-group',
  templateUrl: './checkbox-group.html',
  imports: [FormField]
})
export class NgbdCheckboxGroup {
  private readonly model = signal({
    checkboxArray: [true, false, true]
  });
  readonly form = form(this.model, (schemaPath) => {
    validate(schemaPath.checkboxArray, ({ value }) =>
      value().find((selected: boolean) => selected)
        ? null
        : { kind: 'customError', message: 'At least one option must be selected' }
    );
    applyEach(schemaPath.checkboxArray, (itemPath) => {
      validate(itemPath, () =>
        this.form
          .checkboxArray()
          .value()
          .find((selected: boolean) => selected)
          ? null
          : { kind: 'customError', message: 'At least one option must be selected' }
      );
    });
  });

  readonly exampleChecked = computed(() => this.model().checkboxArray.every((selected: boolean) => selected));
  readonly exampleIndeterminate = computed(
    () => !this.exampleChecked() && this.model().checkboxArray.some((selected: boolean) => selected)
  );
  readonly noOptionSelected = computed(() => this.form.checkboxArray().invalid());

  readonly checkboxDescribedby = computed(() =>
    this.noOptionSelected() ? 'checkbox-group-example-errormessage' : undefined
  );

  onMasterCheckboxExampleClick($event: MouseEvent) {
    this.model.set({
      checkboxArray: this.model().checkboxArray.map(() => ($event.target as HTMLInputElement).checked)
    });
    this.form().markAsTouched();
  }
}
`}];this.mainImport={name:`NgbdCheckboxGroup`,path:`checkbox-group`,tag:`df-demo-checkbox-deprecated-group`};this.componentName=`Checkbox`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-deprecated-group-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,ye,1,0,`ng-template`,null,0,JN),lS(2,ge,2,4,`df-portal-common-demo-compact`,1)(3,Ce,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[$,j$1,L,en],encapsulation:2})}};var J=class a{constructor(){this.inder=it(!0);this.inder2=it(!0);this.inder3=it(!0);this.inder4=it(!0)}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-deprecated-sizes`]],decls:48,vars:4,consts:[[1,`form-sm`,`mb-7`],[1,`form-check`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlSizes0`,`checked`,``,1,`form-check-input`],[`for`,`defaultControlSizes0`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlSizes1`,1,`form-check-input`],[`for`,`defaultControlSizes1`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlSizes2`,`checked`,``,1,`form-check-input`,3,`click`,`indeterminate`],[`for`,`defaultControlSizes2`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlSizes3`,1,`form-check-input`,3,`click`,`indeterminate`],[`for`,`defaultControlSizes3`,1,`form-check-label`],[`dfButton`,``,1,`mt-2`,3,`click`],[1,`form-lg`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlSizes4`,`checked`,``,1,`form-check-input`],[`for`,`defaultControlSizes4`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlSizes5`,1,`form-check-input`],[`for`,`defaultControlSizes5`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlSizes6`,`checked`,``,1,`form-check-input`,3,`click`,`indeterminate`],[`for`,`defaultControlSizes6`,1,`form-check-label`],[`type`,`checkbox`,`value`,``,`id`,`defaultControlSizes7`,1,`form-check-input`,3,`click`,`indeterminate`],[`for`,`defaultControlSizes7`,1,`form-check-label`],[`dfButton`,``,1,`mt-3`,3,`click`]],template:function(e,i){e&1&&($s(0,`h3`),wN(1,`Small`),bd(),$s(2,`form`,0)(3,`fieldset`)(4,`legend`),wN(5,`Legend`),bd(),$s(6,`div`,1),Nv(7,`input`,2),$s(8,`label`,3),wN(9,`Default checkbox`),bd()(),$s(10,`div`,1),Nv(11,`input`,4),$s(12,`label`,5),wN(13,`Default checkbox`),bd()(),$s(14,`div`,1)(15,`input`,6),Zv(`click`,function(){return i.inder.set(!1)}),bd(),$s(16,`label`,7),wN(17,`Default partial checkbox (in checked state)`),bd()(),$s(18,`div`,1)(19,`input`,8),Zv(`click`,function(){return i.inder2.set(!1)}),bd(),$s(20,`label`,9),wN(21,`Default partial checkbox`),bd()(),$s(22,`button`,10),Zv(`click`,function(){return i.inder.set(!0),i.inder2.set(!0)}),wN(23,`Clear indeterminate`),bd()()(),$s(24,`h3`),wN(25,`Large`),bd(),$s(26,`form`,11)(27,`fieldset`)(28,`legend`),wN(29,`Legend`),bd(),$s(30,`div`,1),Nv(31,`input`,12),$s(32,`label`,13),wN(33,`Default checkbox`),bd()(),$s(34,`div`,1),Nv(35,`input`,14),$s(36,`label`,15),wN(37,`Default checkbox`),bd()(),$s(38,`div`,1)(39,`input`,16),Zv(`click`,function(){return i.inder3.set(!1)}),bd(),$s(40,`label`,17),wN(41,`Default partial checkbox (in checked state)`),bd()(),$s(42,`div`,1)(43,`input`,18),Zv(`click`,function(){return i.inder4.set(!1)}),bd(),$s(44,`label`,19),wN(45,`Default partial checkbox`),bd()(),$s(46,`button`,20),Zv(`click`,function(){return i.inder3.set(!0),i.inder4.set(!0)}),wN(47,`Clear indeterminate`),bd()()()),e&2&&(ib(15),Sv(`indeterminate`,i.inder()),ib(4),Sv(`indeterminate`,i.inder2()),ib(20),Sv(`indeterminate`,i.inder3()),ib(4),Sv(`indeterminate`,i.inder4()))},dependencies:[M],encapsulation:2})}};function ve(a,l){a&1&&Nv(0,`df-demo-checkbox-deprecated-sizes`)}function De(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Se(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var K=class a{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`checkbox-sizes.html`,code:`<h3>Small</h3>
<form class="form-sm mb-7">
  <fieldset>
    <legend>Legend</legend>
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="" id="defaultControlSizes0" checked />
      <label class="form-check-label" for="defaultControlSizes0">Default checkbox</label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="" id="defaultControlSizes1" />
      <label class="form-check-label" for="defaultControlSizes1">Default checkbox</label>
    </div>
    <!-- Logic for the indeterminate state should be handle by the application (todo put this in doc part)-->
    <div class="form-check">
      <input
        class="form-check-input"
        type="checkbox"
        value=""
        id="defaultControlSizes2"
        checked
        (click)="inder.set(false)"
        [indeterminate]="inder()"
      />
      <label class="form-check-label" for="defaultControlSizes2">Default partial checkbox (in checked state)</label>
    </div>
    <!-- Indeterminate can be in both checked or not, this is up to the dev to know what they need in their app -->
    <div class="form-check">
      <input
        class="form-check-input"
        type="checkbox"
        value=""
        id="defaultControlSizes3"
        (click)="inder2.set(false)"
        [indeterminate]="inder2()"
      />
      <label class="form-check-label" for="defaultControlSizes3">Default partial checkbox</label>
    </div>
    <button dfButton class="mt-2" (click)="inder.set(true); inder2.set(true)">Clear indeterminate</button>
  </fieldset>
</form>
<h3>Large</h3>
<form class="form-lg">
  <fieldset>
    <legend>Legend</legend>
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="" id="defaultControlSizes4" checked />
      <label class="form-check-label" for="defaultControlSizes4">Default checkbox</label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="" id="defaultControlSizes5" />
      <label class="form-check-label" for="defaultControlSizes5">Default checkbox</label>
    </div>
    <!-- Logic for the indeterminate state should be handle by the application (todo put this in doc part)-->
    <div class="form-check">
      <input
        class="form-check-input"
        type="checkbox"
        value=""
        id="defaultControlSizes6"
        checked
        (click)="inder3.set(false)"
        [indeterminate]="inder3()"
      />
      <label class="form-check-label" for="defaultControlSizes6">Default partial checkbox (in checked state)</label>
    </div>
    <!-- Indeterminate can be in both checked or not, this is up to the dev to know what they need in their app -->
    <div class="form-check">
      <input
        class="form-check-input"
        type="checkbox"
        value=""
        id="defaultControlSizes7"
        (click)="inder4.set(false)"
        [indeterminate]="inder4()"
      />
      <label class="form-check-label" for="defaultControlSizes7">Default partial checkbox</label>
    </div>
    <button dfButton class="mt-3" (click)="inder3.set(true); inder4.set(true)">Clear indeterminate</button>
  </fieldset>
</form>
`},{name:`checkbox-sizes.ts`,code:`import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-checkbox-deprecated-sizes',
  templateUrl: './checkbox-sizes.html',
  imports: [DfButton]
})
export class NgbdCheckboxSizes {
  readonly inder = signal(true);
  readonly inder2 = signal(true);
  readonly inder3 = signal(true);
  readonly inder4 = signal(true);
}
`}];this.mainImport={name:`NgbdCheckboxSizes`,path:`checkbox-sizes`,tag:`df-demo-checkbox-deprecated-sizes`};this.componentName=`Checkbox`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-checkbox-deprecated-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,ve,1,0,`ng-template`,null,0,JN),lS(2,De,2,4,`df-portal-common-demo-compact`,1)(3,Se,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[J,j$1,L,en],encapsulation:2})}};var X=class a{static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-checkbox-deprecated-examples`]],decls:95,vars:0,consts:[[`routerLink`,`/components/form-deprecated`],[`routerLink`,`/components/toggle`],[`routerLink`,`/components/radio`],[1,`mb-5`]],template:function(e,i){e&1&&(Nv(0,`df-demo-checkbox-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Use checkboxes to `),$s(8,`strong`),wN(9,`turn an option on or off`),bd()(),wN(10,`
`),$s(11,`li`),wN(12,`Use checkboxes `),$s(13,`strong`),wN(14,`in a `),$s(15,`a`,0),wN(16,`form`),bd()(),wN(17,` or alone`),bd(),wN(18,`
`),$s(19,`li`),wN(20,`Be explicit about the `),$s(21,`strong`),wN(22,`results`),bd(),wN(23,` that will follow if the checkbox is selected`),bd(),wN(24,`
`),$s(25,`li`),wN(26,`Use checkboxes for actions that require a `),$s(27,`strong`),wN(28,`final confirmation step`),bd(),wN(29,`. Use `),$s(30,`a`,1),wN(31,`toggle`),bd(),wN(32,` if the resulting action is instantaneous`),bd(),wN(33,`
`),$s(34,`li`),wN(35,`Checkboxes should `),$s(36,`strong`),wN(37,`always have a label`),bd()(),wN(38,`
`),$s(39,`li`),wN(40,`Use `),$s(41,`strong`),wN(42,`3 words or less`),bd(),wN(43,` for checkbox labels. For long labels, wrap to a second line instead of using an ellipsis`),bd(),wN(44,`
`),bd(),wN(45,`
`),bd(),wN(46,`
`),$s(47,`df-md-donts`)(48,`ul`),wN(49,`
`),$s(50,`li`),wN(51,`Don’t use checkboxes when `),$s(52,`strong`),wN(53,`only one item`),bd(),wN(54,` can be selected from a list. Use `),$s(55,`a`,2),wN(56,`radio buttons`),bd(),wN(57,` instead`),bd(),wN(58,`
`),$s(59,`li`),wN(60,`Don’t use `),$s(61,`strong`),wN(62,`partial checkbox alone`),bd(),wN(63,`. It works with other checkboxes`),bd(),wN(64,`
`),$s(65,`li`),wN(66,`Don't show a `),$s(67,`strong`),wN(68,`great number of choices`),bd(),wN(69,` through checkboxes, if screen real estate is limited and there is no need to show all options to the user`),bd(),wN(70,`
`),bd(),wN(71,`
`),bd(),wN(72,`
`),bd(),Nv(73,`df-demo-checkbox-deprecated-disabled-wrapped`)(74,`df-demo-checkbox-deprecated-mandatory-wrapped`)(75,`df-demo-checkbox-deprecated-validation-wrapped`)(76,`df-demo-checkbox-deprecated-group-wrapped`),$s(77,`df-md-col-2`),wN(78,`
`),$s(79,`df-md-dos`)(80,`ul`),wN(81,`
`),$s(82,`li`),wN(83,`Use group checkboxes for a `),$s(84,`strong`),wN(85,`parent-child`),bd(),wN(86,` relationship`),bd(),wN(87,`
`),bd(),wN(88,`
`),bd(),wN(89,`
`),$s(90,`df-md-donts`)(91,`div`,3),wN(92,`N/A`),bd()(),wN(93,`
`),bd(),Nv(94,`df-demo-checkbox-deprecated-sizes-wrapped`))},dependencies:[P,c,_,Lt,h,q,j,V,H,K],encapsulation:2})}};export{X as default};