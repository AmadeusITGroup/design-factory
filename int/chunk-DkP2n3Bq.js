import{n as j,t as L}from"./chunk-D7YEBBI1.js";import{t as P}from"./chunk-B8VbV1NS.js";import{t as r}from"./chunk-D5Brjm7t.js";import"./chunk-q6wHPBlI.js";import{t as I}from"./chunk-CLWeZBQW.js";import{$a as Sv,$s as wN,A as M,Ct as ar,Fa as Od,Ho as bd,Ia as Ov,K as rr,Ma as Nv,Ns as p_,Oi as en,Po as _N,Qa as Sp,Qs as wE,Vi as $s,Vs as sM,Xi as EE,Yo as dS,_s as k$,bt as Vn,fs as ib,gt as Jn,ja as Np,ls as h_,ma as JS,ms as it,no as TS,pa as JN,po as WS,st as mt,to as TE,ts as fv,xs as lS,xt as X$1}from"./main-EINKCQUO.js";import"./chunk-DXppf9HB.js";var V=class o{constructor(){this.connected=it(!0)}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-toggle-basic`]],decls:2,vars:2,consts:[[`aria-label`,`Connection`,3,`checkedChange`,`checked`]],template:function(e,n){e&1&&($s(0,`df-toggle`,0),wE(`checkedChange`,function(L){return _N(n.connected,L)||(n.connected=L),L}),wN(1),bd()),e&2&&(TE(`checked`,n.connected),ib(),Od(` `,n.connected()?`Connected`:`Disconnected`,`
`))},dependencies:[I],encapsulation:2})}};function le(o,r){o&1&&Nv(0,`df-demo-toggle-basic`)}function ie(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function me(o,r){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var R=class o{constructor(){this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`toggle-basic.html`,code:`<df-toggle [(checked)]="connected" aria-label="Connection">
  {{ connected() ? 'Connected' : 'Disconnected' }}
</df-toggle>
`},{name:`toggle-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-toggle-basic',
  templateUrl: './toggle-basic.html',
  imports: [DfToggle]
})
export class DfDemoToggleBasic {
  readonly connected = signal(true);
}
`}];this.mainImport={name:`DfDemoToggleBasic`,path:`toggle-basic`,tag:`df-demo-toggle-basic`};this.componentName=`Toggle`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-toggle-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,le,1,0,`ng-template`,null,0,JN),lS(2,ie,2,4,`df-portal-common-demo-compact`,1)(3,me,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[V,j,L,en],encapsulation:2})}};var A=class o{constructor(){this.model=it({connected:!0});this.signalForm=mt(this.model)}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-toggle-signal-forms`]],decls:6,vars:3,consts:[[`connectionToggle`,``],[1,`d-flex`,`flex-column`,`gap-2`],[3,`for`],[3,`formField`]],template:function(e,n){if(e&1&&($s(0,`div`,1)(1,`df-label`,2),wN(2,`Connection`),bd(),$s(3,`df-toggle`,3,0),p_(),wN(5),bd()()),e&2){let s=JS(4);ib(),Sv(`for`,s),ib(2),Sv(`formField`,n.signalForm.connected),h_(),ib(2),Od(` `,n.signalForm.connected().value()?`On`:`Off`,` `)}},dependencies:[M,I,rr],encapsulation:2})}};function re(o,r){o&1&&Nv(0,`df-demo-toggle-signal-forms`)}function de(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function ge(o,r){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var U=class o{constructor(){this.title=k$(`Form Integration`);this.layout=k$(`default`);this.files=[{name:`toggle-signal-forms.html`,code:`<div class="d-flex flex-column gap-2">
  <df-label [for]="connectionToggle">Connection</df-label>
  <df-toggle #connectionToggle [formField]="signalForm.connected">
    {{ signalForm.connected().value() ? 'On' : 'Off' }}
  </df-toggle>
</div>
`},{name:`toggle-signal-forms.ts`,code:`import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-toggle-signal-forms',
  templateUrl: './toggle-signal-forms.html',
  imports: [DfLabel, DfToggle, FormField]
})
export class DfDemoToggleSignalForms {
  private readonly model = signal({ connected: true });
  readonly signalForm = form(this.model);
}
`}];this.mainImport={name:`DfDemoToggleSignalForms`,path:`toggle-signal-forms`,tag:`df-demo-toggle-signal-forms`};this.componentName=`Toggle`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-toggle-signal-forms-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,re,1,0,`ng-template`,null,0,JN),lS(2,de,2,4,`df-portal-common-demo-compact`,1)(3,ge,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[A,j,L,en],encapsulation:2})}};var q=class o{constructor(){this.connected=new X$1(!0,{nonNullable:!0})}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-toggle-form-control`]],decls:6,vars:3,consts:[[`connectionToggle`,``],[1,`d-flex`,`flex-column`,`gap-2`],[3,`for`],[3,`formControl`]],template:function(e,n){if(e&1&&($s(0,`div`,1)(1,`df-label`,2),wN(2,`Connection`),bd(),$s(3,`df-toggle`,3,0),p_(),wN(5),bd()()),e&2){let s=JS(4);ib(),Sv(`for`,s),ib(2),Sv(`formControl`,n.connected),h_(),ib(2),Od(` `,n.connected.value?`On`:`Off`,` `)}},dependencies:[M,I,ar,Jn,Vn],encapsulation:2})}};function ce(o,r){o&1&&Nv(0,`df-demo-toggle-form-control`)}function pe(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function se(o,r){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var G=class o{constructor(){this.title=k$(`Form Integration (@angular/forms)`);this.layout=k$(`default`);this.files=[{name:`toggle-form-control.html`,code:`<div class="d-flex flex-column gap-2">
  <df-label [for]="connectionToggle">Connection</df-label>
  <df-toggle #connectionToggle [formControl]="connected">
    {{ connected.value ? 'On' : 'Off' }}
  </df-toggle>
</div>
`},{name:`toggle-form-control.ts`,code:`import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-toggle-form-control',
  templateUrl: './toggle-form-control.html',
  imports: [DfLabel, DfToggle, ReactiveFormsModule]
})
export class DfDemoToggleFormControl {
  readonly connected = new FormControl(true, { nonNullable: true });
}
`}];this.mainImport={name:`DfDemoToggleFormControl`,path:`toggle-form-control`,tag:`df-demo-toggle-form-control`};this.componentName=`Toggle`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-toggle-form-control-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,ce,1,0,`ng-template`,null,0,JN),lS(2,pe,2,4,`df-portal-common-demo-compact`,1)(3,se,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[q,j,L,en],encapsulation:2})}};var H=class o{constructor(){this.bare=it(!0);this.outside=it(!0);this.forId=it(!0)}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-toggle-labeling`]],decls:11,vars:6,consts:[[`myToggle`,``],[1,`mb-2`,3,`for`],[1,`mb-6`,3,`checkedChange`,`checked`],[`id`,`toggle-labeling-outside`,1,`mb-2`],[`aria-labelledby`,`toggle-labeling-outside`,1,`mb-6`,3,`checkedChange`,`checked`],[`aria-label`,`Connection`,3,`checkedChange`,`checked`]],template:function(e,n){if(e&1){let s=TS();$s(0,`df-label`,1),wN(1,`Connection`),bd(),$s(2,`df-toggle`,2,0),wE(`checkedChange`,function(c){return Sp(s),_N(n.forId,c)||(n.forId=c),Np(c)}),wN(4),bd(),$s(5,`df-label`,3),wN(6,`Connection`),bd(),$s(7,`df-toggle`,4),wE(`checkedChange`,function(c){return Sp(s),_N(n.outside,c)||(n.outside=c),Np(c)}),wN(8),bd(),Nv(9,`br`),$s(10,`df-toggle`,5),wE(`checkedChange`,function(c){return Sp(s),_N(n.bare,c)||(n.bare=c),Np(c)}),bd()}if(e&2){let s=JS(3);Sv(`for`,s),ib(2),TE(`checked`,n.forId),ib(2),EE(n.forId()?`Enabled`:`Disabled`),ib(3),TE(`checked`,n.outside),ib(),Od(` `,n.outside()?`Enabled`:`Disabled`,`
`),ib(2),TE(`checked`,n.bare)}},dependencies:[M,I],encapsulation:2})}};function fe(o,r){o&1&&Nv(0,`df-demo-toggle-labeling`)}function ye(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function ue(o,r){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var J=class o{constructor(){this.title=k$(`Labeling`);this.layout=k$(`default`);this.files=[{name:`toggle-labeling.html`,code:`<df-label class="mb-2" [for]="myToggle">Connection</df-label>
<df-toggle class="mb-6" #myToggle [(checked)]="forId">{{ forId() ? 'Enabled' : 'Disabled' }}</df-toggle>

<df-label class="mb-2" id="toggle-labeling-outside">Connection</df-label>
<df-toggle class="mb-6" [(checked)]="outside" aria-labelledby="toggle-labeling-outside">
  {{ outside() ? 'Enabled' : 'Disabled' }}
</df-toggle>
<br />
<df-toggle [(checked)]="bare" aria-label="Connection" />
`},{name:`toggle-labeling.ts`,code:`import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-toggle-labeling',
  templateUrl: './toggle-labeling.html',
  imports: [DfLabel, DfToggle]
})
export class DfDemoToggleLabeling {
  readonly bare = signal(true);
  readonly outside = signal(true);
  readonly forId = signal(true);
}
`}];this.mainImport={name:`DfDemoToggleLabeling`,path:`toggle-labeling`,tag:`df-demo-toggle-labeling`};this.componentName=`Toggle`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-toggle-labeling-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,fe,1,0,`ng-template`,null,0,JN),lS(2,ye,2,4,`df-portal-common-demo-compact`,1)(3,ue,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[H,j,L,en],encapsulation:2})}};var K=class o{constructor(){this.small=it(!0);this.large=it(!0)}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-toggle-labeling-size`]],decls:9,vars:5,consts:[[`smallToggle`,``],[1,`mb-2`,3,`for`],[`size`,`sm`,1,`mb-6`,3,`checkedChange`,`checked`],[`id`,`toggle-labeling-size-large`,`size`,`lg`,1,`mb-2`],[`size`,`lg`,`aria-labelledby`,`toggle-labeling-size-large`,3,`checkedChange`,`checked`]],template:function(e,n){if(e&1){let s=TS();$s(0,`df-label`,1),wN(1,`Connection`),bd(),$s(2,`df-toggle`,2,0),wE(`checkedChange`,function(c){return Sp(s),_N(n.small,c)||(n.small=c),Np(c)}),wN(4),bd(),$s(5,`df-label`,3),wN(6,`Connection`),bd(),$s(7,`df-toggle`,4),wE(`checkedChange`,function(c){return Sp(s),_N(n.large,c)||(n.large=c),Np(c)}),wN(8),bd()}if(e&2){let s=JS(3);Sv(`for`,s),ib(2),TE(`checked`,n.small),ib(2),EE(n.small()?`Enabled`:`Disabled`),ib(3),TE(`checked`,n.large),ib(),Od(` `,n.large()?`Enabled`:`Disabled`,`
`)}},dependencies:[M,I],encapsulation:2})}};function be(o,r){o&1&&Nv(0,`df-demo-toggle-labeling-size`)}function De(o,r){if(o&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),o&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function Ce(o,r){if(o&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),o&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var Q=class o{constructor(){this.title=k$(`Labeling size inheritance`);this.layout=k$(`default`);this.files=[{name:`toggle-labeling-size.html`,code:`<!-- [for] associates the label with the toggle, so size is set once on the toggle -->
<df-label class="mb-2" [for]="smallToggle">Connection</df-label>
<df-toggle class="mb-6" #smallToggle size="sm" [(checked)]="small">{{ small() ? 'Enabled' : 'Disabled' }}</df-toggle>

<!-- aria-labelledby does not associate anything, so size has to be repeated on the label -->
<df-label class="mb-2" id="toggle-labeling-size-large" size="lg">Connection</df-label>
<df-toggle size="lg" [(checked)]="large" aria-labelledby="toggle-labeling-size-large">
  {{ large() ? 'Enabled' : 'Disabled' }}
</df-toggle>
`},{name:`toggle-labeling-size.ts`,code:`import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-toggle-labeling-size',
  templateUrl: './toggle-labeling-size.html',
  imports: [DfLabel, DfToggle]
})
export class DfDemoToggleLabelingSize {
  readonly small = signal(true);
  readonly large = signal(true);
}
`}];this.mainImport={name:`DfDemoToggleLabelingSize`,path:`toggle-labeling-size`,tag:`df-demo-toggle-labeling-size`};this.componentName=`Toggle`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-toggle-labeling-size-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,be,1,0,`ng-template`,null,0,JN),lS(2,De,2,4,`df-portal-common-demo-compact`,1)(3,Ce,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[K,j,L,en],encapsulation:2})}};var X=class o{constructor(){this.f1=`Basic Usage`;this.f2=`Form Integration`;this.f3=`Labeling`;this.f4=`compact`;this.f5=`warning`;this.f6=`Reactive and template-driven forms are supported, but not recommended`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`md-route-components-toggle-developer`]],decls:99,vars:10,consts:[[3,`title`],[1,`mb-5`],[3,`layout`],[`href`,`https://angular.dev/essentials/signal-forms`,`target`,`_blank`],[3,`type`,`title`]],template:function(e,n){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use `),$s(3,`code`),wN(4,`<df-toggle>`),bd(),wN(5,` with two-way `),$s(6,`code`),wN(7,`[(checked)]`),bd(),wN(8,` binding for a simple signal-driven control. Any projected content
renders inline-end of the switch and is typically the on/off state text. Clicking it toggles the switch.`),bd(),Nv(9,`df-demo-toggle-basic-wrapped`,2)(10,`df-portal-common-title`,0),$s(11,`div`,1)(12,`code`),wN(13,`<df-toggle>`),bd(),wN(14,` implements the signal-forms `),$s(15,`code`),wN(16,`FormCheckboxControl`),bd(),wN(17,` contract. Bind a field with `),$s(18,`code`),wN(19,`[formField]`),bd(),wN(20,` and the
checked state, the disabled state and the touched state stay in sync with it. Please refer to `),$s(21,`a`,3),wN(22,`Angular documentation`),bd(),wN(23,` for more details.`),bd(),Nv(24,`df-demo-toggle-signal-forms-wrapped`,2),$s(25,`df-md-alert`,4)(26,`div`,1),wN(27,`The same `),$s(28,`code`),wN(29,`FormCheckboxControl`),bd(),wN(30,` contract also drives reactive and template-driven forms, so `),$s(31,`code`),wN(32,`<df-toggle>`),bd(),wN(33,` works with
`),$s(34,`code`),wN(35,`[formControl]`),bd(),wN(36,`, `),$s(37,`code`),wN(38,`formControlName`),bd(),wN(39,` and `),$s(40,`code`),wN(41,`[(ngModel)]`),bd(),wN(42,`. This exists for compatibility with applications that have not
moved to signal forms yet; prefer `),$s(43,`code`),wN(44,`[formField]`),bd(),wN(45,` for new code.`),bd()(),Nv(46,`df-demo-toggle-form-control-wrapped`,2)(47,`df-portal-common-title`,0),$s(48,`div`,1)(49,`code`),wN(50,`<df-toggle>`),bd(),wN(51,` does not own a label. There are two ways to label it:`),bd(),$s(52,`ul`),wN(53,`
`),$s(54,`li`)(55,`strong`)(56,`code`),wN(57,`<df-label [for]="…">`),bd()(),wN(58,` — pairs a standalone `),$s(59,`code`),wN(60,`<df-label>`),bd(),wN(61,` with the toggle's template reference.`),bd(),wN(62,`
`),$s(63,`li`)(64,`strong`)(65,`code`),wN(66,`aria-labelledby`),bd()(),wN(67,` — points the toggle to the `),$s(68,`code`),wN(69,`id`),bd(),wN(70,` of a `),$s(71,`code`),wN(72,`<df-label>`),bd(),wN(73,`.`),bd(),wN(74,`
`),bd(),wN(75,`
`),$s(76,`div`,1),wN(77,`In both cases, clicking the label will not toggle the switch. The projected content is treated as `),$s(78,`code`),wN(79,`aria-describedby`),bd(),wN(80,`,
providing additional context (e.g. the current state).`),bd(),$s(81,`div`,1),wN(82,`For edge cases where no visible label exists, use `),$s(83,`code`),wN(84,`aria-label`),bd(),wN(85,` directly on the toggle (see guidelines).`),bd(),Nv(86,`df-demo-toggle-labeling-wrapped`,2),$s(87,`div`,1),wN(88,`Prefer `),$s(89,`code`),wN(90,`<df-label [for]="…">`),bd(),wN(91,` with a template reference: it associates the label with the toggle instance, so the
label inherits the toggle `),$s(92,`code`),wN(93,`size`),bd(),wN(94,` and you only have to set it once. With `),$s(95,`code`),wN(96,`aria-labelledby`),bd(),wN(97,` there is no association, so
the label keeps its own size and you have to repeat it on both elements.`),bd(),Nv(98,`df-demo-toggle-labeling-size-wrapped`,2)),e&2&&(Sv(`title`,n.f1),ib(9),Sv(`layout`,n.f4),ib(),Sv(`title`,n.f2),ib(14),Sv(`layout`,n.f4),ib(),Sv(`type`,n.f5)(`title`,n.f6),ib(21),Sv(`layout`,n.f4),ib(),Sv(`title`,n.f3),ib(39),Sv(`layout`,n.f4),ib(12),Sv(`layout`,n.f4))},dependencies:[r,R,U,P,G,J,Q],encapsulation:2})}};export{X as default};