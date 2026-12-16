import{n as j$1,t as L$1}from"./chunk-D7YEBBI1.js";import{r as h,t as _$1}from"./chunk-DVXQ7t6R.js";import{t as c}from"./chunk-CQMxuEOz.js";import"./chunk-D5Brjm7t.js";import"./chunk-q6wHPBlI.js";import{$a as Sv,$s as wN,Fo as _d,Ho as bd,Ia as Ov,K as rr,Ma as Nv,Ns as p_,Oi as en,Ta as Md,Vi as $s,Vs as sM,Xi as EE,Yo as dS,_s as k$,di as Lt,fs as ib,ls as h_,ma as JS,ms as it,pa as JN,po as WS,rc as xv,st as mt,ts as fv,xs as lS}from"./main-EINKCQUO.js";import"./chunk-DXppf9HB.js";var I=class i{constructor(){this.basicToggle1=it(!0);this.basicToggle1Form=mt(this.basicToggle1);this.basicToggle2=it(!0);this.basicToggle2Form=mt(this.basicToggle2);this.basicToggle3=it(!0);this.basicToggle3Form=mt(this.basicToggle3);this.basicToggle4=it(!0);this.basicToggle4Form=mt(this.basicToggle4)}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-toggle-deprecated-basic`]],decls:29,vars:8,consts:[[1,`row`],[1,`col-6`],[1,`form-check`,`form-switch`],[1,`form-check-label`,`df-form-switch-name`],[1,`df-form-switch-container`],[`type`,`checkbox`,1,`form-check-input`,3,`formField`],[1,`form-check-label`],[`type`,`checkbox`,1,`form-check-input`,`df-switch-success`,3,`formField`],[1,`fst-italic`,`w-100`,`mt-5`,`mx-3`],[`type`,`checkbox`,`id`,`basic2`,1,`form-check-input`,3,`formField`],[`for`,`basic2`,1,`form-check-label`],[`type`,`checkbox`,`id`,`basic3`,1,`form-check-input`,`df-switch-success`,3,`formField`],[`for`,`basic3`,1,`form-check-label`]],template:function(t,a){t&1&&($s(0,`form`,0)(1,`div`,1)(2,`div`,2)(3,`label`,3),wN(4,`Connection `),$s(5,`div`,4)(6,`input`,5),p_(),bd(),$s(7,`span`,6),wN(8),bd()()()()(),$s(9,`div`,1)(10,`div`,2)(11,`label`,3),wN(12,`Connection `),$s(13,`div`,4)(14,`input`,7),p_(),bd(),$s(15,`span`,6),wN(16),bd()()()()(),$s(17,`p`,8),wN(18,` If the value descriptions are sufficiently explicit, the label may be hidden. `),bd(),$s(19,`div`,1)(20,`div`,2)(21,`input`,9),p_(),bd(),$s(22,`label`,10),wN(23),bd()()(),$s(24,`div`,1)(25,`div`,2)(26,`input`,11),p_(),bd(),$s(27,`label`,12),wN(28),bd()()()()),t&2&&(ib(6),Sv(`formField`,a.basicToggle1Form),h_(),ib(2),EE(a.basicToggle1()?`On`:`Off`),ib(6),Sv(`formField`,a.basicToggle4Form),h_(),ib(2),EE(a.basicToggle4()?`On`:`Off`),ib(5),Sv(`formField`,a.basicToggle2Form),h_(),ib(2),EE(a.basicToggle2()?`Connected`:`Disconnected`),ib(3),Sv(`formField`,a.basicToggle3Form),h_(),ib(2),EE(a.basicToggle3()?`Connected`:`Disconnected`))},dependencies:[rr],encapsulation:2})}};function H(i,r){i&1&&Nv(0,`df-demo-toggle-deprecated-basic`)}function J(i,r){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function K(i,r){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var _=class i{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`toggle-basic.html`,code:`<form class="row">
  <div class="col-6">
    <div class="form-check form-switch">
      <label class="form-check-label df-form-switch-name"
        >Connection
        <div class="df-form-switch-container">
          <input class="form-check-input" [formField]="basicToggle1Form" type="checkbox" />
          <span class="form-check-label">{{ basicToggle1() ? 'On' : 'Off' }}</span>
        </div>
      </label>
    </div>
  </div>
  <div class="col-6">
    <div class="form-check form-switch">
      <label class="form-check-label df-form-switch-name"
        >Connection
        <div class="df-form-switch-container">
          <input class="form-check-input df-switch-success" [formField]="basicToggle4Form" type="checkbox" />
          <span class="form-check-label">{{ basicToggle4() ? 'On' : 'Off' }}</span>
        </div>
      </label>
    </div>
  </div>
  <p class="fst-italic w-100 mt-5 mx-3">
    If the value descriptions are sufficiently explicit, the label may be hidden.
  </p>
  <div class="col-6">
    <div class="form-check form-switch">
      <input class="form-check-input" [formField]="basicToggle2Form" type="checkbox" id="basic2" />
      <label for="basic2" class="form-check-label">{{ basicToggle2() ? 'Connected' : 'Disconnected' }}</label>
    </div>
  </div>
  <div class="col-6">
    <div class="form-check form-switch">
      <input class="form-check-input df-switch-success" [formField]="basicToggle3Form" type="checkbox" id="basic3" />
      <label for="basic3" class="form-check-label">{{ basicToggle3() ? 'Connected' : 'Disconnected' }}</label>
    </div>
  </div>
</form>
`},{name:`toggle-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-toggle-deprecated-basic',
  templateUrl: './toggle-basic.html',
  imports: [FormField]
})
export class NgbdToggleBasic {
  readonly basicToggle1 = signal(true);
  readonly basicToggle1Form = form(this.basicToggle1);

