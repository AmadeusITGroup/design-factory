import{n as j,t as L$1}from"./chunk-D__95ORY.js";import{r as h,t as _$1}from"./chunk-CDCDzH3H.js";import{t as c}from"./chunk-D8yy2fTG.js";import"./chunk-CTVLccmi.js";import"./chunk-D9UfYcs2.js";import{Ai as en,Cs as lS,Da as Md,Lo as _d,Pa as Nv,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zo as dS,ac as xv,ga as JS,ha as JN,ho as WS,ms as ib,pi as Lt,rs as fv,tc as wN,to as Sv,ys as k$}from"./main-GH3QNLNJ.js";import"./chunk-BmX2OQyj.js";var _=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-multiline-deprecated-basic`]],decls:9,vars:0,consts:[[1,`mb-5`],[`for`,`exampleResizableTextarea`,1,`form-label`],[`id`,`exampleResizableTextarea`,`rows`,`3`,`placeholder`,`Tell us what you think`,1,`form-control`],[`for`,`exampleTextarea`,1,`form-label`],[`id`,`exampleTextarea`,`rows`,`3`,`placeholder`,`Tell us what you think`,1,`form-control`,2,`resize`,`none`]],template:function(e,a){e&1&&(_d(0,`form`)(1,`div`,0)(2,`label`,1),wN(3,`Resizable multiline example`),Md(),xv(4,`textarea`,2),Md(),_d(5,`div`,0)(6,`label`,3),wN(7,`Multiline example`),Md(),xv(8,`textarea`,4),Md()())},encapsulation:2})}};function A(t,o){t&1&&Nv(0,`df-demo-multiline-deprecated-basic`)}function q(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function G(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var S=class t{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`multiline-basic.html`,code:`<form>
  <div class="mb-5">
    <label for="exampleResizableTextarea" class="form-label">Resizable multiline example</label>
    <textarea
      class="form-control"
      id="exampleResizableTextarea"
      rows="3"
      placeholder="Tell us what you think"
    ></textarea>
  </div>
  <div class="mb-5">
    <label for="exampleTextarea" class="form-label">Multiline example</label>
    <textarea
      style="resize: none"
      class="form-control"
      id="exampleTextarea"
      rows="3"
      placeholder="Tell us what you think"
    ></textarea>
  </div>
</form>
`},{name:`multiline-basic.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-multiline-deprecated-basic',
  templateUrl: './multiline-basic.html'
})
export class NgbdMultilineDeprecatedBasic {}
`}];this.mainImport={name:`NgbdMultilineDeprecatedBasic`,path:`multiline-basic`,tag:`df-demo-multiline-deprecated-basic`};this.componentName=`Multiline`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-multiline-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,A,1,0,`ng-template`,null,0,JN),lS(2,q,2,4,`df-portal-common-demo-compact`,1)(3,G,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[_,j,L$1,en],encapsulation:2})}};var w=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-multiline-deprecated-disabled`]],decls:7,vars:0,consts:[[`disabled`,``],[1,`mb-5`],[`for`,`disabledTextarea`,1,`form-label`],[`id`,`disabledTextarea`,`rows`,`3`,`disabled`,``,1,`form-control`]],template:function(e,a){e&1&&(_d(0,`form`)(1,`fieldset`,0)(2,`div`,1)(3,`label`,2),wN(4,`Disabled multilines`),Md(),_d(5,`textarea`,3),wN(6,`Disabled multiline`),Md()()()())},encapsulation:2})}};function H(t,o){t&1&&Nv(0,`df-demo-multiline-deprecated-disabled`)}function J(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function K(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var I=class t{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`multiline-disabled.html`,code:`<form>
  <fieldset disabled>
    <div class="mb-5">
      <label for="disabledTextarea" class="form-label">Disabled multilines</label>
      <textarea class="form-control" id="disabledTextarea" rows="3" disabled>Disabled multiline</textarea>
    </div>
  </fieldset>
</form>
`},{name:`multiline-disabled.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-multiline-deprecated-disabled',
  templateUrl: './multiline-disabled.html'
})
export class NgbdMultilineDeprecatedDisabled {}
`}];this.mainImport={name:`NgbdMultilineDeprecatedDisabled`,path:`multiline-disabled`,tag:`df-demo-multiline-deprecated-disabled`};this.componentName=`Multiline`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-multiline-deprecated-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,H,1,0,`ng-template`,null,0,JN),lS(2,J,2,4,`df-portal-common-demo-compact`,1)(3,K,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[w,j,L$1,en],encapsulation:2})}};var z=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-multiline-deprecated-readonly`]],decls:6,vars:0,consts:[[1,`mb-5`],[`for`,`readOnlyTextarea`,1,`form-label`],[`id`,`readOnlyTextarea`,`rows`,`3`,`readonly`,``,1,`form-control`]],template:function(e,a){e&1&&(_d(0,`form`)(1,`div`,0)(2,`label`,1),wN(3,`Readonly multilines`),Md(),_d(4,`textarea`,2),wN(5,`Readonly multiline`),Md()()())},encapsulation:2})}};function Q(t,o){t&1&&Nv(0,`df-demo-multiline-deprecated-readonly`)}function W(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function X(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var k=class t{constructor(){this.title=k$(`Readonly`);this.layout=k$(`default`);this.files=[{name:`multiline-readonly.html`,code:`<form>
  <div class="mb-5">
    <label for="readOnlyTextarea" class="form-label">Readonly multilines</label>
    <textarea class="form-control" id="readOnlyTextarea" rows="3" readonly>Readonly multiline</textarea>
  </div>
