import{t as Jd}from"./chunk-B0fR_uVW.js";import{n as j$1,t as L}from"./chunk-CJlljEtL.js";import{r as h,t as _}from"./chunk-BKBK9GuF.js";import{t as c}from"./chunk-BrJgf98B.js";import"./chunk-C5MLUZS2.js";import"./chunk-CXkIf4Zi.js";import{$a as Sv,$s as wN,At as hn,Ct as ar,Dt as et,Ea as Mv,Et as er,Ft as nn,Ho as bd,Ia as Ov,It as nr,Lt as on,Ma as Nv,No as Zv,Ns as p_,Oi as en,Po as _N,Pt as mn,Qs as wE,Rt as or,Vi as $s,Vs as sM,Xn as I$1,Yi as ED,Yo as dS,_s as k$,_t as Mn,bt as Vn,ca as I,di as Lt,fs as ib,gt as Jn,ls as h_,ma as JS,mt as Ce$1,pa as JN,po as WS,to as TE,ts as fv,xs as lS,xt as X$1}from"./main-DZ5NSPC2.js";import"./chunk-C14FkI3O.js";var U=class t{constructor(){this.sliderControl=new X$1([50]);this.ariaLabelledBy=()=>`simpleSliderId`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-simple`]],decls:3,vars:5,consts:[[`id`,`simpleSliderId`],[`auSlider`,``,3,`auMin`,`auMax`,`auStepSize`,`formControl`,`auAriaLabelledBy`]],template:function(e,a){e&1&&($s(0,`span`,0),wN(1,`Label`),bd(),$s(2,`div`,1),p_(),bd()),e&2&&(ib(2),Sv(`auMin`,0)(`auMax`,100)(`auStepSize`,1)(`formControl`,a.sliderControl)(`auAriaLabelledBy`,a.ariaLabelledBy),h_())},dependencies:[ar,Jn,Vn,Jd],encapsulation:2})}};function Ce(t,l){t&1&&Nv(0,`df-demo-slider-deprecated-simple`)}function ge(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Ie(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var j=class t{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`slider-simple.html`,code:`<span id="simpleSliderId">Label</span>
<div
  auSlider
  [auMin]="0"
  [auMax]="100"
  [auStepSize]="1"
  [formControl]="sliderControl"
  [auAriaLabelledBy]="ariaLabelledBy"
></div>
`},{name:`slider-simple.ts`,code:`import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-slider-deprecated-simple',
  templateUrl: './slider-simple.html',
  imports: [ReactiveFormsModule, SliderComponent]
})
export class AuSliderDeprecatedSimple {
  readonly sliderControl = new FormControl([50]);
  readonly ariaLabelledBy = () => \`simpleSliderId\`;
}
`}];this.mainImport={name:`AuSliderDeprecatedSimple`,path:`slider-simple`,tag:`df-demo-slider-deprecated-simple`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-simple-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,Ce,1,0,`ng-template`,null,0,JN),lS(2,ge,2,4,`df-portal-common-demo-compact`,1)(3,Ie,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[U,j$1,L,en],encapsulation:2})}};var Z=class t{constructor(){this.sliderControl=new X$1([20,80]);this.ariaLabel=l=>l===0?`Label minimum value`:`Label maximum value`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-double`]],decls:3,vars:5,consts:[[`auSlider`,``,3,`auMin`,`auMax`,`auStepSize`,`formControl`,`auAriaLabel`]],template:function(e,a){e&1&&($s(0,`span`),wN(1,`Label`),bd(),$s(2,`div`,0),p_(),bd()),e&2&&(ib(2),Sv(`auMin`,0)(`auMax`,100)(`auStepSize`,1)(`formControl`,a.sliderControl)(`auAriaLabel`,a.ariaLabel),h_())},dependencies:[ar,Jn,Vn,Jd],encapsulation:2})}};function xe(t,l){t&1&&Nv(0,`df-demo-slider-deprecated-double`)}function he(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function De(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var W=class t{constructor(){this.title=k$(`Range`);this.layout=k$(`default`);this.files=[{name:`slider-double.html`,code:`<span>Label</span>
<div auSlider [auMin]="0" [auMax]="100" [auStepSize]="1" [formControl]="sliderControl" [auAriaLabel]="ariaLabel"></div>
`},{name:`slider-double.ts`,code:`import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-slider-deprecated-double',
  templateUrl: './slider-double.html',
  imports: [ReactiveFormsModule, SliderComponent]
})
export class AuSliderDeprecatedDouble {
  readonly sliderControl = new FormControl([20, 80]);
  readonly ariaLabel = (index: number) => {
    if (index === 0) {
      return \`Label minimum value\`;
    } else {
      return \`Label maximum value\`;
    }
  };
}
`}];this.mainImport={name:`AuSliderDeprecatedDouble`,path:`slider-double`,tag:`df-demo-slider-deprecated-double`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-double-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,xe,1,0,`ng-template`,null,0,JN),lS(2,he,2,4,`df-portal-common-demo-compact`,1)(3,De,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[Z,j$1,L,en],encapsulation:2})}};var X=class t{constructor(){this.horizontalSimpleControlAu=new X$1([50]);this.horizontalRangeControlAu=new X$1([20,80]);this.verticalSimpleControlAu=new X$1([50]);this.verticalRangeControlAu=new X$1([20,80]);this.ariaLabelledByHorizontal=()=>`layoutHorizontalSimpleSliderIdAU`;this.ariaLabel=l=>l===0?`Label minimum value`:`Label maximum value`;this.ariaLabelledByVertical=()=>`layoutVerticalSimpleSliderIdAU`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-layout`]],decls:23,vars:19,consts:[[`id`,`layoutHorizontalSimpleSliderIdAU`],[`auSlider`,``,3,`auMin`,`auMax`,`formControl`,`auAriaLabelledBy`],[`auSlider`,``,3,`auMin`,`auMax`,`formControl`,`auAriaLabel`],[1,`container-fluid`],[1,`row`,`mb-4`],[1,`col-6`],[`id`,`layoutVerticalSimpleSliderIdAU`],[1,`row`,2,`height`,`300px`],[`auSlider`,``,3,`auVertical`,`auMin`,`auMax`,`auRtl`,`formControl`,`auAriaLabelledBy`],[`auSlider`,``,3,`auVertical`,`auMin`,`auMax`,`formControl`,`auAriaLabel`]],template:function(e,a){e&1&&($s(0,`h3`),wN(1,`Horizontal`),bd(),$s(2,`span`,0),wN(3,`Label`),bd(),$s(4,`div`,1),p_(),bd(),$s(5,`span`),wN(6,`Label`),bd(),$s(7,`div`,2),p_(),bd(),$s(8,`h3`),wN(9,`Vertical`),bd(),$s(10,`div`,3)(11,`div`,4)(12,`div`,5)(13,`span`,6),wN(14,`Label`),bd()(),$s(15,`div`,5)(16,`span`),wN(17,`Label`),bd()()(),$s(18,`div`,7)(19,`div`,5)(20,`div`,8),p_(),bd()(),$s(21,`div`,5)(22,`div`,9),p_(),bd()()()()),e&2&&(ib(4),Sv(`auMin`,0)(`auMax`,100)(`formControl`,a.horizontalSimpleControlAu)(`auAriaLabelledBy`,a.ariaLabelledByHorizontal),h_(),ib(3),Sv(`auMin`,0)(`auMax`,100)(`formControl`,a.horizontalRangeControlAu)(`auAriaLabel`,a.ariaLabel),h_(),ib(13),Sv(`auVertical`,!0)(`auMin`,0)(`auMax`,100)(`auRtl`,!0)(`formControl`,a.verticalSimpleControlAu)(`auAriaLabelledBy`,a.ariaLabelledByVertical),h_(),ib(2),Sv(`auVertical`,!0)(`auMin`,0)(`auMax`,100)(`formControl`,a.verticalRangeControlAu)(`auAriaLabel`,a.ariaLabel),h_())},dependencies:[ar,Jn,Vn,Jd],encapsulation:2})}};function Me(t,l){t&1&&Nv(0,`df-demo-slider-deprecated-layout`)}function Le(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Te(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var G=class t{constructor(){this.title=k$(`Layout`);this.layout=k$(`default`);this.files=[{name:`slider-layout.html`,code:`<h3>Horizontal</h3>
<span id="layoutHorizontalSimpleSliderIdAU">Label</span>
<div
  auSlider
  [auMin]="0"
  [auMax]="100"
  [formControl]="horizontalSimpleControlAu"
  [auAriaLabelledBy]="ariaLabelledByHorizontal"
></div>
<span>Label</span>
<div auSlider [auMin]="0" [auMax]="100" [formControl]="horizontalRangeControlAu" [auAriaLabel]="ariaLabel"></div>

<h3>Vertical</h3>
<div class="container-fluid">
  <div class="row mb-4">
    <div class="col-6">
      <span id="layoutVerticalSimpleSliderIdAU">Label</span>
    </div>
    <div class="col-6">
      <span>Label</span>
    </div>
  </div>
  <div class="row" style="height: 300px">
    <div class="col-6">
      <div
        auSlider
        [auVertical]="true"
        [auMin]="0"
        [auMax]="100"
        [auRtl]="true"
        [formControl]="verticalSimpleControlAu"
        [auAriaLabelledBy]="ariaLabelledByVertical"
      ></div>
    </div>
    <div class="col-6">
      <div
        auSlider
        [auVertical]="true"
        [auMin]="0"
        [auMax]="100"
        [formControl]="verticalRangeControlAu"
        [auAriaLabel]="ariaLabel"
      ></div>
    </div>
  </div>
</div>
`},{name:`slider-layout.ts`,code:`import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-slider-deprecated-layout',
  templateUrl: './slider-layout.html',
  imports: [ReactiveFormsModule, SliderComponent]
})
export class AuSliderDeprecatedLayout {
  readonly horizontalSimpleControlAu = new FormControl([50]);
  readonly horizontalRangeControlAu = new FormControl([20, 80]);
  readonly verticalSimpleControlAu = new FormControl([50]);
  readonly verticalRangeControlAu = new FormControl([20, 80]);