  readonly basicToggle2 = signal(true);
  readonly basicToggle2Form = form(this.basicToggle2);

  readonly basicToggle3 = signal(true);
  readonly basicToggle3Form = form(this.basicToggle3);

  readonly basicToggle4 = signal(true);
  readonly basicToggle4Form = form(this.basicToggle4);
}
`}];this.mainImport={name:`NgbdToggleBasic`,path:`toggle-basic`,tag:`df-demo-toggle-deprecated-basic`};this.componentName=`Toggle`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-toggle-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,H,1,0,`ng-template`,null,0,JN),lS(2,J,2,4,`df-portal-common-demo-compact`,1)(3,K,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[I,j$1,L$1,en],encapsulation:2})}};var O=class i{static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-toggle-deprecated-disabled`]],decls:17,vars:0,consts:[[1,`row`],[1,`col-6`],[1,`form-check`,`form-switch`],[1,`form-check-label`,`df-form-switch-name`,`df-form-switch-name-disabled`],[1,`df-form-switch-container`],[`type`,`checkbox`,`disabled`,``,`checked`,``,1,`form-check-input`],[1,`form-check-label`],[`type`,`checkbox`,`disabled`,``,1,`form-check-input`]],template:function(t,a){t&1&&(_d(0,`form`,0)(1,`div`,1)(2,`div`,2)(3,`label`,3),wN(4,`Active `),_d(5,`div`,4),xv(6,`input`,5),_d(7,`span`,6),wN(8,`On`),Md()()()()(),_d(9,`div`,1)(10,`div`,2)(11,`label`,3),wN(12,`Inactive `),_d(13,`div`,4),xv(14,`input`,7),_d(15,`span`,6),wN(16,`Off`),Md()()()()()())},encapsulation:2})}};function Q(i,r){i&1&&Nv(0,`df-demo-toggle-deprecated-disabled`)}function V(i,r){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function W(i,r){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var M=class i{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`toggle-disabled.html`,code:`<form class="row">
  <div class="col-6">
    <div class="form-check form-switch">
      <label class="form-check-label df-form-switch-name df-form-switch-name-disabled"
        >Active
        <div class="df-form-switch-container">
          <input class="form-check-input" type="checkbox" disabled checked />
          <span class="form-check-label">On</span>
        </div>
      </label>
    </div>
  </div>
  <div class="col-6">
    <div class="form-check form-switch">
      <label class="form-check-label df-form-switch-name df-form-switch-name-disabled"
        >Inactive
        <div class="df-form-switch-container">
          <input class="form-check-input" type="checkbox" disabled />
          <span class="form-check-label">Off</span>
        </div>
      </label>
    </div>
  </div>
</form>
`},{name:`toggle-disabled.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-toggle-deprecated-disabled',
  templateUrl: './toggle-disabled.html'
})
export class NgbdToggleDisabled {}
`}];this.mainImport={name:`NgbdToggleDisabled`,path:`toggle-disabled`,tag:`df-demo-toggle-deprecated-disabled`};this.componentName=`Toggle`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-toggle-deprecated-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,Q,1,0,`ng-template`,null,0,JN),lS(2,V,2,4,`df-portal-common-demo-compact`,1)(3,W,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[O,j$1,L$1,en],encapsulation:2})}};var L=class i{constructor(){this.sizingToggle1=it(!0);this.sizingToggle1Form=mt(this.sizingToggle1);this.sizingToggle2=it(!0);this.sizingToggle2Form=mt(this.sizingToggle2);this.sizingToggle3=it(!0);this.sizingToggle3Form=mt(this.sizingToggle3)}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-toggle-deprecated-sizing`]],decls:24,vars:6,consts:[[1,`form-sm`,`mb-5`],[1,`form-check`,`form-switch`],[1,`form-check-label`,`df-form-switch-name`],[1,`df-form-switch-container`],[`type`,`checkbox`,1,`form-check-input`,`df-toggle-primary`,3,`formField`],[1,`form-check-label`],[1,`mb-5`],[1,`form-lg`]],template:function(t,a){t&1&&($s(0,`form`,0)(1,`div`,1)(2,`label`,2),wN(3,`Small `),$s(4,`div`,3)(5,`input`,4),p_(),bd(),$s(6,`span`,5),wN(7),bd()()()()(),$s(8,`form`,6)(9,`div`,1)(10,`label`,2),wN(11,`Default `),$s(12,`div`,3)(13,`input`,4),p_(),bd(),$s(14,`span`,5),wN(15),bd()()()()(),$s(16,`form`,7)(17,`div`,1)(18,`label`,2),wN(19,`Large `),$s(20,`div`,3)(21,`input`,4),p_(),bd(),$s(22,`span`,5),wN(23),bd()()()()()),t&2&&(ib(5),Sv(`formField`,a.sizingToggle1Form),h_(),ib(2),EE(a.sizingToggle1()?`On`:`Off`),ib(6),Sv(`formField`,a.sizingToggle2Form),h_(),ib(2),EE(a.sizingToggle2()?`On`:`Off`),ib(6),Sv(`formField`,a.sizingToggle3Form),h_(),ib(2),EE(a.sizingToggle3()?`On`:`Off`))},dependencies:[rr],encapsulation:2})}};function X(i,r){i&1&&Nv(0,`df-demo-toggle-deprecated-sizing`)}function Y(i,r){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Z(i,r){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var j=class i{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`toggle-sizing.html`,code:`<form class="form-sm mb-5">
  <div class="form-check form-switch">
    <label class="form-check-label df-form-switch-name"
      >Small
      <div class="df-form-switch-container">
        <input class="form-check-input df-toggle-primary" [formField]="sizingToggle1Form" type="checkbox" />
        <span class="form-check-label">{{ sizingToggle1() ? 'On' : 'Off' }}</span>
      </div>
    </label>
  </div>
</form>
<form class="mb-5">
  <div class="form-check form-switch">
    <label class="form-check-label df-form-switch-name"
      >Default
      <div class="df-form-switch-container">
        <input class="form-check-input df-toggle-primary" [formField]="sizingToggle2Form" type="checkbox" />
        <span class="form-check-label">{{ sizingToggle2() ? 'On' : 'Off' }}</span>
      </div>
    </label>
  </div>
</form>
<form class="form-lg">
  <div class="form-check form-switch">
    <label class="form-check-label df-form-switch-name"
      >Large
      <div class="df-form-switch-container">
        <input class="form-check-input df-toggle-primary" [formField]="sizingToggle3Form" type="checkbox" />
        <span class="form-check-label">{{ sizingToggle3() ? 'On' : 'Off' }}</span>
      </div>
    </label>
  </div>
</form>
`},{name:`toggle-sizing.ts`,code:`import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-toggle-deprecated-sizing',
  templateUrl: './toggle-sizing.html',
  imports: [FormField]
})
export class NgbdToggleSizes {
  readonly sizingToggle1 = signal(true);
  readonly sizingToggle1Form = form(this.sizingToggle1);