</form>
`},{name:`multiline-readonly.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-multiline-deprecated-readonly',
  templateUrl: './multiline-readonly.html'
})
export class NgbdMultilineDeprecatedReadonly {}
`}];this.mainImport={name:`NgbdMultilineDeprecatedReadonly`,path:`multiline-readonly`,tag:`df-demo-multiline-deprecated-readonly`};this.componentName=`Multiline`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-multiline-deprecated-readonly-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,Q,1,0,`ng-template`,null,0,JN),lS(2,W,2,4,`df-portal-common-demo-compact`,1)(3,X,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[z,j,L$1,en],encapsulation:2})}};var O=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-multiline-deprecated-validation`]],decls:17,vars:0,consts:[[1,`mb-5`],[`for`,`exampleValidatorMultilines1`],[`id`,`exampleValidatorMultilines1`,`rows`,`3`,1,`form-control`],[`for`,`exampleValidatorMultilines2`],[`id`,`exampleValidatorMultilines2`,`rows`,`3`,`aria-describedby`,`error-exampleValidatorMultilines2`,`aria-invalid`,`true`,1,`form-control`,`is-invalid`],[`id`,`error-exampleValidatorMultilines2`,1,`invalid-feedback`]],template:function(e,a){e&1&&(_d(0,`form`)(1,`h3`),wN(2,`Success`),Md(),_d(3,`div`,0)(4,`label`,1),wN(5,`Example valid multilines`),Md(),_d(6,`textarea`,2),wN(7,`Valid`),Md()(),_d(8,`h3`),wN(9,`Error`),Md(),_d(10,`div`,0)(11,`label`,3),wN(12,`Example invalid multilines`),Md(),_d(13,`textarea`,4),wN(14,`Invalid`),Md(),_d(15,`div`,5),wN(16,`Please provide a valid text.`),Md()()())},encapsulation:2})}};function Y(t,o){t&1&&Nv(0,`df-demo-multiline-deprecated-validation`)}function Z(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function $(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var R=class t{constructor(){this.title=k$(`Validation`);this.layout=k$(`default`);this.files=[{name:`multiline-validation.html`,code:`<form>
  <h3>Success</h3>
  <div class="mb-5">
    <label for="exampleValidatorMultilines1">Example valid multilines</label>
    <textarea class="form-control" id="exampleValidatorMultilines1" rows="3">Valid</textarea>
  </div>
  <h3>Error</h3>
  <div class="mb-5">
    <label for="exampleValidatorMultilines2">Example invalid multilines</label>
    <textarea
      class="form-control is-invalid"
      id="exampleValidatorMultilines2"
      rows="3"
      aria-describedby="error-exampleValidatorMultilines2"
      aria-invalid="true"
    >
Invalid</textarea>
    <div id="error-exampleValidatorMultilines2" class="invalid-feedback">Please provide a valid text.</div>
  </div>
</form>
`},{name:`multiline-validation.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-multiline-deprecated-validation',
  templateUrl: './multiline-validation.html'
})
export class NgbdMultilineDeprecatedValidation {}
`}];this.mainImport={name:`NgbdMultilineDeprecatedValidation`,path:`multiline-validation`,tag:`df-demo-multiline-deprecated-validation`};this.componentName=`Multiline`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-multiline-deprecated-validation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,Y,1,0,`ng-template`,null,0,JN),lS(2,Z,2,4,`df-portal-common-demo-compact`,1)(3,$,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[O,j,L$1,en],encapsulation:2})}};var V=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-multiline-deprecated-sizes`]],decls:21,vars:0,consts:[[1,`mb-5`,`df-font-sm`],[`for`,`exampleTextareaSizeSmall`,1,`form-label`],[`id`,`exampleTextareaSizeSmall`,`rows`,`3`,`placeholder`,`Tell us what you think`,1,`form-control`,`form-control-sm`,`no-resize`],[1,`mb-5`],[`for`,`exampleTextareaSizeDefault`,1,`form-label`],[`id`,`exampleTextareaSizeDefault`,`rows`,`3`,`placeholder`,`Tell us what you think`,1,`form-control`,`no-resize`],[1,`df-font-lg`],[`for`,`exampleTextareaSizeLarge`,1,`form-label`],[`id`,`exampleTextareaSizeLarge`,`rows`,`3`,`placeholder`,`Tell us what you think`,1,`form-control`,`form-control-lg`,`no-resize`]],template:function(e,a){e&1&&(_d(0,`h3`),wN(1,`Small`),Md(),_d(2,`form`)(3,`div`,0)(4,`label`,1),wN(5,`Example`),Md(),xv(6,`textarea`,2),Md()(),_d(7,`h3`),wN(8,`Default`),Md(),_d(9,`form`)(10,`div`,3)(11,`label`,4),wN(12,`Example`),Md(),xv(13,`textarea`,5),Md()(),_d(14,`h3`),wN(15,`Large`),Md(),_d(16,`form`)(17,`div`,6)(18,`label`,7),wN(19,`Example`),Md(),xv(20,`textarea`,8),Md()())},styles:[`.no-resize[_ngcontent-%COMP%]{resize:none}`]})}};function ee(t,o){t&1&&Nv(0,`df-demo-multiline-deprecated-sizes`)}function te(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function ne(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var L=class t{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`multiline-sizes.html`,code:`<h3>Small</h3>
<form>
  <div class="mb-5 df-font-sm">
    <label for="exampleTextareaSizeSmall" class="form-label">Example</label>
    <textarea
      id="exampleTextareaSizeSmall"
      class="form-control form-control-sm no-resize"
      rows="3"
      placeholder="Tell us what you think"
    ></textarea>
  </div>
