import{n as j$1,t as L$1}from"./chunk-D97RCcSM.js";import{r as h,t as _}from"./chunk-DQL-1P31.js";import{t as c}from"./chunk-BRE1pY0p.js";import"./chunk-CB5Fyd-h.js";import"./chunk-NiWE3u5T.js";import{Ai as en,Cs as lS,Da as Md,Fo as Zv,Fs as p_,Go as cE,K as rr,Lo as _d,Oa as Mv,Pa as Nv,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Y as zt,Zn as M,Zo as dS,ac as xv,ds as h_,ga as JS,gs as it,ha as JN,ho as WS,ms as ib,pi as Lt,rs as fv,st as mt,tc as wN,to as Sv,ys as k$,z as Qt}from"./main-YKGU6HH7.js";import"./chunk-CVVa4J66.js";var w=class a{constructor(){this.model=it(``);this.form=mt(this.model)}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-radio-deprecated-basic`]],decls:20,vars:3,consts:[[`novalidate`,``],[`role`,`radiogroup`,`aria-labelledby`,`radio-group-1`],[`id`,`radio-group-1`],[1,`form-check`],[`type`,`radio`,`id`,`exampleRadiosGroup1`,`value`,`option1`,1,`form-check-input`,3,`formField`],[`for`,`exampleRadiosGroup1`,1,`form-check-label`],[`type`,`radio`,`id`,`exampleRadiosGroup2`,`value`,`option2`,1,`form-check-input`,3,`formField`],[`for`,`exampleRadiosGroup2`,1,`form-check-label`],[`type`,`radio`,`id`,`exampleRadiosGroup3`,`value`,`option3`,1,`form-check-input`,3,`formField`],[`for`,`exampleRadiosGroup3`,1,`form-check-label`],[1,`form-text`,`text-muted`],[`dfButton`,``,1,`mt-5`,`mb-2`,`mb-md-0`,`me-2`,3,`click`]],template:function(t,i){t&1&&($s(0,`form`,0)(1,`fieldset`,1)(2,`legend`,2),wN(3,`Select your option:`),bd(),$s(4,`div`,3)(5,`input`,4),p_(),bd(),$s(6,`label`,5),wN(7,` Option 1 `),bd()(),$s(8,`div`,3)(9,`input`,6),p_(),bd(),$s(10,`label`,7),wN(11,` Option 2 `),bd()(),$s(12,`div`,3)(13,`input`,8),p_(),bd(),$s(14,`label`,9),wN(15,` Option 3 `),bd()()(),$s(16,`div`,10),wN(17,`This is a help message.`),bd(),$s(18,`button`,11),Zv(`click`,function(){return i.form().reset(``)}),wN(19,`Reset`),bd()()),t&2&&(ib(5),Sv(`formField`,i.form),h_(),ib(4),Sv(`formField`,i.form),h_(),ib(4),Sv(`formField`,i.form),h_())},dependencies:[rr,M],encapsulation:2})}};function Z(a,m){a&1&&Nv(0,`df-demo-radio-deprecated-basic`)}function $(a,m){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function ee(a,m){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var O=class a{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`radio-basic.html`,code:`<form novalidate>
  <fieldset role="radiogroup" aria-labelledby="radio-group-1">
    <legend id="radio-group-1">Select your option:</legend>
    <div class="form-check">
      <input class="form-check-input" type="radio" id="exampleRadiosGroup1" value="option1" [formField]="form" />
      <label class="form-check-label" for="exampleRadiosGroup1"> Option 1 </label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="radio" id="exampleRadiosGroup2" value="option2" [formField]="form" />
      <label class="form-check-label" for="exampleRadiosGroup2"> Option 2 </label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="radio" id="exampleRadiosGroup3" value="option3" [formField]="form" />
      <label class="form-check-label" for="exampleRadiosGroup3"> Option 3 </label>
    </div>
  </fieldset>
  <div class="form-text text-muted">This is a help message.</div>
  <button dfButton class="mt-5 mb-2 mb-md-0 me-2" (click)="form().reset('')">Reset</button>
</form>
`},{name:`radio-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-radio-deprecated-basic',
  templateUrl: './radio-basic.html',
  imports: [FormField, DfButton]
})
export class NgbdRadioBasic {
  private readonly model = signal('');
  readonly form = form(this.model);
}
`}];this.mainImport={name:`NgbdRadioBasic`,path:`radio-basic`,tag:`df-demo-radio-deprecated-basic`};this.componentName=`Radio`}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-radio-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,i){t&1&&(fv(0,Z,1,0,`ng-template`,null,0,JN),lS(2,$,2,4,`df-portal-common-demo-compact`,1)(3,ee,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[w,j$1,L$1,en],encapsulation:2})}};var P=class a{constructor(){this.model=it(`option2`);this.form=mt(this.model,m=>{zt(m)})}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-radio-deprecated-disabled`]],decls:9,vars:2,consts:[[1,`form-check`],[`type`,`radio`,`id`,`exampleRadiosDisabled1`,`value`,`option1`,1,`form-check-input`,3,`formField`],[`for`,`exampleRadiosDisabled1`,1,`form-check-label`],[`type`,`radio`,`id`,`exampleRadiosDisabled2`,`value`,`option2`,1,`form-check-input`,3,`formField`],[`for`,`exampleRadiosDisabled2`,1,`form-check-label`]],template:function(t,i){t&1&&($s(0,`form`)(1,`div`,0)(2,`input`,1),p_(),bd(),$s(3,`label`,2),wN(4,` Radio disabled and unchecked `),bd()(),$s(5,`div`,0)(6,`input`,3),p_(),bd(),$s(7,`label`,4),wN(8,` Radio disabled and checked `),bd()()()),t&2&&(ib(2),Sv(`formField`,i.form),h_(),ib(4),Sv(`formField`,i.form),h_())},dependencies:[rr],encapsulation:2})}};function te(a,m){a&1&&Nv(0,`df-demo-radio-deprecated-disabled`)}function oe(a,m){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function ne(a,m){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var L=class a{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`radio-disabled.html`,code:`<form>
  <div class="form-check">
    <input class="form-check-input" type="radio" id="exampleRadiosDisabled1" value="option1" [formField]="form" />
    <label class="form-check-label" for="exampleRadiosDisabled1"> Radio disabled and unchecked </label>
  </div>
  <div class="form-check">
    <input class="form-check-input" type="radio" id="exampleRadiosDisabled2" value="option2" [formField]="form" />
    <label class="form-check-label" for="exampleRadiosDisabled2"> Radio disabled and checked </label>
  </div>
</form>
`},{name:`radio-disabled.ts`,code:`import { Component, signal } from '@angular/core';
import { disabled, form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-radio-deprecated-disabled',
  templateUrl: './radio-disabled.html',
  imports: [FormField]
})
export class NgbdRadioDisabled {
  private readonly model = signal('option2');
  readonly form = form(this.model, (schemaPath) => {
    disabled(schemaPath);
  });
}
`}];this.mainImport={name:`NgbdRadioDisabled`,path:`radio-disabled`,tag:`df-demo-radio-deprecated-disabled`};this.componentName=`Radio`}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-radio-deprecated-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,i){t&1&&(fv(0,te,1,0,`ng-template`,null,0,JN),lS(2,oe,2,4,`df-portal-common-demo-compact`,1)(3,ne,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[P,j$1,L$1,en],encapsulation:2})}};var B=class a{constructor(){this.model=it(``);this.form=mt(this.model,m=>{Qt(m)});this.form().markAsTouched()}reset(){this.model.set(``)}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-radio-deprecated-mandatory`]],decls:28,vars:6,consts:[[`novalidate`,``],[`role`,`radiogroup`,`aria-required`,`true`,`aria-labelledby`,`radio-mandatory-1`],[`id`,`radio-mandatory-1`],[`aria-hidden`,`true`,1,`mandatory-indicator`],[1,`form-check`],[`type`,`radio`,`id`,`exampleRadiosMandatory1`,`value`,`preference1`,1,`form-check-input`,3,`formField`],[`for`,`exampleRadiosMandatory1`,1,`form-check-label`],[`type`,`radio`,`id`,`exampleRadiosMandatory2`,`value`,`preference2`,1,`form-check-input`,3,`formField`],[`for`,`exampleRadiosMandatory2`,1,`form-check-label`],[`type`,`radio`,`id`,`exampleRadiosMandatory3`,`value`,`preference3`,1,`form-check-input`,3,`formField`],[`for`,`exampleRadiosMandatory3`,1,`form-check-label`],[`id`,`radio-mandatory-errormessage`,1,`invalid-feedback`,`small`],[1,`form-text`,`text-muted`],[`dfButton`,``,1,`mt-5`,`mb-2`,`mb-md-0`,`me-2`,3,`click`]],template:function(t,i){t&1&&($s(0,`form`,0)(1,`fieldset`,1)(2,`legend`,2),wN(3,` Select your preference:`),$s(4,`span`,3),wN(5,`*`),bd()(),$s(6,`div`,4)(7,`input`,5),p_(),bd(),$s(8,`label`,6),wN(9,` Preference 1 `),bd()(),$s(10,`div`,4)(11,`input`,7),p_(),bd(),$s(12,`label`,8),wN(13,` Preference 2 `),bd()(),$s(14,`div`,4)(15,`input`,9),p_(),bd(),$s(16,`label`,10),wN(17,` Preference 3 `),bd()()(),$s(18,`div`,11),wN(19,`Error message goes here`),bd(),$s(20,`div`,12)(21,`span`,3),wN(22,`*`),bd(),wN(23,`Select 1 preference.`),Nv(24,`br`),wN(25,` This is a help message. `),bd(),$s(26,`button`,13),Zv(`click`,function(){return i.reset()}),wN(27,`Reset`),bd()()),t&2&&(ib(),cE(`is-invalid`,i.form().invalid()&&i.form().touched()),Mv(`aria-describedby`,i.form().invalid()&&i.form().touched()?`radio-mandatory-errormessage`:void 0),ib(6),Sv(`formField`,i.form),h_(),ib(4),Sv(`formField`,i.form),h_(),ib(4),Sv(`formField`,i.form),h_())},dependencies:[rr,M],encapsulation:2})}};function ae(a,m){a&1&&Nv(0,`df-demo-radio-deprecated-mandatory`)}function ie(a,m){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function me(a,m){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var G=class a{constructor(){this.title=k$(`Mandatory`);this.layout=k$(`default`);this.files=[{name:`radio-mandatory.html`,code:`<form novalidate>
  <fieldset
    role="radiogroup"
    aria-required="true"
    aria-labelledby="radio-mandatory-1"
    [class.is-invalid]="form().invalid() && form().touched()"
    [attr.aria-describedby]="form().invalid() && form().touched() ? 'radio-mandatory-errormessage' : undefined"
  >
    <legend id="radio-mandatory-1">
      Select your preference:<span class="mandatory-indicator" aria-hidden="true">*</span>
    </legend>
    <div class="form-check">
      <input
        class="form-check-input"
        type="radio"
        id="exampleRadiosMandatory1"
        value="preference1"
        [formField]="form"
      />
      <label class="form-check-label" for="exampleRadiosMandatory1"> Preference 1 </label>
    </div>

    <div class="form-check">
      <input
        class="form-check-input"
        type="radio"
        id="exampleRadiosMandatory2"
        value="preference2"
        [formField]="form"
      />
      <label class="form-check-label" for="exampleRadiosMandatory2"> Preference 2 </label>
    </div>

    <div class="form-check">
      <input
        class="form-check-input"
        type="radio"
        id="exampleRadiosMandatory3"
        value="preference3"
        [formField]="form"
      />
      <label class="form-check-label" for="exampleRadiosMandatory3"> Preference 3 </label>
    </div>
  </fieldset>
  <div class="invalid-feedback small" id="radio-mandatory-errormessage">Error message goes here</div>
  <div class="form-text text-muted">
    <span class="mandatory-indicator" aria-hidden="true">*</span>Select 1 preference.<br />
    This is a help message.
  </div>
  <button dfButton class="mt-5 mb-2 mb-md-0 me-2" (click)="reset()">Reset</button>
</form>
`},{name:`radio-mandatory.ts`,code:`import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { form, FormField, required } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-radio-deprecated-mandatory',
  templateUrl: './radio-mandatory.html',
  imports: [FormField, DfButton]
})
export class NgbdRadioMandatory {
  private readonly model = signal('');
  readonly form = form(this.model, (schemaPath) => {
    required(schemaPath);
  });

