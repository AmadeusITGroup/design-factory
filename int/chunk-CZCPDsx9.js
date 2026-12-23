import{n as j$1,t as L}from"./chunk-CJOUgAde.js";import{t as r}from"./chunk-LBq91PdH.js";import"./chunk-DvmKlyba.js";import"./chunk-j32K1wyn.js";import{A as M,Ai as en,Cs as lS,Ct as ar,Dt as et,Fo as Zv,Fs as p_,G as nr,H as Yt,K as rr,N as g,Pa as Nv,R as Kt,Ra as Ov,U as Zt,Ui as $s,Us as sM,Wo as bd,Zn as M$1,Zo as dS,bt as Vn,ds as h_,ga as JS,gs as it,gt as Jn,ha as JN,ho as WS,j as S,k as F,ms as ib,mt as Ce$1,pi as Lt,rs as fv,st as mt,tc as wN,to as Sv,x as W$1,xt as X,ys as k$,z as Qt}from"./main-R7BFCWA7.js";var q=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-basic`]],decls:4,vars:0,consts:[[`dfInput`,``]],template:function(e,r){e&1&&($s(0,`df-form-field`)(1,`df-label`),wN(2,`Label`),bd(),Nv(3,`input`,0),bd())},dependencies:[g,M,W$1],encapsulation:2})}};function ue(t,i){t&1&&Nv(0,`df-demo-form-field-basic`)}function ye(t,i){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function ge(t,i){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var O=class t{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`form-field-basic.ts`,code:`import { Component } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-form-field-basic',
  template: \`
    <df-form-field>
      <df-label>Label</df-label>
      <input dfInput />
    </df-form-field>
  \`,
  imports: [DfFormField, DfLabel, DfInput]
})
export class DfDemoFormFieldBasic {}
`}];this.mainImport={name:`DfDemoFormFieldBasic`,path:`form-field-basic`,tag:`df-demo-form-field-basic`};this.componentName=`Form field`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,ue,1,0,`ng-template`,null,0,JN),lS(2,ye,2,4,`df-portal-common-demo-compact`,1)(3,ge,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[q,j$1,L,en],encapsulation:2})}};var P=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-label-recommended`]],decls:18,vars:1,consts:[[`secondInput`,``],[1,`row`,`row-cols-1`,`row-cols-xl-2`,`g-5`],[1,`col`],[`dfInput`,``],[1,`mb-3`,3,`for`],[`dfInput`,``,1,`w-100`],[`for`,`third-input-id`,1,`mb-3`],[`type`,`text`,`id`,`third-input-id`,1,`form-control`]],template:function(e,r){if(e&1&&($s(0,`div`,1)(1,`df-form-field`,2)(2,`df-label`),wN(3,`Recommended layout using `),$s(4,`code`),wN(5,`df-form-field`),bd()(),Nv(6,`input`,3),bd(),$s(7,`div`,2)(8,`df-label`,4),wN(9,`Recommended mapping without `),$s(10,`code`),wN(11,`df-form-field`),bd()(),Nv(12,`input`,5,0),bd(),$s(14,`div`,2)(15,`df-label`,6),wN(16,`Mapping to a custom input`),bd(),Nv(17,`input`,7),bd()()),e&2){let M=JS(13);ib(8),Sv(`for`,M)}},dependencies:[g,M,W$1],encapsulation:2})}};function De(t,i){t&1&&Nv(0,`df-demo-form-field-label-recommended`)}function be(t,i){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Ce(t,i){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var B=class t{constructor(){this.title=k$(`Label Recommended`);this.layout=k$(`default`);this.files=[{name:`form-field-label-recommended.html`,code:`<div class="row row-cols-1 row-cols-xl-2 g-5">
  <df-form-field class="col">
    <df-label>Recommended layout using <code>df-form-field</code></df-label>
    <input dfInput />
  </df-form-field>
  <div class="col">
    <df-label class="mb-3" [for]="secondInput">Recommended mapping without <code>df-form-field</code></df-label>
    <input class="w-100" dfInput #secondInput />
  </div>
  <div class="col">
    <df-label for="third-input-id" class="mb-3">Mapping to a custom input</df-label>
    <input type="text" class="form-control" id="third-input-id" />
  </div>
