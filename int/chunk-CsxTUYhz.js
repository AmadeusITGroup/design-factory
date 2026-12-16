import{n as h,t as Y}from"./chunk-DMSgUPBh.js";import{a as Te$1,c as gt$1,d as yt$1,i as Mt$1,l as ht$1,n as Ee$1,o as bt$1,r as Lt$1,s as ft$1,t as Ce$1,u as mt$1}from"./chunk-CRtJVJem.js";import"./chunk-Bv1EfudD.js";import{n as j,t as L}from"./chunk-99ncSIwC.js";import{r as h$1,t as _}from"./chunk-D569mEc9.js";import{t as c}from"./chunk-BYybUDX4.js";import"./chunk-BpFUpAtQ.js";import"./chunk-CtX0248F.js";import{A as M,Ai as en$1,Bt as sr,Cs as lS,Ds as me,Et as er,Fo as Zv,Fs as p_,Io as _N,It as nr,La as Od,Na as Np,Nt as ln$1,Oa as Mv,Pa as Nv,Ps as pS,Qi as EE,Ra as Ov,Si as qe,Ui as $s,Us as sM,Wa as Qa,Wo as bd,Zo as dS,ds as h_,ec as wE,eo as Sp,ga as JS,gs as it$1,gt as Jn,ha as JN,ho as WS,io as TS,is as gS,jt as ir,kt as fn,ls as hS,ms as ib,ni as T,oa as HN,pi as Lt$2,rc as xN,ro as TE,rs as fv,tc as wN,to as Sv,ua as I,vs as jN,wo as Ye,ys as k$,yt as Ot$1,zt as rr}from"./main-D3HUKU6M.js";import"./chunk-DBeo2uN2.js";var fe=class a{constructor(){this.defaultBindingsList=[{value:1,label:`1`},{value:2,label:`2`},{value:3,label:`3`},{value:4,label:`4`},{value:5,label:`5`,disabled:!0}];this.selectedNumber=it$1(this.defaultBindingsList[0])}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-basic`]],decls:19,vars:4,consts:[[1,`mb-5`],[`for`,`exampleSelectNgSelectBasic1`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectBasic1`,`name`,`exampleSelectNgSelectBasic1`,3,`ngModelChange`,`items`,`ngModel`,`searchable`,`clearable`],[`for`,`exampleSelectNativeBasic1`,1,`mb-3`],[`id`,`exampleSelectNativeBasic1`,1,`form-control`,`form-select`,`mb-2`],[`selected`,``],[`value`,`2`],[`value`,`3`],[`value`,`4`],[`value`,`5`,`disabled`,``]],template:function(e,i){e&1&&($s(0,`form`)(1,`div`,0)(2,`df-label`,1),wN(3,`Angular select (recommended)`),bd(),$s(4,`ng-select`,2),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedNumber,d)||(i.selectedNumber=d),d}),bd()(),$s(5,`div`,0)(6,`df-label`,3),wN(7,`Native select`),bd(),$s(8,`select`,4)(9,`option`,5),wN(10,`1`),bd(),$s(11,`option`,6),wN(12,`2`),bd(),$s(13,`option`,7),wN(14,`3`),bd(),$s(15,`option`,8),wN(16,`4`),bd(),$s(17,`option`,9),wN(18,`5`),bd()()()()),e&2&&(ib(4),Sv(`items`,i.defaultBindingsList),TE(`ngModel`,i.selectedNumber),Sv(`searchable`,!1)(`clearable`,!1),h_())},dependencies:[Lt$1,Mt$1,sr,nr,rr,ir,Jn,er,fn,ln$1,M],encapsulation:2})}};function tt(a,o){a&1&&Nv(0,`df-demo-select-deprecated-basic`)}function nt(a,o){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function at(a,o){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var ue=class a{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`select-basic.html`,code:`<form>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectBasic1" class="mb-3">Angular select (recommended)</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectBasic1"
      name="exampleSelectNgSelectBasic1"
      [items]="defaultBindingsList"
      [(ngModel)]="selectedNumber"
      [searchable]="false"
      [clearable]="false"
    />
  </div>
  <div class="mb-5">
    <df-label for="exampleSelectNativeBasic1" class="mb-3">Native select</df-label>
    <select id="exampleSelectNativeBasic1" class="form-control form-select mb-2">
      <option selected>1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
      <option value="5" disabled>5</option>
    </select>
  </div>
</form>
`},{name:`select-basic.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'df-demo-select-deprecated-basic',
  templateUrl: './select-basic.html',
  imports: [NgSelectModule, FormsModule, DfLabel]
})
export class DfdSelectDeprecatedBasic {
  readonly defaultBindingsList = [
    { value: 1, label: '1' },
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5', disabled: true }
  ];
  readonly selectedNumber = signal(this.defaultBindingsList[0]);
}
`}];this.mainImport={name:`DfdSelectDeprecatedBasic`,path:`select-basic`,tag:`df-demo-select-deprecated-basic`};this.componentName=`Select`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,tt,1,0,`ng-template`,null,0,JN),lS(2,nt,2,4,`df-portal-common-demo-compact`,1)(3,at,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[fe,j,L,en$1],encapsulation:2})}};var lt=()=>[];function it(a,o){}function ot(a,o){a&1&&($s(0,`span`,11),wN(1,`, `),bd())}function rt(a,o){if(a&1&&($s(0,`div`,9)(1,`span`,10),wN(2),bd(),lS(3,ot,2,0,`span`,11),bd()),a&2){let e=o.$implicit,i=o.$index,c=WS().items;ib(2),EE(e.login),ib(),dS(i+1<c.length?3:-1)}}function mt(a,o){if(a&1&&($s(0,`div`,9)(1,`span`,10),wN(2),bd()()),a&2){let e=WS().items,i=WS();ib(2),Od(`+`,e.length-i.numberOfItem,` others...`)}}function dt(a,o){if(a&1&&(hS(0,rt,4,2,`div`,9,pS),lS(2,mt,3,1,`div`,9)),a&2){let e=o.items,i=WS();gS(e?e.slice(0,i.numberOfItem):jN(1,lt)),ib(2),dS(e.length>i.numberOfItem?2:-1)}}function ct(a,o){if(a&1&&($s(0,`div`,12)(1,`input`,13),p_(),bd(),$s(2,`span`,14),wN(3),bd()()),a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm;ib(),Sv(`name`,xN(`exampleSelectNgSelectMultiple1-`,c))(`ngModel`,i.selected),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.login)}}var be=class a{constructor(){this.http=I(qe);this.githubUsers=T(this.getGithubAccounts(`anj`));this.selectedUsers2=it$1([]);this.numberOfItem=1}getGithubAccounts(o){return o?this.http.get(`https://api.github.com/search/users?q=${o}`).pipe(Ye(e=>e.items)):Qa([])}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-multiple`]],decls:22,vars:5,consts:[[1,`mb-5`],[`for`,`exampleSelectNgSelectMultiple1`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectMultiple1`,`bindLabel`,`login`,`placeholder`,`Select Github users`,`name`,`exampleSelectNgSelectMultiple1`,3,`ngModelChange`,`items`,`multiple`,`ngModel`,`closeOnSelect`,`clearSearchOnAdd`],[`ng-notfound-tmp`,``],[`ng-multi-label-tmp`,``],[`ng-option-tmp`,``],[`for`,`exampleSelectNativeMultiple1`,1,`mb-3`],[`multiple`,``,`id`,`exampleSelectNativeMultiple1`,1,`form-control`,`form-select`],[`disabled`,``],[1,`ng-value`],[1,`ng-value-label`],[`aria-hidden`,`true`],[1,`form-check`],[`type`,`checkbox`,`aria-hidden`,`true`,1,`form-check-input`,3,`name`,`ngModel`],[1,`form-check-label`,3,`dfOptionHighlight`]],template:function(e,i){e&1&&($s(0,`form`)(1,`div`,0)(2,`df-label`,1),wN(3,`Angular multiple select (recommended)`),bd(),$s(4,`ng-select`,2),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedUsers2,d)||(i.selectedUsers2=d),d}),fv(5,it,0,0,`ng-template`,3)(6,dt,3,2,`ng-template`,4)(7,ct,4,5,`ng-template`,5),bd()(),$s(8,`div`,0)(9,`df-label`,6),wN(10,`Native multiple select`),bd(),$s(11,`select`,7)(12,`option`),wN(13,`1`),bd(),$s(14,`option`),wN(15,`2`),bd(),$s(16,`option`),wN(17,`3`),bd(),$s(18,`option`),wN(19,`4`),bd(),$s(20,`option`,8),wN(21,`5`),bd()()()()),e&2&&(ib(4),Sv(`items`,i.githubUsers())(`multiple`,!0),TE(`ngModel`,i.selectedUsers2),Sv(`closeOnSelect`,!1)(`clearSearchOnAdd`,!0),h_())},dependencies:[Ce$1,Lt$1,Mt$1,gt$1,ft$1,bt$1,sr,nr,rr,ir,Ot$1,Jn,er,fn,ln$1,M],encapsulation:2})}};function st(a,o){a&1&&Nv(0,`df-demo-select-deprecated-multiple`)}function pt(a,o){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function gt(a,o){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var ye=class a{constructor(){this.title=k$(`Regular multiple selection`);this.layout=k$(`default`);this.files=[{name:`select-multiple.html`,code:`<form>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectMultiple1" class="mb-3">Angular multiple select (recommended)</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectMultiple1"
      [items]="githubUsers()"
      [multiple]="true"
      bindLabel="login"
      placeholder="Select Github users"
      name="exampleSelectNgSelectMultiple1"
      [(ngModel)]="selectedUsers2"
      [closeOnSelect]="false"
      [clearSearchOnAdd]="true"
    >
      <ng-template ng-notfound-tmp />
      <ng-template ng-multi-label-tmp let-items="items">
        @for (item of items ? items.slice(0, numberOfItem) : []; track item; let i = $index) {
          <div class="ng-value">
            <span class="ng-value-label">{{ item.login }}</span>
            @if (i + 1 < items.length) {
              <span aria-hidden="true">, </span>
            }
          </div>
        }
        @if (items.length > numberOfItem) {
          <div class="ng-value">
            <span class="ng-value-label">+{{ items.length - numberOfItem }} others...</span>
          </div>
        }
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check">
          <input
            name="exampleSelectNgSelectMultiple1-{{ index }}"
            type="checkbox"
            [ngModel]="item$.selected"
            class="form-check-input"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">{{ item.login }}</span>
        </div>
      </ng-template>
    </ng-select>
  </div>
  <div class="mb-5">
    <df-label for="exampleSelectNativeMultiple1" class="mb-3">Native multiple select</df-label>
    <select multiple="" class="form-control form-select" id="exampleSelectNativeMultiple1">
      <option>1</option>
      <option>2</option>
      <option>3</option>
      <option>4</option>
      <option disabled>5</option>
    </select>
  </div>
</form>
`},{name:`select-multiple.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DfOptionHighlightDirective } from '@design-factory/design-factory/select';
import { NgSelectModule } from '@ng-select/ng-select';
import { toSignal } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'df-demo-select-deprecated-multiple',
  templateUrl: './select-multiple.html',
  imports: [DfOptionHighlightDirective, NgSelectModule, FormsModule, DfLabel]
})
export class DfdSelectDeprecatedMultiple {
  private readonly http = inject(HttpClient);
  readonly githubUsers = toSignal(this.getGithubAccounts('anj'));
  readonly selectedUsers2 = signal<any[]>([]);
  readonly numberOfItem = 1;

  getGithubAccounts(term?: string) {
    if (term) {
      return this.http.get<any>(\`https://api.github.com/search/users?q=\${term}\`).pipe(map((rsp) => rsp.items));
    } else {
      return of([]);
    }
  }
}
`}];this.mainImport={name:`DfdSelectDeprecatedMultiple`,path:`select-multiple`,tag:`df-demo-select-deprecated-multiple`};this.componentName=`Select`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-multiple-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,st,1,0,`ng-template`,null,0,JN),lS(2,pt,2,4,`df-portal-common-demo-compact`,1)(3,gt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[be,j,L,en$1],encapsulation:2})}};var ze=[{id:`5a15b13c36e7a7f00cf0d7cb`,age:23,name:`Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee`,gender:`Female`,company:`ZOLAR`,email:`karynwright@zolar.com`,phone:`+1 (851) 583-2547`},{id:`5a15b13c663ea0af9ad0dae8`,age:25,name:`Mendoza Ruiz`,gender:`Male`,company:`ZYTRAX`,email:`mendozaruiz@zytrax.com`,phone:`+1 (904) 536-2020`},{id:`5a15b13cc9eeb36511d65acf`,age:39,name:`Rosales Russell`,gender:`Male`,company:`ELEMANTRA`,email:`rosalesrussell@elemantra.com`,phone:`+1 (868) 473-3073`},{id:`5a15b13ca51b0aaf8a99c05a`,age:28,name:`Franklin James`,gender:`Male`,company:`CAXT`,email:`franklinjames@caxt.com`,phone:`+1 (868) 539-2984`},{id:`5a15b13cc3b9381ffcb1d6f7`,age:24,name:`Elsa Bradley`,gender:`Female`,company:`MATRIXITY`,email:`elsabradley@matrixity.com`,phone:`+1 (994) 583-3850`},{id:`5a15b13ce58cb6ff62c65164`,age:40,name:`Pearson Thompson`,gender:`Male`,company:`EZENT`,email:`pearsonthompson@ezent.com`,phone:`+1 (917) 537-2178`},{id:`5a15b13c90b95eb68010c86e`,age:32,name:`Ina Pugh`,gender:`Female`,company:`MANTRIX`,email:`inapugh@mantrix.com`,phone:`+1 (917) 450-2372`},{id:`5a15b13c2b1746e12788711f`,age:25,name:`Nguyen Elliott`,gender:`Male`,company:`PORTALINE`,email:`nguyenelliott@portaline.com`,phone:`+1 (905) 491-3377`}];var ft=(a,o)=>[a,o];function ut(a,o){if(a&1&&($s(0,`div`,5)(1,`span`,6),wN(2),bd(),$s(3,`button`,7),Nv(4,`span`,8),bd()()),a&2){let e=o.item,i=o.clear;ib(),Sv(`ngbTooltip`,e.name),ib(),EE(e.name),ib(),Mv(`aria-label`,xN(`Remove `,e.name)),Sv(`dfManageBadgeEventsSelect`,HN(5,ft,i,e))}}function bt(a,o){if(a&1&&($s(0,`div`,9)(1,`input`,10),p_(),bd(),$s(2,`span`,11),wN(3),bd()()),a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm;ib(),Sv(`name`,xN(`exampleSelectNgSelectBadge-`,c))(`ngModel`,i.selected),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.name)}}var Se=class a{constructor(){this.people=it$1(ze);this.selectedPersonId=it$1([ze[3].id])}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-badges`]],decls:7,vars:6,consts:[[1,`mb-5`],[`for`,`exampleSelectNgSelectBadge`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectBadge`,`dfManageNavSelect`,``,`placeholder`,`Select people`,`bindLabel`,`name`,`bindValue`,`id`,`name`,`exampleSelectNgSelectBadge`,3,`ngModelChange`,`items`,`multiple`,`clearable`,`ngModel`,`closeOnSelect`,`clearSearchOnAdd`],[`ng-label-tmp`,``],[`ng-option-tmp`,``],[1,`badge`,`rounded-pill`,`df-closable`,`bg-neutral-soft`,`mw-100`],[`dfTooltipTruncate`,`x`,`container`,`body`,3,`ngbTooltip`],[`type`,`button`,3,`dfManageBadgeEventsSelect`],[`aria-hidden`,`true`,1,`fa-light`,`fa-times`],[1,`form-check`],[`type`,`checkbox`,`aria-hidden`,`true`,1,`form-check-input`,3,`name`,`ngModel`],[1,`form-check-label`,3,`dfOptionHighlight`]],template:function(e,i){e&1&&($s(0,`form`)(1,`div`,0)(2,`df-label`,1),wN(3,`Multiple select with badges`),bd(),$s(4,`ng-select`,2),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedPersonId,d)||(i.selectedPersonId=d),d}),fv(5,ut,5,8,`ng-template`,3)(6,bt,4,5,`ng-template`,4),bd()()()),e&2&&(ib(4),Sv(`items`,i.people())(`multiple`,!0)(`clearable`,!1),TE(`ngModel`,i.selectedPersonId),Sv(`closeOnSelect`,!1)(`clearSearchOnAdd`,!0),h_())},dependencies:[Te$1,Ee$1,Ce$1,Lt$1,Mt$1,gt$1,mt$1,sr,nr,Ot$1,Jn,er,fn,ln$1,h,Y,M],encapsulation:2})}};function yt(a,o){a&1&&Nv(0,`df-demo-select-deprecated-badges`)}function St(a,o){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function ht(a,o){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var he=class a{constructor(){this.title=k$(`Multiple selection with badges`);this.layout=k$(`default`);this.files=[{name:`select-badges-data.ts`,code:`export interface Person {
  id: string;
  age: number;
  name: string;
  gender: string;
  company: string;
  email: string;
  phone: string;
}

export const SELECT_DATA: Person[] = [
  {
    id: '5a15b13c36e7a7f00cf0d7cb',
    age: 23,
    name: 'Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee',
    gender: 'Female',
    company: 'ZOLAR',
    email: 'karynwright@zolar.com',
    phone: '+1 (851) 583-2547'
  },
  {
    id: '5a15b13c663ea0af9ad0dae8',
    age: 25,
    name: 'Mendoza Ruiz',
    gender: 'Male',
    company: 'ZYTRAX',
    email: 'mendozaruiz@zytrax.com',
    phone: '+1 (904) 536-2020'
  },
  {
    id: '5a15b13cc9eeb36511d65acf',
    age: 39,
    name: 'Rosales Russell',
    gender: 'Male',
    company: 'ELEMANTRA',
    email: 'rosalesrussell@elemantra.com',
    phone: '+1 (868) 473-3073'
  },
  {
    id: '5a15b13ca51b0aaf8a99c05a',
    age: 28,
    name: 'Franklin James',
    gender: 'Male',
    company: 'CAXT',
    email: 'franklinjames@caxt.com',
    phone: '+1 (868) 539-2984'
  },
  {
    id: '5a15b13cc3b9381ffcb1d6f7',
    age: 24,
    name: 'Elsa Bradley',
    gender: 'Female',
    company: 'MATRIXITY',
    email: 'elsabradley@matrixity.com',
    phone: '+1 (994) 583-3850'
  },
  {
    id: '5a15b13ce58cb6ff62c65164',
    age: 40,
    name: 'Pearson Thompson',
    gender: 'Male',
    company: 'EZENT',
    email: 'pearsonthompson@ezent.com',
    phone: '+1 (917) 537-2178'
  },
  {
    id: '5a15b13c90b95eb68010c86e',
    age: 32,
    name: 'Ina Pugh',
    gender: 'Female',
    company: 'MANTRIX',
    email: 'inapugh@mantrix.com',
    phone: '+1 (917) 450-2372'
  },
  {
    id: '5a15b13c2b1746e12788711f',
    age: 25,
    name: 'Nguyen Elliott',
    gender: 'Male',
    company: 'PORTALINE',
    email: 'nguyenelliott@portaline.com',
    phone: '+1 (905) 491-3377'
  }
];
`},{name:`select-badges.html`,code:`<form>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectBadge" class="mb-3">Multiple select with badges</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectBadge"
      dfManageNavSelect
      [items]="people()"
      [multiple]="true"
      placeholder="Select people"
      bindLabel="name"
      bindValue="id"
      [clearable]="false"
      [(ngModel)]="selectedPersonId"
      name="exampleSelectNgSelectBadge"
      [closeOnSelect]="false"
      [clearSearchOnAdd]="true"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill df-closable bg-neutral-soft mw-100">
          <span [ngbTooltip]="item.name" dfTooltipTruncate="x" container="body">{{ item.name }}</span>
          <button type="button" attr.aria-label="Remove {{ item.name }}" [dfManageBadgeEventsSelect]="[clear, item]">
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check">
          <input
            name="exampleSelectNgSelectBadge-{{ index }}"
            type="checkbox"
            [ngModel]="item$.selected"
            class="form-check-input"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">{{ item.name }}</span>
        </div>
      </ng-template>
    </ng-select>
  </div>
</form>
`},{name:`select-badges.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import {
  DfManageBadgeEventsDirective,
  DfManageNavSelectDirective,
  DfOptionHighlightDirective
} from '@design-factory/design-factory/select';
import { DfTooltipTruncateDirective } from '@design-factory/design-factory/tooltip';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { FormsModule } from '@angular/forms';
import { Person, SELECT_DATA } from './select-badges-data';

@Component({
  selector: 'df-demo-select-deprecated-badges',
  templateUrl: './select-badges.html',
  imports: [
    DfManageNavSelectDirective,
    DfManageBadgeEventsDirective,
    DfOptionHighlightDirective,
    NgSelectModule,
    FormsModule,
    DfTooltipTruncateDirective,
    NgbTooltip,
    DfLabel
  ]
})
export class DfdSelectDeprecatedBadges {
  readonly people = signal<Person[]>(SELECT_DATA);
  readonly selectedPersonId = signal<string[]>([SELECT_DATA[3].id]);
}
`}];this.mainImport={name:`DfdSelectDeprecatedBadges`,path:`select-badges`,tag:`df-demo-select-deprecated-badges`};this.componentName=`Select`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-badges-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,yt,1,0,`ng-template`,null,0,JN),lS(2,St,2,4,`df-portal-common-demo-compact`,1)(3,ht,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[Se,j,L,en$1],encapsulation:2})}};var de=[{id:`5a15b13c36e7a7f00cf0d7cb`,age:23,name:`Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee`,gender:`Female`,company:`ZOLAR`,email:`karynwright@zolar.com`,phone:`+1 (851) 583-2547`},{id:`5a15b13c663ea0af9ad0dae8`,age:25,name:`Mendoza Ruiz`,gender:`Male`,company:`ZYTRAX`,email:`mendozaruiz@zytrax.com`,phone:`+1 (904) 536-2020`},{id:`5a15b13cc9eeb36511d65acf`,age:39,name:`Rosales Russell`,gender:`Male`,company:`ELEMANTRA`,email:`rosalesrussell@elemantra.com`,phone:`+1 (868) 473-3073`},{id:`5a15b13ca51b0aaf8a99c05a`,age:28,name:`Franklin James`,gender:`Male`,company:`CAXT`,email:`franklinjames@caxt.com`,phone:`+1 (868) 539-2984`},{id:`5a15b13cc3b9381ffcb1d6f7`,age:24,name:`Elsa Bradley`,gender:`Female`,company:`MATRIXITY`,email:`elsabradley@matrixity.com`,phone:`+1 (994) 583-3850`},{id:`5a15b13ce58cb6ff62c65164`,age:40,name:`Pearson Thompson`,gender:`Male`,company:`EZENT`,email:`pearsonthompson@ezent.com`,phone:`+1 (917) 537-2178`},{id:`5a15b13c90b95eb68010c86e`,age:32,name:`Ina Pugh`,gender:`Female`,company:`MANTRIX`,email:`inapugh@mantrix.com`,phone:`+1 (917) 450-2372`},{id:`5a15b13c2b1746e12788711f`,age:25,name:`Nguyen Elliott`,gender:`Male`,company:`PORTALINE`,email:`nguyenelliott@portaline.com`,phone:`+1 (905) 491-3377`}];function vt(a,o){if(a&1&&($s(0,`span`,14),wN(1),bd()),a&2){let e=o.item;ib(),EE(e.name)}}var ve=class a{constructor(){this.defaultBindingsList=[{value:1,label:`1`},{value:2,label:`2`},{value:3,label:`3`},{value:4,label:`4`},{value:5,label:`5`,disabled:!0}];this.selectedNumberDisabled=it$1(this.defaultBindingsList[0]);this.people=it$1(de);this.selectedPeopleDisabled=it$1([de[0].id,de[1].id,de[2].id])}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-disabled`]],decls:34,vars:12,consts:[[1,`mb-5`],[`for`,`exampleSelectNgSelectDisabled1`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectDisabled1`,`name`,`exampleSelectNgSelectDisabled1`,`disabled`,``,3,`ngModelChange`,`ngModel`,`items`,`searchable`,`clearable`,`closeOnSelect`],[`for`,`exampleSelectNgSelectDisabled2`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectDisabled2`,`name`,`exampleSelectNgSelectDisabled2`,`disabled`,``,`bindLabel`,`name`,`bindValue`,`id`,3,`ngModelChange`,`multiple`,`ngModel`,`items`,`searchable`,`clearable`,`isOpen`,`closeOnSelect`],[`ng-label-tmp`,``],[`for`,`exampleSelectNativeDisabled1`,1,`mb-3`],[`id`,`exampleSelectNativeDisabled1`,`disabled`,``,1,`form-select`],[`selected`,``],[`value`,`2`],[`value`,`3`],[`value`,`4`],[`for`,`exampleSelectNativeDisabled2`,1,`mb-3`],[`multiple`,``,`id`,`exampleSelectNativeDisabled2`,`disabled`,``,1,`form-select`],[1,`badge`,`rounded-pill`,`bg-neutral-soft`,`disabled`]],template:function(e,i){e&1&&($s(0,`form`)(1,`div`,0)(2,`df-label`,1),wN(3,`Disabled Angular select`),bd(),$s(4,`ng-select`,2),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedNumberDisabled,d)||(i.selectedNumberDisabled=d),d}),bd()(),$s(5,`div`,0)(6,`df-label`,3),wN(7,`Disabled multiple select with badges`),bd(),$s(8,`ng-select`,4),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedPeopleDisabled,d)||(i.selectedPeopleDisabled=d),d}),fv(9,vt,2,1,`ng-template`,5),bd()(),$s(10,`div`,0)(11,`df-label`,6),wN(12,`Disabled native select`),bd(),$s(13,`select`,7)(14,`option`,8),wN(15,`1`),bd(),$s(16,`option`,9),wN(17,`2`),bd(),$s(18,`option`,10),wN(19,`3`),bd(),$s(20,`option`,11),wN(21,`4`),bd()()(),$s(22,`div`)(23,`df-label`,12),wN(24,`Disabled native multiple select`),bd(),$s(25,`select`,13)(26,`option`,8),wN(27,`1`),bd(),$s(28,`option`,9),wN(29,`2`),bd(),$s(30,`option`,10),wN(31,`3`),bd(),$s(32,`option`,11),wN(33,`4`),bd()()()()),e&2&&(ib(4),TE(`ngModel`,i.selectedNumberDisabled),Sv(`items`,i.defaultBindingsList)(`searchable`,!1)(`clearable`,!1)(`closeOnSelect`,!1),h_(),ib(4),Sv(`multiple`,!0),TE(`ngModel`,i.selectedPeopleDisabled),Sv(`items`,i.people())(`searchable`,!1)(`clearable`,!1)(`isOpen`,!1)(`closeOnSelect`,!1),h_())},dependencies:[Lt$1,Mt$1,mt$1,sr,nr,rr,ir,Jn,er,fn,ln$1,M],encapsulation:2})}};function Dt(a,o){a&1&&Nv(0,`df-demo-select-deprecated-disabled`)}function Nt(a,o){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function xt(a,o){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var De=class a{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`select-disabled-data.ts`,code:`export interface Person {
  id: string;
  age: number;
  name: string;
  gender: string;
  company: string;
  email: string;
  phone: string;
}

export const SELECT_DATA: Person[] = [
  {
    id: '5a15b13c36e7a7f00cf0d7cb',
    age: 23,
    name: 'Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee',
    gender: 'Female',
    company: 'ZOLAR',
    email: 'karynwright@zolar.com',
    phone: '+1 (851) 583-2547'
  },
  {
    id: '5a15b13c663ea0af9ad0dae8',
    age: 25,
    name: 'Mendoza Ruiz',
    gender: 'Male',
    company: 'ZYTRAX',
    email: 'mendozaruiz@zytrax.com',
    phone: '+1 (904) 536-2020'
  },
  {
    id: '5a15b13cc9eeb36511d65acf',
    age: 39,
    name: 'Rosales Russell',
    gender: 'Male',
    company: 'ELEMANTRA',
    email: 'rosalesrussell@elemantra.com',
    phone: '+1 (868) 473-3073'
  },
  {
    id: '5a15b13ca51b0aaf8a99c05a',
    age: 28,
    name: 'Franklin James',
    gender: 'Male',
    company: 'CAXT',
    email: 'franklinjames@caxt.com',
    phone: '+1 (868) 539-2984'
  },
  {
    id: '5a15b13cc3b9381ffcb1d6f7',
    age: 24,
    name: 'Elsa Bradley',
    gender: 'Female',
    company: 'MATRIXITY',
    email: 'elsabradley@matrixity.com',
    phone: '+1 (994) 583-3850'
  },
  {
    id: '5a15b13ce58cb6ff62c65164',
    age: 40,
    name: 'Pearson Thompson',
    gender: 'Male',
    company: 'EZENT',
    email: 'pearsonthompson@ezent.com',
    phone: '+1 (917) 537-2178'
  },
  {
    id: '5a15b13c90b95eb68010c86e',
    age: 32,
    name: 'Ina Pugh',
    gender: 'Female',
    company: 'MANTRIX',
    email: 'inapugh@mantrix.com',
    phone: '+1 (917) 450-2372'
  },
  {
    id: '5a15b13c2b1746e12788711f',
    age: 25,
    name: 'Nguyen Elliott',
    gender: 'Male',
    company: 'PORTALINE',
    email: 'nguyenelliott@portaline.com',
    phone: '+1 (905) 491-3377'
  }
];
`},{name:`select-disabled.html`,code:`<form>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectDisabled1" class="mb-3">Disabled Angular select</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectDisabled1"
      name="exampleSelectNgSelectDisabled1"
      disabled
      [(ngModel)]="selectedNumberDisabled"
      [items]="defaultBindingsList"
      [searchable]="false"
      [clearable]="false"
      [closeOnSelect]="false"
    />
  </div>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectDisabled2" class="mb-3">Disabled multiple select with badges</df-label>
    <ng-select
      [multiple]="true"
      labelForId="exampleSelectNgSelectDisabled2"
      name="exampleSelectNgSelectDisabled2"
      disabled
      [(ngModel)]="selectedPeopleDisabled"
      [items]="people()"
      [searchable]="false"
      [clearable]="false"
      [isOpen]="false"
      bindLabel="name"
      bindValue="id"
      [closeOnSelect]="false"
    >
      <ng-template ng-label-tmp let-item="item">
        <span class="badge rounded-pill bg-neutral-soft disabled">{{ item.name }}</span>
      </ng-template>
    </ng-select>
  </div>
  <div class="mb-5">
    <df-label for="exampleSelectNativeDisabled1" class="mb-3">Disabled native select</df-label>
    <select id="exampleSelectNativeDisabled1" class="form-select" disabled>
      <option selected>1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
    </select>
  </div>
  <div>
    <df-label for="exampleSelectNativeDisabled2" class="mb-3">Disabled native multiple select</df-label>
    <select multiple="" id="exampleSelectNativeDisabled2" class="form-select" disabled>
      <option selected>1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
    </select>
  </div>
</form>
`},{name:`select-disabled.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { Person, SELECT_DATA } from './select-disabled-data';

@Component({
  selector: 'df-demo-select-deprecated-disabled',
  templateUrl: './select-disabled.html',
  imports: [NgSelectModule, FormsModule, DfLabel]
})
export class DfdSelectDeprecatedDisabled {
  // Disabled Angular select
  readonly defaultBindingsList = [
    { value: 1, label: '1' },
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5', disabled: true }
  ];

  readonly selectedNumberDisabled = signal(this.defaultBindingsList[0]);

  // Disabled multiple select with badges
  readonly people = signal<Person[]>(SELECT_DATA);
  readonly selectedPeopleDisabled = signal<string[]>([SELECT_DATA[0].id, SELECT_DATA[1].id, SELECT_DATA[2].id]);
}
`}];this.mainImport={name:`DfdSelectDeprecatedDisabled`,path:`select-disabled`,tag:`df-demo-select-deprecated-disabled`};this.componentName=`Select`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Dt,1,0,`ng-template`,null,0,JN),lS(2,Nt,2,4,`df-portal-common-demo-compact`,1)(3,xt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[ve,j,L,en$1],encapsulation:2})}};var ce=[{id:`5a15b13c36e7a7f00cf0d7cb`,age:23,name:`Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee`,gender:`Female`,company:`ZOLAR`,email:`karynwright@zolar.com`,phone:`+1 (851) 583-2547`},{id:`5a15b13c663ea0af9ad0dae8`,age:25,name:`Mendoza Ruiz`,gender:`Male`,company:`ZYTRAX`,email:`mendozaruiz@zytrax.com`,phone:`+1 (904) 536-2020`},{id:`5a15b13cc9eeb36511d65acf`,age:39,name:`Rosales Russell`,gender:`Male`,company:`ELEMANTRA`,email:`rosalesrussell@elemantra.com`,phone:`+1 (868) 473-3073`},{id:`5a15b13ca51b0aaf8a99c05a`,age:28,name:`Franklin James`,gender:`Male`,company:`CAXT`,email:`franklinjames@caxt.com`,phone:`+1 (868) 539-2984`},{id:`5a15b13cc3b9381ffcb1d6f7`,age:24,name:`Elsa Bradley`,gender:`Female`,company:`MATRIXITY`,email:`elsabradley@matrixity.com`,phone:`+1 (994) 583-3850`},{id:`5a15b13ce58cb6ff62c65164`,age:40,name:`Pearson Thompson`,gender:`Male`,company:`EZENT`,email:`pearsonthompson@ezent.com`,phone:`+1 (917) 537-2178`},{id:`5a15b13c90b95eb68010c86e`,age:32,name:`Ina Pugh`,gender:`Female`,company:`MANTRIX`,email:`inapugh@mantrix.com`,phone:`+1 (917) 450-2372`},{id:`5a15b13c2b1746e12788711f`,age:25,name:`Nguyen Elliott`,gender:`Male`,company:`PORTALINE`,email:`nguyenelliott@portaline.com`,phone:`+1 (905) 491-3377`}];function _t(a,o){if(a&1&&($s(0,`span`,6),wN(1),bd()),a&2){let e=o.item;ib(),EE(e.name)}}var Ne=class a{constructor(){this.defaultBindingsList=[{value:1,label:`1`},{value:2,label:`2`},{value:3,label:`3`},{value:4,label:`4`},{value:5,label:`5`,disabled:!0}];this.selectedNumberReadonly=it$1(this.defaultBindingsList[0]);this.people=it$1(ce);this.selectedPeopleReadonly=it$1([ce[0].id,ce[1].id,ce[2].id])}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-readonly`]],decls:10,vars:16,consts:[[1,`mb-5`],[`for`,`exampleSelectNgSelectReadonly1`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectReadonly1`,`name`,`exampleSelectNgSelectReadonly1`,1,`df-ng-select-readonly`,3,`ngModelChange`,`readonly`,`ngModel`,`items`,`searchable`,`clearable`,`isOpen`,`closeOnSelect`],[`for`,`exampleSelectNgSelectReadonly2`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectReadonly2`,`name`,`exampleSelectNgSelectReadonly2`,`bindLabel`,`name`,`bindValue`,`id`,1,`df-ng-select-readonly`,3,`ngModelChange`,`multiple`,`readonly`,`ngModel`,`items`,`searchable`,`clearable`,`isOpen`,`closeOnSelect`,`clearSearchOnAdd`],[`ng-label-tmp`,``],[1,`badge`,`rounded-pill`,`bg-neutral-soft`]],template:function(e,i){e&1&&($s(0,`form`)(1,`div`,0)(2,`df-label`,1),wN(3,`Readonly Angular select`),bd(),$s(4,`ng-select`,2),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedNumberReadonly,d)||(i.selectedNumberReadonly=d),d}),bd()(),$s(5,`div`,0)(6,`df-label`,3),wN(7,`Readonly multiple select with badges`),bd(),$s(8,`ng-select`,4),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedPeopleReadonly,d)||(i.selectedPeopleReadonly=d),d}),fv(9,_t,2,1,`ng-template`,5),bd()()()),e&2&&(ib(4),Sv(`readonly`,!0),TE(`ngModel`,i.selectedNumberReadonly),Sv(`items`,i.defaultBindingsList)(`searchable`,!1)(`clearable`,!1)(`isOpen`,!1)(`closeOnSelect`,!1),h_(),ib(4),Sv(`multiple`,!0)(`readonly`,!0),TE(`ngModel`,i.selectedPeopleReadonly),Sv(`items`,i.people())(`searchable`,!1)(`clearable`,!1)(`isOpen`,!1)(`closeOnSelect`,!1)(`clearSearchOnAdd`,!0),h_())},dependencies:[Lt$1,Mt$1,mt$1,sr,nr,Jn,er,fn,ln$1,M],encapsulation:2})}};function Tt(a,o){a&1&&Nv(0,`df-demo-select-deprecated-readonly`)}function Mt(a,o){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Ct(a,o){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var xe=class a{constructor(){this.title=k$(`Readonly`);this.layout=k$(`default`);this.files=[{name:`select-readonly-data.ts`,code:`export interface Person {
  id: string;
  age: number;
  name: string;
  gender: string;
  company: string;
  email: string;
  phone: string;
}

export const SELECT_DATA: Person[] = [
  {
    id: '5a15b13c36e7a7f00cf0d7cb',
    age: 23,
    name: 'Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee',
    gender: 'Female',
    company: 'ZOLAR',
    email: 'karynwright@zolar.com',
    phone: '+1 (851) 583-2547'
  },
  {
    id: '5a15b13c663ea0af9ad0dae8',
    age: 25,
    name: 'Mendoza Ruiz',
    gender: 'Male',
    company: 'ZYTRAX',
    email: 'mendozaruiz@zytrax.com',
    phone: '+1 (904) 536-2020'
  },
  {
    id: '5a15b13cc9eeb36511d65acf',
    age: 39,
    name: 'Rosales Russell',
    gender: 'Male',
    company: 'ELEMANTRA',
    email: 'rosalesrussell@elemantra.com',
    phone: '+1 (868) 473-3073'
  },
  {
    id: '5a15b13ca51b0aaf8a99c05a',
    age: 28,
    name: 'Franklin James',
    gender: 'Male',
    company: 'CAXT',
    email: 'franklinjames@caxt.com',
    phone: '+1 (868) 539-2984'
  },
  {
    id: '5a15b13cc3b9381ffcb1d6f7',
    age: 24,
    name: 'Elsa Bradley',
    gender: 'Female',
    company: 'MATRIXITY',
    email: 'elsabradley@matrixity.com',
    phone: '+1 (994) 583-3850'
  },
  {
    id: '5a15b13ce58cb6ff62c65164',
    age: 40,
    name: 'Pearson Thompson',
    gender: 'Male',
    company: 'EZENT',
    email: 'pearsonthompson@ezent.com',
    phone: '+1 (917) 537-2178'
  },
  {
    id: '5a15b13c90b95eb68010c86e',
    age: 32,
    name: 'Ina Pugh',
    gender: 'Female',
    company: 'MANTRIX',
    email: 'inapugh@mantrix.com',
    phone: '+1 (917) 450-2372'
  },
  {
    id: '5a15b13c2b1746e12788711f',
    age: 25,
    name: 'Nguyen Elliott',
    gender: 'Male',
    company: 'PORTALINE',
    email: 'nguyenelliott@portaline.com',
    phone: '+1 (905) 491-3377'
  }
];
`},{name:`select-readonly.html`,code:`<form>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectReadonly1" class="mb-3">Readonly Angular select</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectReadonly1"
      [readonly]="true"
      class="df-ng-select-readonly"
      name="exampleSelectNgSelectReadonly1"
      [(ngModel)]="selectedNumberReadonly"
      [items]="defaultBindingsList"
      [searchable]="false"
      [clearable]="false"
      [isOpen]="false"
      [closeOnSelect]="false"
    />
  </div>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectReadonly2" class="mb-3">Readonly multiple select with badges</df-label>
    <ng-select
      [multiple]="true"
      [readonly]="true"
      class="df-ng-select-readonly"
      labelForId="exampleSelectNgSelectReadonly2"
      name="exampleSelectNgSelectReadonly2"
      [(ngModel)]="selectedPeopleReadonly"
      [items]="people()"
      [searchable]="false"
      [clearable]="false"
      [isOpen]="false"
      bindLabel="name"
      bindValue="id"
      [closeOnSelect]="false"
      [clearSearchOnAdd]="true"
    >
      <ng-template ng-label-tmp let-item="item">
        <span class="badge rounded-pill bg-neutral-soft">{{ item.name }}</span>
      </ng-template>
    </ng-select>
  </div>
</form>
`},{name:`select-readonly.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { Person, SELECT_DATA } from './select-readonly-data';

@Component({
  selector: 'df-demo-select-deprecated-readonly',
  templateUrl: './select-readonly.html',
  imports: [NgSelectModule, FormsModule, DfLabel]
})
export class DfdSelectDeprecatedReadonly {
  // Disabled Angular select
  readonly defaultBindingsList = [
    { value: 1, label: '1' },
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5', disabled: true }
  ];

  readonly selectedNumberReadonly = signal(this.defaultBindingsList[0]);

  // Disabled multi-select with badges
  readonly people = signal<Person[]>(SELECT_DATA);
  readonly selectedPeopleReadonly = signal<string[]>([SELECT_DATA[0].id, SELECT_DATA[1].id, SELECT_DATA[2].id]);
}
`}];this.mainImport={name:`DfdSelectDeprecatedReadonly`,path:`select-readonly`,tag:`df-demo-select-deprecated-readonly`};this.componentName=`Select`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-readonly-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Tt,1,0,`ng-template`,null,0,JN),lS(2,Mt,2,4,`df-portal-common-demo-compact`,1)(3,Ct,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[Ne,j,L,en$1],encapsulation:2})}};var ee=[{id:`5a15b13c36e7a7f00cf0d7cb`,age:23,name:`Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee`,gender:`Female`,company:`ZOLAR`,email:`karynwright@zolar.com`,phone:`+1 (851) 583-2547`},{id:`5a15b13c663ea0af9ad0dae8`,age:25,name:`Mendoza Ruiz`,gender:`Male`,company:`ZYTRAX`,email:`mendozaruiz@zytrax.com`,phone:`+1 (904) 536-2020`},{id:`5a15b13cc9eeb36511d65acf`,age:39,name:`Rosales Russell`,gender:`Male`,company:`ELEMANTRA`,email:`rosalesrussell@elemantra.com`,phone:`+1 (868) 473-3073`},{id:`5a15b13ca51b0aaf8a99c05a`,age:28,name:`Franklin James`,gender:`Male`,company:`CAXT`,email:`franklinjames@caxt.com`,phone:`+1 (868) 539-2984`},{id:`5a15b13cc3b9381ffcb1d6f7`,age:24,name:`Elsa Bradley`,gender:`Female`,company:`MATRIXITY`,email:`elsabradley@matrixity.com`,phone:`+1 (994) 583-3850`},{id:`5a15b13ce58cb6ff62c65164`,age:40,name:`Pearson Thompson`,gender:`Male`,company:`EZENT`,email:`pearsonthompson@ezent.com`,phone:`+1 (917) 537-2178`},{id:`5a15b13c90b95eb68010c86e`,age:32,name:`Ina Pugh`,gender:`Female`,company:`MANTRIX`,email:`inapugh@mantrix.com`,phone:`+1 (917) 450-2372`},{id:`5a15b13c2b1746e12788711f`,age:25,name:`Nguyen Elliott`,gender:`Male`,company:`PORTALINE`,email:`nguyenelliott@portaline.com`,phone:`+1 (905) 491-3377`}];var et=(a,o)=>[a,o];function Et(a,o){if(a&1&&($s(0,`div`,19)(1,`span`,20),wN(2),bd(),$s(3,`button`,21),Nv(4,`span`,22),bd()()),a&2){let e=o.item,i=o.clear;ib(),Sv(`ngbTooltip`,e.name),ib(),EE(e.name),ib(),Mv(`aria-label`,xN(`Remove `,e.name)),Sv(`dfManageBadgeEventsSelect`,HN(5,et,i,e))}}function At(a,o){if(a&1&&($s(0,`div`,23)(1,`input`,24),p_(),bd(),$s(2,`span`,25),wN(3),bd()()),a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm;ib(),Sv(`name`,xN(`exampleSelectNgSelectValidation4-`,c))(`ngModel`,i.selected),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.name)}}function It(a,o){if(a&1&&($s(0,`div`,26)(1,`span`,20),wN(2),bd(),$s(3,`button`,21),Nv(4,`span`,22),bd()()),a&2){let e=o.item,i=o.clear;ib(),Sv(`ngbTooltip`,e.name),ib(),EE(e.name),ib(),Mv(`aria-label`,xN(`Remove `,e.name)),Sv(`dfManageBadgeEventsSelect`,HN(5,et,i,e))}}function Lt(a,o){if(a&1&&($s(0,`div`,23)(1,`input`,24),p_(),bd(),$s(2,`span`,25),wN(3),bd()()),a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm;ib(),Sv(`name`,xN(`exampleSelectNgSelectValidation5-`,c))(`ngModel`,i.selected),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.name)}}var _e=class a{constructor(){this.defaultBindingsList=[{value:1,label:`1`},{value:2,label:`2`},{value:3,label:`3`},{value:4,label:`4`},{value:5,label:`5`,disabled:!0}];this.selectedNumber=it$1(this.defaultBindingsList[0]);this.people=it$1(ee);this.selectedPeople1=it$1([ee[0].id,ee[1].id]);this.selectedPeople2=it$1([ee[0].id,ee[1].id]);this.selectedPeople3=it$1([ee[0].id,ee[1].id])}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-validation`]],decls:59,vars:20,consts:[[1,`mt-3`],[1,`mb-5`],[`for`,`exampleSelectNgSelectValidation1`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectValidation1`,`name`,`exampleSelectNgSelectValidation1`,3,`ngModelChange`,`ngModel`,`items`,`searchable`,`clearable`,`closeOnSelect`],[`for`,`exampleSelectNgSelectValidation2`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectValidation2`,`name`,`exampleSelectNgSelectValidation2`,`aria-describedby`,`ng-select-error`,1,`is-invalid`,3,`ngModelChange`,`ngModel`,`items`,`searchable`,`clearable`,`closeOnSelect`],[`id`,`ng-select-error`,1,`invalid-feedback`,`d-block`],[`for`,`exampleSelectNgSelectValidation4`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectValidation4`,`dfManageNavSelect`,``,`placeholder`,`Multi select`,`bindLabel`,`name`,`bindValue`,`id`,`name`,`exampleSelectNgSelectValidation4`,3,`ngModelChange`,`items`,`multiple`,`ngModel`,`closeOnSelect`,`clearSearchOnAdd`],[`ng-label-tmp`,``],[`ng-option-tmp`,``],[`for`,`exampleSelectNgSelectValidation5`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectValidation5`,`dfManageNavSelect`,``,`placeholder`,`Multi select`,`bindLabel`,`name`,`bindValue`,`id`,`name`,`exampleSelectNgSelectValidation5`,`aria-describedby`,`multi-select-error`,1,`is-invalid`,3,`ngModelChange`,`items`,`multiple`,`ngModel`,`closeOnSelect`,`clearSearchOnAdd`],[`id`,`multi-select-error`,1,`invalid-feedback`,`d-block`],[`for`,`exampleSelectNativeValidation1`,1,`mb-3`],[`id`,`exampleSelectNativeValidation1`,1,`form-select`],[`for`,`exampleSelectNativeValidation2`,1,`mb-3`],[`id`,`exampleSelectNativeValidation2`,`aria-describedby`,`select-error`,1,`form-select`,`is-invalid`],[`id`,`select-error`,1,`invalid-feedback`],[1,`badge`,`rounded-pill`,`df-closable`,`bg-neutral-soft`,`mw-100`],[`dfTooltipTruncate`,`x`,`container`,`body`,3,`ngbTooltip`],[`type`,`button`,3,`dfManageBadgeEventsSelect`],[`aria-hidden`,`true`,1,`fa-light`,`fa-times`],[1,`form-check`],[`type`,`checkbox`,`aria-hidden`,`true`,1,`form-check-input`,3,`name`,`ngModel`],[1,`form-check-label`,3,`dfOptionHighlight`],[1,`badge`,`rounded-pill`,`df-closable`,`bg-danger`,`mw-100`]],template:function(e,i){e&1&&($s(0,`h3`,0),wN(1,`Angular select`),bd(),$s(2,`form`)(3,`h4`),wN(4,`Success`),bd(),$s(5,`div`,1)(6,`df-label`,2),wN(7,`Label`),bd(),$s(8,`ng-select`,3),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedNumber,d)||(i.selectedNumber=d),d}),bd()(),$s(9,`h4`),wN(10,`Error`),bd(),$s(11,`div`,1)(12,`df-label`,4),wN(13,`Label`),bd(),$s(14,`ng-select`,5),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedNumber,d)||(i.selectedNumber=d),d}),bd(),$s(15,`div`,6),wN(16,`Please provide a valid selection.`),bd()()(),$s(17,`h3`,0),wN(18,`Multiple select with badges`),bd(),$s(19,`form`)(20,`h4`),wN(21,`Success`),bd(),$s(22,`div`,1)(23,`df-label`,7),wN(24,`Label`),bd(),$s(25,`ng-select`,8),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedPeople1,d)||(i.selectedPeople1=d),d}),fv(26,Et,5,8,`ng-template`,9)(27,At,4,5,`ng-template`,10),bd()(),$s(28,`h4`),wN(29,`Error`),bd(),$s(30,`div`,1)(31,`df-label`,11),wN(32,`Label`),bd(),$s(33,`ng-select`,12),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedPeople2,d)||(i.selectedPeople2=d),d}),fv(34,It,5,8,`ng-template`,9)(35,Lt,4,5,`ng-template`,10),bd(),$s(36,`div`,13),wN(37,`Please provide a valid state.`),bd()()(),$s(38,`h3`),wN(39,`Native select`),bd(),$s(40,`form`)(41,`h4`),wN(42,`Success`),bd(),$s(43,`div`,1)(44,`df-label`,14),wN(45,`Label`),bd(),$s(46,`select`,15)(47,`option`),wN(48,`1`),bd()()(),$s(49,`h4`),wN(50,`Error`),bd(),$s(51,`div`,1)(52,`df-label`,16),wN(53,`Label`),bd(),$s(54,`select`,17)(55,`option`),wN(56,`1`),bd()(),$s(57,`div`,18),wN(58,`Please provide a valid selection.`),bd()()()),e&2&&(ib(8),TE(`ngModel`,i.selectedNumber),Sv(`items`,i.defaultBindingsList)(`searchable`,!1)(`clearable`,!1)(`closeOnSelect`,!0),h_(),ib(6),TE(`ngModel`,i.selectedNumber),Sv(`items`,i.defaultBindingsList)(`searchable`,!1)(`clearable`,!1)(`closeOnSelect`,!0),h_(),ib(11),Sv(`items`,i.people())(`multiple`,!0),TE(`ngModel`,i.selectedPeople1),Sv(`closeOnSelect`,!0)(`clearSearchOnAdd`,!0),h_(),ib(8),Sv(`items`,i.people())(`multiple`,!0),TE(`ngModel`,i.selectedPeople2),Sv(`closeOnSelect`,!0)(`clearSearchOnAdd`,!0),h_())},dependencies:[Te$1,Ee$1,Ce$1,Lt$1,Mt$1,gt$1,mt$1,sr,nr,rr,ir,Ot$1,Jn,er,fn,ln$1,Y,h,M],encapsulation:2})}};function Ft(a,o){a&1&&Nv(0,`df-demo-select-deprecated-validation`)}function Pt(a,o){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Ot(a,o){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var Te=class a{constructor(){this.title=k$(`Validation`);this.layout=k$(`default`);this.files=[{name:`select-validation-data.ts`,code:`export interface Person {
  id: string;
  age: number;
  name: string;
  gender: string;
  company: string;
  email: string;
  phone: string;
}

export const SELECT_DATA: Person[] = [
  {
    id: '5a15b13c36e7a7f00cf0d7cb',
    age: 23,
    name: 'Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee',
    gender: 'Female',
    company: 'ZOLAR',
    email: 'karynwright@zolar.com',
    phone: '+1 (851) 583-2547'
  },
  {
    id: '5a15b13c663ea0af9ad0dae8',
    age: 25,
    name: 'Mendoza Ruiz',
    gender: 'Male',
    company: 'ZYTRAX',
    email: 'mendozaruiz@zytrax.com',
    phone: '+1 (904) 536-2020'
  },
  {
    id: '5a15b13cc9eeb36511d65acf',
    age: 39,
    name: 'Rosales Russell',
    gender: 'Male',
    company: 'ELEMANTRA',
    email: 'rosalesrussell@elemantra.com',
    phone: '+1 (868) 473-3073'
  },
  {
    id: '5a15b13ca51b0aaf8a99c05a',
    age: 28,
    name: 'Franklin James',
    gender: 'Male',
    company: 'CAXT',
    email: 'franklinjames@caxt.com',
    phone: '+1 (868) 539-2984'
  },
  {
    id: '5a15b13cc3b9381ffcb1d6f7',
    age: 24,
    name: 'Elsa Bradley',
    gender: 'Female',
    company: 'MATRIXITY',
    email: 'elsabradley@matrixity.com',
    phone: '+1 (994) 583-3850'
  },
  {
    id: '5a15b13ce58cb6ff62c65164',
    age: 40,
    name: 'Pearson Thompson',
    gender: 'Male',
    company: 'EZENT',
    email: 'pearsonthompson@ezent.com',
    phone: '+1 (917) 537-2178'
  },
  {
    id: '5a15b13c90b95eb68010c86e',
    age: 32,
    name: 'Ina Pugh',
    gender: 'Female',
    company: 'MANTRIX',
    email: 'inapugh@mantrix.com',
    phone: '+1 (917) 450-2372'
  },
  {
    id: '5a15b13c2b1746e12788711f',
    age: 25,
    name: 'Nguyen Elliott',
    gender: 'Male',
    company: 'PORTALINE',
    email: 'nguyenelliott@portaline.com',
    phone: '+1 (905) 491-3377'
  }
];
`},{name:`select-validation.html`,code:`<h3 class="mt-3">Angular select</h3>
<form>
  <h4>Success</h4>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectValidation1" class="mb-3">Label</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectValidation1"
      name="exampleSelectNgSelectValidation1"
      [(ngModel)]="selectedNumber"
      [items]="defaultBindingsList"
      [searchable]="false"
      [clearable]="false"
      [closeOnSelect]="true"
    />
  </div>
  <h4>Error</h4>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectValidation2" class="mb-3">Label</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectValidation2"
      name="exampleSelectNgSelectValidation2"
      class="is-invalid"
      [(ngModel)]="selectedNumber"
      [items]="defaultBindingsList"
      [searchable]="false"
      [clearable]="false"
      [closeOnSelect]="true"
      aria-describedby="ng-select-error"
    />
    <div class="invalid-feedback d-block" id="ng-select-error">Please provide a valid selection.</div>
  </div>
</form>

<h3 class="mt-3">Multiple select with badges</h3>
<form>
  <h4>Success</h4>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectValidation4" class="mb-3">Label</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectValidation4"
      dfManageNavSelect
      [items]="people()"
      [multiple]="true"
      placeholder="Multi select"
      bindLabel="name"
      bindValue="id"
      [(ngModel)]="selectedPeople1"
      name="exampleSelectNgSelectValidation4"
      [closeOnSelect]="true"
      [clearSearchOnAdd]="true"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <!-- You can put logic here on the class depending on item status to display differents badges -->
        <div class="badge rounded-pill df-closable bg-neutral-soft mw-100">
          <span [ngbTooltip]="item.name" dfTooltipTruncate="x" container="body">{{ item.name }}</span>
          <button type="button" attr.aria-label="Remove {{ item.name }}" [dfManageBadgeEventsSelect]="[clear, item]">
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check">
          <input
            name="exampleSelectNgSelectValidation4-{{ index }}"
            type="checkbox"
            [ngModel]="item$.selected"
            class="form-check-input"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">{{ item.name }}</span>
        </div>
      </ng-template>
    </ng-select>
  </div>
  <h4>Error</h4>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectValidation5" class="mb-3">Label</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectValidation5"
      dfManageNavSelect
      [items]="people()"
      [multiple]="true"
      placeholder="Multi select"
      bindLabel="name"
      bindValue="id"
      [(ngModel)]="selectedPeople2"
      name="exampleSelectNgSelectValidation5"
      class="is-invalid"
      [closeOnSelect]="true"
      [clearSearchOnAdd]="true"
      aria-describedby="multi-select-error"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <!-- You can put logic here on the class depending on item status to display differents badges -->
        <div class="badge rounded-pill df-closable bg-danger mw-100">
          <span [ngbTooltip]="item.name" dfTooltipTruncate="x" container="body">{{ item.name }}</span>
          <button type="button" attr.aria-label="Remove {{ item.name }}" [dfManageBadgeEventsSelect]="[clear, item]">
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check">
          <input
            name="exampleSelectNgSelectValidation5-{{ index }}"
            type="checkbox"
            [ngModel]="item$.selected"
            class="form-check-input"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">{{ item.name }}</span>
        </div>
      </ng-template>
    </ng-select>
    <div class="invalid-feedback d-block" id="multi-select-error">Please provide a valid state.</div>
  </div>
</form>

<h3>Native select</h3>
<form>
  <h4>Success</h4>
  <div class="mb-5">
    <df-label for="exampleSelectNativeValidation1" class="mb-3">Label</df-label>
    <select class="form-select" id="exampleSelectNativeValidation1">
      <option>1</option>
    </select>
  </div>
  <h4>Error</h4>
  <div class="mb-5">
    <df-label for="exampleSelectNativeValidation2" class="mb-3">Label</df-label>
    <select class="form-select is-invalid" id="exampleSelectNativeValidation2" aria-describedby="select-error">
      <option>1</option>
    </select>
    <div class="invalid-feedback" id="select-error">Please provide a valid selection.</div>
  </div>
</form>
`},{name:`select-validation.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import {
  DfManageBadgeEventsDirective,
  DfManageNavSelectDirective,
  DfOptionHighlightDirective
} from '@design-factory/design-factory/select';
import { DfTooltipTruncateDirective } from '@design-factory/design-factory/tooltip';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { FormsModule } from '@angular/forms';
import { Person, SELECT_DATA } from './select-validation-data';

@Component({
  selector: 'df-demo-select-deprecated-validation',
  templateUrl: './select-validation.html',
  imports: [
    DfManageNavSelectDirective,
    DfManageBadgeEventsDirective,
    DfOptionHighlightDirective,
    NgSelectModule,
    FormsModule,
    NgbTooltip,
    DfTooltipTruncateDirective,
    DfLabel
  ]
})
export class DfdSelectDeprecatedValidation {
  // Angular select
  readonly defaultBindingsList = [
    { value: 1, label: '1' },
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5', disabled: true }
  ];
  readonly selectedNumber = signal(this.defaultBindingsList[0]);

  // Multiple select with badges
  readonly people = signal<Person[]>(SELECT_DATA);
  readonly selectedPeople1 = signal<string[]>([SELECT_DATA[0].id, SELECT_DATA[1].id]);
  readonly selectedPeople2 = signal<string[]>([SELECT_DATA[0].id, SELECT_DATA[1].id]);
  readonly selectedPeople3 = signal<string[]>([SELECT_DATA[0].id, SELECT_DATA[1].id]);
}
`}];this.mainImport={name:`DfdSelectDeprecatedValidation`,path:`select-validation`,tag:`df-demo-select-deprecated-validation`};this.componentName=`Select`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-validation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Ft,1,0,`ng-template`,null,0,JN),lS(2,Pt,2,4,`df-portal-common-demo-compact`,1)(3,Ot,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[_e,j,L,en$1],encapsulation:2})}};var Me=[{id:`5a15b13c36e7a7f00cf0d7cb`,age:23,name:`Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee`,gender:`Female`,company:`ZOLAR`,email:`karynwright@zolar.com`,phone:`+1 (851) 583-2547`},{id:`5a15b13c663ea0af9ad0dae8`,age:25,name:`Mendoza Ruiz`,gender:`Male`,company:`ZYTRAX`,email:`mendozaruiz@zytrax.com`,phone:`+1 (904) 536-2020`},{id:`5a15b13cc9eeb36511d65acf`,age:39,name:`Rosales Russell`,gender:`Male`,company:`ELEMANTRA`,email:`rosalesrussell@elemantra.com`,phone:`+1 (868) 473-3073`},{id:`5a15b13ca51b0aaf8a99c05a`,age:28,name:`Franklin James`,gender:`Male`,company:`CAXT`,email:`franklinjames@caxt.com`,phone:`+1 (868) 539-2984`},{id:`5a15b13cc3b9381ffcb1d6f7`,age:24,name:`Elsa Bradley`,gender:`Female`,company:`MATRIXITY`,email:`elsabradley@matrixity.com`,phone:`+1 (994) 583-3850`},{id:`5a15b13ce58cb6ff62c65164`,age:40,name:`Pearson Thompson`,gender:`Male`,company:`EZENT`,email:`pearsonthompson@ezent.com`,phone:`+1 (917) 537-2178`},{id:`5a15b13c90b95eb68010c86e`,age:32,name:`Ina Pugh`,gender:`Female`,company:`MANTRIX`,email:`inapugh@mantrix.com`,phone:`+1 (917) 450-2372`},{id:`5a15b13c2b1746e12788711f`,age:25,name:`Nguyen Elliott`,gender:`Male`,company:`PORTALINE`,email:`nguyenelliott@portaline.com`,phone:`+1 (905) 491-3377`}];var Ce=[{isCity:!1,airportName:`Beauvais Tille`,cityName:`Paris`,iataCode:`BVA`,country:`France`},{isCity:!1,airportName:`Chalons Vatry`,cityName:`Paris`,iataCode:`XCR`,country:`France`},{isCity:!1,airportName:`Charles De Gaulle`,cityName:`Paris`,iataCode:`CDG`,country:`France`},{isCity:!1,airportName:`Le Bourget`,cityName:`Paris`,iataCode:`LBG`,country:`France`},{isCity:!1,airportName:`Orly`,cityName:`Paris`,iataCode:`ORY`,country:`France`}];var se=(a,o)=>[a,o];var ke=()=>[];function wt(a,o){if(a&1&&($s(0,`div`,18)(1,`span`,19),wN(2),bd(),$s(3,`button`,20),Nv(4,`span`,21),bd()()),a&2){let e=o.item,i=o.clear;ib(),Sv(`ngbTooltip`,e.name),ib(),EE(e.name),ib(),Mv(`aria-label`,xN(`Remove `,e.name)),Sv(`dfManageBadgeEventsSelect`,HN(5,se,i,e))}}function Rt(a,o){if(a&1&&($s(0,`div`,22)(1,`input`,23),p_(),bd(),$s(2,`span`,24),wN(3),bd()()),a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm;ib(),Sv(`name`,xN(`exampleSelectNgSelectFeatures1-item-`,c))(`ngModel`,i.selected),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.name)}}function zt(a,o){if(a&1&&wN(0),a&2){let e=o.item;Od(` `,e.gender)}}function kt(a,o){if(a&1&&($s(0,`div`,22),wN(1),bd()),a&2){let e=o.item;ib(),EE(e.name)}}function Bt(a,o){if(a&1&&($s(0,`div`,25)(1,`div`,18)(2,`span`,19),wN(3),bd(),$s(4,`button`,20),Nv(5,`span`,21),bd()()()),a&2){let e=o.$implicit,i=WS().clear;ib(2),Sv(`ngbTooltip`,e.name),ib(),EE(e.name),ib(),Mv(`aria-label`,xN(`Remove `,e.name)),Sv(`dfManageBadgeEventsSelect`,HN(5,se,i,e))}}function Vt(a,o){if(a&1&&hS(0,Bt,6,8,`div`,25,pS),a&2){let e=o.items;gS(e||jN(0,ke))}}function Wt(a,o){if(a&1&&wN(0),a&2){let e=o.item;Od(` `,e.gender)}}function Ht(a,o){if(a&1&&($s(0,`div`,26)(1,`input`,23),p_(),bd(),$s(2,`span`,24),wN(3),bd()()),a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm;ib(),Sv(`name`,xN(`exampleSelectNgSelectFeatures3-`,c))(`ngModel`,i.selected),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.name)}}function Xt(a,o){if(a&1&&($s(0,`div`,25)(1,`div`,27),wN(2),$s(3,`button`,20),Nv(4,`span`,21),bd()()()),a&2){let e=o.$implicit,i=WS().clear;ib(2),Od(` `,e.airportName||e.cityName,` `),ib(),Mv(`aria-label`,xN(`Remove `,e.airportName||e.cityName)),Sv(`dfManageBadgeEventsSelect`,HN(4,se,i,e))}}function $t(a,o){if(a&1&&hS(0,Xt,5,7,`div`,25,pS),a&2){let e=o.items;gS(e||jN(0,ke))}}function Gt(a,o){if(a&1){let e=TS();$s(0,`div`,22)(1,`input`,28),p_(),wE(`ngModelChange`,function(c){let d=Sp(e).item$;return _N(d.selected,c)||(d.selected=c),Np(c)}),bd(),$s(2,`span`,24),wN(3),bd()()}if(a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm,Fe=WS();ib(),Sv(`id`,xN(`exampleSelectNgSelectFeatures4-group-`,c))(`name`,xN(`exampleSelectNgSelectFeatures4-group-`,c)),TE(`ngModel`,i.selected),Sv(`indeterminate`,Fe.isIndeterminate(i)),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.airportName)}}function jt(a,o){if(a&1&&($s(0,`div`,26)(1,`input`,23),p_(),bd(),$s(2,`span`,24),wN(3),bd()()),a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm;ib(),Sv(`name`,xN(`exampleSelectNgSelectFeatures4-`,c))(`ngModel`,i.selected),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.airportName)}}function Zt(a,o){if(a&1&&($s(0,`div`,25)(1,`div`,27),wN(2),$s(3,`button`,20),Nv(4,`span`,21),bd()()()),a&2){let e=o.$implicit,i=WS().clear;ib(2),Od(` `,e.airportName||e.cityName,` `),ib(),Mv(`aria-label`,xN(`Remove `,e.airportName||e.cityName)),Sv(`dfManageBadgeEventsSelect`,HN(4,se,i,e))}}function Yt(a,o){if(a&1&&hS(0,Zt,5,7,`div`,25,pS),a&2){let e=o.items;gS(e||jN(0,ke))}}function Ut(a,o){if(a&1){let e=TS();$s(0,`div`,22)(1,`input`,28),p_(),wE(`ngModelChange`,function(c){let d=Sp(e).item$;return _N(d.selected,c)||(d.selected=c),Np(c)}),bd(),$s(2,`span`,24),Nv(3,`span`,29),wN(4),bd()()}if(a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm,Fe=WS();ib(),Sv(`id`,xN(`exampleSelectNgSelectFeatures5-group-`,c))(`name`,xN(`exampleSelectNgSelectFeatures5-group-`,c)),TE(`ngModel`,i.selected),Sv(`indeterminate`,Fe.isIndeterminate(i)),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(2),EE(e.airportName)}}function Kt(a,o){if(a&1&&($s(0,`div`,30),Nv(1,`span`,31),$s(2,`div`,22)(3,`input`,23),p_(),bd(),$s(4,`span`,24),wN(5),bd()()()),a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm;ib(3),Sv(`name`,xN(`6-`,c))(`ngModel`,i.selected),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.airportName)}}function Jt(a,o){if(a&1&&($s(0,`div`,27),wN(1),$s(2,`button`,20),Nv(3,`span`,21),bd()()),a&2){let e=o.item,i=o.clear;ib(),Od(` `,e.name,` `),ib(),Mv(`aria-label`,xN(`Remove `,e.name)),Sv(`dfManageBadgeEventsSelect`,HN(4,se,i,e))}}function qt(a,o){if(a&1&&($s(0,`div`,22)(1,`input`,23),p_(),bd(),$s(2,`span`,24),wN(3),bd()()),a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm;ib(),Sv(`name`,xN(`exampleSelectNgSelectFeatures6-`,c))(`ngModel`,i.selected),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.name)}}function Qt(a,o){if(a&1&&(wN(0,` Create new: "`),$s(1,`strong`),wN(2),bd(),wN(3,`" `)),a&2){let e=o.searchTerm;ib(2),EE(e)}}var en=3;var Ee=class a{constructor(){this.people=it$1(Me);this.selectedPersonId=it$1([Me[3].id]);this.selectedPersonId2=it$1([Me[1].id]);this.selectedPersonIdTitle=it$1([]);this.airportsData=it$1(Ce);this.airportsCityData=it$1([{isCity:!0,airportName:`Paris, France - All Airports`,cityName:`Paris`,iataCode:`PAR`,country:`France`}]);this.selectedAirport=it$1([Ce[1].iataCode]);this.selectedAirportTemplate=it$1([Ce[1].iataCode]);this.searchTerm=it$1(``);this.people3Loading=it$1(!1);this.selectedPeople=it$1([]);this.people3=me(()=>{let o=this.searchTerm().toLowerCase(),e=this.selectedPeople(),i=[{id:`1`,name:`ADT`},{id:`2`,name:`LNN`},{id:`3`,name:`CHD`}];return i=i.filter(c=>!e.some(d=>d.id===c.id)),i=i.concat(e),o&&(i=i.filter(c=>c.name.toLowerCase().includes(o))),i});this.groupValueFn=o=>this.airportsCityData().filter(e=>e.cityName===o)[0];this.addTagPromise=o=>new Promise(e=>{this.people3Loading.set(!0),setTimeout(()=>{e({id:(++en).toString(),name:o}),this.people3Loading.set(!1)},1e3)})}isIndeterminate(o){if(o.selected)return!1;if(o.children){let e=o.children.length,i=o.children.filter(c=>c.selected).length;return i>0&&e>i}return!1}onSearch(o){this.people3Loading.set(!0),setTimeout(()=>{this.searchTerm.set(o),this.people3Loading.set(!1)},200)}refreshList(){this.searchTerm.set(``)}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-features`]],decls:58,vars:44,consts:[[1,`mb-5`],[`for`,`exampleSelectNgSelectFeatures1`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectFeatures1`,`dfManageNavSelect`,``,`placeholder`,`Select people`,`bindLabel`,`name`,`bindValue`,`id`,`name`,`exampleSelectNgSelectFeatures1`,3,`ngModelChange`,`items`,`multiple`,`ngModel`,`closeOnSelect`,`clearSearchOnAdd`],[`ng-label-tmp`,``],[`ng-option-tmp`,``],[`for`,`exampleSelectNgSelectFeatures2`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectFeatures2`,`placeholder`,`Select airports`,`bindLabel`,`name`,`groupBy`,`gender`,`bindValue`,`id`,`name`,`exampleSelectNgSelectFeatures2`,3,`ngModelChange`,`items`,`selectableGroup`,`closeOnSelect`,`searchable`,`clearSearchOnAdd`,`ngModel`,`clearable`],[`ng-optgroup-tmp`,``],[`for`,`exampleSelectNgSelectFeatures3`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectFeatures3`,`dfManageNavSelect`,``,`placeholder`,`Select airports`,`bindLabel`,`name`,`groupBy`,`gender`,`bindValue`,`id`,`name`,`exampleSelectNgSelectFeatures3`,3,`ngModelChange`,`items`,`multiple`,`selectableGroup`,`closeOnSelect`,`searchable`,`clearSearchOnAdd`,`ngModel`],[`ng-multi-label-tmp`,``],[`for`,`exampleSelectNgSelectFeatures4`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectFeatures4`,`dfManageNavSelect`,``,`placeholder`,`Select airports`,`bindLabel`,`airportName`,`groupBy`,`cityName`,`bindValue`,`iataCode`,`name`,`exampleSelectNgSelectFeatures4`,3,`ngModelChange`,`items`,`multiple`,`groupValue`,`selectableGroupAsModel`,`selectableGroup`,`closeOnSelect`,`searchable`,`clearSearchOnAdd`,`ngModel`],[`for`,`exampleSelectNgSelectFeatures5`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectFeatures5`,`dfManageNavSelect`,``,`placeholder`,`Select airports`,`bindLabel`,`airportName`,`groupBy`,`cityName`,`bindValue`,`iataCode`,`name`,`exampleSelectNgSelectFeatures5`,3,`ngModelChange`,`items`,`multiple`,`groupValue`,`selectableGroupAsModel`,`selectableGroup`,`closeOnSelect`,`searchable`,`clearSearchOnAdd`,`ngModel`],[`for`,`exampleSelectNgSelectFeatures6`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectFeatures6`,`dfManageNavSelect`,``,`bindLabel`,`name`,`placeholder`,`Select PTC`,`name`,`exampleSelectNgSelectFeatures6`,3,`search`,`ngModelChange`,`close`,`items`,`addTag`,`multiple`,`loading`,`ngModel`,`clearSearchOnAdd`,`closeOnSelect`],[`ng-tag-tmp`,``],[1,`badge`,`rounded-pill`,`df-closable`,`bg-neutral-soft`,`mw-100`],[`dfTooltipTruncate`,`x`,`container`,`body`,3,`ngbTooltip`],[`type`,`button`,3,`dfManageBadgeEventsSelect`],[`aria-hidden`,`true`,1,`fa-light`,`fa-times`],[1,`form-check`],[`type`,`checkbox`,`aria-hidden`,`true`,1,`form-check-input`,3,`name`,`ngModel`],[1,`form-check-label`,3,`dfOptionHighlight`],[1,`ng-value`],[1,`form-check`,`ms-3`],[1,`badge`,`rounded-pill`,`df-closable`,`bg-neutral-soft`],[`type`,`checkbox`,`aria-hidden`,`true`,1,`form-check-input`,3,`ngModelChange`,`id`,`name`,`ngModel`,`indeterminate`],[1,`fa-plane`,`df-icon-template-plane`,`mt-1`,`me-2`],[1,`d-flex`,`align-items-center`],[1,`fa-level-up`,`df-icon-template-arrow`,`fa-solid`,`me-3`,`ms-1`,`df-transform-r-90`]],template:function(e,i){e&1&&($s(0,`h3`),wN(1,`Clearable`),bd(),$s(2,`form`)(3,`div`,0)(4,`df-label`,1),wN(5,`Multi-select clearable`),bd(),$s(6,`ng-select`,2),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedPersonId,d)||(i.selectedPersonId=d),d}),fv(7,wt,5,8,`ng-template`,3)(8,Rt,4,5,`ng-template`,4),bd()()(),$s(9,`h3`),wN(10,`With title`),bd(),$s(11,`form`)(12,`div`,0)(13,`df-label`,5),wN(14,`Single-select with title`),bd(),$s(15,`ng-select`,6),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedPersonIdTitle,d)||(i.selectedPersonIdTitle=d),d}),fv(16,zt,1,1,`ng-template`,7)(17,kt,2,1,`ng-template`,4),bd()()(),$s(18,`h3`),wN(19,`With title and badges`),bd(),$s(20,`form`)(21,`div`,0)(22,`df-label`,8),wN(23,`Multi-select with badges and title`),bd(),$s(24,`ng-select`,9),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedPersonId2,d)||(i.selectedPersonId2=d),d}),fv(25,Vt,2,1,`ng-template`,10)(26,Wt,1,1,`ng-template`,7)(27,Ht,4,5,`ng-template`,4),bd()()(),$s(28,`h3`),wN(29,`With grouping`),bd(),$s(30,`form`)(31,`div`,0)(32,`df-label`,11),wN(33,`Multi-select with badges and grouping`),bd(),$s(34,`ng-select`,12),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedAirport,d)||(i.selectedAirport=d),d}),fv(35,$t,2,1,`ng-template`,10)(36,Gt,4,8,`ng-template`,7)(37,jt,4,5,`ng-template`,4),bd()()(),$s(38,`h3`),wN(39,`With template`),bd(),$s(40,`form`)(41,`div`,0)(42,`df-label`,13),wN(43,`Multi-select with badges and template`),bd(),$s(44,`ng-select`,14),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedAirportTemplate,d)||(i.selectedAirportTemplate=d),d}),fv(45,Yt,2,1,`ng-template`,10)(46,Ut,5,8,`ng-template`,7)(47,Kt,6,5,`ng-template`,4),bd()()(),$s(48,`h3`),wN(49,`With the ability to add new options`),bd(),$s(50,`form`)(51,`div`)(52,`df-label`,15),wN(53,`Multi-select with badges and the ability to create new options by typing in the search field`),bd(),$s(54,`ng-select`,16),p_(),Zv(`search`,function(d){return i.onSearch(d.term)}),wE(`ngModelChange`,function(d){return _N(i.selectedPeople,d)||(i.selectedPeople=d),d}),Zv(`close`,function(){return i.refreshList()}),fv(55,Jt,4,7,`ng-template`,3)(56,qt,4,5,`ng-template`,4)(57,Qt,4,1,`ng-template`,17),bd()()()),e&2&&(ib(6),Sv(`items`,i.people())(`multiple`,!0),TE(`ngModel`,i.selectedPersonId),Sv(`closeOnSelect`,!1)(`clearSearchOnAdd`,!0),h_(),ib(9),Sv(`items`,i.people())(`selectableGroup`,!1)(`closeOnSelect`,!0)(`searchable`,!0)(`clearSearchOnAdd`,!0),TE(`ngModel`,i.selectedPersonIdTitle),Sv(`clearable`,!1),h_(),ib(9),Sv(`items`,i.people())(`multiple`,!0)(`selectableGroup`,!1)(`closeOnSelect`,!1)(`searchable`,!0)(`clearSearchOnAdd`,!0),TE(`ngModel`,i.selectedPersonId2),h_(),ib(10),Sv(`items`,i.airportsData())(`multiple`,!0)(`groupValue`,i.groupValueFn)(`selectableGroupAsModel`,!1)(`selectableGroup`,!0)(`closeOnSelect`,!1)(`searchable`,!0)(`clearSearchOnAdd`,!0),TE(`ngModel`,i.selectedAirport),h_(),ib(10),Sv(`items`,i.airportsData())(`multiple`,!0)(`groupValue`,i.groupValueFn)(`selectableGroupAsModel`,!1)(`selectableGroup`,!0)(`closeOnSelect`,!1)(`searchable`,!0)(`clearSearchOnAdd`,!0),TE(`ngModel`,i.selectedAirportTemplate),h_(),ib(10),Sv(`items`,i.people3())(`addTag`,i.addTagPromise)(`multiple`,!0)(`loading`,i.people3Loading()),TE(`ngModel`,i.selectedPeople),Sv(`clearSearchOnAdd`,!0)(`closeOnSelect`,!1),h_())},dependencies:[Te$1,Ee$1,Ce$1,Lt$1,Mt$1,ht$1,gt$1,mt$1,ft$1,yt$1,sr,nr,Ot$1,Jn,er,fn,ln$1,h,Y,M],encapsulation:2})}};function tn(a,o){a&1&&Nv(0,`df-demo-select-deprecated-features`)}function nn(a,o){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function an(a,o){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var Ae=class a{constructor(){this.title=k$(`Other features`);this.layout=k$(`default`);this.files=[{name:`select-features-data.ts`,code:`export interface Person {
  id: string;
  age: number;
  name: string;
  gender: string;
  company: string;
  email: string;
  phone: string;
}

export interface AirportData {
  isCity: boolean;
  airportName?: string;
  cityName: string;
  iataCode: string;
  country: string;
}

export interface Seat {
  id: string;
  name: string;
  disabled?: boolean;
}

export const SELECT_PEOPLE_DATA: Person[] = [
  {
    id: '5a15b13c36e7a7f00cf0d7cb',
    age: 23,
    name: 'Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee',
    gender: 'Female',
    company: 'ZOLAR',
    email: 'karynwright@zolar.com',
    phone: '+1 (851) 583-2547'
  },
  {
    id: '5a15b13c663ea0af9ad0dae8',
    age: 25,
    name: 'Mendoza Ruiz',
    gender: 'Male',
    company: 'ZYTRAX',
    email: 'mendozaruiz@zytrax.com',
    phone: '+1 (904) 536-2020'
  },
  {
    id: '5a15b13cc9eeb36511d65acf',
    age: 39,
    name: 'Rosales Russell',
    gender: 'Male',
    company: 'ELEMANTRA',
    email: 'rosalesrussell@elemantra.com',
    phone: '+1 (868) 473-3073'
  },
  {
    id: '5a15b13ca51b0aaf8a99c05a',
    age: 28,
    name: 'Franklin James',
    gender: 'Male',
    company: 'CAXT',
    email: 'franklinjames@caxt.com',
    phone: '+1 (868) 539-2984'
  },
  {
    id: '5a15b13cc3b9381ffcb1d6f7',
    age: 24,
    name: 'Elsa Bradley',
    gender: 'Female',
    company: 'MATRIXITY',
    email: 'elsabradley@matrixity.com',
    phone: '+1 (994) 583-3850'
  },
  {
    id: '5a15b13ce58cb6ff62c65164',
    age: 40,
    name: 'Pearson Thompson',
    gender: 'Male',
    company: 'EZENT',
    email: 'pearsonthompson@ezent.com',
    phone: '+1 (917) 537-2178'
  },
  {
    id: '5a15b13c90b95eb68010c86e',
    age: 32,
    name: 'Ina Pugh',
    gender: 'Female',
    company: 'MANTRIX',
    email: 'inapugh@mantrix.com',
    phone: '+1 (917) 450-2372'
  },
  {
    id: '5a15b13c2b1746e12788711f',
    age: 25,
    name: 'Nguyen Elliott',
    gender: 'Male',
    company: 'PORTALINE',
    email: 'nguyenelliott@portaline.com',
    phone: '+1 (905) 491-3377'
  }
];

export const SELECT_AIRPORT_DATA: AirportData[] = [
  {
    isCity: false,
    airportName: 'Beauvais Tille',
    cityName: 'Paris',
    iataCode: 'BVA',
    country: 'France'
  },
  {
    isCity: false,
    airportName: 'Chalons Vatry',
    cityName: 'Paris',
    iataCode: 'XCR',
    country: 'France'
  },
  {
    isCity: false,
    airportName: 'Charles De Gaulle',
    cityName: 'Paris',
    iataCode: 'CDG',
    country: 'France'
  },
  {
    isCity: false,
    airportName: 'Le Bourget',
    cityName: 'Paris',
    iataCode: 'LBG',
    country: 'France'
  },
  {
    isCity: false,
    airportName: 'Orly',
    cityName: 'Paris',
    iataCode: 'ORY',
    country: 'France'
  }
];
`},{name:`select-features.html`,code:`<h3>Clearable</h3>
<form>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectFeatures1" class="mb-3">Multi-select clearable</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectFeatures1"
      dfManageNavSelect
      [items]="people()"
      [multiple]="true"
      placeholder="Select people"
      bindLabel="name"
      bindValue="id"
      [(ngModel)]="selectedPersonId"
      name="exampleSelectNgSelectFeatures1"
      [closeOnSelect]="false"
      [clearSearchOnAdd]="true"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill df-closable bg-neutral-soft mw-100">
          <span [ngbTooltip]="item.name" dfTooltipTruncate="x" container="body">{{ item.name }}</span>
          <button type="button" attr.aria-label="Remove {{ item.name }}" [dfManageBadgeEventsSelect]="[clear, item]">
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check">
          <input
            name="exampleSelectNgSelectFeatures1-item-{{ index }}"
            type="checkbox"
            [ngModel]="item$.selected"
            class="form-check-input"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">{{ item.name }}</span>
        </div>
      </ng-template>
    </ng-select>
  </div>
</form>

<h3>With title</h3>
<form>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectFeatures2" class="mb-3">Single-select with title</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectFeatures2"
      [items]="people()"
      placeholder="Select airports"
      bindLabel="name"
      groupBy="gender"
      [selectableGroup]="false"
      [closeOnSelect]="true"
      bindValue="id"
      [searchable]="true"
      [clearSearchOnAdd]="true"
      [(ngModel)]="selectedPersonIdTitle"
      name="exampleSelectNgSelectFeatures2"
      [clearable]="false"
    >
      <ng-template ng-optgroup-tmp let-item="item" let-item$="item$" let-index="index"> {{ item.gender }}</ng-template>
      <ng-template ng-option-tmp let-item="item">
        <div class="form-check">{{ item.name }}</div>
      </ng-template>
    </ng-select>
  </div>
</form>

<h3>With title and badges</h3>
<form>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectFeatures3" class="mb-3">Multi-select with badges and title</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectFeatures3"
      dfManageNavSelect
      [items]="people()"
      [multiple]="true"
      placeholder="Select airports"
      bindLabel="name"
      groupBy="gender"
      [selectableGroup]="false"
      [closeOnSelect]="false"
      bindValue="id"
      [searchable]="true"
      [clearSearchOnAdd]="true"
      [(ngModel)]="selectedPersonId2"
      name="exampleSelectNgSelectFeatures3"
    >
      <ng-template ng-multi-label-tmp let-items="items" let-clear="clear">
        @for (item of items || []; track item) {
          <div class="ng-value">
            <div class="badge rounded-pill df-closable bg-neutral-soft mw-100">
              <span [ngbTooltip]="item.name" dfTooltipTruncate="x" container="body">{{ item.name }}</span>
              <button
                type="button"
                attr.aria-label="Remove {{ item.name }}"
                [dfManageBadgeEventsSelect]="[clear, item]"
              >
                <span aria-hidden="true" class="fa-light fa-times"></span>
              </button>
            </div>
          </div>
        }
      </ng-template>
      <ng-template ng-optgroup-tmp let-item="item" let-item$="item$" let-index="index"> {{ item.gender }}</ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check ms-3">
          <input
            name="exampleSelectNgSelectFeatures3-{{ index }}"
            type="checkbox"
            [ngModel]="item$.selected"
            class="form-check-input"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">{{ item.name }}</span>
        </div>
      </ng-template>
    </ng-select>
  </div>
</form>

<h3>With grouping</h3>
<form>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectFeatures4" class="mb-3">Multi-select with badges and grouping</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectFeatures4"
      dfManageNavSelect
      [items]="airportsData()"
      [multiple]="true"
      placeholder="Select airports"
      bindLabel="airportName"
      groupBy="cityName"
      [groupValue]="groupValueFn"
      [selectableGroupAsModel]="false"
      [selectableGroup]="true"
      [closeOnSelect]="false"
      bindValue="iataCode"
      [searchable]="true"
      [clearSearchOnAdd]="true"
      [(ngModel)]="selectedAirport"
      name="exampleSelectNgSelectFeatures4"
    >
      <ng-template ng-multi-label-tmp let-items="items" let-clear="clear">
        @for (item of items || []; track item) {
          <div class="ng-value">
            <div class="badge rounded-pill df-closable bg-neutral-soft">
              {{ item.airportName || item.cityName }}
              <button
                type="button"
                attr.aria-label="Remove {{ item.airportName || item.cityName }}"
                [dfManageBadgeEventsSelect]="[clear, item]"
              >
                <span aria-hidden="true" class="fa-light fa-times"></span>
              </button>
            </div>
          </div>
        }
      </ng-template>
      <ng-template ng-optgroup-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check">
          <input
            id="exampleSelectNgSelectFeatures4-group-{{ index }}"
            class="form-check-input"
            name="exampleSelectNgSelectFeatures4-group-{{ index }}"
            type="checkbox"
            [(ngModel)]="item$.selected"
            [indeterminate]="isIndeterminate(item$)"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">{{ item.airportName }}</span>
        </div>
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check ms-3">
          <input
            name="exampleSelectNgSelectFeatures4-{{ index }}"
            type="checkbox"
            [ngModel]="item$.selected"
            class="form-check-input"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">{{ item.airportName }}</span>
        </div>
      </ng-template>
    </ng-select>
  </div>
</form>

<h3>With template</h3>
<form>
  <div class="mb-5">
    <df-label for="exampleSelectNgSelectFeatures5" class="mb-3">Multi-select with badges and template</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectFeatures5"
      dfManageNavSelect
      [items]="airportsData()"
      [multiple]="true"
      placeholder="Select airports"
      bindLabel="airportName"
      groupBy="cityName"
      [groupValue]="groupValueFn"
      [selectableGroupAsModel]="false"
      [selectableGroup]="true"
      [closeOnSelect]="false"
      bindValue="iataCode"
      [searchable]="true"
      [clearSearchOnAdd]="true"
      [(ngModel)]="selectedAirportTemplate"
      name="exampleSelectNgSelectFeatures5"
    >
      <ng-template ng-multi-label-tmp let-items="items" let-clear="clear">
        @for (item of items || []; track item) {
          <div class="ng-value">
            <div class="badge rounded-pill df-closable bg-neutral-soft">
              {{ item.airportName || item.cityName }}
              <button
                type="button"
                attr.aria-label="Remove {{ item.airportName || item.cityName }}"
                [dfManageBadgeEventsSelect]="[clear, item]"
              >
                <span aria-hidden="true" class="fa-light fa-times"></span>
              </button>
            </div>
          </div>
        }
      </ng-template>
      <ng-template ng-optgroup-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check">
          <input
            id="exampleSelectNgSelectFeatures5-group-{{ index }}"
            class="form-check-input"
            name="exampleSelectNgSelectFeatures5-group-{{ index }}"
            type="checkbox"
            [(ngModel)]="item$.selected"
            [indeterminate]="isIndeterminate(item$)"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">
            <!-- You need to manually remove the text-decoration and add the color and margin you want -->
            <span class="fa-plane df-icon-template-plane mt-1 me-2"></span>{{ item.airportName }}</span
          >
        </div>
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="d-flex align-items-center">
          <span class="fa-level-up df-icon-template-arrow fa-solid me-3 ms-1 df-transform-r-90"></span>
          <div class="form-check">
            <input
              name="6-{{ index }}"
              type="checkbox"
              [ngModel]="item$.selected"
              class="form-check-input"
              aria-hidden="true"
            />
            <span class="form-check-label" [dfOptionHighlight]="search">{{ item.airportName }}</span>
          </div>
        </div>
      </ng-template>
    </ng-select>
  </div>
</form>

<h3>With the ability to add new options</h3>
<form>
  <div>
    <df-label for="exampleSelectNgSelectFeatures6" class="mb-3"
      >Multi-select with badges and the ability to create new options by typing in the search field</df-label
    >
    <ng-select
      labelForId="exampleSelectNgSelectFeatures6"
      dfManageNavSelect
      [items]="people3()"
      bindLabel="name"
      [addTag]="addTagPromise"
      [multiple]="true"
      placeholder="Select PTC"
      [loading]="people3Loading()"
      (search)="onSearch($event.term)"
      [(ngModel)]="selectedPeople"
      [clearSearchOnAdd]="true"
      [closeOnSelect]="false"
      name="exampleSelectNgSelectFeatures6"
      (close)="refreshList()"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill df-closable bg-neutral-soft">
          {{ item.name }}
          <button type="button" attr.aria-label="Remove {{ item.name }}" [dfManageBadgeEventsSelect]="[clear, item]">
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check">
          <input
            name="exampleSelectNgSelectFeatures6-{{ index }}"
            type="checkbox"
            [ngModel]="item$.selected"
            class="form-check-input"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">{{ item.name }}</span>
        </div>
      </ng-template>
      <ng-template ng-tag-tmp let-search="searchTerm">
        Create new: "<strong>{{ search }}</strong
        >"
      </ng-template>
    </ng-select>
  </div>
</form>
`},{name:`select-features.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, computed, signal } from '@angular/core';
import {
  DfManageBadgeEventsDirective,
  DfManageNavSelectDirective,
  DfOptionHighlightDirective
} from '@design-factory/design-factory/select';
import { DfTooltipTruncateDirective } from '@design-factory/design-factory/tooltip';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { FormsModule } from '@angular/forms';
import { Person, AirportData, Seat, SELECT_PEOPLE_DATA, SELECT_AIRPORT_DATA } from './select-features-data';
let seatId = 3;

@Component({
  selector: 'df-demo-select-deprecated-features',
  templateUrl: './select-features.html',
  imports: [
    DfManageNavSelectDirective,
    DfManageBadgeEventsDirective,
    DfOptionHighlightDirective,
    NgSelectModule,
    FormsModule,
    DfTooltipTruncateDirective,
    NgbTooltip,
    DfLabel
  ]
})
export class DfdSelectDeprecatedFeatures {
  // With badges and title
  readonly people = signal<Person[]>(SELECT_PEOPLE_DATA);
  readonly selectedPersonId = signal<string[]>([SELECT_PEOPLE_DATA[3].id]);
  readonly selectedPersonId2 = signal<string[]>([SELECT_PEOPLE_DATA[1].id]);
  readonly selectedPersonIdTitle = signal<string[]>([]);

  // With badges grouping and template
  readonly airportsData = signal<AirportData[]>(SELECT_AIRPORT_DATA);
  readonly airportsCityData = signal<AirportData[]>([
    {
      isCity: true,
      airportName: 'Paris, France - All Airports',
      cityName: 'Paris',
      iataCode: 'PAR',
      country: 'France'
    }
  ]);
  readonly selectedAirport = signal<string[]>([SELECT_AIRPORT_DATA[1].iataCode]); // for grouping
  readonly selectedAirportTemplate = signal<string[]>([SELECT_AIRPORT_DATA[1].iataCode]); // for templates

  // Create new option functionality
  readonly searchTerm = signal<string>('');
  readonly people3Loading = signal<boolean>(false);
  readonly selectedPeople = signal<Seat[]>([]);
  readonly people3 = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const selected = this.selectedPeople();

    let items: Seat[] = [
      { id: '1', name: 'ADT' },
      { id: '2', name: 'LNN' },
      { id: '3', name: 'CHD' }
    ];

    // Filter out already selected items
    items = items.filter((item) => !selected.some((s) => s.id === item.id));

    // Add selected items back to the list
    items = items.concat(selected);

    // Filter by search term if provided
    if (term) {
      items = items.filter((x) => x.name.toLowerCase().includes(term));
    }

    return items;
  });

  // With badges grouping
  groupValueFn = (groupName: string) => this.airportsCityData().filter((item) => item.cityName === groupName)[0];

  /**
   * Calculate the indeterminate state.
   * @param items list of items
   */
  isIndeterminate(items: {
    selected: any;
    children: { length: any; filter: (arg0: (x: any) => any) => { (): any; new (): any; length: any } };
  }) {
    if (items.selected) {
      return false;
    }
    if (items.children) {
      const childrenCount = items.children.length;
      const selectedCount = items.children.filter((x) => x.selected).length;
      return selectedCount > 0 && childrenCount > selectedCount;
    }
    return false;
  }

  // Create new option functionality
  /**
   * Handle typeahead search input
   */
  onSearch(term: string) {
    this.people3Loading.set(true);
    // Simulate async operation with setTimeout
    setTimeout(() => {
      this.searchTerm.set(term);
      this.people3Loading.set(false);
    }, 200);
  }

  /**
   * Refresh the list by clearing search term
   */
  refreshList() {
    this.searchTerm.set('');
  }

  /**
   * Add tag promise.
   */
  addTagPromise = (name: string) => {
    return new Promise((resolve) => {
      this.people3Loading.set(true);
      setTimeout(() => {
        resolve({ id: (++seatId).toString(), name });
        this.people3Loading.set(false);
      }, 1000);
    });
  };
}
`}];this.mainImport={name:`DfdSelectDeprecatedFeatures`,path:`select-features`,tag:`df-demo-select-deprecated-features`};this.componentName=`Select`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-features-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,tn,1,0,`ng-template`,null,0,JN),lS(2,nn,2,4,`df-portal-common-demo-compact`,1)(3,an,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[Ee,j,L,en$1],encapsulation:2})}};var pe=[{id:`5a15b13c36e7a7f00cf0d7cb`,age:23,name:`Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee`,gender:`Female`,company:`ZOLAR`,email:`karynwright@zolar.com`,phone:`+1 (851) 583-2547`},{id:`5a15b13c663ea0af9ad0dae8`,age:25,name:`Mendoza Ruiz`,gender:`Male`,company:`ZYTRAX`,email:`mendozaruiz@zytrax.com`,phone:`+1 (904) 536-2020`},{id:`5a15b13cc9eeb36511d65acf`,age:39,name:`Rosales Russell`,gender:`Male`,company:`ELEMANTRA`,email:`rosalesrussell@elemantra.com`,phone:`+1 (868) 473-3073`},{id:`5a15b13ca51b0aaf8a99c05a`,age:28,name:`Franklin James`,gender:`Male`,company:`CAXT`,email:`franklinjames@caxt.com`,phone:`+1 (868) 539-2984`},{id:`5a15b13cc3b9381ffcb1d6f7`,age:24,name:`Elsa Bradley`,gender:`Female`,company:`MATRIXITY`,email:`elsabradley@matrixity.com`,phone:`+1 (994) 583-3850`},{id:`5a15b13ce58cb6ff62c65164`,age:40,name:`Pearson Thompson`,gender:`Male`,company:`EZENT`,email:`pearsonthompson@ezent.com`,phone:`+1 (917) 537-2178`},{id:`5a15b13c90b95eb68010c86e`,age:32,name:`Ina Pugh`,gender:`Female`,company:`MANTRIX`,email:`inapugh@mantrix.com`,phone:`+1 (917) 450-2372`},{id:`5a15b13c2b1746e12788711f`,age:25,name:`Nguyen Elliott`,gender:`Male`,company:`PORTALINE`,email:`nguyenelliott@portaline.com`,phone:`+1 (905) 491-3377`}];var Be=(a,o)=>[a,o];function ln(a,o){if(a&1&&($s(0,`div`,29),wN(1),$s(2,`button`,30),Nv(3,`span`,31),bd()()),a&2){let e=o.item,i=o.clear;ib(),Od(` `,e.name,` `),ib(),Mv(`aria-label`,xN(`Remove `,e.name)),Sv(`dfManageBadgeEventsSelect`,HN(4,Be,i,e))}}function on(a,o){if(a&1&&($s(0,`div`,32)(1,`input`,33),p_(),bd(),$s(2,`span`,34),wN(3),bd()()),a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm;ib(),Sv(`name`,xN(`exampleSelectNgSelectSizing6-`,c))(`ngModel`,i.selected),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.name)}}function rn(a,o){if(a&1&&($s(0,`div`,35),wN(1),$s(2,`button`,30),Nv(3,`span`,31),bd()()),a&2){let e=o.item,i=o.clear;ib(),Od(` `,e.name,` `),ib(),Mv(`aria-label`,xN(`Remove `,e.name)),Sv(`dfManageBadgeEventsSelect`,HN(4,Be,i,e))}}function mn(a,o){if(a&1&&($s(0,`div`,32)(1,`input`,33),p_(),bd(),$s(2,`span`,34),wN(3),bd()()),a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm;ib(),Sv(`name`,xN(`exampleSelectNgSelectSizing4-`,c))(`ngModel`,i.selected),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.name)}}function dn(a,o){if(a&1&&($s(0,`div`,36),wN(1),$s(2,`button`,30),Nv(3,`span`,31),bd()()),a&2){let e=o.item,i=o.clear;ib(),Od(` `,e.name,` `),ib(),Mv(`aria-label`,xN(`Remove `,e.name)),Sv(`dfManageBadgeEventsSelect`,HN(4,Be,i,e))}}function cn(a,o){if(a&1&&($s(0,`div`,32)(1,`input`,33),p_(),bd(),$s(2,`span`,34),wN(3),bd()()),a&2){let e=o.item,i=o.item$,c=o.index,d=o.searchTerm;ib(),Sv(`name`,xN(`exampleSelectNgSelectSizing2-`,c))(`ngModel`,i.selected),h_(),ib(),Sv(`dfOptionHighlight`,d),ib(),EE(e.name)}}var Ie=class a{constructor(){this.defaultBindingsList=[{value:1,label:`1`},{value:2,label:`2`},{value:3,label:`3`},{value:4,label:`4`},{value:5,label:`5`,disabled:!0}];this.selectedNumber=it$1(this.defaultBindingsList[0]);this.people=it$1(pe);this.selectedPersonId2=it$1([pe[3].id]);this.selectedPersonId4=it$1([pe[3].id]);this.selectedPersonId6=it$1([pe[3].id])}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-sizing`]],decls:81,vars:27,consts:[[1,`form-sm`,`mb-5`],[1,`mb-4`],[`for`,`exampleSelectNgSelectSizing5`,`size`,`sm`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectSizing5`,`name`,`exampleSelectNgSelectSizing5`,3,`ngModelChange`,`items`,`ngModel`,`searchable`,`clearable`],[`for`,`exampleSelectNativeSizing3`,`size`,`sm`,1,`mb-3`],[`id`,`exampleSelectNativeSizing3`,1,`form-select`,`form-select-sm`,`mb-2`],[`selected`,``],[`value`,`2`],[`value`,`3`],[`value`,`4`],[`value`,`5`,`disabled`,``],[`for`,`exampleSelectNgSelectSizing6`,`size`,`sm`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectSizing6`,`dfManageNavSelect`,``,`placeholder`,`Select people`,`bindLabel`,`name`,`bindValue`,`id`,`name`,`exampleSelectNgSelectSizing6`,1,`mh-auto`,3,`ngModelChange`,`items`,`multiple`,`ngModel`,`closeOnSelect`,`clearSearchOnAdd`],[`ng-label-tmp`,``],[`ng-option-tmp`,``],[1,`form`,`mb-5`],[`for`,`exampleSelectNgSelectSizing3`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectSizing3`,`name`,`exampleSelectNgSelectSizing3`,3,`ngModelChange`,`items`,`ngModel`,`searchable`,`clearable`],[`for`,`exampleSelectNativeSizing2`,1,`mb-3`],[`id`,`exampleSelectNativeSizing2`,1,`form-select`,`mb-2`],[`for`,`exampleSelectNgSelectSizing4`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectSizing4`,`dfManageNavSelect`,``,`placeholder`,`Select people`,`bindLabel`,`name`,`bindValue`,`id`,`name`,`exampleSelectNgSelectSizing4`,3,`ngModelChange`,`items`,`multiple`,`ngModel`,`closeOnSelect`,`clearSearchOnAdd`],[1,`form-lg`],[`for`,`exampleSelectNgSelectSizing1`,`size`,`lg`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectSizing1`,`name`,`Sizes`,1,`form-control-lg`,3,`ngModelChange`,`items`,`ngModel`,`searchable`,`clearable`],[`for`,`exampleSelectNative1`,`size`,`lg`,1,`mb-3`],[`id`,`exampleSelectNative1`,1,`form-select`,`form-select-lg`,`mb-2`],[`for`,`exampleSelectNgSelectSizing2`,`size`,`lg`,1,`mb-3`],[`labelForId`,`exampleSelectNgSelectSizing2`,`dfManageNavSelect`,``,`placeholder`,`Select people`,`bindLabel`,`name`,`bindValue`,`id`,`name`,`exampleSelectNgSelectSizing2`,1,`form-control-lg`,3,`ngModelChange`,`items`,`multiple`,`ngModel`,`closeOnSelect`,`clearSearchOnAdd`],[1,`badge`,`rounded-pill`,`df-closable`,`bg-neutral-soft`,`df-badge-sm`],[`type`,`button`,3,`dfManageBadgeEventsSelect`],[`aria-hidden`,`true`,1,`fa-light`,`fa-times`],[1,`form-check`],[`type`,`checkbox`,`aria-hidden`,`true`,1,`form-check-input`,3,`name`,`ngModel`],[1,`form-check-label`,3,`dfOptionHighlight`],[1,`badge`,`rounded-pill`,`df-closable`,`bg-neutral-soft`],[1,`badge`,`rounded-pill`,`df-closable`,`bg-neutral-soft`,`df-badge-lg`]],template:function(e,i){e&1&&($s(0,`h3`),wN(1,`Small`),bd(),$s(2,`form`,0)(3,`div`,1)(4,`df-label`,2),wN(5,`Angular select (recommended)`),bd(),$s(6,`ng-select`,3),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedNumber,d)||(i.selectedNumber=d),d}),bd()(),$s(7,`div`,1)(8,`df-label`,4),wN(9,`Native select`),bd(),$s(10,`select`,5)(11,`option`,6),wN(12,`1`),bd(),$s(13,`option`,7),wN(14,`2`),bd(),$s(15,`option`,8),wN(16,`3`),bd(),$s(17,`option`,9),wN(18,`4`),bd(),$s(19,`option`,10),wN(20,`5`),bd()()(),$s(21,`div`)(22,`df-label`,11),wN(23,`Multiple select with badges`),bd(),$s(24,`ng-select`,12),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedPersonId6,d)||(i.selectedPersonId6=d),d}),fv(25,ln,4,7,`ng-template`,13)(26,on,4,5,`ng-template`,14),bd()()(),$s(27,`h3`),wN(28,`Default`),bd(),$s(29,`form`,15)(30,`div`,1)(31,`df-label`,16),wN(32,`Angular select (recommended)`),bd(),$s(33,`ng-select`,17),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedNumber,d)||(i.selectedNumber=d),d}),bd()(),$s(34,`div`,1)(35,`df-label`,18),wN(36,`Native select`),bd(),$s(37,`select`,19)(38,`option`,6),wN(39,`1`),bd(),$s(40,`option`,7),wN(41,`2`),bd(),$s(42,`option`,8),wN(43,`3`),bd(),$s(44,`option`,9),wN(45,`4`),bd(),$s(46,`option`,10),wN(47,`5`),bd()()(),$s(48,`div`)(49,`df-label`,20),wN(50,`Multiple select with badges`),bd(),$s(51,`ng-select`,21),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedPersonId4,d)||(i.selectedPersonId4=d),d}),fv(52,rn,4,7,`ng-template`,13)(53,mn,4,5,`ng-template`,14),bd()()(),$s(54,`h3`),wN(55,`Large`),bd(),$s(56,`form`,22)(57,`div`,1)(58,`df-label`,23),wN(59,`Angular select (recommended)`),bd(),$s(60,`ng-select`,24),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedNumber,d)||(i.selectedNumber=d),d}),bd()(),$s(61,`div`,1)(62,`df-label`,25),wN(63,`Native select`),bd(),$s(64,`select`,26)(65,`option`,6),wN(66,`1`),bd(),$s(67,`option`,7),wN(68,`2`),bd(),$s(69,`option`,8),wN(70,`3`),bd(),$s(71,`option`,9),wN(72,`4`),bd(),$s(73,`option`,10),wN(74,`5`),bd()()(),$s(75,`div`)(76,`df-label`,27),wN(77,`Multiple select with badges`),bd(),$s(78,`ng-select`,28),p_(),wE(`ngModelChange`,function(d){return _N(i.selectedPersonId2,d)||(i.selectedPersonId2=d),d}),fv(79,dn,4,7,`ng-template`,13)(80,cn,4,5,`ng-template`,14),bd()()()),e&2&&(ib(6),Sv(`items`,i.defaultBindingsList),TE(`ngModel`,i.selectedNumber),Sv(`searchable`,!1)(`clearable`,!1),h_(),ib(18),Sv(`items`,i.people())(`multiple`,!0),TE(`ngModel`,i.selectedPersonId6),Sv(`closeOnSelect`,!1)(`clearSearchOnAdd`,!0),h_(),ib(9),Sv(`items`,i.defaultBindingsList),TE(`ngModel`,i.selectedNumber),Sv(`searchable`,!1)(`clearable`,!1),h_(),ib(18),Sv(`items`,i.people())(`multiple`,!0),TE(`ngModel`,i.selectedPersonId4),Sv(`closeOnSelect`,!1)(`clearSearchOnAdd`,!0),h_(),ib(9),Sv(`items`,i.defaultBindingsList),TE(`ngModel`,i.selectedNumber),Sv(`searchable`,!1)(`clearable`,!1),h_(),ib(18),Sv(`items`,i.people())(`multiple`,!0),TE(`ngModel`,i.selectedPersonId2),Sv(`closeOnSelect`,!1)(`clearSearchOnAdd`,!0),h_())},dependencies:[Te$1,Ee$1,Ce$1,Lt$1,Mt$1,gt$1,mt$1,sr,nr,rr,ir,Ot$1,Jn,er,fn,ln$1,M],encapsulation:2})}};function sn(a,o){a&1&&Nv(0,`df-demo-select-deprecated-sizing`)}function pn(a,o){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function gn(a,o){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var Le=class a{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`select-sizing-data.ts`,code:`export interface Person {
  id: string;
  age: number;
  name: string;
  gender: string;
  company: string;
  email: string;
  phone: string;
}

export const SELECT_DATA: Person[] = [
  {
    id: '5a15b13c36e7a7f00cf0d7cb',
    age: 23,
    name: 'Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee',
    gender: 'Female',
    company: 'ZOLAR',
    email: 'karynwright@zolar.com',
    phone: '+1 (851) 583-2547'
  },
  {
    id: '5a15b13c663ea0af9ad0dae8',
    age: 25,
    name: 'Mendoza Ruiz',
    gender: 'Male',
    company: 'ZYTRAX',
    email: 'mendozaruiz@zytrax.com',
    phone: '+1 (904) 536-2020'
  },
  {
    id: '5a15b13cc9eeb36511d65acf',
    age: 39,
    name: 'Rosales Russell',
    gender: 'Male',
    company: 'ELEMANTRA',
    email: 'rosalesrussell@elemantra.com',
    phone: '+1 (868) 473-3073'
  },
  {
    id: '5a15b13ca51b0aaf8a99c05a',
    age: 28,
    name: 'Franklin James',
    gender: 'Male',
    company: 'CAXT',
    email: 'franklinjames@caxt.com',
    phone: '+1 (868) 539-2984'
  },
  {
    id: '5a15b13cc3b9381ffcb1d6f7',
    age: 24,
    name: 'Elsa Bradley',
    gender: 'Female',
    company: 'MATRIXITY',
    email: 'elsabradley@matrixity.com',
    phone: '+1 (994) 583-3850'
  },
  {
    id: '5a15b13ce58cb6ff62c65164',
    age: 40,
    name: 'Pearson Thompson',
    gender: 'Male',
    company: 'EZENT',
    email: 'pearsonthompson@ezent.com',
    phone: '+1 (917) 537-2178'
  },
  {
    id: '5a15b13c90b95eb68010c86e',
    age: 32,
    name: 'Ina Pugh',
    gender: 'Female',
    company: 'MANTRIX',
    email: 'inapugh@mantrix.com',
    phone: '+1 (917) 450-2372'
  },
  {
    id: '5a15b13c2b1746e12788711f',
    age: 25,
    name: 'Nguyen Elliott',
    gender: 'Male',
    company: 'PORTALINE',
    email: 'nguyenelliott@portaline.com',
    phone: '+1 (905) 491-3377'
  }
];
`},{name:`select-sizing.html`,code:`<h3>Small</h3>
<form class="form-sm mb-5">
  <div class="mb-4">
    <df-label for="exampleSelectNgSelectSizing5" class="mb-3" size="sm">Angular select (recommended)</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectSizing5"
      name="exampleSelectNgSelectSizing5"
      [items]="defaultBindingsList"
      [(ngModel)]="selectedNumber"
      [searchable]="false"
      [clearable]="false"
    />
  </div>
  <div class="mb-4">
    <df-label for="exampleSelectNativeSizing3" class="mb-3" size="sm">Native select</df-label>
    <select id="exampleSelectNativeSizing3" class="form-select form-select-sm mb-2">
      <option selected>1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
      <option value="5" disabled>5</option>
    </select>
  </div>
  <div>
    <df-label for="exampleSelectNgSelectSizing6" class="mb-3" size="sm">Multiple select with badges</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectSizing6"
      dfManageNavSelect
      [items]="people()"
      [multiple]="true"
      placeholder="Select people"
      bindLabel="name"
      bindValue="id"
      [(ngModel)]="selectedPersonId6"
      name="exampleSelectNgSelectSizing6"
      [closeOnSelect]="false"
      [clearSearchOnAdd]="true"
      class="mh-auto"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill df-closable bg-neutral-soft df-badge-sm">
          {{ item.name }}
          <button type="button" attr.aria-label="Remove {{ item.name }}" [dfManageBadgeEventsSelect]="[clear, item]">
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check">
          <input
            name="exampleSelectNgSelectSizing6-{{ index }}"
            type="checkbox"
            [ngModel]="item$.selected"
            class="form-check-input"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">{{ item.name }}</span>
        </div>
      </ng-template>
    </ng-select>
  </div>
</form>
<h3>Default</h3>
<form class="form mb-5">
  <div class="mb-4">
    <df-label for="exampleSelectNgSelectSizing3" class="mb-3">Angular select (recommended)</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectSizing3"
      name="exampleSelectNgSelectSizing3"
      [items]="defaultBindingsList"
      [(ngModel)]="selectedNumber"
      [searchable]="false"
      [clearable]="false"
    />
  </div>
  <div class="mb-4">
    <df-label for="exampleSelectNativeSizing2" class="mb-3">Native select</df-label>
    <select id="exampleSelectNativeSizing2" class="form-select mb-2">
      <option selected>1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
      <option value="5" disabled>5</option>
    </select>
  </div>
  <div>
    <df-label for="exampleSelectNgSelectSizing4" class="mb-3">Multiple select with badges</df-label>
    <ng-select
      labelForId="exampleSelectNgSelectSizing4"
      dfManageNavSelect
      [items]="people()"
      [multiple]="true"
      placeholder="Select people"
      bindLabel="name"
      bindValue="id"
      [(ngModel)]="selectedPersonId4"
      name="exampleSelectNgSelectSizing4"
      [closeOnSelect]="false"
      [clearSearchOnAdd]="true"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill df-closable bg-neutral-soft">
          {{ item.name }}
          <button type="button" attr.aria-label="Remove {{ item.name }}" [dfManageBadgeEventsSelect]="[clear, item]">
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check">
          <input
            name="exampleSelectNgSelectSizing4-{{ index }}"
            type="checkbox"
            [ngModel]="item$.selected"
            class="form-check-input"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">{{ item.name }}</span>
        </div>
      </ng-template>
    </ng-select>
  </div>
</form>
<h3>Large</h3>
<form class="form-lg">
  <div class="mb-4">
    <df-label for="exampleSelectNgSelectSizing1" class="mb-3" size="lg">Angular select (recommended)</df-label>
    <ng-select
      class="form-control-lg"
      labelForId="exampleSelectNgSelectSizing1"
      name="Sizes"
      [items]="defaultBindingsList"
      [(ngModel)]="selectedNumber"
      [searchable]="false"
      [clearable]="false"
    />
  </div>
  <div class="mb-4">
    <df-label for="exampleSelectNative1" class="mb-3" size="lg">Native select</df-label>
    <select id="exampleSelectNative1" class="form-select form-select-lg mb-2">
      <option selected>1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
      <option value="5" disabled>5</option>
    </select>
  </div>
  <div>
    <df-label for="exampleSelectNgSelectSizing2" class="mb-3" size="lg">Multiple select with badges</df-label>
    <ng-select
      class="form-control-lg"
      labelForId="exampleSelectNgSelectSizing2"
      dfManageNavSelect
      [items]="people()"
      [multiple]="true"
      placeholder="Select people"
      bindLabel="name"
      bindValue="id"
      [(ngModel)]="selectedPersonId2"
      name="exampleSelectNgSelectSizing2"
      [closeOnSelect]="false"
      [clearSearchOnAdd]="true"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill df-closable bg-neutral-soft df-badge-lg">
          {{ item.name }}
          <button type="button" attr.aria-label="Remove {{ item.name }}" [dfManageBadgeEventsSelect]="[clear, item]">
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <div class="form-check">
          <input
            name="exampleSelectNgSelectSizing2-{{ index }}"
            type="checkbox"
            [ngModel]="item$.selected"
            class="form-check-input"
            aria-hidden="true"
          />
          <span class="form-check-label" [dfOptionHighlight]="search">{{ item.name }}</span>
        </div>
      </ng-template>
    </ng-select>
  </div>
</form>
`},{name:`select-sizing.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';

import {
  DfManageBadgeEventsDirective,
  DfManageNavSelectDirective,
  DfOptionHighlightDirective
} from '@design-factory/design-factory/select';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { Person, SELECT_DATA } from './select-sizing-data';

@Component({
  selector: 'df-demo-select-deprecated-sizing',
  templateUrl: './select-sizing.html',
  imports: [
    DfManageNavSelectDirective,
    DfManageBadgeEventsDirective,
    DfOptionHighlightDirective,
    NgSelectModule,
    FormsModule,
    DfLabel
  ]
})
export class DfdSelectDeprecatedSizing {
  readonly defaultBindingsList = [
    { value: 1, label: '1' },
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5', disabled: true }
  ];

  readonly selectedNumber = signal(this.defaultBindingsList[0]);

  readonly people = signal<Person[]>(SELECT_DATA);
  readonly selectedPersonId2 = signal<string[]>([SELECT_DATA[3].id]);
  readonly selectedPersonId4 = signal<string[]>([SELECT_DATA[3].id]);
  readonly selectedPersonId6 = signal<string[]>([SELECT_DATA[3].id]);
}
`}];this.mainImport={name:`DfdSelectDeprecatedSizing`,path:`select-sizing`,tag:`df-demo-select-deprecated-sizing`};this.componentName=`Select`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-select-deprecated-sizing-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,sn,1,0,`ng-template`,null,0,JN),lS(2,pn,2,4,`df-portal-common-demo-compact`,1)(3,gn,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[Ie,j,L,en$1],encapsulation:2})}};var Ve=class a{static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-select-deprecated-examples`]],decls:170,vars:0,consts:[[`routerLink`,`/components/form-deprecated`],[`routerLink`,`/components/radio`],[`routerLink`,`/components/button`],[`routerLink`,`/components/toggle`],[`routerLink`,`/components/checkbox`],[1,`mb-5`],[`routerLink`,`/components/tag`]],template:function(e,i){e&1&&(Nv(0,`df-demo-select-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Use inside a `),$s(8,`strong`)(9,`a`,0),wN(10,`form`),bd()(),wN(11,`, where users are selecting from a `),$s(12,`strong`),wN(13,`list of options`),bd(),wN(14,` and submitting data`),bd(),wN(15,`
`),$s(16,`li`),wN(17,`Keep `),$s(18,`strong`),wN(19,`label`),bd(),wN(20,` menu items short and concise`),bd(),wN(21,`
`),$s(22,`li`),wN(23,`Always use select when users have `),$s(24,`strong`),wN(25,`more than 5 options`),bd(),wN(26,` to choose from (for less than 5 options, use `),$s(27,`a`,1),wN(28,`radio button`),bd(),wN(29,`)`),bd(),wN(30,`
`),$s(31,`li`),wN(32,`Use `),$s(33,`strong`),wN(34,`in a `),$s(35,`a`,0),wN(36,`form`),bd(),wN(37,` or alone`),bd()(),wN(38,`
`),$s(39,`li`),wN(40,`Use it for `),$s(41,`strong`),wN(42,`main/primary information`),bd(),wN(43,` required`),bd(),wN(44,`
`),$s(45,`li`),wN(46,`Use `),$s(47,`strong`),wN(48,`help text`),bd(),wN(49,` below the field, to give extra context or instructions about what a user should select`),bd(),wN(50,`
`),$s(51,`li`),wN(52,`The field `),$s(53,`a`,2),wN(54,`button`),bd(),wN(55,` width should be wide enough so that any chosen menu items can be displayed in full`),bd(),wN(56,`
`),$s(57,`li`),wN(58,`Use it to `),$s(59,`strong`),wN(60,`filter`),bd(),wN(61,` or `),$s(62,`strong`),wN(63,`sort`),bd(),wN(64,` content on a page`),bd(),wN(65,`
`),bd(),wN(66,`
`),bd(),wN(67,`
`),$s(68,`df-md-donts`)(69,`ul`),wN(70,`
`),$s(71,`li`),wN(72,`Don't use if the select takes `),$s(73,`strong`),wN(74,`too much space`),bd(),wN(75,` on a restricted area and makes the content heavy`),bd(),wN(76,`
`),bd(),wN(77,`
`),bd(),wN(78,`
`),bd(),Nv(79,`df-demo-select-deprecated-multiple-wrapped`),$s(80,`df-md-col-2`),wN(81,`
`),$s(82,`df-md-dos`)(83,`ul`),wN(84,`
`),$s(85,`li`)(86,`strong`),wN(87,`Use multi-select`),bd(),wN(88,` to allow users to search and select multiple options from a list`),bd(),wN(89,`
`),$s(90,`li`)(91,`strong`),wN(92,`Sort the list in a logical order`),bd(),wN(93,`. For example: put the most selected option at the top`),bd(),wN(94,`
`),$s(95,`li`),wN(96,`If the user needs to `),$s(97,`strong`),wN(98,`choose between two options`),bd(),wN(99,`, use a `),$s(100,`a`,3),wN(101,`toggle`),bd(),wN(102,` instead`),bd(),wN(103,`
`),$s(104,`li`),wN(105,`If the user needs to have an option to `),$s(106,`strong`),wN(107,`turn something on or off`),bd(),wN(108,`, use a `),$s(109,`a`,4),wN(110,`checkbox`),bd(),wN(111,` instead`),bd(),wN(112,`
`),$s(113,`li`)(114,`strong`),wN(115,`Simplify the option list`),bd(),wN(116,`. Re-evaluate if you really need it`),bd(),wN(117,`
`),bd(),wN(118,`
`),bd(),wN(119,`
`),$s(120,`df-md-donts`)(121,`div`,5),wN(122,`N/A`),bd()(),wN(123,`
`),bd(),Nv(124,`df-demo-select-deprecated-badges-wrapped`),$s(125,`df-md-col-2`),wN(126,`
`),$s(127,`df-md-dos`)(128,`ul`),wN(129,`
`),$s(130,`li`),wN(131,`Use only `),$s(132,`strong`)(133,`a`,6),wN(134,`Tag`),bd()()(),wN(135,`
`),bd(),wN(136,`
`),bd(),wN(137,`
`),$s(138,`df-md-donts`)(139,`div`,5),wN(140,`N/A`),bd()(),wN(141,`
`),bd(),Nv(142,`df-demo-select-deprecated-disabled-wrapped`)(143,`df-demo-select-deprecated-readonly-wrapped`),wN(144,`<`),Nv(145,`df-demo-select-deprecated-validation-wrapped`)(146,`df-demo-select-deprecated-features-wrapped`),$s(147,`df-md-col-2`),wN(148,`
`),$s(149,`df-md-dos`)(150,`ul`),wN(151,`
`),$s(152,`li`)(153,`strong`),wN(154,`Grouped data`),bd(),wN(155,` is separated by a title that is short and describes the content in that sub-category. The title is selectable only if you use the feature "with grouping"`),bd(),wN(156,`
`),$s(157,`li`),wN(158,`For `),$s(159,`strong`),wN(160,`more than 15 items`),bd(),wN(161,` in the list, it is recommended to use the typeahead feature to facilitate the usage`),bd(),wN(162,`
`),bd(),wN(163,`
`),bd(),wN(164,`
`),$s(165,`df-md-donts`)(166,`div`,5),wN(167,`N/A`),bd()(),wN(168,`
`),bd(),Nv(169,`df-demo-select-deprecated-sizing-wrapped`))},dependencies:[ue,c,_,Lt$2,h$1,ye,he,De,xe,Te,Ae,Le],encapsulation:2})}};export{Ve as default};