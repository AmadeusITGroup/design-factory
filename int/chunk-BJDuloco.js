import{n as j,t as L}from"./chunk-CJOUgAde.js";import{t as p}from"./chunk-C6SmCpog.js";import{t as P}from"./chunk-B0Dyv4ND.js";import{t as r}from"./chunk-LBq91PdH.js";import{a as fe,c as ue,i as ee$1,n as Ze$1,o as me$1,r as de,s as pe,t as Ye$1}from"./chunk-BKnP0nrY.js";import"./chunk-nvZGUpBu.js";import"./chunk-BH53TKDC.js";import"./chunk-DvmKlyba.js";import"./chunk-j32K1wyn.js";import{t as I}from"./chunk-BMsjtpOs.js";import{A as M,Ai as en,Cr as Ut,Cs as lS,Ds as me$2,Fo as Zv,Fs as p_,Io as _N,K as rr,La as Od,N as g,Pa as Nv,Pi as ln,Ps as pS,Qi as EE,Ra as Ov,U as Zt,Ui as $s,Us as sM,Wo as bd,Zn as M$1,Zo as dS,dc as zN,ds as h_,ec as wE,ga as JS,gs as it$1,ha as JN,ho as WS,is as gS,j as S,k as F,ls as hS,ms as ib,pi as Lt,ro as TE,rs as fv,st as mt,tc as wN,to as Sv,vs as jN,xo as YN,ys as k$,z as Qt}from"./main-R7BFCWA7.js";var G=class a{constructor(){this.cities=[{value:`paris`,label:`Paris`},{value:`nice`,label:`Nice`},{value:`cannes`,label:`Cannes`,disabled:!0}];this.city=it$1(null);this.selectedCities=it$1([])}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-basic`]],decls:9,vars:4,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`420px`],[`placeholder`,`Select a city`,`clearable`,``,3,`valueChange`,`options`,`value`],[`placeholder`,`Select cities`,`clearable`,``,3,`valueChange`,`options`,`value`]],template:function(i,o){i&1&&($s(0,`div`,0)(1,`df-form-field`)(2,`df-label`),wN(3,`City`),bd(),$s(4,`df-select`,1),wE(`valueChange`,function(c){return _N(o.city,c)||(o.city=c),c}),bd()(),$s(5,`df-form-field`)(6,`df-label`),wN(7,`Cities`),bd(),$s(8,`df-multi-select`,2),wE(`valueChange`,function(c){return _N(o.selectedCities,c)||(o.selectedCities=c),c}),bd()()()),i&2&&(ib(4),Sv(`options`,o.cities),TE(`value`,o.city),ib(4),Sv(`options`,o.cities),TE(`value`,o.selectedCities))},dependencies:[g,M,Ye$1,Ze$1],encapsulation:2})}};function Ie(a,r){a&1&&Nv(0,`df-demo-select-basic`)}function Me(a,r){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Le(a,r){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var V=class a{constructor(){this.title=k$(`Basic usage`);this.layout=k$(`default`);this.files=[{name:`select-basic.ts`,code:`import { Component, signal } from '@angular/core';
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
`}];this.mainImport={name:`DfDemoSelectBasic`,path:`select-basic`,tag:`df-demo-select-basic`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,Ie,1,0,`ng-template`,null,0,JN),lS(2,Me,2,4,`df-portal-common-demo-compact`,1)(3,Le,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[G,j,L,en],encapsulation:2})}};function ke(a,r){a&1&&($s(0,`div`,9),Nv(1,`df-icon`,10),$s(2,`strong`),wN(3,`Paris to Lisbon`),bd(),$s(4,`span`,11),wN(5,`1 passenger`),bd()())}function Pe(a,r){if(a&1&&($s(0,`span`,12)(1,`span`),wN(2),bd(),$s(3,`span`),wN(4),bd()()),a&2){let i=r.$implicit;ib(2),EE(i.value.name),ib(2),Od(`€`,i.value.price)}}function Oe(a,r){if(a&1&&wN(0),a&2){let i=r.$implicit;EE(i.value.name)}}function Be(a,r){if(a&1&&($s(0,`div`,13)(1,`span`),wN(2,`Extras total`),bd(),$s(3,`span`),wN(4),bd()()),a&2){let i=WS();ib(4),Od(`€`,i.total())}}var q=class a{constructor(){this.extras=[{name:`Checked bag`,price:35},{name:`Priority boarding`,price:12},{name:`Lounge access`,price:40},{name:`In-flight Wi-Fi`,price:8}];this.options=this.extras.map(r=>({label:`${r.name}, \u20AC${r.price}`,value:r}));this.selected=it$1([this.extras[0]]);this.total=me$2(()=>this.selected().reduce((r,i)=>r+i.price,0))}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-templates`]],decls:13,vars:3,consts:[[1,`d-flex`,`flex-wrap`,`align-items-end`,`column-gap-5`,`row-gap-2`],[2,`flex`,`0 1 420px`,`min-width`,`0`],[`placeholder`,`Choose extras`,`clearable`,``,3,`valueChange`,`options`,`value`],[`dfSelectHeader`,``],[`dfSelectOption`,``],[`dfSelectValue`,``],[`dfSelectFooter`,``],[1,`py-3`],[1,`ms-2`],[1,`d-flex`,`align-items-center`,`gap-3`,`px-5`,`py-3`,`border-bottom`],[1,`fa-light`,`fa-plane`],[1,`ms-auto`],[1,`d-flex`,`justify-content-between`,`gap-3`],[1,`d-flex`,`justify-content-between`,`px-5`,`py-3`,`border-top`,`fw-bold`]],template:function(i,o){i&1&&($s(0,`div`,0)(1,`df-form-field`,1)(2,`df-label`),wN(3,`Flight extras`),bd(),$s(4,`df-multi-select`,2),wE(`valueChange`,function(c){return _N(o.selected,c)||(o.selected=c),c}),fv(5,ke,6,0,`ng-template`,3)(6,Pe,5,2,`ng-template`,4)(7,Oe,1,1,`ng-template`,5)(8,Be,5,1,`ng-template`,6),bd()(),$s(9,`output`,7),wN(10,`Total `),$s(11,`strong`,8),wN(12),bd()()()),i&2&&(ib(4),Sv(`options`,o.options),TE(`value`,o.selected),ib(8),Od(`€`,o.total()))},dependencies:[g,M,Ut,Ze$1,fe,me$1,pe,ue],encapsulation:2})}};function Ae(a,r){a&1&&Nv(0,`df-demo-select-templates`)}function je(a,r){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Re(a,r){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var z=class a{constructor(){this.title=k$(`Display templates`);this.layout=k$(`default`);this.files=[{name:`select-templates.ts`,code:`import { Component, computed, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfIcon } from '@design-factory/angular/icon';
import {
  DfMultiSelect,
  DfSelectFooterTemplate,
  DfSelectHeaderTemplate,
  DfSelectOptionTemplate,
  DfSelectValueTemplate
} from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-templates',
  imports: [
    DfFormField,
    DfLabel,
    DfIcon,
    DfMultiSelect,
    DfSelectOptionTemplate,
    DfSelectValueTemplate,
    DfSelectHeaderTemplate,
    DfSelectFooterTemplate
  ],
  template: \`
    <div class="d-flex flex-wrap align-items-end column-gap-5 row-gap-2">
      <df-form-field style="flex: 0 1 420px; min-width: 0">
        <df-label>Flight extras</df-label>
        <df-multi-select [options]="options" [(value)]="selected" placeholder="Choose extras" clearable>
          <ng-template dfSelectHeader>
            <div class="d-flex align-items-center gap-3 px-5 py-3 border-bottom">
              <df-icon class="fa-light fa-plane" />
              <strong>Paris to Lisbon</strong>
              <span class="ms-auto">1 passenger</span>
            </div>
          </ng-template>
          <ng-template dfSelectOption let-option>
            <span class="d-flex justify-content-between gap-3">
              <span>{{ option.value.name }}</span>
              <span>\u20AC{{ option.value.price }}</span>
            </span>
          </ng-template>
          <ng-template dfSelectValue let-option>{{ option.value.name }}</ng-template>
          <ng-template dfSelectFooter>
            <div class="d-flex justify-content-between px-5 py-3 border-top fw-bold">
              <span>Extras total</span>
              <span>\u20AC{{ total() }}</span>
            </div>
          </ng-template>
        </df-multi-select>
      </df-form-field>
      <output class="py-3"
        >Total <strong class="ms-2">\u20AC{{ total() }}</strong></output
      >
    </div>
  \`
})
export class DfDemoSelectTemplates {
  readonly extras = [
    { name: 'Checked bag', price: 35 },
    { name: 'Priority boarding', price: 12 },
    { name: 'Lounge access', price: 40 },
    { name: 'In-flight Wi-Fi', price: 8 }
  ];
  readonly options = this.extras.map((extra) => ({
    label: \`\${extra.name}, \u20AC\${extra.price}\`,
    value: extra
  }));
  readonly selected = signal([this.extras[0]]);
  readonly total = computed(() => this.selected().reduce((sum, extra) => sum + extra.price, 0));
}
`}];this.mainImport={name:`DfDemoSelectTemplates`,path:`select-templates`,tag:`df-demo-select-templates`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-templates-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,Ae,1,0,`ng-template`,null,0,JN),lS(2,je,2,4,`df-portal-common-demo-compact`,1)(3,Re,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[q,j,L,en],encapsulation:2})}};var U=class a{constructor(){this.cities=[{value:`paris`,label:`Paris`},{value:`nice`,label:`Nice`},{value:`cannes`,label:`Cannes`}];this.city=it$1(`nice`)}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-selection`]],decls:15,vars:5,consts:[[2,`max-width`,`420px`],[`placeholder`,`Select a city`,`clearable`,``,3,`valueChange`,`options`,`value`],[1,`mt-5`],[1,`d-flex`,`flex-wrap`,`gap-5`],[`dfButton`,``,`type`,`button`,`appearance`,`outline`,3,`click`]],template:function(i,o){i&1&&($s(0,`df-form-field`,0)(1,`df-label`),wN(2,`City`),bd(),$s(3,`df-select`,1),wE(`valueChange`,function(c){return _N(o.city,c)||(o.city=c),c}),bd()(),$s(4,`p`,2),wN(5,` Value: `),$s(6,`code`),wN(7),zN(8,`json`),bd(),wN(9,`. `),bd(),$s(10,`div`,3)(11,`button`,4),Zv(`click`,function(){return o.city.set(`paris`)}),wN(12,`Select Paris`),bd(),$s(13,`button`,4),Zv(`click`,function(){return o.city.set(null)}),wN(14,`Reset selection`),bd()()),i&2&&(ib(3),Sv(`options`,o.cities),TE(`value`,o.city),ib(4),EE(YN(8,3,o.city())))},dependencies:[M$1,g,M,Ye$1,ln],encapsulation:2})}};function We(a,r){a&1&&Nv(0,`df-demo-select-selection`)}function Ge(a,r){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Ve(a,r){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var H=class a{constructor(){this.title=k$(`Selection and clearing`);this.layout=k$(`default`);this.files=[{name:`select-selection.ts`,code:`import { JsonPipe } from '@angular/common';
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
`}];this.mainImport={name:`DfDemoSelectSelection`,path:`select-selection`,tag:`df-demo-select-selection`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-selection-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,We,1,0,`ng-template`,null,0,JN),lS(2,Ge,2,4,`df-portal-common-demo-compact`,1)(3,Ve,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[U,j,L,en],encapsulation:2})}};var J=class a{constructor(){this.cities=[{value:`paris`,label:`Paris`},{value:`nice`,label:`Nice`},{value:`cannes`,label:`Cannes`}];this.model=it$1({departure:null,destinations:[]});this.tripForm=mt(this.model,r=>{Qt(r.departure),Qt(r.destinations),Zt(r.destinations,1)})}validate(){this.tripForm.departure().markAsTouched(),this.tripForm.destinations().markAsTouched()}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-validation`]],decls:17,vars:4,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`420px`],[`placeholder`,`Select a city`,`clearable`,``,3,`options`,`formField`],[`on`,`required`],[`placeholder`,`Select cities`,`clearable`,``,3,`options`,`formField`],[`on`,`minLength`],[`dfButton`,``,`type`,`button`,`appearance`,`outline`,1,`mt-5`,3,`click`]],template:function(i,o){i&1&&($s(0,`div`,0)(1,`df-form-field`)(2,`df-label`),wN(3,`Departure city`),bd(),$s(4,`df-select`,1),p_(),bd(),$s(5,`df-error`,2),wN(6,`Choose a departure city.`),bd()(),$s(7,`df-form-field`)(8,`df-label`),wN(9,`Destinations`),bd(),$s(10,`df-multi-select`,3),p_(),bd(),$s(11,`df-hint`),wN(12,`Choose at least one destination.`),bd(),$s(13,`df-error`,4),wN(14,`Choose at least one destination.`),bd()()(),$s(15,`button`,5),Zv(`click`,function(){return o.validate()}),wN(16,`Validate`),bd()),i&2&&(ib(4),Sv(`options`,o.cities)(`formField`,o.tripForm.departure),h_(),ib(6),Sv(`options`,o.cities)(`formField`,o.tripForm.destinations),h_())},dependencies:[rr,M$1,g,M,S,F,Ye$1,Ze$1],encapsulation:2})}};function qe(a,r){a&1&&Nv(0,`df-demo-select-validation`)}function ze(a,r){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Ue(a,r){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var K=class a{constructor(){this.title=k$(`Forms and validation`);this.layout=k$(`default`);this.files=[{name:`select-validation.ts`,code:`import { Component, signal } from '@angular/core';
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
`}];this.mainImport={name:`DfDemoSelectValidation`,path:`select-validation`,tag:`df-demo-select-validation`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-validation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,qe,1,0,`ng-template`,null,0,JN),lS(2,ze,2,4,`df-portal-common-demo-compact`,1)(3,Ue,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[J,j,L,en],encapsulation:2})}};var Fe=()=>[`paris`,`nice`];function He(a,r){if(a&1&&($s(0,`df-form-field`,1)(1,`df-label`),wN(2),bd(),Nv(3,`df-select`,6),bd()),a&2){let i=r.$implicit,o=WS();Sv(`size`,i),ib(2),Od(`City (`,i,`)`),ib(),Sv(`options`,o.cities)}}var Q=class a{constructor(){this.sizes=[`sm`,`md`,`lg`];this.cities=[{value:`paris`,label:`Paris`},{value:`nice`,label:`Nice`}]}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-states`]],decls:19,vars:8,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`420px`],[3,`size`],[`value`,`paris`,`readonly`,``,`clearable`,``,3,`options`],[`value`,`paris`,`disabled`,``,`clearable`,``,3,`options`],[`readonly`,``,`clearable`,``,3,`options`,`value`],[`disabled`,``,`clearable`,``,3,`options`,`value`],[`value`,`paris`,`clearable`,``,3,`options`]],template:function(i,o){i&1&&($s(0,`div`,0),hS(1,He,4,3,`df-form-field`,1,pS),$s(3,`df-form-field`)(4,`df-label`),wN(5,`Readonly city`),bd(),Nv(6,`df-select`,2),bd(),$s(7,`df-form-field`)(8,`df-label`),wN(9,`Disabled city`),bd(),Nv(10,`df-select`,3),bd(),$s(11,`df-form-field`)(12,`df-label`),wN(13,`Readonly destinations`),bd(),Nv(14,`df-multi-select`,4),bd(),$s(15,`df-form-field`)(16,`df-label`),wN(17,`Disabled destinations`),bd(),Nv(18,`df-multi-select`,5),bd()()),i&2&&(ib(),gS(o.sizes),ib(5),Sv(`options`,o.cities),ib(4),Sv(`options`,o.cities),ib(4),Sv(`options`,o.cities)(`value`,jN(6,Fe)),ib(4),Sv(`options`,o.cities)(`value`,jN(7,Fe)))},dependencies:[g,M,Ye$1,Ze$1],encapsulation:2})}};function Je(a,r){a&1&&Nv(0,`df-demo-select-states`)}function Ke(a,r){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Qe(a,r){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var X=class a{constructor(){this.title=k$(`States and sizes`);this.layout=k$(`default`);this.files=[{name:`select-states.ts`,code:`import { Component } from '@angular/core';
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
`}];this.mainImport={name:`DfDemoSelectStates`,path:`select-states`,tag:`df-demo-select-states`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-states-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,Je,1,0,`ng-template`,null,0,JN),lS(2,Ke,2,4,`df-portal-common-demo-compact`,1)(3,Qe,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[Q,j,L,en],encapsulation:2})}};var Y=class a{constructor(){this.cities=[{value:`paris`,label:`Paris`},{value:`nice`,label:`Nice`},{value:`cannes`,label:`Cannes`},{value:`aix`,label:`Aix-en-Provence`},{value:`saint-remy`,label:`Saint-Remy-de-Provence`},{value:`saint-jean`,label:`Saint-Jean-de-Saint-Maurice-sur-Loire`}];this.selectedCities=it$1([`paris`,`nice`,`cannes`,`aix`,`saint-remy`,`saint-jean`])}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-multiple`]],decls:9,vars:5,consts:[[2,`max-width`,`420px`],[`placeholder`,`Select cities`,`clearable`,``,3,`valueChange`,`options`,`value`],[1,`mt-5`]],template:function(i,o){i&1&&($s(0,`df-form-field`,0)(1,`df-label`),wN(2,`Destinations`),bd(),$s(3,`df-multi-select`,1),wE(`valueChange`,function(c){return _N(o.selectedCities,c)||(o.selectedCities=c),c}),bd()(),$s(4,`p`,2),wN(5,` Values: `),$s(6,`code`),wN(7),zN(8,`json`),bd()()),i&2&&(ib(3),Sv(`options`,o.cities),TE(`value`,o.selectedCities),ib(4),EE(YN(8,3,o.selectedCities())))},dependencies:[g,M,Ze$1,ln],encapsulation:2})}};function Xe(a,r){a&1&&Nv(0,`df-demo-select-multiple`)}function Ye(a,r){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Ze(a,r){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var Z=class a{constructor(){this.title=k$(`Tags and overflow`);this.layout=k$(`default`);this.files=[{name:`select-multiple.ts`,code:`import { JsonPipe } from '@angular/common';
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
`}];this.mainImport={name:`DfDemoSelectMultiple`,path:`select-multiple`,tag:`df-demo-select-multiple`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-multiple-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,Xe,1,0,`ng-template`,null,0,JN),lS(2,Ye,2,4,`df-portal-common-demo-compact`,1)(3,Ze,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[Y,j,L,en],encapsulation:2})}};var $=class a{constructor(){this.city=it$1(null)}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-declarations`]],decls:14,vars:1,consts:[[2,`max-width`,`420px`],[`placeholder`,`Select a city`,`clearable`,``,3,`valueChange`,`value`],[`label`,`Île-de-France`],[`value`,`paris`],[`value`,`versailles`],[`label`,`Riviera`],[`value`,`nice`],[`value`,`cannes`,`disabled`,``]],template:function(i,o){i&1&&($s(0,`df-form-field`,0)(1,`df-label`),wN(2,`City`),bd(),$s(3,`df-select`,1),wE(`valueChange`,function(c){return _N(o.city,c)||(o.city=c),c}),$s(4,`df-option-group`,2)(5,`df-option`,3),wN(6,`Paris`),bd(),$s(7,`df-option`,4),wN(8,`Versailles`),bd()(),$s(9,`df-option-group`,5)(10,`df-option`,6),wN(11,`Nice`),bd(),$s(12,`df-option`,7),wN(13,`Cannes`),bd()()()()),i&2&&(ib(3),TE(`value`,o.city))},dependencies:[g,M,Ye$1,de,ee$1],encapsulation:2})}};function $e(a,r){a&1&&Nv(0,`df-demo-select-declarations`)}function et(a,r){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function tt(a,r){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var ee=class a{constructor(){this.title=k$(`Declared options`);this.layout=k$(`default`);this.files=[{name:`select-declarations.ts`,code:`import { Component, signal } from '@angular/core';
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
`}];this.mainImport={name:`DfDemoSelectDeclarations`,path:`select-declarations`,tag:`df-demo-select-declarations`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-declarations-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,$e,1,0,`ng-template`,null,0,JN),lS(2,et,2,4,`df-portal-common-demo-compact`,1)(3,tt,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[$,j,L,en],encapsulation:2})}};var te=class a{constructor(){this.cities=[{label:`Île-de-France`,options:[{value:`paris`,label:`Paris`},{value:`versailles`,label:`Versailles`}]},{label:`Riviera`,options:[{value:`nice`,label:`Nice`},{value:`cannes`,label:`Cannes`,disabled:!0},{value:`antibes`,label:`Antibes`}]},{label:`Unavailable`,disabled:!0,options:[{value:`lyon`,label:`Lyon`}]}];this.selectedCities=it$1([`nice`]);this.selectableGroups=it$1(!0)}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-groups`]],decls:12,vars:7,consts:[[1,`d-flex`,`flex-column`,`gap-5`,2,`max-width`,`420px`],[`placeholder`,`Select cities`,`clearable`,``,3,`valueChange`,`options`,`value`,`selectableGroups`],[`aria-label`,`Enable group selection`,3,`checkedChange`,`checked`],[1,`mt-5`]],template:function(i,o){i&1&&($s(0,`div`,0)(1,`df-form-field`)(2,`df-label`),wN(3,`Destinations`),bd(),$s(4,`df-multi-select`,1),wE(`valueChange`,function(c){return _N(o.selectedCities,c)||(o.selectedCities=c),c}),bd()(),$s(5,`df-toggle`,2),wE(`checkedChange`,function(c){return _N(o.selectableGroups,c)||(o.selectableGroups=c),c}),wN(6,`Enable group selection`),bd()(),$s(7,`p`,3),wN(8,` Selected destinations: `),$s(9,`code`),wN(10),zN(11,`json`),bd()()),i&2&&(ib(4),Sv(`options`,o.cities),TE(`value`,o.selectedCities),Sv(`selectableGroups`,o.selectableGroups()),ib(),TE(`checked`,o.selectableGroups),ib(5),EE(YN(11,5,o.selectedCities())))},dependencies:[g,M,Ze$1,I,ln],encapsulation:2})}};function nt(a,r){a&1&&Nv(0,`df-demo-select-groups`)}function it(a,r){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function ot(a,r){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let i=WS(),o=JS(1);Sv(`title`,i.title())(`files`,i.files)(`mainImport`,i.mainImport)(`componentName`,i.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var ne=class a{constructor(){this.title=k$(`Selectable groups`);this.layout=k$(`default`);this.files=[{name:`select-groups.ts`,code:`import { JsonPipe } from '@angular/common';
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
`}];this.mainImport={name:`DfDemoSelectGroups`,path:`select-groups`,tag:`df-demo-select-groups`};this.componentName=`Select`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-groups-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(i,o){i&1&&(fv(0,nt,1,0,`ng-template`,null,0,JN),lS(2,it,2,4,`df-portal-common-demo-compact`,1)(3,ot,2,5,`df-portal-common-demo`,2)),i&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[te,j,L,en],encapsulation:2})}};var me=class a{constructor(){this.f1=`Basic usage`;this.f2=`<df-form-field>
  <df-label>Quantity</df-label>
  <df-select [options]="[1, 2, 3]" [(value)]="quantity" placeholder="Select a quantity" />
</df-form-field>`;this.f3=`angular-html`;this.f4=`<df-form-field>
  <df-label>City</df-label>
  <df-select [(value)]="city" placeholder="Select a city">
    <df-option value="paris">Paris</df-option>
    <df-option value="nice">Nice</df-option>
  </df-select>
</df-form-field>`;this.f5=`Display templates`;this.f6=`Selection and clearing`;this.f7=`Forms and validation`;this.f8=`<df-select [options]="cities" [formField]="cityForm.city" aria-label="City" />
<df-select [options]="cities" [formControl]="cityControl" aria-label="City" />
<df-select [options]="cities" [(ngModel)]="city" name="city" aria-label="City" />`;this.f9=`import { signal } from '@angular/core';
import { FormField, form, minLength, required } from '@angular/forms/signals';

readonly selectedCities = signal<string[]>([]);
readonly citiesForm = form(this.selectedCities, (path) => {
  required(path);
  minLength(path, 1);
});`;this.f10=`angular-ts`;this.f11=`States, sizing and accessible names`;this.f12=`Multiple selection`;this.f13=`Grouped options`;this.f14=`Keyboard interaction`;this.f15=`Localized labels`;this.f16=`import { provideDfSelectConfig } from '@design-factory/angular/select';

// Component or application providers:
providers: [
  provideDfSelectConfig({
    ariaClearButtonLabel: 'Reset selection',
    seeLessLabel: 'Show fewer',
    overflowLabel: (count) => \`+\${count}. Show every selected city\`
  })
];`;this.f17=`compact`;this.f18=`warning`;this.f19=`Required fields can still be cleared`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-select-developer`]],decls:528,vars:29,consts:[[3,`title`],[1,`mb-5`],[`routerLink`,`/components/autocomplete`],[1,`mt-8`,`mb-6`],[3,`code`,`language`],[3,`layout`],[`tabindex`,`0`,1,`table-responsive`],[1,`table`,2,`min-width`,`800px`],[`routerLink`,`/components/input/developer`,`fragment`,`input-group`],[3,`type`,`title`],[`routerLink`,`/components/form-field/developer`]],template:function(i,o){i&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`A select component lets users choose from a predefined set of options. Use `),$s(3,`code`),wN(4,`DfSelect`),bd(),wN(5,` for one value (`),$s(6,`code`),wN(7,`T | null`),bd(),wN(8,`) and
`),$s(9,`code`),wN(10,`DfMultiSelect`),bd(),wN(11,` for multiple values (`),$s(12,`code`),wN(13,`T[]`),bd(),wN(14,`). For searchable choices, use `),$s(15,`a`,2),wN(16,`Autocomplete`),bd(),wN(17,`
instead.`),bd(),$s(18,`div`,1),wN(19,`Import the controls from `),$s(20,`code`),wN(21,`@design-factory/angular/select`),bd(),wN(22,` and `),$s(23,`code`),wN(24,`DfFormField`),bd(),wN(25,` and `),$s(26,`code`),wN(27,`DfLabel`),bd(),wN(28,` from
`),$s(29,`code`),wN(30,`@design-factory/angular/form-field`),bd(),wN(31,` to provide a visible label. Both controls accept options in the same ways:
bind an array to `),$s(32,`code`),wN(33,`[options]`),bd(),wN(34,` or declare `),$s(35,`code`),wN(36,`df-option`),bd(),wN(37,` elements in the template. Do not combine the two sources,
even with an empty array.`),bd(),$s(38,`h3`,3),wN(39,`Primitive array`),bd(),$s(40,`div`,1),wN(41,`Use an array of primitives when the values can also serve as labels. Each label is `),$s(42,`code`),wN(43,`String(value)`),bd(),wN(44,`, but the
selection retains the original value and type. For example, with `),$s(45,`code`),wN(46,`quantity = signal<number | null>(null)`),bd(),wN(47,`:`),bd(),Nv(48,`df-portal-common-code`,4),$s(49,`h3`,3),wN(50,`Options with a label and value`),bd(),$s(51,`div`,1),wN(52,`Use `),$s(53,`code`),wN(54,`{ label, value }`),bd(),wN(55,` objects when the display text differs from the value your application stores. Values must be
unique and cannot be `),$s(56,`code`),wN(57,`null`),bd(),wN(58,` or `),$s(59,`code`),wN(60,`undefined`),bd(),wN(61,`. In this example, the user sees `),$s(62,`strong`),wN(63,`Paris`),bd(),wN(64,`, but the model stores `),$s(65,`code`),wN(66,`'paris'`),bd(),wN(67,`.
The same options array works for single and multiple select.`),bd(),Nv(68,`df-demo-select-basic-wrapped`,5),$s(69,`h3`,3),wN(70,`Options declared in the template`),bd(),$s(71,`div`,1),wN(72,`Import `),$s(73,`code`),wN(74,`DfOption`),bd(),wN(75,` from `),$s(76,`code`),wN(77,`@design-factory/angular/select`),bd(),wN(78,` for options written directly in the template.
The option's text becomes its label unless you supply a `),$s(79,`code`),wN(80,`label`),bd(),wN(81,`. Use `),$s(82,`code`),wN(83,`[value]`),bd(),wN(84,` for non-string values.
This example binds to `),$s(85,`code`),wN(86,`city = signal<string | null>(null)`),bd(),wN(87,`:`),bd(),Nv(88,`df-portal-common-code`,4)(89,`df-portal-common-title`,0),$s(90,`div`,1),wN(91,`Open `),$s(92,`strong`),wN(93,`Flight extras`),bd(),wN(94,` to see prices in the popup and names in the tags. Select an extra to update the total.`),bd(),Nv(95,`df-demo-select-templates-wrapped`,5),$s(96,`div`,1),wN(97,`Import the directives from `),$s(98,`code`),wN(99,`@design-factory/angular/select`),bd(),wN(100,` and apply them to `),$s(101,`code`),wN(102,`ng-template`),bd(),wN(103,` elements inside
`),$s(104,`code`),wN(105,`df-select`),bd(),wN(106,` or `),$s(107,`code`),wN(108,`df-multi-select`),bd(),wN(109,`.`),bd(),$s(110,`div`,6)(111,`table`,7),wN(112,`
`),$s(113,`thead`),wN(114,`
`),$s(115,`tr`),wN(116,`
`),$s(117,`th`),wN(118,`Template`),bd(),wN(119,`
`),$s(120,`th`),wN(121,`Import`),bd(),wN(122,`
`),$s(123,`th`),wN(124,`What it renders`),bd(),wN(125,`
`),bd(),wN(126,`
`),bd(),wN(127,`
`),$s(128,`tbody`)(129,`tr`),wN(130,`
`),$s(131,`td`)(132,`code`),wN(133,`dfSelectHeader`),bd()(),wN(134,`
`),$s(135,`td`)(136,`code`),wN(137,`DfSelectHeaderTemplate`),bd()(),wN(138,`
`),$s(139,`td`),wN(140,`Fixed content above the options`),bd(),wN(141,`
`),bd(),wN(142,`
`),$s(143,`tr`),wN(144,`
`),$s(145,`td`)(146,`code`),wN(147,`dfSelectOption`),bd()(),wN(148,`
`),$s(149,`td`)(150,`code`),wN(151,`DfSelectOptionTemplate`),bd()(),wN(152,`
`),$s(153,`td`),wN(154,`Each option in the popup`),bd(),wN(155,`
`),bd(),wN(156,`
`),$s(157,`tr`),wN(158,`
`),$s(159,`td`)(160,`code`),wN(161,`dfSelectValue`),bd()(),wN(162,`
`),$s(163,`td`)(164,`code`),wN(165,`DfSelectValueTemplate`),bd()(),wN(166,`
`),$s(167,`td`),wN(168,`The selected value or each multi-select tag`),bd(),wN(169,`
`),bd(),wN(170,`
`),$s(171,`tr`),wN(172,`
`),$s(173,`td`)(174,`code`),wN(175,`dfSelectFooter`),bd()(),wN(176,`
`),$s(177,`td`)(178,`code`),wN(179,`DfSelectFooterTemplate`),bd()(),wN(180,`
`),$s(181,`td`),wN(182,`Fixed content below the options`),bd(),wN(183,`
`),bd(),wN(184,`
`),bd()()(),wN(185,`
`),$s(186,`div`,1),wN(187,`Use `),$s(188,`code`),wN(189,`let-option`),bd(),wN(190,` in option and value templates to read `),$s(191,`code`),wN(192,`option.label`),bd(),wN(193,` and `),$s(194,`code`),wN(195,`option.value`),bd(),wN(196,`. Keep templates non-interactive
and provide meaningful labels for screen readers and keyboard search.`),bd(),$s(197,`div`,1),wN(198,`For a single-select example, see the `),$s(199,`a`,8),wN(200,`country code picker`),bd(),wN(201,`.`),bd(),Nv(202,`df-portal-common-title`,0),$s(203,`div`,1),wN(204,`Use `),$s(205,`code`),wN(206,`[(value)]`),bd(),wN(207,` to read or control selection. For programmatic changes, update the bound signal.
The model contains application values, not option descriptors.`),bd(),$s(208,`div`,1),wN(209,`Single select commits a choice and closes the popup. Multiple select toggles each choice immediately and keeps the
popup open; dismissing it does not revert those changes.`),bd(),$s(210,`div`,1),wN(211,`Add `),$s(212,`code`),wN(213,`clearable`),bd(),wN(214,` to show a clear button when the model is non-empty and the control is editable.
Clearing resets single select to `),$s(215,`code`),wN(216,`null`),bd(),wN(217,` and multiple select to `),$s(218,`code`),wN(219,`[]`),bd(),wN(220,`, including disabled or unmatched selections.`),bd(),$s(221,`df-md-alert`,9)(222,`div`,1)(223,`code`),wN(224,`required`),bd(),wN(225,` supplies required metadata; it neither prevents clearing nor adds a validator. Let the attached form validate
the empty value.`),bd()(),$s(226,`div`,1),wN(227,`Use `),$s(228,`code`),wN(229,`(valueChange)`),bd(),wN(230,` when a user selection or clear action needs additional handling. External model writes are not
echoed through this output. `),$s(231,`code`),wN(232,`(open)`),bd(),wN(233,` and `),$s(234,`code`),wN(235,`(close)`),bd(),wN(236,` report popup transitions, while `),$s(237,`code`),wN(238,`(touch)`),bd(),wN(239,` reports focus leaving the
whole control, not movement between its combobox, tags, clear button and popup.`),bd(),Nv(240,`df-demo-select-selection-wrapped`,5),$s(241,`div`,1),wN(242,`Changing the available options does not change the model. Single select shows the placeholder when its value has no
matching option; multiple select shows only matching values as tags.`),bd(),Nv(243,`df-portal-common-title`,0),$s(244,`div`,1),wN(245,`Both controls support Signal Forms, Reactive Forms and Remplate-driven Forms. Use one binding style per instance:`),bd(),Nv(246,`df-portal-common-code`,4),$s(247,`div`,1),wN(248,`Import `),$s(249,`code`),wN(250,`FormField`),bd(),wN(251,` from `),$s(252,`code`),wN(253,`@angular/forms/signals`),bd(),wN(254,`, `),$s(255,`code`),wN(256,`ReactiveFormsModule`),bd(),wN(257,` or `),$s(258,`code`),wN(259,`FormsModule`),bd(),wN(260,` for the chosen integration.
Use `),$s(261,`code`),wN(262,`T | null`),bd(),wN(263,` form values for single select and `),$s(264,`code`),wN(265,`T[]`),bd(),wN(266,` for multiple select. When a form is attached, let it own
the disabled state rather than supplying a separate `),$s(267,`code`),wN(268,`[disabled]`),bd(),wN(269,` binding.`),bd(),$s(270,`div`,1),wN(271,`For Signal Forms, `),$s(272,`code`),wN(273,`required`),bd(),wN(274,` alone does not reject an empty array. Combine required metadata with `),$s(275,`code`),wN(276,`minLength(path, 1)`),bd(),wN(277,`
when at least one selection is mandatory:`),bd(),Nv(278,`df-portal-common-code`,4),$s(279,`div`,1),wN(280,`The demo validates a required single value and a non-empty array. Activate `),$s(281,`strong`),wN(282,`Validate`),bd(),wN(283,` to reveal errors, then select
or clear values to see validation update.`),bd(),Nv(284,`df-demo-select-validation-wrapped`,5),$s(285,`div`,1),wN(286,`Compose labels, hints and validation messages with `),$s(287,`code`),wN(288,`df-form-field`),bd(),wN(289,`; see the
`),$s(290,`a`,10),wN(291,`Form field developer documentation`),bd(),wN(292,` for error and hint examples.
By default, invalid styling appears after the control is touched. Use `),$s(293,`code`),wN(294,`alwaysShowInvalid`),bd(),wN(295,` to expose an attached form's
invalid state before that.`),bd(),Nv(296,`df-portal-common-title`,0),$s(297,`div`,1)(298,`code`),wN(299,`disabled`),bd(),wN(300,` prevents user changes and removes the control's tab stops. `),$s(301,`code`),wN(302,`readonly`),bd(),wN(303,` prevents opening, clearing and
selection changes while keeping the combobox focusable. Both states still accept programmatic model writes.`),bd(),$s(304,`div`,1),wN(305,`An individually disabled option cannot be selected, deselected or removed as a tag by the user, but an existing model
selection remains visible. The control's clear action can still remove it.`),bd(),$s(306,`div`,1),wN(307,`Set `),$s(308,`code`),wN(309,`size`),bd(),wN(310,` to `),$s(311,`code`),wN(312,`sm`),bd(),wN(313,`, `),$s(314,`code`),wN(315,`md`),bd(),wN(316,` or `),$s(317,`code`),wN(318,`lg`),bd(),wN(319,`. When omitted, the control inherits the size of its input group or form field and otherwise defaults to `),$s(320,`code`),wN(321,`md`),bd(),wN(322,`.`),bd(),$s(323,`div`,1),wN(324,`Give each control a visible `),$s(325,`code`),wN(326,`df-label`),bd(),wN(327,`, or provide `),$s(328,`code`),wN(329,`aria-label`),bd(),wN(330,` or `),$s(331,`code`),wN(332,`aria-labelledby`),bd(),wN(333,`. Explicit `),$s(334,`code`),wN(335,`aria-labelledby`),bd(),wN(336,` takes
precedence over `),$s(337,`code`),wN(338,`aria-label`),bd(),wN(339,`, which takes precedence over the associated DF label. A placeholder is not a label.`),bd(),$s(340,`div`,1),wN(341,`The `),$s(342,`code`),wN(343,`id`),bd(),wN(344,` input belongs to the internal combobox, not the component host. `),$s(345,`code`),wN(346,`aria-describedby`),bd(),wN(347,` is combined with visible DF
hints and errors; multiple select also adds a description of its selected values.
Use a template reference and `),$s(348,`code`),wN(349,`focus()`),bd(),wN(350,` when the application needs to focus the combobox.`),bd(),Nv(351,`df-demo-select-states-wrapped`,5)(352,`df-portal-common-title`,0),$s(353,`div`,1),wN(354,`Selected values appear as removable tags in model order. By default, the control fits a leading sequence of tags on
one line and shows `),$s(355,`strong`),wN(356,`+N`),bd(),wN(357,` for hidden selections. Activating `),$s(358,`strong`),wN(359,`+N`),bd(),wN(360,` expands all tags over multiple lines; `),$s(361,`strong`),wN(362,`See less`),bd(),wN(363,` collapses
them again. Expansion does not open the popup or change selection.`),bd(),$s(364,`div`,1),wN(365,`The fit updates when tags or control width change. If every tag fits after removal or resizing, the control collapses
automatically. Clearing also restores the collapsed view.`),bd(),$s(366,`div`,1),wN(367,`Tag labels stay on one line, are capped at `),$s(368,`code`),wN(369,`30ch`),bd(),wN(370,` and use ellipsis when needed. Enabled tags reveal truncated text in a
tooltip on hover or focus, except while the popup is open. The accessible labels and popup options retain the full text.`),bd(),$s(371,`div`,1),wN(372,`Clicking a tag's body opens the popup without changing selection; its close control removes only that selection.
Readonly controls show all selected tags without removal controls or an overflow disclosure. Disabled controls cannot
expand or collapse.`),bd(),$s(373,`div`,1),wN(374,`The demo starts with enough selections to overflow. Expand `),$s(375,`strong`),wN(376,`+N`),bd(),wN(377,`, remove tags or clear the control to explore its display
and focus behavior.`),bd(),Nv(378,`df-demo-select-multiple-wrapped`,5)(379,`df-portal-common-title`,0),$s(380,`div`,1),wN(381,`Both controls support one level of grouping. In an array, add a `),$s(382,`code`),wN(383,`{ label, options }`),bd(),wN(384,` entry. In a template, import
`),$s(385,`code`),wN(386,`DfOptionGroup`),bd(),wN(387,` from `),$s(388,`code`),wN(389,`@design-factory/angular/select`),bd(),wN(390,` and wrap the relevant `),$s(391,`code`),wN(392,`df-option`),bd(),wN(393,` elements in a `),$s(394,`code`),wN(395,`df-option-group`),bd(),wN(396,`.
Disabling a group disables its options without removing existing selections.`),bd(),Nv(397,`df-demo-select-declarations-wrapped`,5),$s(398,`h3`,3),wN(399,`Selectable groups`),bd(),$s(400,`div`,1),wN(401,`Group headings are labels by default. On `),$s(402,`code`),wN(403,`df-multi-select`),bd(),wN(404,`, add `),$s(405,`code`),wN(406,`selectableGroups`),bd(),wN(407,` to make them select-all rows with
checked and indeterminate states.`),bd(),$s(408,`div`,1),wN(409,`Group toggles affect only enabled options and update the model once per toggle. Disabled selections and unmatched model
values are preserved. While the popup is open, Ctrl/Meta+A toggles all enabled options with the same preservation rules.`),bd(),$s(410,`div`,1),wN(411,`The demo leaves disabled options unselected and includes a disabled group. Toggle `),$s(412,`strong`),wN(413,`Enable group selection`),bd(),wN(414,` to compare
ordinary headings with selectable group rows.`),bd(),Nv(415,`df-demo-select-groups-wrapped`,5)(416,`df-portal-common-title`,0),$s(417,`div`,1),wN(418,`In both controls, Up/Down Arrow and Enter/Space open the popup. While open, Up/Down Arrow wraps through enabled rows,
Home/End moves to the first/last enabled row, and typing navigates by label. Navigation alone never changes selection.
Matching uses Angular's `),$s(419,`code`),wN(420,`LOCALE_ID`),bd(),wN(421,` and supports repeated-key cycling.`),bd(),$s(422,`div`,6)(423,`table`,7),wN(424,`
`),$s(425,`thead`),wN(426,`
`),$s(427,`tr`),wN(428,`
`),$s(429,`th`),wN(430,`Action`),bd(),wN(431,`
`),$s(432,`th`),wN(433,`Single select`),bd(),wN(434,`
`),$s(435,`th`),wN(436,`Multiple select`),bd(),wN(437,`
`),bd(),wN(438,`
`),bd(),wN(439,`
`),$s(440,`tbody`)(441,`tr`),wN(442,`
`),$s(443,`td`),wN(444,`Enter/Space while open`),bd(),wN(445,`
`),$s(446,`td`),wN(447,`Commits the active option and closes.`),bd(),wN(448,`
`),$s(449,`td`),wN(450,`Toggles the active row and stays open.`),bd(),wN(451,`
`),bd(),wN(452,`
`),$s(453,`tr`),wN(454,`
`),$s(455,`td`),wN(456,`Type a label while closed`),bd(),wN(457,`
`),$s(458,`td`),wN(459,`Selects a match without opening.`),bd(),wN(460,`
`),$s(461,`td`),wN(462,`Opens and navigates without selecting.`),bd(),wN(463,`
`),bd(),wN(464,`
`),$s(465,`tr`),wN(466,`
`),$s(467,`td`),wN(468,`Escape or Alt+Up`),bd(),wN(469,`
`),$s(470,`td`),wN(471,`Closes without committing the active candidate.`),bd(),wN(472,`
`),$s(473,`td`),wN(474,`Closes without reverting previous toggles.`),bd(),wN(475,`
`),bd(),wN(476,`
`),$s(477,`tr`),wN(478,`
`),$s(479,`td`),wN(480,`Tab/Shift+Tab`),bd(),wN(481,`
`),$s(482,`td`),wN(483,`Closes without committing and moves focus onward.`),bd(),wN(484,`
`),$s(485,`td`),wN(486,`Closes without toggling and moves focus onward.`),bd(),wN(487,`
`),bd(),wN(488,`
`),bd()()(),wN(489,`
`),$s(490,`div`,1),wN(491,`In multiple select, Tab skips individual tags. From the closed combobox, Right Arrow focuses the first enabled tag and
Left Arrow the last. Left/Right moves between enabled tags and back to the combobox at either end; directions reverse in
RTL. Navigating to a hidden tag expands the selection before focusing it.`),bd(),$s(492,`div`,1),wN(493,`Enter/Space or Up/Down Arrow on a focused tag opens the popup with its option active.
Delete/Backspace removes the tag and focuses the next enabled tag, then the previous one, or the combobox if none remain.
Pointer removal follows the same focus rules. Readonly and disabled controls do not support tag navigation.`),bd(),Nv(494,`df-portal-common-title`,0),$s(495,`div`,1),wN(496,`Use `),$s(497,`code`),wN(498,`provideDfSelectConfig`),bd(),wN(499,` for scoped text defaults, or override them on an individual control. Component inputs take
precedence over scoped configuration, which takes precedence over built-in localized labels.`),bd(),Nv(500,`df-portal-common-code`,4),$s(501,`div`,1)(502,`code`),wN(503,`ariaClearButtonLabel`),bd(),wN(504,` applies to both controls. Multiple select also supports `),$s(505,`code`),wN(506,`seeLessLabel`),bd(),wN(507,`, `),$s(508,`code`),wN(509,`overflowLabel`),bd(),wN(510,`,
`),$s(511,`code`),wN(512,`selectionLabel`),bd(),wN(513,` and `),$s(514,`code`),wN(515,`tagLabel`),bd(),wN(516,`. Include the visible `),$s(517,`code`),wN(518,`+N`),bd(),wN(519,` in a custom overflow label, and preserve the removal instruction
in a custom removable-tag label.`),bd(),$s(520,`div`,1),wN(521,`The default selected-values description formats all matched, deduplicated labels with `),$s(522,`code`),wN(523,`Intl.ListFormat`),bd(),wN(524,` using Angular's
`),$s(525,`code`),wN(526,`LOCALE_ID`),bd(),wN(527,`. Keep the document language consistent with that locale for screen-reader pronunciation.`),bd()),i&2&&(Sv(`title`,o.f1),ib(48),Sv(`code`,o.f2)(`language`,o.f3),ib(20),Sv(`layout`,o.f17),ib(20),Sv(`code`,o.f4)(`language`,o.f3),ib(),Sv(`title`,o.f5),ib(6),Sv(`layout`,o.f17),ib(107),Sv(`title`,o.f6),ib(19),Sv(`type`,o.f18)(`title`,o.f19),ib(19),Sv(`layout`,o.f17),ib(3),Sv(`title`,o.f7),ib(3),Sv(`code`,o.f8)(`language`,o.f3),ib(32),Sv(`code`,o.f9)(`language`,o.f10),ib(6),Sv(`layout`,o.f17),ib(12),Sv(`title`,o.f11),ib(55),Sv(`layout`,o.f17),ib(),Sv(`title`,o.f12),ib(26),Sv(`layout`,o.f17),ib(),Sv(`title`,o.f13),ib(18),Sv(`layout`,o.f17),ib(18),Sv(`layout`,o.f17),ib(),Sv(`title`,o.f14),ib(78),Sv(`title`,o.f15),ib(6),Sv(`code`,o.f16)(`language`,o.f10))},dependencies:[r,p,Lt,V,z,P,H,K,X,Z,ee,ne],encapsulation:2})}};export{me as default};