</div>
`},{name:`form-field-label-recommended.ts`,code:`import { Component } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-form-field-label-recommended',
  templateUrl: './form-field-label-recommended.html',
  imports: [DfFormField, DfLabel, DfInput]
})
export class DfDemoFormFieldLabelRecommended {}
`}];this.mainImport={name:`DfDemoFormFieldLabelRecommended`,path:`form-field-label-recommended`,tag:`df-demo-form-field-label-recommended`};this.componentName=`Form field`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-label-recommended-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,De,1,0,`ng-template`,null,0,JN),lS(2,be,2,4,`df-portal-common-demo-compact`,1)(3,Ce,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[P,j$1,L,en],encapsulation:2})}};var j=class t{constructor(){this.model=it(``);this.signalForm=mt(this.model,i=>{Qt(i)})}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-label-required`]],decls:4,vars:1,consts:[[`dfInput`,``,3,`formField`]],template:function(e,r){e&1&&($s(0,`df-form-field`)(1,`df-label`),wN(2,`Mandatory label`),bd(),$s(3,`input`,0),p_(),bd()()),e&2&&(ib(3),Sv(`formField`,r.signalForm),h_())},dependencies:[g,M,W$1,rr],encapsulation:2})}};function Fe(t,i){t&1&&Nv(0,`df-demo-form-field-label-required`)}function xe(t,i){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function he(t,i){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var A=class t{constructor(){this.title=k$(`Label Required`);this.layout=k$(`default`);this.files=[{name:`form-field-label-required.ts`,code:`import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-form-field-label-required',
  template: \`
    <df-form-field>
      <df-label>Mandatory label</df-label>
      <input dfInput [formField]="signalForm" />
    </df-form-field>
  \`,
  imports: [DfFormField, DfLabel, DfInput, FormField]
})
export class DfDemoFormFieldLabelRequired {
  readonly model = signal('');
  readonly signalForm = form(this.model, (schemaPath) => {
    required(schemaPath);
  });
}
`}];this.mainImport={name:`DfDemoFormFieldLabelRequired`,path:`form-field-label-required`,tag:`df-demo-form-field-label-required`};this.componentName=`Form field`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-label-required-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,Fe,1,0,`ng-template`,null,0,JN),lS(2,xe,2,4,`df-portal-common-demo-compact`,1)(3,he,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[j,j$1,L,en],encapsulation:2})}};var H=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-label-tooltip`]],decls:4,vars:0,consts:[[`infoTooltip`,`Booking reference is a unique identifier for your booking. It can be found in your confirmation email.`,`infoAriaLabel`,`More information about booking reference`],[`dfInput`,``]],template:function(e,r){e&1&&($s(0,`df-form-field`)(1,`df-label`,0),wN(2,` Booking reference `),bd(),Nv(3,`input`,1),bd())},dependencies:[g,M,W$1],encapsulation:2})}};function ve(t,i){t&1&&Nv(0,`df-demo-form-field-label-tooltip`)}function Ie(t,i){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Te(t,i){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var U=class t{constructor(){this.title=k$(`Label Tooltip`);this.layout=k$(`default`);this.files=[{name:`form-field-label-tooltip.ts`,code:`import { Component } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-form-field-label-tooltip',
  template: \`
    <df-form-field>
      <df-label
        infoTooltip="Booking reference is a unique identifier for your booking. It can be found in your confirmation email."
        infoAriaLabel="More information about booking reference"
      >
        Booking reference
      </df-label>
      <input dfInput />
    </df-form-field>
  \`,
  imports: [DfFormField, DfLabel, DfInput]
})
export class DfDemoFormFieldLabelTooltip {}
`}];this.mainImport={name:`DfDemoFormFieldLabelTooltip`,path:`form-field-label-tooltip`,tag:`df-demo-form-field-label-tooltip`};this.componentName=`Form field`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-label-tooltip-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,ve,1,0,`ng-template`,null,0,JN),lS(2,Ie,2,4,`df-portal-common-demo-compact`,1)(3,Te,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[H,j$1,L,en],encapsulation:2})}};var z=class t{constructor(){this.requiredFormControl=new X(``,[Ce$1.required])}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-label-inference`]],decls:12,vars:2,consts:[[`secondInput`,``],[`size`,`sm`],[`dfInput`,``,3,`formControl`],[1,`mt-5`],[1,`mb-3`,3,`for`],[`dfInput`,``,`dfSize`,`lg`,`required`,``]],template:function(e,r){if(e&1&&($s(0,`df-form-field`,1)(1,`df-label`),wN(2,`Small form field with required form control`),bd(),$s(3,`input`,2),p_(),bd()(),$s(4,`div`,3)(5,`df-label`,4),wN(6,`Large label and input linked through `),$s(7,`code`),wN(8,`for`),bd(),wN(9,` input`),bd(),Nv(10,`input`,5,0),bd()),e&2){let M=JS(11);ib(3),Sv(`formControl`,r.requiredFormControl),h_(),ib(2),Sv(`for`,M)}},dependencies:[g,M,W$1,ar,et,Jn,Vn],encapsulation:2})}};function Ne(t,i){t&1&&Nv(0,`df-demo-form-field-label-inference`)}function _e(t,i){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Ee(t,i){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var V=class t{constructor(){this.title=k$(`Label Inference`);this.layout=k$(`default`);this.files=[{name:`form-field-label-inference.html`,code:`<df-form-field size="sm">
  <df-label>Small form field with required form control</df-label>
  <input dfInput [formControl]="requiredFormControl" />
</df-form-field>
<div class="mt-5">
  <df-label class="mb-3" [for]="secondInput">Large label and input linked through <code>for</code> input</df-label>
  <input dfInput #secondInput dfSize="lg" required />
</div>
`},{name:`form-field-label-inference.ts`,code:`import { Component } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'df-demo-form-field-label-inference',
  templateUrl: './form-field-label-inference.html',
  imports: [DfFormField, DfLabel, DfInput, ReactiveFormsModule]
})
export class DfDemoFormFieldLabelInference {
  readonly requiredFormControl = new FormControl('', [Validators.required]);
}
`}];this.mainImport={name:`DfDemoFormFieldLabelInference`,path:`form-field-label-inference`,tag:`df-demo-form-field-label-inference`};this.componentName=`Form field`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-label-inference-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,Ne,1,0,`ng-template`,null,0,JN),lS(2,_e,2,4,`df-portal-common-demo-compact`,1)(3,Ee,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[z,j$1,L,en],encapsulation:2})}};var se={bookingReference:``,lastName:``};var $=class t{constructor(){this.model=it(se);this.form=mt(this.model,({bookingReference:i,lastName:e})=>{Qt(i),Zt(i,6),Kt(i,6),Yt(i,/^[a-zA-Z0-9]+$/),Qt(e)},{submission:{action:i=>{let{bookingReference:e,lastName:r}=i().value();return alert(`Looking up booking ${e} for ${r}.`),Promise.resolve()},ignoreValidators:`none`}})}reset(){this.form().reset(se)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-errors-recommended`]],decls:23,vars:3,consts:[[3,`formRoot`],[1,`row`,`row-cols-1`,`row-cols-xl-2`,`g-5`,`mb-5`],[`dfInput`,``,`type`,`text`,3,`formField`],[`on`,`required`],[`on`,`minLength maxLength`],[`on`,`pattern`],[`dfInput`,``,`type`,`text`,`autocomplete`,`family-name`,3,`formField`],[1,`d-flex`,`gap-5`],[`dfButton`,``,`type`,`submit`],[`dfButton`,``,`type`,`reset`,`appearance`,`outline`,3,`click`]],template:function(e,r){e&1&&($s(0,`form`,0)(1,`div`,1)(2,`df-form-field`)(3,`df-label`),wN(4,`Booking reference`),bd(),$s(5,`input`,2),p_(),bd(),$s(6,`df-error`,3),wN(7,`Enter your booking reference.`),bd(),$s(8,`df-error`,4),wN(9,`Enter exactly 6 characters.`),bd(),$s(10,`df-error`,5),wN(11,`Use only letters and numbers.`),bd()(),$s(12,`df-form-field`)(13,`df-label`),wN(14,`Last name`),bd(),$s(15,`input`,6),p_(),bd(),$s(16,`df-error`,3),wN(17,`Enter your last name.`),bd()()(),$s(18,`div`,7)(19,`button`,8),wN(20,`Find booking`),bd(),$s(21,`button`,9),Zv(`click`,function(){return r.reset()}),wN(22,`Reset`),bd()()()),e&2&&(Sv(`formRoot`,r.form),ib(5),Sv(`formField`,r.form.bookingReference),h_(),ib(10),Sv(`formField`,r.form.lastName),h_())},dependencies:[g,M,W$1,F,M$1,nr,rr],encapsulation:2})}};function Le(t,i){t&1&&Nv(0,`df-demo-form-field-errors-recommended`)}function Se(t,i){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function we(t,i){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var W=class t{constructor(){this.title=k$(`Errors Recommended`);this.layout=k$(`default`);this.files=[{name:`form-field-errors-recommended.html`,code:`<form [formRoot]="form">
  <div class="row row-cols-1 row-cols-xl-2 g-5 mb-5">
    <df-form-field>
      <df-label>Booking reference</df-label>
      <input dfInput type="text" [formField]="form.bookingReference" />
      <df-error on="required">Enter your booking reference.</df-error>
      <df-error on="minLength maxLength">Enter exactly 6 characters.</df-error>
      <df-error on="pattern">Use only letters and numbers.</df-error>
    </df-form-field>
    <df-form-field>
      <df-label>Last name</df-label>
      <input dfInput type="text" [formField]="form.lastName" autocomplete="family-name" />
      <df-error on="required">Enter your last name.</df-error>
    </df-form-field>
  </div>
  <div class="d-flex gap-5">
    <button dfButton type="submit">Find booking</button>
    <button dfButton type="reset" appearance="outline" (click)="reset()">Reset</button>
  </div>
</form>
`},{name:`form-field-errors-recommended.ts`,code:`import { Component, signal } from '@angular/core';
import { form, minLength, maxLength, pattern, required, FormRoot, FormField } from '@angular/forms/signals';
import { DfButton } from '@design-factory/angular/button';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

const initialFormData = {
  bookingReference: '',
  lastName: ''
};

@Component({
  selector: 'df-demo-form-field-errors-recommended',
  templateUrl: './form-field-errors-recommended.html',
  imports: [DfFormField, DfLabel, DfInput, DfError, DfButton, FormRoot, FormField]
})
export class DfDemoFormFieldErrorsRecommended {
  private readonly model = signal(initialFormData);

  readonly form = form(
    this.model,
    ({ bookingReference, lastName }) => {
      required(bookingReference);
      minLength(bookingReference, 6);
      maxLength(bookingReference, 6);
      pattern(bookingReference, /^[a-zA-Z0-9]+$/);
      required(lastName);
    },
    {
      submission: {
        action: (field) => {
          const { bookingReference, lastName } = field().value();
          alert(\`Looking up booking \${bookingReference} for \${lastName}.\`);
          return Promise.resolve();
        },
        ignoreValidators: 'none'
      }
    }
  );

  reset() {
    this.form().reset(initialFormData);
  }
}
`}];this.mainImport={name:`DfDemoFormFieldErrorsRecommended`,path:`form-field-errors-recommended`,tag:`df-demo-form-field-errors-recommended`};this.componentName=`Form field`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-errors-recommended-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,Le,1,0,`ng-template`,null,0,JN),lS(2,Se,2,4,`df-portal-common-demo-compact`,1)(3,we,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[$,j$1,L,en],encapsulation:2})}};function ke(t,i){t&1&&($s(0,`df-error`),wN(1,`Field is required`),bd())}var Z=class t{constructor(){this.model=it(``);this.form=mt(this.model,i=>{Qt(i)})}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-errors-full-control`]],decls:5,vars:2,consts:[[`dfInput`,``,`alwaysShowInvalid`,``,3,`formField`]],template:function(e,r){e&1&&($s(0,`df-form-field`)(1,`df-label`),wN(2,`Required field, error shown on touched or untouched`),bd(),$s(3,`input`,0),p_(),bd(),lS(4,ke,2,0,`df-error`),bd()),e&2&&(ib(3),Sv(`formField`,r.form),h_(),ib(),dS(r.form().getError(`required`)?4:-1))},dependencies:[g,M,W$1,F,rr],encapsulation:2})}};function Me(t,i){t&1&&Nv(0,`df-demo-form-field-errors-full-control`)}function Re(t,i){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function qe(t,i){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var Y=class t{constructor(){this.title=k$(`Errors Full Control`);this.layout=k$(`default`);this.files=[{name:`form-field-errors-full-control.ts`,code:`import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { DfFormField, DfLabel, DfError } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-form-field-errors-full-control',
  template: \`
    <df-form-field>
      <df-label>Required field, error shown on touched or untouched</df-label>
      <input dfInput [formField]="form" alwaysShowInvalid />
      @if (form().getError('required')) {
        <df-error>Field is required</df-error>
      }
    </df-form-field>
  \`,
  imports: [DfFormField, DfLabel, DfInput, DfError, FormField]
})
export class DfDemoFormFieldErrorsFullControl {
  private readonly model = signal('');
  readonly form = form(this.model, (schemaPath) => {
    required(schemaPath);
  });
}
`}];this.mainImport={name:`DfDemoFormFieldErrorsFullControl`,path:`form-field-errors-full-control`,tag:`df-demo-form-field-errors-full-control`};this.componentName=`Form field`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-errors-full-control-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,Me,1,0,`ng-template`,null,0,JN),lS(2,Re,2,4,`df-portal-common-demo-compact`,1)(3,qe,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[Z,j$1,L,en],encapsulation:2})}};var G=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-hints`]],decls:8,vars:0,consts:[[`dfInput`,``]],template:function(e,r){e&1&&($s(0,`df-form-field`)(1,`df-label`),wN(2,`Booking reference`),bd(),Nv(3,`input`,0),$s(4,`df-hint`),wN(5,`Provide your booking reference here`),bd(),$s(6,`df-hint`),wN(7,`Booking reference is a unique identifier for your booking. It can be found in your confirmation email.`),bd()())},dependencies:[g,M,W$1,S],encapsulation:2})}};function Oe(t,i){t&1&&Nv(0,`df-demo-form-field-hints`)}function Pe(t,i){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}function Be(t,i){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),r=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,r)}}var J=class t{constructor(){this.title=k$(`Hints`);this.layout=k$(`default`);this.files=[{name:`form-field-hints.ts`,code:`import { Component } from '@angular/core';
import { DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-form-field-hints',
  template: \`
    <df-form-field>
      <df-label>Booking reference</df-label>
      <input dfInput />
      <df-hint>Provide your booking reference here</df-hint>
      <df-hint
        >Booking reference is a unique identifier for your booking. It can be found in your confirmation email.</df-hint
      >
    </df-form-field>
  \`,
  imports: [DfFormField, DfLabel, DfInput, DfHint]
})
export class DfDemoFormFieldHints {}
`}];this.mainImport={name:`DfDemoFormFieldHints`,path:`form-field-hints`,tag:`df-demo-form-field-hints`};this.componentName=`Form field`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-form-field-hints-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,r){e&1&&(fv(0,Oe,1,0,`ng-template`,null,0,JN),lS(2,Pe,2,4,`df-portal-common-demo-compact`,1)(3,Be,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(r.layout()===`compact`?2:3))},dependencies:[G,j$1,L,en],encapsulation:2})}};var K=class t{constructor(){this.f1=`Basic Usage`;this.f2=`Label`;this.f3=`Errors`;this.f4=`Hints`;this.f5=`compact`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-form-field-developer`]],decls:89,vars:12,consts:[[3,`title`],[1,`mb-5`],[`routerLink`,`/components/input`],[3,`layout`],[1,`mt-8`,`mb-6`],[`routerLink`,`/components/checkbox`],[`href`,`https://angular.dev/essentials/signal-forms`,`target`,`_blank`],[`routerLink`,`/components/form-field/developer`,`fragment`,`hints`]],template:function(e,r){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`The Form Field component allows to lay out and link a form field control and its associated label, hints, and error messages.`),Nv(3,`br`),wN(4,`The most simple case combines the `),$s(5,`a`,2),wN(6,`Input`),bd(),wN(7,` with a label.`),bd(),Nv(8,`df-demo-form-field-basic-wrapped`,3)(9,`df-portal-common-title`,0),$s(10,`h3`,4),wN(11,`Recommended Usage`),bd(),$s(12,`div`,1),wN(13,`The `),$s(14,`code`),wN(15,`df-label`),bd(),wN(16,` component shows a label for a control and can be used alone or inside of a `),$s(17,`code`),wN(18,`df-form-field`),bd(),wN(19,`.`),bd(),Nv(20,`df-demo-form-field-label-recommended-wrapped`,3),$s(21,`div`,1),wN(22,`As long as the control extends the `),$s(23,`code`),wN(24,`DfFormFieldControl`),bd(),wN(25,` (like `),$s(26,`a`,2),wN(27,`Input`),bd(),wN(28,`, `),$s(29,`a`,5),wN(30,`Checkbox`),bd(),wN(31,` and more) you do not need to specify IDs, they are automatically generated and mapped.`),bd(),$s(32,`h3`,4),wN(33,`Mandatory Indicator`),bd(),$s(34,`div`,1),wN(35,`When a field is mandatory, the label will show a visual indicator.`),bd(),$s(36,`div`,1),wN(37,`Prefer using `),$s(38,`a`,6),wN(39,`Angular Signal Forms`),bd(),wN(40,` with the `),$s(41,`code`),wN(42,`required`),bd(),wN(43,` validator on the field, and the label will automatically show the indicator.`),bd(),Nv(44,`df-demo-form-field-label-required-wrapped`,3),$s(45,`h3`,4),wN(46,`Info Tooltip`),bd(),$s(47,`div`,1),wN(48,`When the field is a bit complex, prefer keeping a short label and adding an info tooltip or a `),$s(49,`a`,7),wN(50,`Hint`),bd(),wN(51,`.`),Nv(52,`br`),wN(53,`The info tooltip can be set through the `),$s(54,`code`),wN(55,`infoTooltip`),bd(),wN(56,` and `),$s(57,`code`),wN(58,`infoAriaLabel`),bd(),wN(59,` inputs.`),bd(),Nv(60,`df-demo-form-field-label-tooltip-wrapped`,3),$s(61,`h3`,4),wN(62,`Inference`),bd(),$s(63,`div`,1),wN(64,`The mandatory indicator and size of the label are inferred automatically from the form-field and associated control, allowing for a short and concise syntax.`),bd(),Nv(65,`df-demo-form-field-label-inference-wrapped`,3)(66,`df-portal-common-title`,0),$s(67,`div`,1),wN(68,`Use `),$s(69,`code`),wN(70,`df-error`),bd(),wN(71,` to display a validation message. To share a message across multiple errors, separate the validation codes with spaces in the `),$s(72,`code`),wN(73,`on`),bd(),wN(74,` input, as in `),$s(75,`code`),wN(76,`on="minLength maxLength"`),bd(),wN(77,`.`),bd(),Nv(78,`df-demo-form-field-errors-recommended-wrapped`,3),$s(79,`div`,1),wN(80,`You may fully control when to show the errors through standard control flow.`),bd(),Nv(81,`df-demo-form-field-errors-full-control-wrapped`,3)(82,`df-portal-common-title`,0),$s(83,`div`,1),wN(84,`Use `),$s(85,`code`),wN(86,`df-hint`),bd(),wN(87,` to display a hint, allowing to provide more information regarding the field and how to fill it.`),bd(),Nv(88,`df-demo-form-field-hints-wrapped`,3)),e&2&&(Sv(`title`,r.f1),ib(8),Sv(`layout`,r.f5),ib(),Sv(`title`,r.f2),ib(11),Sv(`layout`,r.f5),ib(24),Sv(`layout`,r.f5),ib(16),Sv(`layout`,r.f5),ib(5),Sv(`layout`,r.f5),ib(),Sv(`title`,r.f3),ib(12),Sv(`layout`,r.f5),ib(3),Sv(`layout`,r.f5),ib(),Sv(`title`,r.f4),ib(6),Sv(`layout`,r.f5))},dependencies:[r,Lt,O,B,A,U,V,W,Y,J],encapsulation:2})}};export{K as default};