  constructor() {
    this.form().markAsTouched();
  }

  reset() {
    this.model.set('');
  }
}
`}];this.mainImport={name:`NgbdRadioMandatory`,path:`radio-mandatory`,tag:`df-demo-radio-deprecated-mandatory`};this.componentName=`Radio`}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-radio-deprecated-mandatory-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,i){t&1&&(fv(0,ae,1,0,`ng-template`,null,0,JN),lS(2,ie,2,4,`df-portal-common-demo-compact`,1)(3,me,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[B,j$1,L$1,en],encapsulation:2})}};var j=class a{static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-radio-deprecated-sizes`]],decls:36,vars:0,consts:[[1,`form-sm`,`mb-5`],[`role`,`radiogroup`,`aria-labelledby`,`radio-sizes-small`],[`id`,`radio-sizes-small`],[1,`form-check`],[`type`,`radio`,`name`,`exampleRadiosSize2`,`id`,`exampleRadiosSize4`,`value`,`option1`,`checked`,``,1,`form-check-input`],[`for`,`exampleRadiosSize4`,1,`form-check-label`],[`type`,`radio`,`name`,`exampleRadiosSize2`,`id`,`exampleRadiosSize5`,`value`,`option2`,1,`form-check-input`],[`for`,`exampleRadiosSize5`,1,`form-check-label`],[`type`,`radio`,`name`,`exampleRadiosSize2`,`id`,`exampleRadiosSize6`,`value`,`option3`,`disabled`,``,1,`form-check-input`],[`for`,`exampleRadiosSize6`,1,`form-check-label`],[1,`form-lg`],[`role`,`radiogroup`,`aria-labelledby`,`radio-sizes-large`],[`id`,`radio-sizes-large`],[`type`,`radio`,`name`,`exampleRadiosSize1`,`id`,`exampleRadiosSize1`,`value`,`option1`,`checked`,``,1,`form-check-input`],[`for`,`exampleRadiosSize1`,1,`form-check-label`],[`type`,`radio`,`name`,`exampleRadiosSize1`,`id`,`exampleRadiosSize2`,`value`,`option2`,1,`form-check-input`],[`for`,`exampleRadiosSize2`,1,`form-check-label`],[`type`,`radio`,`name`,`exampleRadiosSize1`,`id`,`exampleRadiosSize3`,`value`,`option3`,`disabled`,``,1,`form-check-input`],[`for`,`exampleRadiosSize3`,1,`form-check-label`]],template:function(t,i){t&1&&(_d(0,`h3`),wN(1,`Small`),Md(),_d(2,`form`,0)(3,`fieldset`,1)(4,`legend`,2),wN(5,`Legend:`),Md(),_d(6,`div`,3),xv(7,`input`,4),_d(8,`label`,5),wN(9,` Default radio `),Md()(),_d(10,`div`,3),xv(11,`input`,6),_d(12,`label`,7),wN(13,` Second default radio `),Md()(),_d(14,`div`,3),xv(15,`input`,8),_d(16,`label`,9),wN(17,` Disabled radio `),Md()()()(),_d(18,`h3`),wN(19,`Large`),Md(),_d(20,`form`,10)(21,`fieldset`,11)(22,`legend`,12),wN(23,`Legend:`),Md(),_d(24,`div`,3),xv(25,`input`,13),_d(26,`label`,14),wN(27,` Default radio `),Md()(),_d(28,`div`,3),xv(29,`input`,15),_d(30,`label`,16),wN(31,` Second default radio `),Md()(),_d(32,`div`,3),xv(33,`input`,17),_d(34,`label`,18),wN(35,` Disabled radio `),Md()()()())},encapsulation:2})}};function re(a,m){a&1&&Nv(0,`df-demo-radio-deprecated-sizes`)}function de(a,m){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function le(a,m){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let t=WS(),i=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var A=class a{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`radio-sizes.html`,code:`<h3>Small</h3>
<form class="form-sm mb-5">
  <fieldset role="radiogroup" aria-labelledby="radio-sizes-small">
    <legend id="radio-sizes-small">Legend:</legend>
    <div class="form-check">
      <input
        class="form-check-input"
        type="radio"
        name="exampleRadiosSize2"
        id="exampleRadiosSize4"
        value="option1"
        checked
      />
      <label class="form-check-label" for="exampleRadiosSize4"> Default radio </label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="radio" name="exampleRadiosSize2" id="exampleRadiosSize5" value="option2" />
      <label class="form-check-label" for="exampleRadiosSize5"> Second default radio </label>
    </div>
    <div class="form-check">
      <input
        class="form-check-input"
        type="radio"
        name="exampleRadiosSize2"
        id="exampleRadiosSize6"
        value="option3"
        disabled
      />
      <label class="form-check-label" for="exampleRadiosSize6"> Disabled radio </label>
    </div>
  </fieldset>
</form>

<h3>Large</h3>
<form class="form-lg">
  <fieldset role="radiogroup" aria-labelledby="radio-sizes-large">
    <legend id="radio-sizes-large">Legend:</legend>
    <div class="form-check">
      <input
        class="form-check-input"
        type="radio"
        name="exampleRadiosSize1"
        id="exampleRadiosSize1"
        value="option1"
        checked
      />
      <label class="form-check-label" for="exampleRadiosSize1"> Default radio </label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="radio" name="exampleRadiosSize1" id="exampleRadiosSize2" value="option2" />
      <label class="form-check-label" for="exampleRadiosSize2"> Second default radio </label>
    </div>
    <div class="form-check">
      <input
        class="form-check-input"
        type="radio"
        name="exampleRadiosSize1"
        id="exampleRadiosSize3"
        value="option3"
        disabled
      />
      <label class="form-check-label" for="exampleRadiosSize3"> Disabled radio </label>
    </div>
  </fieldset>
</form>
`},{name:`radio-sizes.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-radio-deprecated-sizes',
  templateUrl: './radio-sizes.html'
})
export class NgbdsRadioSizes {}
`}];this.mainImport={name:`NgbdsRadioSizes`,path:`radio-sizes`,tag:`df-demo-radio-deprecated-sizes`};this.componentName=`Radio`}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-radio-deprecated-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,i){t&1&&(fv(0,re,1,0,`ng-template`,null,0,JN),lS(2,de,2,4,`df-portal-common-demo-compact`,1)(3,le,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[j,j$1,L$1,en],encapsulation:2})}};var U=class a{static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-radio-deprecated-examples`]],decls:78,vars:0,consts:[[`routerLink`,`/components/toggle`],[`routerLink`,`/components/checkbox`],[`routerLink`,`/components/dropdown`]],template:function(t,i){t&1&&(Nv(0,`df-demo-radio-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Use radio buttons when the user needs to see `),$s(8,`strong`),wN(9,`all available options`),bd()(),wN(10,`
`),$s(11,`li`),wN(12,`Always set the first item as the `),$s(13,`strong`),wN(14,`default option`),bd(),wN(15,`. If not, use the mandatory feature`),bd(),wN(16,`
`),$s(17,`li`)(18,`strong`),wN(19,`Lay out your radio button lists vertically`),bd(),wN(20,`, with one choice per line. If you must use a horizontal layout with multiple options per line, make sure to space the radio buttons and labels`),bd(),wN(21,`
`),$s(22,`li`),wN(23,`Use at least 36px hit area for mobile`),bd(),wN(24,`
`),$s(25,`li`),wN(26,`Use `),$s(27,`strong`),wN(28,`simple, understandable and consistent labels`),bd(),wN(29,` for radio buttons`),bd(),wN(30,`
`),bd(),wN(31,`
`),bd(),wN(32,`
`),$s(33,`df-md-donts`)(34,`ul`),wN(35,`
`),$s(36,`li`),wN(37,`Avoid `),$s(38,`strong`),wN(39,`too long lists`),bd(),wN(40,`. For alternatives not that important, use a select`),bd(),wN(41,`
`),$s(42,`li`),wN(43,`Don't use radio buttons to `),$s(44,`strong`),wN(45,`initiate an action`),bd()(),wN(46,`
`),$s(47,`li`),wN(48,`Don't use radio buttons to `),$s(49,`strong`),wN(50,`toggle items on or off`),bd(),wN(51,`. Use a `),$s(52,`a`,0),wN(53,`toggle`),bd(),wN(54,` instead`),bd(),wN(55,`
`),$s(56,`li`),wN(57,`Avoid `),$s(58,`strong`),wN(59,`nesting radio buttons`),bd(),wN(60,` with other radio buttons or `),$s(61,`a`,1),wN(62,`checkboxes`),bd()(),wN(63,`
`),$s(64,`li`),wN(65,`Don't `),$s(66,`strong`),wN(67,`collapse radio buttons`),bd(),wN(68,`. Use `),$s(69,`a`,2),wN(70,`dropdown`),bd(),wN(71,` menu instead`),bd(),wN(72,`
`),bd(),wN(73,`
`),bd(),wN(74,`
`),bd(),Nv(75,`df-demo-radio-deprecated-disabled-wrapped`)(76,`df-demo-radio-deprecated-mandatory-wrapped`)(77,`df-demo-radio-deprecated-sizes-wrapped`))},dependencies:[O,c,_,h,Lt,L,G,A],encapsulation:2})}};export{U as default};