  readonly sizingToggle2 = signal(true);
  readonly sizingToggle2Form = form(this.sizingToggle2);

  readonly sizingToggle3 = signal(true);
  readonly sizingToggle3Form = form(this.sizingToggle3);
}
`}];this.mainImport={name:`NgbdToggleSizes`,path:`toggle-sizing`,tag:`df-demo-toggle-deprecated-sizing`};this.componentName=`Toggle`}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-toggle-deprecated-sizing-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,X,1,0,`ng-template`,null,0,JN),lS(2,Y,2,4,`df-portal-common-demo-compact`,1)(3,Z,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[L,j$1,L$1,en],encapsulation:2})}};var P=class i{static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`md-route-components-toggle-deprecated-examples`]],decls:78,vars:0,consts:[[`routerLink`,`/components/checkbox`]],template:function(t,a){t&1&&(Nv(0,`df-demo-toggle-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Toggle should always have a `),$s(8,`strong`),wN(9,`default value`),bd()(),wN(10,`
`),$s(11,`li`),wN(12,`Use the value to `),$s(13,`strong`),wN(14,`clarify the binary action`),bd()(),wN(15,`
`),$s(16,`li`),wN(17,`If the values are sufficiently explicit, the label may be hidden`),bd(),wN(18,`
`),$s(19,`li`),wN(20,`Use toggle for `),$s(21,`strong`),wN(22,`binary actions that are applied instantly`),bd()(),wN(23,`
`),$s(24,`li`),wN(25,`Ensure that toggle is implemented `),$s(26,`strong`),wN(27,`consistently`),bd(),wN(28,`, and don't mix toggle with `),$s(29,`a`,0),wN(30,`checkboxes`),bd()(),wN(31,`
`),$s(32,`li`),wN(33,`Ensure that the `),$s(34,`strong`),wN(35,`touch size`),bd(),wN(36,` is sufficient for mobile (`),$s(37,`strong`),wN(38,`9mm`),bd(),wN(39,`)`),bd(),wN(40,`
`),$s(41,`li`),wN(42,`Always `),$s(43,`strong`),wN(44,`add labels or values`),bd(),wN(45,` to explain the two options`),bd(),wN(46,`
`),$s(47,`li`),wN(48,`Do not `),$s(49,`strong`),wN(50,`change the value immediately`),bd(),wN(51,` when the toggle becomes focused. The action to change the value of the toggle must be initiated by the user`),bd(),wN(52,`
`),bd(),wN(53,`
`),bd(),wN(54,`
`),$s(55,`df-md-donts`)(56,`ul`),wN(57,`
`),$s(58,`li`),wN(59,`Avoid using toggles without any contextualization. Instead, `),$s(60,`strong`),wN(61,`provide clear and concise text that explains the purpose`),bd()(),wN(62,`
`),$s(63,`li`),wN(64,`Don't use `),$s(65,`strong`),wN(66,`On/Off`),bd(),wN(67,` as the only values in a toggle. In this case, you must add labels`),bd(),wN(68,`
`),$s(69,`li`),wN(70,`Don't use toggle when the value must be taken into account after the validation of the form. In this case, use a `),$s(71,`a`,0),wN(72,`checkbox`),bd()(),wN(73,`
`),bd(),wN(74,`
`),bd(),wN(75,`
`),bd(),Nv(76,`df-demo-toggle-deprecated-disabled-wrapped`)(77,`df-demo-toggle-deprecated-sizing-wrapped`))},dependencies:[_,c,_$1,Lt,h,M,j],encapsulation:2})}};export{P as default};