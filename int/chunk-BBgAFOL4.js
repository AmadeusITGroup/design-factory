import{n as j$1,t as L}from"./chunk-BODXFXG6.js";import{t as p}from"./chunk-X5l5LKaH.js";import{t as P}from"./chunk-BwJ247_I.js";import{t as r}from"./chunk-CQHrLq16.js";import{i as ee,n as Ze,r as de,t as Ye}from"./chunk-B06irzvg.js";import"./chunk-sIz7dQsg.js";import"./chunk-DNyeoRB4.js";import"./chunk-Bhxf_zFb.js";import"./chunk-CWXu9lN4.js";import{t as I}from"./chunk-D5GZqANB.js";import{A as M,Ai as en,Cs as lS,Fo as Zv,Fs as p_,Io as _N,K as rr,La as Od,N as g,Pa as Nv,Pi as ln,Ps as pS,Qi as EE,Ra as Ov,U as Zt,Ui as $s,Us as sM,Wo as bd,Zn as M$1,Zo as dS,dc as zN,ds as h_,ec as wE,ga as JS,gs as it,ha as JN,ho as WS,is as gS,j as S,k as F,ls as hS,ms as ib,pi as Lt,ro as TE,rs as fv,st as mt,tc as wN,to as Sv,vs as jN,xo as YN,ys as k$,z as Qt}from"./main-WIK64QJT.js";var j=class a{constructor(){this.cities=[{value:`paris`,label:`Paris`},{value:`nice`,label:`Nice`},{value:`cannes`,label:`Cannes`,disabled:!0}];this.city=it(null);this.selectedCities=it([])}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-basic`]],decls:9,vars:4,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`420px`],[`placeholder`,`Select a city`,`clearable`,``,3,`valueChange`,`options`,`value`],[`placeholder`,`Select cities`,`clearable`,``,3,`valueChange`,`options`,`value`]],template:function(i,o){i&1&&($s(0,`div`,0)(1,`df-form-field`)(2,`df-label`),wN(3,`City`),bd(),$s(4,`df-select`,1),wE(`valueChange`,function(c){return _N(o.city,c)||(o.city=c),c}),bd()(),$s(5,`df-form-field`)(6,`df-label`),wN(7,`Cities`),bd(),$s(8,`df-multi-select`,2),wE(`valueChange`,function(c){return _N(o.selectedCities,c)||(o.selectedCities=c),c}),bd()()()),i&2&&(ib(4),Sv(`options`,o.cities),TE(`value`,o.city),ib(4),Sv(`options`,o.cities),TE(`value`,o.selectedCities))},dependencies:[g,M,Ye,Ze],encapsulation:2})}};function he(a,m){a&1&&Nv(0,`df-demo-select-basic`)}function Ce(a,m){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Ee(a,m){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var W=class a{constructor(){this.title=k$(`Basic usage`);this.layout=k$(`default`);this.files=[{name:`select-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfMultiSelect, DfSelect, type DfSelectEntry } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-basic',
  imports: [DfFormField, DfLabel, DfSelect, DfMultiSelect],
  template: \`
    <div class="d-flex flex-column gap-5" style="max-width: 420px">
      <df-form-field>
        <df-label>City</df-label>
        <df-select [options]="cities" [(value)]="city" placeholder="Select a city" clearable />
      </df-form-field>
      <df-form-field>
        <df-label>Cities</df-label>
        <df-multi-select [options]="cities" [(value)]="selectedCities" placeholder="Select cities" clearable />
      </df-form-field>
    </div>
  \`
})
export class DfDemoSelectBasic {
  readonly cities: readonly DfSelectEntry<string>[] = [
    { value: 'paris', label: 'Paris' },
    { value: 'nice', label: 'Nice' },
    { value: 'cannes', label: 'Cannes', disabled: true }
  ];
  readonly city = signal<string | null>(null);
  readonly selectedCities = signal<string[]>([]);
}
`}];this.mainImport={name:`DfDemoSelectBasic`,path:`select-basic`,tag:`df-demo-select-basic`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,he,1,0,`ng-template`,null,0,JN),lS(2,Ce,2,4,`df-portal-common-demo-compact`,1)(3,Ee,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[j,j$1,L,en],encapsulation:2})}};var q=class a{constructor(){this.cities=[{value:`paris`,label:`Paris`},{value:`nice`,label:`Nice`},{value:`cannes`,label:`Cannes`}];this.city=it(`nice`)}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-selection`]],decls:15,vars:5,consts:[[2,`max-width`,`420px`],[`placeholder`,`Select a city`,`clearable`,``,3,`valueChange`,`options`,`value`],[1,`mt-5`],[1,`d-flex`,`flex-wrap`,`gap-5`],[`dfButton`,``,`type`,`button`,`appearance`,`outline`,3,`click`]],template:function(i,o){i&1&&($s(0,`df-form-field`,0)(1,`df-label`),wN(2,`City`),bd(),$s(3,`df-select`,1),wE(`valueChange`,function(c){return _N(o.city,c)||(o.city=c),c}),bd()(),$s(4,`p`,2),wN(5,` Value: `),$s(6,`code`),wN(7),zN(8,`json`),bd(),wN(9,`. `),bd(),$s(10,`div`,3)(11,`button`,4),Zv(`click`,function(){return o.city.set(`paris`)}),wN(12,`Select Paris`),bd(),$s(13,`button`,4),Zv(`click`,function(){return o.city.set(null)}),wN(14,`Reset selection`),bd()()),i&2&&(ib(3),Sv(`options`,o.cities),TE(`value`,o.city),ib(4),EE(YN(8,3,o.city())))},dependencies:[M$1,g,M,Ye,ln],encapsulation:2})}};function _e(a,m){a&1&&Nv(0,`df-demo-select-selection`)}function Te(a,m){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function we(a,m){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var z=class a{constructor(){this.title=k$(`Selection and clearing`);this.layout=k$(`default`);this.files=[{name:`select-selection.ts`,code:`import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfSelect } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-selection',
  imports: [JsonPipe, DfButton, DfFormField, DfLabel, DfSelect],
  template: \`
    <df-form-field style="max-width: 420px">
      <df-label>City</df-label>
      <df-select [options]="cities" [(value)]="city" placeholder="Select a city" clearable />
    </df-form-field>
    <p class="mt-5">
      Value: <code>{{ city() | json }}</code>.
    </p>
    <div class="d-flex flex-wrap gap-5">
      <button dfButton type="button" appearance="outline" (click)="city.set('paris')">Select Paris</button>
      <button dfButton type="button" appearance="outline" (click)="city.set(null)">Reset selection</button>
    </div>
  \`
})
export class DfDemoSelectSelection {
  readonly cities = [
    { value: 'paris', label: 'Paris' },
    { value: 'nice', label: 'Nice' },
    { value: 'cannes', label: 'Cannes' }
  ];
  readonly city = signal<string | null>('nice');
}
`}];this.mainImport={name:`DfDemoSelectSelection`,path:`select-selection`,tag:`df-demo-select-selection`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-selection-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,_e,1,0,`ng-template`,null,0,JN),lS(2,Te,2,4,`df-portal-common-demo-compact`,1)(3,we,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[q,j$1,L,en],encapsulation:2})}};var V=class a{constructor(){this.cities=[{value:`paris`,label:`Paris`},{value:`nice`,label:`Nice`},{value:`cannes`,label:`Cannes`}];this.model=it({departure:null,destinations:[]});this.tripForm=mt(this.model,m=>{Qt(m.departure),Qt(m.destinations),Zt(m.destinations,1)})}validate(){this.tripForm.departure().markAsTouched(),this.tripForm.destinations().markAsTouched()}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-validation`]],decls:17,vars:4,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`420px`],[`placeholder`,`Select a city`,`clearable`,``,3,`options`,`formField`],[`on`,`required`],[`placeholder`,`Select cities`,`clearable`,``,3,`options`,`formField`],[`on`,`minLength`],[`dfButton`,``,`type`,`button`,`appearance`,`outline`,1,`mt-5`,3,`click`]],template:function(i,o){i&1&&($s(0,`div`,0)(1,`df-form-field`)(2,`df-label`),wN(3,`Departure city`),bd(),$s(4,`df-select`,1),p_(),bd(),$s(5,`df-error`,2),wN(6,`Choose a departure city.`),bd()(),$s(7,`df-form-field`)(8,`df-label`),wN(9,`Destinations`),bd(),$s(10,`df-multi-select`,3),p_(),bd(),$s(11,`df-hint`),wN(12,`Choose at least one destination.`),bd(),$s(13,`df-error`,4),wN(14,`Choose at least one destination.`),bd()()(),$s(15,`button`,5),Zv(`click`,function(){return o.validate()}),wN(16,`Validate`),bd()),i&2&&(ib(4),Sv(`options`,o.cities)(`formField`,o.tripForm.departure),h_(),ib(6),Sv(`options`,o.cities)(`formField`,o.tripForm.destinations),h_())},dependencies:[rr,M$1,g,M,S,F,Ye,Ze],encapsulation:2})}};function Ne(a,m){a&1&&Nv(0,`df-demo-select-validation`)}function Fe(a,m){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Ie(a,m){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var U=class a{constructor(){this.title=k$(`Forms and validation`);this.layout=k$(`default`);this.files=[{name:`select-validation.ts`,code:`import { Component, signal } from '@angular/core';
import { form, FormField, minLength, required } from '@angular/forms/signals';
import { DfButton } from '@design-factory/angular/button';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfMultiSelect, DfSelect } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-validation',
  imports: [FormField, DfButton, DfFormField, DfLabel, DfHint, DfError, DfSelect, DfMultiSelect],
  template: \`
    <div class="d-flex flex-column gap-5" style="max-width: 420px">
      <df-form-field>
        <df-label>Departure city</df-label>
        <df-select [options]="cities" [formField]="tripForm.departure" placeholder="Select a city" clearable />
        <df-error on="required">Choose a departure city.</df-error>
      </df-form-field>
      <df-form-field>
        <df-label>Destinations</df-label>
        <df-multi-select [options]="cities" [formField]="tripForm.destinations" placeholder="Select cities" clearable />
        <df-hint>Choose at least one destination.</df-hint>
        <df-error on="minLength">Choose at least one destination.</df-error>
      </df-form-field>
    </div>
    <button dfButton type="button" appearance="outline" class="mt-5" (click)="validate()">Validate</button>
  \`
})
export class DfDemoSelectValidation {
  readonly cities = [
    { value: 'paris', label: 'Paris' },
    { value: 'nice', label: 'Nice' },
    { value: 'cannes', label: 'Cannes' }
  ];
  readonly model = signal<{ departure: string | null; destinations: string[] }>({
    departure: null,
    destinations: []
  });
  readonly tripForm = form(this.model, (path) => {
    required(path.departure);
    required(path.destinations);
    minLength(path.destinations, 1);
  });

  validate(): void {
    this.tripForm.departure().markAsTouched();
    this.tripForm.destinations().markAsTouched();
  }
}
`}];this.mainImport={name:`DfDemoSelectValidation`,path:`select-validation`,tag:`df-demo-select-validation`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-validation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,Ne,1,0,`ng-template`,null,0,JN),lS(2,Fe,2,4,`df-portal-common-demo-compact`,1)(3,Ie,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[V,j$1,L,en],encapsulation:2})}};var Se=()=>[`paris`,`nice`];function Me(a,m){if(a&1&&($s(0,`df-form-field`,1)(1,`df-label`),wN(2),bd(),Nv(3,`df-select`,6),bd()),a&2){let i=m.$implicit,o=WS();Sv(`size`,i),ib(2),Od(`City (`,i,`)`),ib(),Sv(`options`,o.cities)}}var J=class a{constructor(){this.sizes=[`sm`,`md`,`lg`];this.cities=[{value:`paris`,label:`Paris`},{value:`nice`,label:`Nice`}]}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-states`]],decls:19,vars:8,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`420px`],[3,`size`],[`value`,`paris`,`readonly`,``,`clearable`,``,3,`options`],[`value`,`paris`,`disabled`,``,`clearable`,``,3,`options`],[`readonly`,``,`clearable`,``,3,`options`,`value`],[`disabled`,``,`clearable`,``,3,`options`,`value`],[`value`,`paris`,`clearable`,``,3,`options`]],template:function(i,o){i&1&&($s(0,`div`,0),hS(1,Me,4,3,`df-form-field`,1,pS),$s(3,`df-form-field`)(4,`df-label`),wN(5,`Readonly city`),bd(),Nv(6,`df-select`,2),bd(),$s(7,`df-form-field`)(8,`df-label`),wN(9,`Disabled city`),bd(),Nv(10,`df-select`,3),bd(),$s(11,`df-form-field`)(12,`df-label`),wN(13,`Readonly destinations`),bd(),Nv(14,`df-multi-select`,4),bd(),$s(15,`df-form-field`)(16,`df-label`),wN(17,`Disabled destinations`),bd(),Nv(18,`df-multi-select`,5),bd()()),i&2&&(ib(),gS(o.sizes),ib(5),Sv(`options`,o.cities),ib(4),Sv(`options`,o.cities),ib(4),Sv(`options`,o.cities)(`value`,jN(6,Se)),ib(4),Sv(`options`,o.cities)(`value`,jN(7,Se)))},dependencies:[g,M,Ye,Ze],encapsulation:2})}};function Le(a,m){a&1&&Nv(0,`df-demo-select-states`)}function ke(a,m){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Pe(a,m){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var H=class a{constructor(){this.title=k$(`States and sizes`);this.layout=k$(`default`);this.files=[{name:`select-states.ts`,code:`import { Component } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfMultiSelect, DfSelect } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-states',
  imports: [DfFormField, DfLabel, DfSelect, DfMultiSelect],
  template: \`
    <div class="d-flex flex-column gap-5" style="max-width: 420px">
      @for (size of sizes; track size) {
        <df-form-field [size]="size">
          <df-label>City ({{ size }})</df-label>
          <df-select [options]="cities" value="paris" clearable />
        </df-form-field>
      }
      <df-form-field>
        <df-label>Readonly city</df-label>
        <df-select [options]="cities" value="paris" readonly clearable />
      </df-form-field>
      <df-form-field>
        <df-label>Disabled city</df-label>
        <df-select [options]="cities" value="paris" disabled clearable />
      </df-form-field>
      <df-form-field>
        <df-label>Readonly destinations</df-label>
        <df-multi-select [options]="cities" [value]="['paris', 'nice']" readonly clearable />
      </df-form-field>
      <df-form-field>
        <df-label>Disabled destinations</df-label>
        <df-multi-select [options]="cities" [value]="['paris', 'nice']" disabled clearable />
      </df-form-field>
    </div>
  \`
})
export class DfDemoSelectStates {
  readonly sizes = ['sm', 'md', 'lg'] as const;
  readonly cities = [
    { value: 'paris', label: 'Paris' },
    { value: 'nice', label: 'Nice' }
  ];
}
`}];this.mainImport={name:`DfDemoSelectStates`,path:`select-states`,tag:`df-demo-select-states`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-states-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,Le,1,0,`ng-template`,null,0,JN),lS(2,ke,2,4,`df-portal-common-demo-compact`,1)(3,Pe,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[J,j$1,L,en],encapsulation:2})}};var K=class a{constructor(){this.cities=[{value:`paris`,label:`Paris`},{value:`nice`,label:`Nice`},{value:`cannes`,label:`Cannes`},{value:`aix`,label:`Aix-en-Provence`},{value:`saint-remy`,label:`Saint-Remy-de-Provence`},{value:`saint-jean`,label:`Saint-Jean-de-Saint-Maurice-sur-Loire`}];this.selectedCities=it([`paris`,`nice`,`cannes`,`aix`,`saint-remy`,`saint-jean`])}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-multiple`]],decls:9,vars:5,consts:[[2,`max-width`,`420px`],[`placeholder`,`Select cities`,`clearable`,``,3,`valueChange`,`options`,`value`],[1,`mt-5`]],template:function(i,o){i&1&&($s(0,`df-form-field`,0)(1,`df-label`),wN(2,`Destinations`),bd(),$s(3,`df-multi-select`,1),wE(`valueChange`,function(c){return _N(o.selectedCities,c)||(o.selectedCities=c),c}),bd()(),$s(4,`p`,2),wN(5,` Values: `),$s(6,`code`),wN(7),zN(8,`json`),bd()()),i&2&&(ib(3),Sv(`options`,o.cities),TE(`value`,o.selectedCities),ib(4),EE(YN(8,3,o.selectedCities())))},dependencies:[g,M,Ze,ln],encapsulation:2})}};function Oe(a,m){a&1&&Nv(0,`df-demo-select-multiple`)}function Be(a,m){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Ae(a,m){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var Q=class a{constructor(){this.title=k$(`Tags and overflow`);this.layout=k$(`default`);this.files=[{name:`select-multiple.ts`,code:`import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfMultiSelect } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-multiple',
  imports: [JsonPipe, DfFormField, DfLabel, DfMultiSelect],
  template: \`
    <df-form-field style="max-width: 420px">
      <df-label>Destinations</df-label>
      <df-multi-select [options]="cities" [(value)]="selectedCities" placeholder="Select cities" clearable />
    </df-form-field>
    <p class="mt-5">
      Values: <code>{{ selectedCities() | json }}</code>
    </p>
  \`
})
export class DfDemoSelectMultiple {
  readonly cities = [
    { value: 'paris', label: 'Paris' },
    { value: 'nice', label: 'Nice' },
    { value: 'cannes', label: 'Cannes' },
    { value: 'aix', label: 'Aix-en-Provence' },
    { value: 'saint-remy', label: 'Saint-Remy-de-Provence' },
    { value: 'saint-jean', label: 'Saint-Jean-de-Saint-Maurice-sur-Loire' }
  ];
  readonly selectedCities = signal<string[]>(['paris', 'nice', 'cannes', 'aix', 'saint-remy', 'saint-jean']);
}
`}];this.mainImport={name:`DfDemoSelectMultiple`,path:`select-multiple`,tag:`df-demo-select-multiple`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-multiple-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,Oe,1,0,`ng-template`,null,0,JN),lS(2,Be,2,4,`df-portal-common-demo-compact`,1)(3,Ae,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[K,j$1,L,en],encapsulation:2})}};var X=class a{constructor(){this.city=it(null)}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-declarations`]],decls:14,vars:1,consts:[[2,`max-width`,`420px`],[`placeholder`,`Select a city`,`clearable`,``,3,`valueChange`,`value`],[`label`,`Île-de-France`],[`value`,`paris`],[`value`,`versailles`],[`label`,`Riviera`],[`value`,`nice`],[`value`,`cannes`,`disabled`,``]],template:function(i,o){i&1&&($s(0,`df-form-field`,0)(1,`df-label`),wN(2,`City`),bd(),$s(3,`df-select`,1),wE(`valueChange`,function(c){return _N(o.city,c)||(o.city=c),c}),$s(4,`df-option-group`,2)(5,`df-option`,3),wN(6,`Paris`),bd(),$s(7,`df-option`,4),wN(8,`Versailles`),bd()(),$s(9,`df-option-group`,5)(10,`df-option`,6),wN(11,`Nice`),bd(),$s(12,`df-option`,7),wN(13,`Cannes`),bd()()()()),i&2&&(ib(3),TE(`value`,o.city))},dependencies:[g,M,Ye,de,ee],encapsulation:2})}};function Re(a,m){a&1&&Nv(0,`df-demo-select-declarations`)}function Ge(a,m){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function je(a,m){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var Y=class a{constructor(){this.title=k$(`Declared options`);this.layout=k$(`default`);this.files=[{name:`select-declarations.ts`,code:`import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfOption, DfOptionGroup, DfSelect } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-declarations',
  imports: [DfFormField, DfLabel, DfSelect, DfOption, DfOptionGroup],
  template: \`
    <df-form-field style="max-width: 420px">
      <df-label>City</df-label>
      <df-select [(value)]="city" placeholder="Select a city" clearable>
        <df-option-group label="\xCEle-de-France">
          <df-option value="paris">Paris</df-option>
          <df-option value="versailles">Versailles</df-option>
        </df-option-group>
        <df-option-group label="Riviera">
          <df-option value="nice">Nice</df-option>
          <df-option value="cannes" disabled>Cannes</df-option>
        </df-option-group>
      </df-select>
    </df-form-field>
  \`
})
export class DfDemoSelectDeclarations {
  readonly city = signal<string | null>(null);
}
`}];this.mainImport={name:`DfDemoSelectDeclarations`,path:`select-declarations`,tag:`df-demo-select-declarations`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-declarations-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,Re,1,0,`ng-template`,null,0,JN),lS(2,Ge,2,4,`df-portal-common-demo-compact`,1)(3,je,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[X,j$1,L,en],encapsulation:2})}};var Z=class a{constructor(){this.cities=[{label:`Île-de-France`,options:[{value:`paris`,label:`Paris`},{value:`versailles`,label:`Versailles`}]},{label:`Riviera`,options:[{value:`nice`,label:`Nice`},{value:`cannes`,label:`Cannes`,disabled:!0},{value:`antibes`,label:`Antibes`}]},{label:`Unavailable`,disabled:!0,options:[{value:`lyon`,label:`Lyon`}]}];this.selectedCities=it([`nice`]);this.selectableGroups=it(!0)}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-groups`]],decls:12,vars:7,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`420px`],[`placeholder`,`Select cities`,`clearable`,``,3,`valueChange`,`options`,`value`,`selectableGroups`],[`aria-label`,`Enable group selection`,3,`checkedChange`,`checked`],[1,`mt-5`]],template:function(i,o){i&1&&($s(0,`div`,0)(1,`df-form-field`)(2,`df-label`),wN(3,`Destinations`),bd(),$s(4,`df-multi-select`,1),wE(`valueChange`,function(c){return _N(o.selectedCities,c)||(o.selectedCities=c),c}),bd()(),$s(5,`df-toggle`,2),wE(`checkedChange`,function(c){return _N(o.selectableGroups,c)||(o.selectableGroups=c),c}),wN(6,`Enable group selection`),bd()(),$s(7,`p`,3),wN(8,` Selected destinations: `),$s(9,`code`),wN(10),zN(11,`json`),bd()()),i&2&&(ib(4),Sv(`options`,o.cities),TE(`value`,o.selectedCities),Sv(`selectableGroups`,o.selectableGroups()),ib(),TE(`checked`,o.selectableGroups),ib(5),EE(YN(11,5,o.selectedCities())))},dependencies:[g,M,Ze,I,ln],encapsulation:2})}};function We(a,m){a&1&&Nv(0,`df-demo-select-groups`)}function qe(a,m){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function ze(a,m){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var $=class a{constructor(){this.title=k$(`Selectable groups`);this.layout=k$(`default`);this.files=[{name:`select-groups.ts`,code:`import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfMultiSelect, type DfSelectEntry } from '@design-factory/angular/select';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-select-groups',
  imports: [JsonPipe, DfFormField, DfLabel, DfMultiSelect, DfToggle],
  template: \`
    <div class="d-flex flex-column gap-5" style="max-width: 420px">
      <df-form-field>
        <df-label>Destinations</df-label>
        <df-multi-select
          [options]="cities"
          [(value)]="selectedCities"
          [selectableGroups]="selectableGroups()"
          placeholder="Select cities"
          clearable
        />
      </df-form-field>
      <df-toggle [(checked)]="selectableGroups" aria-label="Enable group selection">Enable group selection</df-toggle>
    </div>
    <p class="mt-5">
      Selected destinations: <code>{{ selectedCities() | json }}</code>
    </p>
  \`
})
export class DfDemoSelectGroups {
  readonly cities: readonly DfSelectEntry<string>[] = [
    {
      label: '\xCEle-de-France',
      options: [
        { value: 'paris', label: 'Paris' },
        { value: 'versailles', label: 'Versailles' }
      ]
    },
    {
      label: 'Riviera',
      options: [
        { value: 'nice', label: 'Nice' },
        { value: 'cannes', label: 'Cannes', disabled: true },
        { value: 'antibes', label: 'Antibes' }
      ]
    },
    {
      label: 'Unavailable',
      disabled: true,
      options: [{ value: 'lyon', label: 'Lyon' }]
    }
  ];
  readonly selectedCities = signal<string[]>(['nice']);
  readonly selectableGroups = signal(true);
}
`}];this.mainImport={name:`DfDemoSelectGroups`,path:`select-groups`,tag:`df-demo-select-groups`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-groups-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,We,1,0,`ng-template`,null,0,JN),lS(2,qe,2,4,`df-portal-common-demo-compact`,1)(3,ze,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[Z,j$1,L,en],encapsulation:2})}};var oe=class a{constructor(){this.f1=`Basic usage`;this.f2=`<df-form-field>
  <df-label>Quantity</df-label>
  <df-select [options]="[1, 2, 3]" [(value)]="quantity" placeholder="Select a quantity" />
</df-form-field>`;this.f3=`angular-html`;this.f4=`<df-form-field>
  <df-label>City</df-label>
  <df-select [(value)]="city" placeholder="Select a city">
    <df-option value="paris">Paris</df-option>
    <df-option value="nice">Nice</df-option>
  </df-select>
</df-form-field>`;this.f5=`Selection and clearing`;this.f6=`Forms and validation`;this.f7=`<df-select [options]="cities" [formField]="cityForm.city" aria-label="City" />
<df-select [options]="cities" [formControl]="cityControl" aria-label="City" />
<df-select [options]="cities" [(ngModel)]="city" name="city" aria-label="City" />`;this.f8=`import { signal } from '@angular/core';
import { FormField, form, minLength, required } from '@angular/forms/signals';

readonly selectedCities = signal<string[]>([]);
readonly citiesForm = form(this.selectedCities, (path) => {
  required(path);
  minLength(path, 1);
});`;this.f9=`angular-ts`;this.f10=`States, sizing and accessible names`;this.f11=`Multiple selection`;this.f12=`Grouped options`;this.f13=`Keyboard interaction`;this.f14=`Localized labels`;this.f15=`import { provideDfSelectConfig } from '@design-factory/angular/select';

// Component or application providers:
providers: [
  provideDfSelectConfig({
    ariaClearButtonLabel: 'Reset selection',
    seeLessLabel: 'Show fewer',
    overflowLabel: (count) => \`+\${count}. Show every selected city\`
  })
];`;this.f16=`compact`;this.f17=`warning`;this.f18=`Required fields can still be cleared`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-select-developer`]],decls:415,vars:27,consts:[[3,`title`],[1,`mb-5`],[`routerLink`,`/components/autocomplete`],[1,`mt-8`,`mb-6`],[3,`code`,`language`],[3,`layout`],[3,`type`,`title`],[`routerLink`,`/components/form-field/developer`],[`tabindex`,`0`,1,`table-responsive`],[1,`table`,2,`min-width`,`800px`]],template:function(i,o){i&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`A select component lets users choose from a predefined set of options. Use `),$s(3,`code`),wN(4,`DfSelect`),bd(),wN(5,` for one value (`),$s(6,`code`),wN(7,`T | null`),bd(),wN(8,`) and
`),$s(9,`code`),wN(10,`DfMultiSelect`),bd(),wN(11,` for multiple values (`),$s(12,`code`),wN(13,`T[]`),bd(),wN(14,`). For searchable choices, use `),$s(15,`a`,2),wN(16,`Autocomplete`),bd(),wN(17,`
instead.`),bd(),$s(18,`div`,1),wN(19,`Import the controls from `),$s(20,`code`),wN(21,`@design-factory/angular/select`),bd(),wN(22,` and `),$s(23,`code`),wN(24,`DfFormField`),bd(),wN(25,` and `),$s(26,`code`),wN(27,`DfLabel`),bd(),wN(28,` from
`),$s(29,`code`),wN(30,`@design-factory/angular/form-field`),bd(),wN(31,` to provide a visible label. Both controls accept options in the same ways:
bind an array to `),$s(32,`code`),wN(33,`[options]`),bd(),wN(34,` or declare `),$s(35,`code`),wN(36,`df-option`),bd(),wN(37,` elements in the template. Do not combine the two sources,
even with an empty array.`),bd(),$s(38,`h3`,3),wN(39,`Primitive array`),bd(),$s(40,`div`,1),wN(41,`Use an array of primitives when the values can also serve as labels. Each label is `),$s(42,`code`),wN(43,`String(value)`),bd(),wN(44,`, but the
selection retains the original value and type. For example, with `),$s(45,`code`),wN(46,`quantity = signal<number | null>(null)`),bd(),wN(47,`:`),bd(),Nv(48,`df-portal-common-code`,4),$s(49,`h3`,3),wN(50,`Options with a label and value`),bd(),$s(51,`div`,1),wN(52,`Use `),$s(53,`code`),wN(54,`{ label, value }`),bd(),wN(55,` objects when the display text differs from the value your application stores. Values must be
unique and cannot be `),$s(56,`code`),wN(57,`null`),bd(),wN(58,` or `),$s(59,`code`),wN(60,`undefined`),bd(),wN(61,`. In this example, the user sees `),$s(62,`strong`),wN(63,`Paris`),bd(),wN(64,`, but the model stores `),$s(65,`code`),wN(66,`'paris'`),bd(),wN(67,`.
The same options array works for single and multiple select.`),bd(),Nv(68,`df-demo-select-basic-wrapped`,5),$s(69,`h3`,3),wN(70,`Options declared in the template`),bd(),$s(71,`div`,1),wN(72,`Import `),$s(73,`code`),wN(74,`DfOption`),bd(),wN(75,` from `),$s(76,`code`),wN(77,`@design-factory/angular/select`),bd(),wN(78,` for options written directly in the template.
The option's text becomes its label unless you supply a `),$s(79,`code`),wN(80,`label`),bd(),wN(81,`. Use `),$s(82,`code`),wN(83,`[value]`),bd(),wN(84,` for non-string values.
This example binds to `),$s(85,`code`),wN(86,`city = signal<string | null>(null)`),bd(),wN(87,`:`),bd(),Nv(88,`df-portal-common-code`,4)(89,`df-portal-common-title`,0),$s(90,`div`,1),wN(91,`Use `),$s(92,`code`),wN(93,`[(value)]`),bd(),wN(94,` to read or control selection. For programmatic changes, update the bound signal.
The model contains application values, not option descriptors.`),bd(),$s(95,`div`,1),wN(96,`Single select commits a choice and closes the popup. Multiple select toggles each choice immediately and keeps the
popup open; dismissing it does not revert those changes.`),bd(),$s(97,`div`,1),wN(98,`Add `),$s(99,`code`),wN(100,`clearable`),bd(),wN(101,` to show a clear button when the model is non-empty and the control is editable.
Clearing resets single select to `),$s(102,`code`),wN(103,`null`),bd(),wN(104,` and multiple select to `),$s(105,`code`),wN(106,`[]`),bd(),wN(107,`, including disabled or unmatched selections.`),bd(),$s(108,`df-md-alert`,6)(109,`div`,1)(110,`code`),wN(111,`required`),bd(),wN(112,` supplies required metadata; it neither prevents clearing nor adds a validator. Let the attached form validate
the empty value.`),bd()(),$s(113,`div`,1),wN(114,`Use `),$s(115,`code`),wN(116,`(valueChange)`),bd(),wN(117,` when a user selection or clear action needs additional handling. External model writes are not
echoed through this output. `),$s(118,`code`),wN(119,`(open)`),bd(),wN(120,` and `),$s(121,`code`),wN(122,`(close)`),bd(),wN(123,` report popup transitions, while `),$s(124,`code`),wN(125,`(touch)`),bd(),wN(126,` reports focus leaving the
whole control, not movement between its combobox, tags, clear button and popup.`),bd(),Nv(127,`df-demo-select-selection-wrapped`,5),$s(128,`div`,1),wN(129,`Changing the available options does not change the model. Single select shows the placeholder when its value has no
matching option; multiple select shows only matching values as tags.`),bd(),Nv(130,`df-portal-common-title`,0),$s(131,`div`,1),wN(132,`Both controls support Signal Forms, Reactive Forms and Remplate-driven Forms. Use one binding style per instance:`),bd(),Nv(133,`df-portal-common-code`,4),$s(134,`div`,1),wN(135,`Import `),$s(136,`code`),wN(137,`FormField`),bd(),wN(138,` from `),$s(139,`code`),wN(140,`@angular/forms/signals`),bd(),wN(141,`, `),$s(142,`code`),wN(143,`ReactiveFormsModule`),bd(),wN(144,` or `),$s(145,`code`),wN(146,`FormsModule`),bd(),wN(147,` for the chosen integration.
Use `),$s(148,`code`),wN(149,`T | null`),bd(),wN(150,` form values for single select and `),$s(151,`code`),wN(152,`T[]`),bd(),wN(153,` for multiple select. When a form is attached, let it own
the disabled state rather than supplying a separate `),$s(154,`code`),wN(155,`[disabled]`),bd(),wN(156,` binding.`),bd(),$s(157,`div`,1),wN(158,`For Signal Forms, `),$s(159,`code`),wN(160,`required`),bd(),wN(161,` alone does not reject an empty array. Combine required metadata with `),$s(162,`code`),wN(163,`minLength(path, 1)`),bd(),wN(164,`
when at least one selection is mandatory:`),bd(),Nv(165,`df-portal-common-code`,4),$s(166,`div`,1),wN(167,`The demo validates a required single value and a non-empty array. Activate `),$s(168,`strong`),wN(169,`Validate`),bd(),wN(170,` to reveal errors, then select
or clear values to see validation update.`),bd(),Nv(171,`df-demo-select-validation-wrapped`,5),$s(172,`div`,1),wN(173,`Compose labels, hints and validation messages with `),$s(174,`code`),wN(175,`df-form-field`),bd(),wN(176,`; see the
`),$s(177,`a`,7),wN(178,`Form field developer documentation`),bd(),wN(179,` for error and hint examples.
By default, invalid styling appears after the control is touched. Use `),$s(180,`code`),wN(181,`alwaysShowInvalid`),bd(),wN(182,` to expose an attached form's
invalid state before that.`),bd(),Nv(183,`df-portal-common-title`,0),$s(184,`div`,1)(185,`code`),wN(186,`disabled`),bd(),wN(187,` prevents user changes and removes the control's tab stops. `),$s(188,`code`),wN(189,`readonly`),bd(),wN(190,` prevents opening, clearing and
selection changes while keeping the combobox focusable. Both states still accept programmatic model writes.`),bd(),$s(191,`div`,1),wN(192,`An individually disabled option cannot be selected, deselected or removed as a tag by the user, but an existing model
selection remains visible. The control's clear action can still remove it.`),bd(),$s(193,`div`,1),wN(194,`Set `),$s(195,`code`),wN(196,`size`),bd(),wN(197,` to `),$s(198,`code`),wN(199,`sm`),bd(),wN(200,`, `),$s(201,`code`),wN(202,`md`),bd(),wN(203,` or `),$s(204,`code`),wN(205,`lg`),bd(),wN(206,`. When omitted, the control inherits the size of its input group or form field and otherwise defaults to `),$s(207,`code`),wN(208,`md`),bd(),wN(209,`.`),bd(),$s(210,`div`,1),wN(211,`Give each control a visible `),$s(212,`code`),wN(213,`df-label`),bd(),wN(214,`, or provide `),$s(215,`code`),wN(216,`aria-label`),bd(),wN(217,` or `),$s(218,`code`),wN(219,`aria-labelledby`),bd(),wN(220,`. Explicit `),$s(221,`code`),wN(222,`aria-labelledby`),bd(),wN(223,` takes
precedence over `),$s(224,`code`),wN(225,`aria-label`),bd(),wN(226,`, which takes precedence over the associated DF label. A placeholder is not a label.`),bd(),$s(227,`div`,1),wN(228,`The `),$s(229,`code`),wN(230,`id`),bd(),wN(231,` input belongs to the internal combobox, not the component host. `),$s(232,`code`),wN(233,`aria-describedby`),bd(),wN(234,` is combined with visible DF
hints and errors; multiple select also adds a description of its selected values.
Use a template reference and `),$s(235,`code`),wN(236,`focus()`),bd(),wN(237,` when the application needs to focus the combobox.`),bd(),Nv(238,`df-demo-select-states-wrapped`,5)(239,`df-portal-common-title`,0),$s(240,`div`,1),wN(241,`Selected values appear as removable tags in model order. By default, the control fits a leading sequence of tags on
one line and shows `),$s(242,`strong`),wN(243,`+N`),bd(),wN(244,` for hidden selections. Activating `),$s(245,`strong`),wN(246,`+N`),bd(),wN(247,` expands all tags over multiple lines; `),$s(248,`strong`),wN(249,`See less`),bd(),wN(250,` collapses
them again. Expansion does not open the popup or change selection.`),bd(),$s(251,`div`,1),wN(252,`The fit updates when tags or control width change. If every tag fits after removal or resizing, the control collapses
automatically. Clearing also restores the collapsed view.`),bd(),$s(253,`div`,1),wN(254,`Tag labels stay on one line, are capped at `),$s(255,`code`),wN(256,`30ch`),bd(),wN(257,` and use ellipsis when needed. Enabled tags reveal truncated text in a
tooltip on hover or focus, except while the popup is open. The accessible labels and popup options retain the full text.`),bd(),$s(258,`div`,1),wN(259,`Clicking a tag's body opens the popup without changing selection; its close control removes only that selection.
Readonly controls show all selected tags without removal controls or an overflow disclosure. Disabled controls cannot
expand or collapse.`),bd(),$s(260,`div`,1),wN(261,`The demo starts with enough selections to overflow. Expand `),$s(262,`strong`),wN(263,`+N`),bd(),wN(264,`, remove tags or clear the control to explore its display
and focus behavior.`),bd(),Nv(265,`df-demo-select-multiple-wrapped`,5)(266,`df-portal-common-title`,0),$s(267,`div`,1),wN(268,`Both controls support one level of grouping. In an array, add a `),$s(269,`code`),wN(270,`{ label, options }`),bd(),wN(271,` entry. In a template, import
`),$s(272,`code`),wN(273,`DfOptionGroup`),bd(),wN(274,` from `),$s(275,`code`),wN(276,`@design-factory/angular/select`),bd(),wN(277,` and wrap the relevant `),$s(278,`code`),wN(279,`df-option`),bd(),wN(280,` elements in a `),$s(281,`code`),wN(282,`df-option-group`),bd(),wN(283,`.
Disabling a group disables its options without removing existing selections.`),bd(),Nv(284,`df-demo-select-declarations-wrapped`,5),$s(285,`h3`,3),wN(286,`Selectable groups`),bd(),$s(287,`div`,1),wN(288,`Group headings are labels by default. On `),$s(289,`code`),wN(290,`df-multi-select`),bd(),wN(291,`, add `),$s(292,`code`),wN(293,`selectableGroups`),bd(),wN(294,` to make them select-all rows with
checked and indeterminate states.`),bd(),$s(295,`div`,1),wN(296,`Group toggles affect only enabled options and update the model once per toggle. Disabled selections and unmatched model
values are preserved. While the popup is open, Ctrl/Meta+A toggles all enabled options with the same preservation rules.`),bd(),$s(297,`div`,1),wN(298,`The demo leaves disabled options unselected and includes a disabled group. Toggle `),$s(299,`strong`),wN(300,`Enable group selection`),bd(),wN(301,` to compare
ordinary headings with selectable group rows.`),bd(),Nv(302,`df-demo-select-groups-wrapped`,5)(303,`df-portal-common-title`,0),$s(304,`div`,1),wN(305,`In both controls, Up/Down Arrow and Enter/Space open the popup. While open, Up/Down Arrow wraps through enabled rows,
Home/End moves to the first/last enabled row, and typing navigates by label. Navigation alone never changes selection.
Matching uses Angular's `),$s(306,`code`),wN(307,`LOCALE_ID`),bd(),wN(308,` and supports repeated-key cycling.`),bd(),$s(309,`div`,8)(310,`table`,9),wN(311,`
`),$s(312,`thead`),wN(313,`
`),$s(314,`tr`),wN(315,`
`),$s(316,`th`),wN(317,`Action`),bd(),wN(318,`
`),$s(319,`th`),wN(320,`Single select`),bd(),wN(321,`
`),$s(322,`th`),wN(323,`Multiple select`),bd(),wN(324,`
`),bd(),wN(325,`
`),bd(),wN(326,`
`),$s(327,`tbody`)(328,`tr`),wN(329,`
`),$s(330,`td`),wN(331,`Enter/Space while open`),bd(),wN(332,`
`),$s(333,`td`),wN(334,`Commits the active option and closes.`),bd(),wN(335,`
`),$s(336,`td`),wN(337,`Toggles the active row and stays open.`),bd(),wN(338,`
`),bd(),wN(339,`
`),$s(340,`tr`),wN(341,`
`),$s(342,`td`),wN(343,`Type a label while closed`),bd(),wN(344,`
`),$s(345,`td`),wN(346,`Selects a match without opening.`),bd(),wN(347,`
`),$s(348,`td`),wN(349,`Opens and navigates without selecting.`),bd(),wN(350,`
`),bd(),wN(351,`
`),$s(352,`tr`),wN(353,`
`),$s(354,`td`),wN(355,`Escape or Alt+Up`),bd(),wN(356,`
`),$s(357,`td`),wN(358,`Closes without committing the active candidate.`),bd(),wN(359,`
`),$s(360,`td`),wN(361,`Closes without reverting previous toggles.`),bd(),wN(362,`
`),bd(),wN(363,`
`),$s(364,`tr`),wN(365,`
`),$s(366,`td`),wN(367,`Tab/Shift+Tab`),bd(),wN(368,`
`),$s(369,`td`),wN(370,`Closes without committing and moves focus onward.`),bd(),wN(371,`
`),$s(372,`td`),wN(373,`Closes without toggling and moves focus onward.`),bd(),wN(374,`
`),bd(),wN(375,`
`),bd()()(),wN(376,`
`),$s(377,`div`,1),wN(378,`In multiple select, Tab skips individual tags. From the closed combobox, Right Arrow focuses the first enabled tag and
Left Arrow the last. Left/Right moves between enabled tags and back to the combobox at either end; directions reverse in
RTL. Navigating to a hidden tag expands the selection before focusing it.`),bd(),$s(379,`div`,1),wN(380,`Enter/Space or Up/Down Arrow on a focused tag opens the popup with its option active.
Delete/Backspace removes the tag and focuses the next enabled tag, then the previous one, or the combobox if none remain.
Pointer removal follows the same focus rules. Readonly and disabled controls do not support tag navigation.`),bd(),Nv(381,`df-portal-common-title`,0),$s(382,`div`,1),wN(383,`Use `),$s(384,`code`),wN(385,`provideDfSelectConfig`),bd(),wN(386,` for scoped text defaults, or override them on an individual control. Component inputs take
precedence over scoped configuration, which takes precedence over built-in localized labels.`),bd(),Nv(387,`df-portal-common-code`,4),$s(388,`div`,1)(389,`code`),wN(390,`ariaClearButtonLabel`),bd(),wN(391,` applies to both controls. Multiple select also supports `),$s(392,`code`),wN(393,`seeLessLabel`),bd(),wN(394,`, `),$s(395,`code`),wN(396,`overflowLabel`),bd(),wN(397,`,
`),$s(398,`code`),wN(399,`selectionLabel`),bd(),wN(400,` and `),$s(401,`code`),wN(402,`tagLabel`),bd(),wN(403,`. Include the visible `),$s(404,`code`),wN(405,`+N`),bd(),wN(406,` in a custom overflow label, and preserve the removal instruction
in a custom removable-tag label.`),bd(),$s(407,`div`,1),wN(408,`The default selected-values description formats all matched, deduplicated labels with `),$s(409,`code`),wN(410,`Intl.ListFormat`),bd(),wN(411,` using Angular's
`),$s(412,`code`),wN(413,`LOCALE_ID`),bd(),wN(414,`. Keep the document language consistent with that locale for screen-reader pronunciation.`),bd()),i&2&&(Sv(`title`,o.f1),ib(48),Sv(`code`,o.f2)(`language`,o.f3),ib(20),Sv(`layout`,o.f16),ib(20),Sv(`code`,o.f4)(`language`,o.f3),ib(),Sv(`title`,o.f5),ib(19),Sv(`type`,o.f17)(`title`,o.f18),ib(19),Sv(`layout`,o.f16),ib(3),Sv(`title`,o.f6),ib(3),Sv(`code`,o.f7)(`language`,o.f3),ib(32),Sv(`code`,o.f8)(`language`,o.f9),ib(6),Sv(`layout`,o.f16),ib(12),Sv(`title`,o.f10),ib(55),Sv(`layout`,o.f16),ib(),Sv(`title`,o.f11),ib(26),Sv(`layout`,o.f16),ib(),Sv(`title`,o.f12),ib(18),Sv(`layout`,o.f16),ib(18),Sv(`layout`,o.f16),ib(),Sv(`title`,o.f13),ib(78),Sv(`title`,o.f14),ib(6),Sv(`code`,o.f15)(`language`,o.f9))},dependencies:[r,p,Lt,W,P,z,U,H,Q,Y,$],encapsulation:2})}};export{oe as default};