</form>

<h3>Default</h3>
<form>
  <div class="mb-5">
    <label for="exampleTextareaSizeDefault" class="form-label">Example</label>
    <textarea
      id="exampleTextareaSizeDefault"
      class="form-control no-resize"
      rows="3"
      placeholder="Tell us what you think"
    ></textarea>
  </div>
</form>

<h3>Large</h3>
<form>
  <div class="df-font-lg">
    <label for="exampleTextareaSizeLarge" class="form-label">Example</label>
    <textarea
      id="exampleTextareaSizeLarge"
      class="form-control form-control-lg no-resize"
      rows="3"
      placeholder="Tell us what you think"
    ></textarea>
  </div>
</form>
`},{name:`multiline-sizes.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-multiline-deprecated-sizes',
  templateUrl: './multiline-sizes.html',
  styles: \`
    .no-resize {
      resize: none;
    }
  \`
})
export class NgbdMultilineDeprecatedSizes {}
`}];this.mainImport={name:`NgbdMultilineDeprecatedSizes`,path:`multiline-sizes`,tag:`df-demo-multiline-deprecated-sizes`};this.componentName=`Multiline`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-multiline-deprecated-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,ee,1,0,`ng-template`,null,0,JN),lS(2,te,2,4,`df-portal-common-demo-compact`,1)(3,ne,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[V,j,L$1,en],encapsulation:2})}};var P=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-multiline-deprecated-examples`]],decls:38,vars:0,consts:[[`routerLink`,`/components/form-deprecated`]],template:function(e,a){e&1&&(Nv(0,`df-demo-multiline-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Use in a `),$s(8,`strong`)(9,`a`,0),wN(10,`form`),bd(),wN(11,` or alone`),bd()(),wN(12,`
`),bd(),wN(13,`
`),bd(),wN(14,`
`),$s(15,`df-md-donts`)(16,`ul`),wN(17,`
`),$s(18,`li`),wN(19,`Do not use a `),$s(20,`strong`),wN(21,`multiline area`),bd(),wN(22,` if only a single-row text field is necessary`),bd(),wN(23,`
`),$s(24,`li`),wN(25,`Don't use `),$s(26,`strong`),wN(27,`different sizes`),bd(),wN(28,` in the same `),$s(29,`a`,0),wN(30,`form`),bd()(),wN(31,`
`),bd(),wN(32,`
`),bd(),wN(33,`
`),bd(),Nv(34,`df-demo-multiline-deprecated-disabled-wrapped`)(35,`df-demo-multiline-deprecated-readonly-wrapped`)(36,`df-demo-multiline-deprecated-validation-wrapped`)(37,`df-demo-multiline-deprecated-sizes-wrapped`))},dependencies:[S,c,_$1,Lt,h,I,k,R,L],encapsulation:2})}};export{P as default};