  readonly ariaLabelledByHorizontal = () => \`layoutHorizontalSimpleSliderIdAU\`;
  readonly ariaLabel = (index: number) => {
    if (index === 0) {
      return \`Label minimum value\`;
    } else {
      return \`Label maximum value\`;
    }
  };
  readonly ariaLabelledByVertical = () => \`layoutVerticalSimpleSliderIdAU\`;
}
`}];this.mainImport={name:`AuSliderDeprecatedLayout`,path:`slider-layout`,tag:`df-demo-slider-deprecated-layout`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-layout-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,Me,1,0,`ng-template`,null,0,JN),lS(2,Le,2,4,`df-portal-common-demo-compact`,1)(3,Te,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[X,j$1,L,en],encapsulation:2})}};function we(t,l){t&1&&($s(0,`div`,7),wN(1,` Please enter a valid value. `),bd())}function _e(t,l){t&1&&($s(0,`div`,16),wN(1,` Please enter a valid minimum and maximum value `),bd())}function Ae(t,l){t&1&&($s(0,`div`,17),wN(1,` Please enter a valid minimum value. `),bd())}function Ee(t,l){t&1&&($s(0,`div`,18),wN(1,` Please enter a valid maximum value. `),bd())}function Ne(t,l){if(t&1&&(lS(0,Ae,2,0,`div`,17),lS(1,Ee,2,0,`div`,18)),t&2){let e=WS();dS(e.doubleControlInputMin.valid?-1:0),ib(),dS(e.doubleControlInputMax.valid?-1:1)}}var q=class t{constructor(){this.fb=I(or);this.doubleControlInputMin=this.fb.control(20,[Ce$1.min(0),this.rangeValidator(0).bind(this)]);this.doubleControlInputMax=this.fb.control(80,[Ce$1.max(100),this.rangeValidator(1).bind(this)]);this.simpleHorizontalInputSlider={controlSlider:this.fb.control([50]),controlInput:this.fb.control([50],[Ce$1.min(0),Ce$1.max(100)])};this.doubleHorizontalInputSlider={sliderForm:this.fb.group({sliderControl:this.fb.control([20,80]),controlInputMin:this.doubleControlInputMin,controlInputMax:this.doubleControlInputMax})};this.ariaLabelledBy=()=>`labelHorizontalInputSimpleSliderAUI`;this.ariaLabel=l=>l===0?`Label minimum value`:`Label maximum value`;this.simpleHorizontalInputSlider.controlSlider.valueChanges.pipe(ED(200)).subscribe(e=>this.simpleHorizontalInputSlider.controlInput.patchValue(e,{emitEvent:!1})),this.simpleHorizontalInputSlider.controlInput.valueChanges.pipe(ED(200)).subscribe(e=>{e!==void 0&&this.simpleHorizontalInputSlider.controlInput.valid&&this.simpleHorizontalInputSlider.controlSlider.patchValue(e,{emitEvent:!1})});let l=this.doubleHorizontalInputSlider.sliderForm.get(`sliderControl`);l.valueChanges.pipe(ED(200)).subscribe(e=>{this.doubleControlInputMin.patchValue(Math.min(...e),{emitEvent:!1}),this.doubleControlInputMax.patchValue(Math.max(...e),{emitEvent:!1})}),this.doubleControlInputMin.valueChanges.pipe(ED(200)).subscribe(e=>{e!==void 0&&this.doubleControlInputMin.valid&&l.patchValue([e,l.value[1]],{emitEvent:!1})}),this.doubleControlInputMax.valueChanges.pipe(ED(200)).subscribe(e=>{e!==void 0&&this.doubleControlInputMax.valid&&l.patchValue([l.value[0],e],{emitEvent:!1})})}rangeValidator(l){return e=>{let a;return l===1?a=this.doubleControlInputMin?e.value>=this.doubleControlInputMin.value:!1:a=this.doubleControlInputMax?e.value<=this.doubleControlInputMax.value:!1,a?null:{range:{value:e.value}}}}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-inputs`]],decls:33,vars:23,consts:[[1,`container-fluid`,`p-0`],[`id`,`labelHorizontalInputSimpleSliderAUI`,`for`,`inputHorizontalSimpleSliderAUI`],[1,`row`,`form-row`,`align-items-center`],[1,`col`],[`auSlider`,``,3,`auMin`,`auMax`,`auStepSize`,`auShowValueLabels`,`formControl`,`auAriaLabelledBy`],[1,`col-auto`],[`type`,`number`,`min`,`0`,`max`,`100`,`id`,`inputHorizontalSimpleSliderAUI`,`aria-errormessage`,`errorHorizontalInputSimpleSlider`,1,`form-control`,2,`width`,`80px`,3,`formControl`],[`id`,`errorHorizontalInputSimpleSliderAUI`,`role`,`alert`,1,`invalid-feedback`],[1,`mt-3`],[3,`formGroup`],[1,`col-auto`,`d-none`,`d-md-block`],[`formControlName`,`controlInputMin`,`type`,`number`,`aria-label`,`Label minimum value`,1,`form-control`,2,`width`,`80px`],[`auSlider`,``,`formControlName`,`sliderControl`,3,`auMin`,`auMax`,`auStepSize`,`auAriaLabel`],[`formControlName`,`controlInputMax`,`type`,`number`,`aria-label`,`Label maximum value`,1,`form-control`,2,`width`,`80px`],[1,`row`,`d-md-none`,`form-row`],[1,`col-auto`,`align-self-center`],[`id`,`errorDoubleHorizontalInputSliderBoth`,`role`,`alert`,1,`invalid-feedback`],[`id`,`errorDoubleHorizontalInputSliderMin`,`role`,`alert`,1,`invalid-feedback`],[`id`,`errorDoubleHorizontalInputSliderMax`,`role`,`alert`,1,`invalid-feedback`]],template:function(e,a){e&1&&($s(0,`div`,0)(1,`h3`),wN(2,`Simple slider with input - AgnosUI`),bd(),$s(3,`label`,1),wN(4,`Label`),bd(),$s(5,`div`,2)(6,`div`,3)(7,`div`,4),p_(),bd()(),$s(8,`div`,5)(9,`input`,6),p_(),bd()()(),lS(10,we,2,0,`div`,7),$s(11,`h3`,8),wN(12,`Double slider with inputs`),bd(),$s(13,`form`,9)(14,`span`),wN(15,`Label`),bd(),$s(16,`div`,2)(17,`div`,10)(18,`input`,11),p_(),bd()(),$s(19,`div`,3)(20,`div`,12),p_(),bd()(),$s(21,`div`,10)(22,`input`,13),p_(),bd()()(),$s(23,`div`,14)(24,`div`,5)(25,`input`,11),p_(),bd()(),$s(26,`div`,15)(27,`span`),wN(28,` - `),bd()(),$s(29,`div`,5)(30,`input`,13),p_(),bd()()(),lS(31,_e,2,0,`div`,16)(32,Ne,2,2),bd()()),e&2&&(ib(7),Sv(`auMin`,0)(`auMax`,100)(`auStepSize`,1)(`auShowValueLabels`,!1)(`formControl`,a.simpleHorizontalInputSlider.controlSlider)(`auAriaLabelledBy`,a.ariaLabelledBy),h_(),ib(2),Sv(`formControl`,a.simpleHorizontalInputSlider.controlInput),Mv(`aria-invalid`,!a.simpleHorizontalInputSlider.controlInput.valid),h_(),ib(),dS(a.simpleHorizontalInputSlider.controlInput.valid?-1:10),ib(3),Sv(`formGroup`,a.doubleHorizontalInputSlider.sliderForm),ib(5),Mv(`aria-errormessage`,!a.doubleControlInputMin.valid&&!a.doubleControlInputMax.valid?`errorDoubleHorizontalInputSliderBoth`:`errorDoubleHorizontalInputSliderMin`)(`aria-invalid`,!a.doubleControlInputMin.valid),h_(),ib(2),Sv(`auMin`,0)(`auMax`,100)(`auStepSize`,1)(`auAriaLabel`,a.ariaLabel),h_(),ib(2),Mv(`aria-errormessage`,!a.doubleControlInputMin.valid&&!a.doubleControlInputMax.valid?`errorDoubleHorizontalInputSliderBoth`:`errorDoubleHorizontalInputSliderMax`)(`aria-invalid`,!a.doubleControlInputMax.valid),h_(),ib(3),Mv(`aria-errormessage`,!a.doubleControlInputMin.valid&&!a.doubleControlInputMax.valid?`errorDoubleHorizontalInputSliderBoth`:`errorDoubleHorizontalInputSliderMin`)(`aria-invalid`,!a.doubleControlInputMin.valid),h_(),ib(5),Mv(`aria-errormessage`,!a.doubleControlInputMin.valid&&!a.doubleControlInputMax.valid?`errorDoubleHorizontalInputSliderBoth`:`errorDoubleHorizontalInputSliderMax`)(`aria-invalid`,!a.doubleControlInputMax.valid),h_(),ib(),dS(!a.doubleControlInputMin.valid&&!a.doubleControlInputMax.valid?31:32))},dependencies:[ar,nr,et,mn,Jn,er,on,nn,Vn,hn,Mn,Jd],encapsulation:2})}};function Ve(t,l){t&1&&Nv(0,`df-demo-slider-deprecated-inputs`)}function ze(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Be(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var J=class t{constructor(){this.title=k$(`With inputs`);this.layout=k$(`default`);this.files=[{name:`slider-inputs.html`,code:`<div class="container-fluid p-0">
  <h3>Simple slider with input - AgnosUI</h3>
  <label id="labelHorizontalInputSimpleSliderAUI" for="inputHorizontalSimpleSliderAUI">Label</label>
  <div class="row form-row align-items-center">
    <div class="col">
      <div
        auSlider
        [auMin]="0"
        [auMax]="100"
        [auStepSize]="1"
        [auShowValueLabels]="false"
        [formControl]="simpleHorizontalInputSlider.controlSlider"
        [auAriaLabelledBy]="ariaLabelledBy"
      ></div>
    </div>
    <div class="col-auto">
      <input
        [formControl]="simpleHorizontalInputSlider.controlInput"
        type="number"
        min="0"
        max="100"
        style="width: 80px"
        class="form-control"
        id="inputHorizontalSimpleSliderAUI"
        [attr.aria-invalid]="!simpleHorizontalInputSlider.controlInput.valid"
        aria-errormessage="errorHorizontalInputSimpleSlider"
      />
    </div>
  </div>
  @if (!simpleHorizontalInputSlider.controlInput.valid) {
    <div id="errorHorizontalInputSimpleSliderAUI" role="alert" class="invalid-feedback">
      Please enter a valid value.
    </div>
  }
  <h3 class="mt-3">Double slider with inputs</h3>
  <form [formGroup]="doubleHorizontalInputSlider.sliderForm">
    <span>Label</span>
    <div class="row form-row align-items-center">
      <div class="col-auto d-none d-md-block">
        <input
          formControlName="controlInputMin"
          type="number"
          style="width: 80px"
          class="form-control"
          aria-label="Label minimum value"
          [attr.aria-errormessage]="
            !doubleControlInputMin.valid && !doubleControlInputMax.valid
              ? 'errorDoubleHorizontalInputSliderBoth'
              : 'errorDoubleHorizontalInputSliderMin'
          "
          [attr.aria-invalid]="!doubleControlInputMin.valid"
        />
      </div>
      <div class="col">
        <div
          auSlider
          [auMin]="0"
          [auMax]="100"
          [auStepSize]="1"
          formControlName="sliderControl"
          [auAriaLabel]="ariaLabel"
        ></div>
      </div>
      <div class="col-auto d-none d-md-block">
        <input
          formControlName="controlInputMax"
          type="number"
          style="width: 80px"
          class="form-control"
          aria-label="Label maximum value"
          [attr.aria-errormessage]="
            !doubleControlInputMin.valid && !doubleControlInputMax.valid
              ? 'errorDoubleHorizontalInputSliderBoth'
              : 'errorDoubleHorizontalInputSliderMax'
          "
          [attr.aria-invalid]="!doubleControlInputMax.valid"
        />
      </div>
    </div>
    <div class="row d-md-none form-row">
      <div class="col-auto">
        <input
          formControlName="controlInputMin"
          type="number"
          style="width: 80px"
          class="form-control"
          aria-label="Label minimum value"
          [attr.aria-errormessage]="
            !doubleControlInputMin.valid && !doubleControlInputMax.valid
              ? 'errorDoubleHorizontalInputSliderBoth'
              : 'errorDoubleHorizontalInputSliderMin'
          "
          [attr.aria-invalid]="!doubleControlInputMin.valid"
        />
      </div>
      <div class="col-auto align-self-center">
        <span> - </span>
      </div>
      <div class="col-auto">
        <input
          formControlName="controlInputMax"
          type="number"
          style="width: 80px"
          class="form-control"
          aria-label="Label maximum value"
          [attr.aria-errormessage]="
            !doubleControlInputMin.valid && !doubleControlInputMax.valid
              ? 'errorDoubleHorizontalInputSliderBoth'
              : 'errorDoubleHorizontalInputSliderMax'
          "
          [attr.aria-invalid]="!doubleControlInputMax.valid"
        />
      </div>
    </div>
    @if (!doubleControlInputMin.valid && !doubleControlInputMax.valid) {
      <div id="errorDoubleHorizontalInputSliderBoth" role="alert" class="invalid-feedback">
        Please enter a valid minimum and maximum value
      </div>
    } @else {
      @if (!doubleControlInputMin.valid) {
        <div id="errorDoubleHorizontalInputSliderMin" role="alert" class="invalid-feedback">
          Please enter a valid minimum value.
        </div>
      }
      @if (!doubleControlInputMax.valid) {
        <div id="errorDoubleHorizontalInputSliderMax" role="alert" class="invalid-feedback">
          Please enter a valid maximum value.
        </div>
      }
    }
  </form>
</div>
`},{name:`slider-inputs.ts`,code:`import { Component, inject } from '@angular/core';
import { Validators, ValidatorFn, AbstractControl, NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

enum RangeType {
  MIN,
  MAX
}

@Component({
  selector: 'df-demo-slider-deprecated-inputs',
  templateUrl: './slider-inputs.html',
  imports: [ReactiveFormsModule, SliderComponent]
})
export class AuSliderDeprecatedInputs {
  private readonly fb = inject(NonNullableFormBuilder);

  doubleControlInputMin = this.fb.control(20, [Validators.min(0), this.rangeValidator(RangeType.MIN).bind(this)]);
  doubleControlInputMax = this.fb.control(80, [Validators.max(100), this.rangeValidator(RangeType.MAX).bind(this)]);

  simpleHorizontalInputSlider = {
    controlSlider: this.fb.control([50]),
    controlInput: this.fb.control([50], [Validators.min(0), Validators.max(100)])
  };

  doubleHorizontalInputSlider = {
    sliderForm: this.fb.group({
      sliderControl: this.fb.control([20, 80]),
      controlInputMin: this.doubleControlInputMin,
      controlInputMax: this.doubleControlInputMax
    })
  };

  readonly ariaLabelledBy = () => \`labelHorizontalInputSimpleSliderAUI\`;
  readonly ariaLabel = (index: number) => {
    if (index === 0) {
      return \`Label minimum value\`;
    } else {
      return \`Label maximum value\`;
    }
  };

  constructor() {
    this.simpleHorizontalInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) =>
        this.simpleHorizontalInputSlider.controlInput.patchValue(newValue, { emitEvent: false })
      );
    this.simpleHorizontalInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue !== undefined && this.simpleHorizontalInputSlider.controlInput.valid) {
        this.simpleHorizontalInputSlider.controlSlider.patchValue(newValue, { emitEvent: false });
      }
    });

    const sliderControl = this.doubleHorizontalInputSlider.sliderForm.get('sliderControl')!;
    sliderControl.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      this.doubleControlInputMin.patchValue(Math.min(...newValue), { emitEvent: false });
      this.doubleControlInputMax.patchValue(Math.max(...newValue), { emitEvent: false });
    });
    this.doubleControlInputMin.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue !== undefined && this.doubleControlInputMin.valid) {
        sliderControl.patchValue([newValue, sliderControl.value[1]], { emitEvent: false });
      }
    });
    this.doubleControlInputMax.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue !== undefined && this.doubleControlInputMax.valid) {
        sliderControl.patchValue([sliderControl.value[0], newValue], { emitEvent: false });
      }
    });
  }

  private rangeValidator(rangeType: RangeType): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      let test: boolean;
      if (rangeType === RangeType.MAX) {
        test = this.doubleControlInputMin ? control.value >= this.doubleControlInputMin.value : false;
      } else {
        test = this.doubleControlInputMax ? control.value <= this.doubleControlInputMax.value : false;
      }
      return test ? null : { range: { value: control.value } };
    };
  }
}
`}];this.mainImport={name:`AuSliderDeprecatedInputs`,path:`slider-inputs`,tag:`df-demo-slider-deprecated-inputs`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-inputs-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,Ve,1,0,`ng-template`,null,0,JN),lS(2,ze,2,4,`df-portal-common-demo-compact`,1)(3,Be,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[q,j$1,L,en],encapsulation:2})}};var K=class t{constructor(){this.zoomControl=new X$1([50]);this.soundControl=new X$1([50]);this.ariaLabelledByZoom=()=>`labelInputZoomIcon`;this.ariaLabelledBySound=()=>`labelInputSoundIcon`}change(l,e){l.setValue(Number(l.value)+e)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-icons`]],decls:19,vars:12,consts:[[1,`container-fluid`,`p-0`],[`id`,`labelInputZoomIcon`],[1,`row`,`form-row`,`align-items-center`],[1,`col-auto`],[`dfIconButton`,``,`appearance`,`text`,`aria-label`,`Zoom down`,1,`fal`,`fa-search-minus`,3,`click`],[1,`col`],[`auSlider`,``,`auClassName`,`mt-5`,3,`auMin`,`auMax`,`formControl`,`auShowMinMaxLabels`,`auShowValueLabels`,`auAriaLabelledBy`],[`dfIconButton`,``,`appearance`,`text`,`aria-label`,`Zoom up`,1,`fal`,`fa-search-plus`,3,`click`],[`id`,`labelInputSoundIcon`],[`dfIconButton`,``,`appearance`,`text`,`aria-label`,`Volume down`,1,`fal`,`fa-volume-down`,3,`click`],[`dfIconButton`,``,`appearance`,`text`,`aria-label`,`Volume up`,1,`fal`,`fa-volume-up`,3,`click`]],template:function(e,a){e&1&&($s(0,`div`,0)(1,`span`,1),wN(2,`Label`),bd(),$s(3,`div`,2)(4,`div`,3)(5,`button`,4),Zv(`click`,function(){return a.change(a.zoomControl,-5)}),bd()(),$s(6,`div`,5)(7,`div`,6),p_(),bd()(),$s(8,`div`,3)(9,`button`,7),Zv(`click`,function(){return a.change(a.zoomControl,5)}),bd()()(),$s(10,`span`,8),wN(11,`Label`),bd(),$s(12,`div`,2)(13,`div`,3)(14,`button`,9),Zv(`click`,function(){return a.change(a.soundControl,-5)}),bd()(),$s(15,`div`,5)(16,`div`,6),p_(),bd()(),$s(17,`div`,3)(18,`button`,10),Zv(`click`,function(){return a.change(a.soundControl,5)}),bd()()()()),e&2&&(ib(7),Sv(`auMin`,0)(`auMax`,100)(`formControl`,a.zoomControl)(`auShowMinMaxLabels`,!1)(`auShowValueLabels`,!1)(`auAriaLabelledBy`,a.ariaLabelledByZoom),h_(),ib(9),Sv(`auMin`,0)(`auMax`,100)(`formControl`,a.soundControl)(`auShowMinMaxLabels`,!1)(`auShowValueLabels`,!1)(`auAriaLabelledBy`,a.ariaLabelledBySound),h_())},dependencies:[Jd,ar,Jn,Vn,I$1],encapsulation:2})}};function Fe(t,l){t&1&&Nv(0,`df-demo-slider-deprecated-icons`)}function ke(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function He(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var Q=class t{constructor(){this.title=k$(`With icons`);this.layout=k$(`default`);this.files=[{name:`slider-icons.html`,code:`<div class="container-fluid p-0">
  <span id="labelInputZoomIcon">Label</span>
  <div class="row form-row align-items-center">
    <div class="col-auto">
      <button
        dfIconButton
        appearance="text"
        aria-label="Zoom down"
        (click)="change(zoomControl, -5)"
        class="fal fa-search-minus"
      ></button>
    </div>
    <div class="col">
      <div
        auSlider
        [auMin]="0"
        [auMax]="100"
        [formControl]="zoomControl"
        [auShowMinMaxLabels]="false"
        [auShowValueLabels]="false"
        auClassName="mt-5"
        [auAriaLabelledBy]="ariaLabelledByZoom"
      ></div>
    </div>
    <div class="col-auto">
      <button
        dfIconButton
        appearance="text"
        aria-label="Zoom up"
        (click)="change(zoomControl, 5)"
        class="fal fa-search-plus"
      ></button>
    </div>
  </div>
  <span id="labelInputSoundIcon">Label</span>
  <div class="row form-row align-items-center">
    <div class="col-auto">
      <button
        dfIconButton
        appearance="text"
        aria-label="Volume down"
        (click)="change(soundControl, -5)"
        class="fal fa-volume-down"
      ></button>
    </div>
    <div class="col">
      <div
        auSlider
        [auMin]="0"
        [auMax]="100"
        [formControl]="soundControl"
        [auShowMinMaxLabels]="false"
        [auShowValueLabels]="false"
        auClassName="mt-5"
        [auAriaLabelledBy]="ariaLabelledBySound"
      ></div>
    </div>
    <div class="col-auto">
      <button
        dfIconButton
        appearance="text"
        aria-label="Volume up"
        (click)="change(soundControl, 5)"
        class="fal fa-volume-up"
      ></button>
    </div>
  </div>
</div>
`},{name:`slider-icons.ts`,code:`import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';
import { DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-slider-deprecated-icons',
  templateUrl: './slider-icons.html',
  imports: [SliderComponent, ReactiveFormsModule, DfIconButton]
})
export class AuSliderDeprecatedIcons {
  readonly zoomControl = new FormControl([50]);
  readonly soundControl = new FormControl([50]);
  readonly ariaLabelledByZoom = () => \`labelInputZoomIcon\`;
  readonly ariaLabelledBySound = () => \`labelInputSoundIcon\`;

  change(formControl: FormControl, value: number) {
    formControl.setValue(Number(formControl.value) + value);
  }
}
`}];this.mainImport={name:`AuSliderDeprecatedIcons`,path:`slider-icons`,tag:`df-demo-slider-deprecated-icons`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-icons-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,Fe,1,0,`ng-template`,null,0,JN),lS(2,ke,2,4,`df-portal-common-demo-compact`,1)(3,He,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[K,j$1,L,en],encapsulation:2})}};var Y=class t{constructor(){this.sliderControl=new X$1([50]);this.ariaLabelledBy=()=>`simpleSliderId`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-ticks`]],decls:3,vars:2,consts:[[`id`,`simpleSliderId`],[`auSlider`,``,`auShowTicks`,``,`auMin`,`0`,`auMax`,`100`,`auStepSize`,`25`,3,`formControl`,`auAriaLabelledBy`]],template:function(e,a){e&1&&($s(0,`span`,0),wN(1,`Label`),bd(),$s(2,`div`,1),p_(),bd()),e&2&&(ib(2),Sv(`formControl`,a.sliderControl)(`auAriaLabelledBy`,a.ariaLabelledBy),h_())},dependencies:[ar,Jn,Vn,Jd],encapsulation:2})}};function Re(t,l){t&1&&Nv(0,`df-demo-slider-deprecated-ticks`)}function Pe(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Oe(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var $=class t{constructor(){this.title=k$(`With ticks`);this.layout=k$(`default`);this.files=[{name:`slider-ticks.html`,code:`<span id="simpleSliderId">Label</span>
<div
  auSlider
  auShowTicks
  auMin="0"
  auMax="100"
  auStepSize="25"
  [formControl]="sliderControl"
  [auAriaLabelledBy]="ariaLabelledBy"
></div>
`},{name:`slider-ticks.ts`,code:`import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-slider-deprecated-ticks',
  templateUrl: './slider-ticks.html',
  imports: [ReactiveFormsModule, SliderComponent]
})
export class AuSliderDeprecatedTicks {
  readonly sliderControl = new FormControl([50]);
  readonly ariaLabelledBy = () => \`simpleSliderId\`;
}
`}];this.mainImport={name:`AuSliderDeprecatedTicks`,path:`slider-ticks`,tag:`df-demo-slider-deprecated-ticks`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-ticks-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,Re,1,0,`ng-template`,null,0,JN),lS(2,Pe,2,4,`df-portal-common-demo-compact`,1)(3,Oe,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[Y,j$1,L,en],encapsulation:2})}};var ee=class t{constructor(){this.singleValue=[50];this.rangeValues=[20,80]}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-disabled`]],decls:6,vars:8,consts:[[`auSlider`,``,3,`auValuesChange`,`auDisabled`,`auMin`,`auMax`,`auValues`]],template:function(e,a){e&1&&($s(0,`span`),wN(1,`Label`),bd(),$s(2,`div`,0),wE(`auValuesChange`,function(z){return _N(a.singleValue,z)||(a.singleValue=z),z}),bd(),$s(3,`span`),wN(4,`Label`),bd(),$s(5,`div`,0),wE(`auValuesChange`,function(z){return _N(a.rangeValues,z)||(a.rangeValues=z),z}),bd()),e&2&&(ib(2),Sv(`auDisabled`,!0)(`auMin`,0)(`auMax`,100),TE(`auValues`,a.singleValue),ib(3),Sv(`auDisabled`,!0)(`auMin`,0)(`auMax`,100),TE(`auValues`,a.rangeValues))},dependencies:[Jd],encapsulation:2})}};function Ue(t,l){t&1&&Nv(0,`df-demo-slider-deprecated-disabled`)}function je(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Ze(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var ne=class t{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`slider-disabled.html`,code:`<span>Label</span>
<div auSlider [auDisabled]="true" [auMin]="0" [auMax]="100" [(auValues)]="singleValue"></div>
<span>Label</span>
<div auSlider [auDisabled]="true" [auMin]="0" [auMax]="100" [(auValues)]="rangeValues"></div>
`},{name:`slider-disabled.ts`,code:`import { Component } from '@angular/core';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-slider-deprecated-disabled',
  templateUrl: './slider-disabled.html',
  imports: [SliderComponent]
})
export class AuSliderDeprecatedDisabled {
  singleValue = [50];
  rangeValues = [20, 80];
}
`}];this.mainImport={name:`AuSliderDeprecatedDisabled`,path:`slider-disabled`,tag:`df-demo-slider-deprecated-disabled`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,Ue,1,0,`ng-template`,null,0,JN),lS(2,je,2,4,`df-portal-common-demo-compact`,1)(3,Ze,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[ee,j$1,L,en],encapsulation:2})}};function We(t,l){t&1&&($s(0,`div`,8),wN(1,`Please enter a valid value.`),bd())}function Xe(t,l){t&1&&($s(0,`div`,13),wN(1,`Please enter a valid value.`),bd())}function Ge(t,l){t&1&&($s(0,`div`,18),wN(1,`Please enter a valid value.`),bd())}var te=class t{constructor(){this.largeInputSlider={controlSlider:new X$1([50]),controlInput:new X$1(50,[Ce$1.min(0),Ce$1.max(100)])};this.defaultInputSlider={controlSlider:new X$1([50]),controlInput:new X$1(50,[Ce$1.min(0),Ce$1.max(100)])};this.smallInputSlider={controlSlider:new X$1([50]),controlInput:new X$1(50,[Ce$1.min(0),Ce$1.max(100)])};this.ariaLabelledByLarge=()=>`labelLargeSlider`;this.ariaLabelledByDefault=()=>`labelDefaultSlider`;this.ariaLabelledBySmall=()=>`labelSmallSlider`;this.largeInputSlider.controlSlider.valueChanges.pipe(ED(200)).subscribe(l=>this.largeInputSlider.controlInput.patchValue(l[0],{emitEvent:!1})),this.largeInputSlider.controlInput.valueChanges.pipe(ED(200)).subscribe(l=>{l&&this.largeInputSlider.controlInput.valid&&this.largeInputSlider.controlSlider.patchValue([l],{emitEvent:!1})}),this.defaultInputSlider.controlSlider.valueChanges.pipe(ED(200)).subscribe(l=>this.defaultInputSlider.controlInput.patchValue(l[0],{emitEvent:!1})),this.defaultInputSlider.controlInput.valueChanges.pipe(ED(200)).subscribe(l=>{l&&this.defaultInputSlider.controlInput.valid&&this.defaultInputSlider.controlSlider.patchValue([l],{emitEvent:!1})}),this.smallInputSlider.controlSlider.valueChanges.pipe(ED(200)).subscribe(l=>this.smallInputSlider.controlInput.patchValue(l[0],{emitEvent:!1})),this.smallInputSlider.controlInput.valueChanges.pipe(ED(200)).subscribe(l=>{l&&this.smallInputSlider.controlInput.valid&&this.smallInputSlider.controlSlider.patchValue([l],{emitEvent:!1})})}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-sizing`]],decls:34,vars:21,consts:[[1,`container-fluid`,`p-0`],[1,`mb-5`,`form-sm`],[`id`,`labelSmallSlider`,`for`,`inputSmallSlider`,1,`form-label`],[1,`row`,`form-row`,`align-items-center`],[1,`col`],[`auSlider`,``,1,`au-slider-sm`,3,`auMin`,`auMax`,`formControl`,`auAriaLabelledBy`],[1,`col-auto`],[`type`,`number`,`min`,`0`,`max`,`100`,`id`,`inputSmallSlider`,`aria-errormessage`,`errorSmallSlider`,1,`form-control`,2,`width`,`80px`,3,`formControl`],[`id`,`errorSmallSlider`,`role`,`alert`,1,`invalid-feedback`],[1,`mb-5`],[`id`,`labelDefaultSlider`,`for`,`inputDefaultSlider`,1,`form-label`],[`auSlider`,``,3,`auMin`,`auMax`,`formControl`,`auAriaLabelledBy`],[`type`,`number`,`min`,`0`,`max`,`100`,`id`,`inputDefaultSlider`,`aria-errormessage`,`errorDefaultSlider`,1,`form-control`,2,`width`,`80px`,3,`formControl`],[`id`,`errorDefaultSlider`,`role`,`alert`,1,`invalid-feedback`],[1,`form-lg`],[`id`,`labelLargeSlider`,`for`,`inputLargeSlider`,1,`form-label`],[`auSlider`,``,1,`au-slider-lg`,3,`auMin`,`auMax`,`formControl`,`auAriaLabelledBy`],[`type`,`number`,`min`,`0`,`max`,`100`,`id`,`inputLargeSlider`,`aria-errormessage`,`errorLargeSlider`,1,`form-control`,2,`width`,`80px`,3,`formControl`],[`id`,`errorLargeSlider`,`role`,`alert`,1,`invalid-feedback`]],template:function(e,a){e&1&&($s(0,`div`,0)(1,`h3`),wN(2,`Small`),bd(),$s(3,`div`,1)(4,`label`,2),wN(5,`Label`),bd(),$s(6,`div`,3)(7,`div`,4)(8,`div`,5),p_(),bd()(),$s(9,`div`,6)(10,`input`,7),p_(),bd()()(),lS(11,We,2,0,`div`,8),bd(),$s(12,`h3`),wN(13,`Default`),bd(),$s(14,`div`,9)(15,`label`,10),wN(16,`Label`),bd(),$s(17,`div`,3)(18,`div`,4)(19,`div`,11),p_(),bd()(),$s(20,`div`,6)(21,`input`,12),p_(),bd()()(),lS(22,Xe,2,0,`div`,13),bd(),$s(23,`h3`),wN(24,`Large`),bd(),$s(25,`div`,14)(26,`label`,15),wN(27,`Label`),bd(),$s(28,`div`,3)(29,`div`,4)(30,`div`,16),p_(),bd()(),$s(31,`div`,6)(32,`input`,17),p_(),bd()()(),lS(33,Ge,2,0,`div`,18),bd()()),e&2&&(ib(8),Sv(`auMin`,0)(`auMax`,100)(`formControl`,a.smallInputSlider.controlSlider)(`auAriaLabelledBy`,a.ariaLabelledBySmall),h_(),ib(2),Sv(`formControl`,a.smallInputSlider.controlInput),Mv(`aria-invalid`,!a.smallInputSlider.controlInput.valid),h_(),ib(),dS(a.smallInputSlider.controlInput.valid?-1:11),ib(8),Sv(`auMin`,0)(`auMax`,100)(`formControl`,a.defaultInputSlider.controlSlider)(`auAriaLabelledBy`,a.ariaLabelledByDefault),h_(),ib(2),Sv(`formControl`,a.defaultInputSlider.controlInput),Mv(`aria-invalid`,!a.defaultInputSlider.controlInput.valid),h_(),ib(),dS(a.defaultInputSlider.controlInput.valid?-1:22),ib(8),Sv(`auMin`,0)(`auMax`,100)(`formControl`,a.largeInputSlider.controlSlider)(`auAriaLabelledBy`,a.ariaLabelledByLarge),h_(),ib(2),Sv(`formControl`,a.largeInputSlider.controlInput),Mv(`aria-invalid`,!a.largeInputSlider.controlInput.valid),h_(),ib(),dS(a.largeInputSlider.controlInput.valid?-1:33))},dependencies:[ar,et,mn,Jn,on,nn,Vn,Jd],encapsulation:2})}};function qe(t,l){t&1&&Nv(0,`df-demo-slider-deprecated-sizing`)}function Je(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Ke(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var oe=class t{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`slider-sizing.html`,code:`<div class="container-fluid p-0">
  <h3>Small</h3>
  <div class="mb-5 form-sm">
    <label id="labelSmallSlider" for="inputSmallSlider" class="form-label">Label</label>
    <div class="row form-row align-items-center">
      <div class="col">
        <div
          auSlider
          class="au-slider-sm"
          [auMin]="0"
          [auMax]="100"
          [formControl]="smallInputSlider.controlSlider"
          [auAriaLabelledBy]="ariaLabelledBySmall"
        ></div>
      </div>
      <div class="col-auto">
        <input
          [formControl]="smallInputSlider.controlInput"
          type="number"
          min="0"
          max="100"
          style="width: 80px"
          class="form-control"
          id="inputSmallSlider"
          [attr.aria-invalid]="!smallInputSlider.controlInput.valid"
          aria-errormessage="errorSmallSlider"
        />
      </div>
    </div>
    @if (!smallInputSlider.controlInput.valid) {
      <div id="errorSmallSlider" role="alert" class="invalid-feedback">Please enter a valid value.</div>
    }
  </div>
  <h3>Default</h3>
  <div class="mb-5">
    <label id="labelDefaultSlider" for="inputDefaultSlider" class="form-label">Label</label>
    <div class="row form-row align-items-center">
      <div class="col">
        <div
          auSlider
          [auMin]="0"
          [auMax]="100"
          [formControl]="defaultInputSlider.controlSlider"
          [auAriaLabelledBy]="ariaLabelledByDefault"
        ></div>
      </div>
      <div class="col-auto">
        <input
          [formControl]="defaultInputSlider.controlInput"
          type="number"
          min="0"
          max="100"
          style="width: 80px"
          class="form-control"
          id="inputDefaultSlider"
          [attr.aria-invalid]="!defaultInputSlider.controlInput.valid"
          aria-errormessage="errorDefaultSlider"
        />
      </div>
    </div>
    @if (!defaultInputSlider.controlInput.valid) {
      <div id="errorDefaultSlider" role="alert" class="invalid-feedback">Please enter a valid value.</div>
    }
  </div>
  <h3>Large</h3>
  <div class="form-lg">
    <label id="labelLargeSlider" for="inputLargeSlider" class="form-label">Label</label>
    <div class="row form-row align-items-center">
      <div class="col">
        <div
          auSlider
          [auMin]="0"
          [auMax]="100"
          [formControl]="largeInputSlider.controlSlider"
          class="au-slider-lg"
          [auAriaLabelledBy]="ariaLabelledByLarge"
        ></div>
      </div>
      <div class="col-auto">
        <input
          [formControl]="largeInputSlider.controlInput"
          type="number"
          min="0"
          max="100"
          style="width: 80px"
          class="form-control"
          id="inputLargeSlider"
          [attr.aria-invalid]="!largeInputSlider.controlInput.valid"
          aria-errormessage="errorLargeSlider"
        />
      </div>
    </div>
    @if (!largeInputSlider.controlInput.valid) {
      <div id="errorLargeSlider" role="alert" class="invalid-feedback">Please enter a valid value.</div>
    }
  </div>
</div>
`},{name:`slider-sizing.ts`,code:`import { Component } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-slider-deprecated-sizing',
  templateUrl: './slider-sizing.html',
  imports: [ReactiveFormsModule, SliderComponent]
})
export class AuSliderDeprecatedSizes {
  largeInputSlider = {
    controlSlider: new FormControl([50]),
    controlInput: new FormControl(50, [Validators.min(0), Validators.max(100)])
  };

  defaultInputSlider = {
    controlSlider: new FormControl([50]),
    controlInput: new FormControl(50, [Validators.min(0), Validators.max(100)])
  };

  smallInputSlider = {
    controlSlider: new FormControl([50]),
    controlInput: new FormControl(50, [Validators.min(0), Validators.max(100)])
  };

  readonly ariaLabelledByLarge = () => \`labelLargeSlider\`;
  readonly ariaLabelledByDefault = () => \`labelDefaultSlider\`;
  readonly ariaLabelledBySmall = () => \`labelSmallSlider\`;

  constructor() {
    this.largeInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) => this.largeInputSlider.controlInput.patchValue(newValue![0], { emitEvent: false }));
    this.largeInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue && this.largeInputSlider.controlInput.valid) {
        this.largeInputSlider.controlSlider.patchValue([newValue], { emitEvent: false });
      }
    });
    this.defaultInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) => this.defaultInputSlider.controlInput.patchValue(newValue![0], { emitEvent: false }));
    this.defaultInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue && this.defaultInputSlider.controlInput.valid) {
        this.defaultInputSlider.controlSlider.patchValue([newValue], { emitEvent: false });
      }
    });
    this.smallInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) => this.smallInputSlider.controlInput.patchValue(newValue![0], { emitEvent: false }));
    this.smallInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue && this.smallInputSlider.controlInput.valid) {
        this.smallInputSlider.controlSlider.patchValue([newValue], { emitEvent: false });
      }
    });
  }
}
`}];this.mainImport={name:`AuSliderDeprecatedSizes`,path:`slider-sizing`,tag:`df-demo-slider-deprecated-sizing`};this.componentName=`Slider`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-slider-deprecated-sizing-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,qe,1,0,`ng-template`,null,0,JN),lS(2,Je,2,4,`df-portal-common-demo-compact`,1)(3,Ke,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[te,j$1,L,en],encapsulation:2})}};var re=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-slider-deprecated-agnosui`]],decls:142,vars:0,consts:[[`routerLink`,`/components/input`],[`routerLink`,`/components/icon`],[1,`mb-5`]],template:function(e,a){e&1&&(Nv(0,`df-demo-slider-deprecated-simple-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Indicate with the label which `),$s(8,`strong`),wN(9,`value`),bd(),wN(10,` the slider is changing.`),bd(),wN(11,`
`),$s(12,`li`),wN(13,`Display the slider `),$s(14,`strong`),wN(15,`minimum and maximum`),bd(),wN(16,` values.`),bd(),wN(17,`
`),$s(18,`li`),wN(19,`For slider time, step must be a `),$s(20,`strong`),wN(21,`multiple of 15 minutes`),bd(),wN(22,`.`),bd(),wN(23,`
`),$s(24,`li`)(25,`strong`),wN(26,`Value and label`),bd(),wN(27,` are mandatory.`),bd(),wN(28,`
`),$s(29,`li`),wN(30,`Changes made with sliders are `),$s(31,`strong`),wN(32,`immediate`),bd(),wN(33,`, allowing the user to make slider adjustments while determining a selection.`),bd(),wN(34,`
`),$s(35,`li`),wN(36,`Use `),$s(37,`strong`)(38,`a`,0),wN(39,`inputs`),bd(),wN(40,` instead of slider on mobile`),bd(),wN(41,` to improve usability.`),bd(),wN(42,`
`),$s(43,`li`)(44,`strong`),wN(45,`Add aria-label`),bd(),wN(46,` to describe `),$s(47,`a`,1),wN(48,`icons`),bd(),wN(49,` to screen reader.`),bd(),wN(50,`
`),bd(),wN(51,`
`),bd(),wN(52,`
`),$s(53,`df-md-donts`)(54,`ul`),wN(55,`
`),$s(56,`li`),wN(57,`Avoid sliders that have `),$s(58,`strong`),wN(59,`a lot of steps`),bd(),wN(60,`.`),bd(),wN(61,`
`),bd(),wN(62,`
`),bd(),wN(63,`
`),bd(),Nv(64,`df-demo-slider-deprecated-double-wrapped`),$s(65,`df-md-col-2`),wN(66,`
`),$s(67,`df-md-dos`)(68,`ul`),wN(69,`
`),$s(70,`li`),wN(71,`Range values are used to describe the `),$s(72,`strong`),wN(73,`range in numbers`),bd(),wN(74,`.`),bd(),wN(75,`
`),bd(),wN(76,`
`),bd(),wN(77,`
`),$s(78,`df-md-donts`)(79,`ul`),wN(80,`
`),$s(81,`li`),wN(82,`Avoid sliders for `),$s(83,`strong`),wN(84,`ranges that are too small`),bd(),wN(85,` (for example: `),$s(86,`strong`),wN(87,`1-3`),bd(),wN(88,`).`),bd(),wN(89,`
`),bd(),wN(90,`
`),bd(),wN(91,`
`),bd(),Nv(92,`df-demo-slider-deprecated-layout-wrapped`)(93,`df-demo-slider-deprecated-inputs-wrapped`),$s(94,`df-md-col-2`),wN(95,`
`),$s(96,`df-md-dos`)(97,`ul`),wN(98,`
`),$s(99,`li`),wN(100,`Editable numeric values allow users to set the `),$s(101,`strong`),wN(102,`exact value of a slider`),bd(),wN(103,`.`),bd(),wN(104,`
`),bd(),wN(105,`
`),bd(),wN(106,`
`),$s(107,`df-md-donts`)(108,`div`,2),wN(109,`N/A`),bd()(),wN(110,`
`),bd(),Nv(111,`df-demo-slider-deprecated-icons-wrapped`)(112,`df-demo-slider-deprecated-ticks-wrapped`),$s(113,`df-md-col-2`),wN(114,`
`),$s(115,`df-md-dos`)(116,`ul`),wN(117,`
`),$s(118,`li`),wN(119,`The distance between each tick should be proportional to their value.`),bd(),wN(120,`
`),$s(121,`li`),wN(122,`Always provide labels for each tick.`),bd(),wN(123,`
`),$s(124,`li`),wN(125,`Always provide min and max values.`),bd(),wN(126,`
`),bd(),wN(127,`
`),bd(),wN(128,`
`),$s(129,`df-md-donts`)(130,`ul`),wN(131,`
`),$s(132,`li`),wN(133,`Don't set arbitrary default values without consideration of user expectations.`),bd(),wN(134,`
`),$s(135,`li`),wN(136,`Avoid overloading the slider with too many ticks.`),bd(),wN(137,`
`),bd(),wN(138,`
`),bd(),wN(139,`
`),bd(),Nv(140,`df-demo-slider-deprecated-disabled-wrapped`)(141,`df-demo-slider-deprecated-sizing-wrapped`))},dependencies:[j,c,_,Lt,h,W,G,J,Q,$,ne,oe],encapsulation:2})}};export{re as default};