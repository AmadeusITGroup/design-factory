import{a as Y,c as be$1,d as ft$1,f as j,h as qt,m as oi,n as Dt$1,o as _,r as Ge,s as _e$1,t as Be,v as yt$1}from"./chunk-C9hSAtX-.js";import"./chunk-CDrRSKO5.js";import{a as m,n as Q,o as q}from"./chunk-D1wb_KjH.js";import{n as j$1,t as L}from"./chunk-Dg8-btgR.js";import{r as h,t as _$1}from"./chunk-Cq1ncmby.js";import{t as c}from"./chunk-CUOd-tE7.js";import"./chunk-DBsWy7e3.js";import"./chunk-D-EdzfWC.js";import"./chunk-B0g_OCtD.js";import{A as M$1,Ai as en,Bt as sr,Cs as lS,Dt as et,Et as er,Fo as Zv,Fs as p_,Go as cE,Io as _N,It as nr,La as Od,Na as Np,Nt as ln$1,Oa as Mv,Pa as Nv,Pi as ln,Ra as Ov,Ta as Lo,Ui as $s,Us as sM,Wo as bd,Yo as dM,Zn as M,Zo as dS,bs as ko,dc as zN,ds as h_,ec as wE,eo as Sp,ga as JS,gs as it$1,gt as Jn,ha as JN,ho as WS,io as TS,jt as ir,kt as fn,ms as ib,n as Te$1,pi as Lt$1,ra as Fi,ro as TE,rs as fv,tc as wN,to as Sv,ua as I,vn as p,vs as jN,vt as Nt$1,wa as LN,xo as YN,ys as k$,zt as rr}from"./main-UKKWR5MP.js";function it(n,a){if(n&1&&($s(0,`div`,5),wN(1),bd()),n&2){let e=a.$implicit,t=a.disabled,l=a.focused,m=a.selected;cE(`df-datepicker-date-disabled`,t)(`df-datepicker-date-focused`,l)(`df-datepicker-date-selected`,m),ib(),Od(` `,e.day,` `)}}var ue=class n{constructor(){this.calendar=I(Y);this.model=it$1(this.calendar.getToday())}selectToday(a){let e=this.calendar.getToday();this.model.set(e),a.navigateTo(e)}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-basic`]],features:[LN([{provide:_e$1,useClass:be$1}])],decls:17,vars:9,consts:[[`dp`,``],[`t`,``],[3,`ngModelChange`,`ngModel`,`dayTemplate`,`displayMonths`,`navigation`,`outsideDays`,`showWeekNumbers`],[1,`my-6`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,1,`me-2`,3,`click`],[1,`df-datepicker-date`]],template:function(e,t){if(e&1){let l=TS();$s(0,`p`),wN(1,`Simple datepicker`),bd(),$s(2,`ngb-datepicker`,2,0),p_(),wE(`ngModelChange`,function(p){return Sp(l),_N(t.model,p)||(t.model=p),Np(p)}),fv(4,it,2,7,`ng-template`,null,1,JN),bd(),Nv(6,`df-separator`,3),$s(7,`button`,4),Zv(`click`,function(){Sp(l);let p=JS(3);return Np(t.selectToday(p))}),wN(8,`Select Today`),bd(),$s(9,`button`,4),Zv(`click`,function(){Sp(l);let p=JS(3);return Np(p.navigateTo())}),wN(10,`To current month`),bd(),$s(11,`button`,4),Zv(`click`,function(){Sp(l);let p=JS(3);return Np(p.navigateTo({year:2024,month:4}))}),wN(12,` To April 2024
`),bd(),Nv(13,`df-separator`,3),$s(14,`pre`),wN(15),zN(16,`json`),bd()}if(e&2){let l=JS(5);ib(2),TE(`ngModel`,t.model),Sv(`dayTemplate`,l)(`displayMonths`,1)(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`showWeekNumbers`,!1),h_(),ib(13),Od(`Model: `,YN(16,7,t.model()))}},dependencies:[sr,Jn,fn,qt,M,p,ln],encapsulation:2})}};function rt(n,a){n&1&&Nv(0,`df-demo-datepicker-deprecated-basic`)}function dt(n,a){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function lt(n,a){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var fe=class n{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`datepicker-basic.html`,code:`<p>Simple datepicker</p>

<ngb-datepicker
  #dp
  [(ngModel)]="model"
  [dayTemplate]="t"
  [displayMonths]="1"
  [navigation]="'arrows'"
  [outsideDays]="'collapsed'"
  [showWeekNumbers]="false"
>
  <ng-template #t let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
    <div
      class="df-datepicker-date"
      [class.df-datepicker-date-disabled]="disabled"
      [class.df-datepicker-date-focused]="focused"
      [class.df-datepicker-date-selected]="selected"
    >
      {{ date.day }}
    </div>
  </ng-template>
</ngb-datepicker>

<df-separator class="my-6" />

<button dfButton appearance="outline" size="sm" class="me-2" (click)="selectToday(dp)">Select Today</button>
<button dfButton appearance="outline" size="sm" class="me-2" (click)="dp.navigateTo()">To current month</button>
<button dfButton appearance="outline" size="sm" class="me-2" (click)="dp.navigateTo({ year: 2024, month: 4 })">
  To April 2024
</button>

<df-separator class="my-6" />

<pre>Model: {{ model() | json }}</pre>
`},{name:`datepicker-basic.ts`,code:`import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  NgbDateStruct,
  NgbCalendar,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-datepicker-deprecated-basic',
  templateUrl: './datepicker-basic.html',
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [FormsModule, JsonPipe, NgbDatepicker, DfButton, DfSeparator]
})
export class NgbdDatepickerBasic {
  private readonly calendar = inject(NgbCalendar);

  readonly model = signal<NgbDateStruct | null>(this.calendar.getToday());

  selectToday(dp: NgbDatepicker) {
    const today = this.calendar.getToday();
    this.model.set(today);
    dp.navigateTo(today);
  }
}
`}];this.mainImport={name:`NgbdDatepickerBasic`,path:`datepicker-basic`,tag:`df-demo-datepicker-deprecated-basic`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,rt,1,0,`ng-template`,null,0,JN),lS(2,dt,2,4,`df-portal-common-demo-compact`,1)(3,lt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[ue,j$1,L,en],encapsulation:2})}};function pt(n,a){if(n&1&&($s(0,`div`,11),wN(1),bd()),n&2){let e=a.$implicit,t=a.disabled,l=a.focused,m=a.selected;cE(`df-datepicker-date-disabled`,t)(`df-datepicker-date-focused`,l)(`df-datepicker-date-selected`,m),ib(),Od(` `,e.day,` `)}}var ge=class n{constructor(){this.ngbCalendar=I(Y);this.model=it$1(null);this.isDisabled=a=>a.before(this.ngbCalendar.getToday())}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-popup`]],features:[LN([{provide:_e$1,useClass:be$1}])],decls:18,vars:10,consts:[[`dpin`,``,`dp`,`ngbDatepicker`],[`dpdt`,``],[`autocomplete`,`off`,1,`row`],[1,`col-lg-3`],[`for`,`datepicker-popup`,1,`mb-3`],[1,`input-group`],[`id`,`datepicker-popup`,`placeholder`,`YYYY-MM-DD`,`aria-label`,`Date`,`name`,`dp`,`ngbDatepicker`,``,1,`form-control`,`df-input-withicon`,3,`ngModelChange`,`dateSelect`,`ngModel`,`displayMonths`,`navigation`,`outsideDays`,`showWeekNumbers`,`dayTemplate`,`markDisabled`],[1,`input-group-append`],[`type`,`button`,1,`input-group-text`,`fa-light`,`fa-calendar`,3,`click`],[1,`visually-hidden`],[1,`my-6`],[`role`,`link`,1,`df-datepicker-date`]],template:function(e,t){if(e&1){let l=TS();$s(0,`form`,2)(1,`div`,3)(2,`df-label`,4),wN(3,`Date to pick`),bd(),$s(4,`div`,5)(5,`input`,6,0),p_(),wE(`ngModelChange`,function(p){return Sp(l),_N(t.model,p)||(t.model=p),Np(p)}),Zv(`dateSelect`,function(){Sp(l);let p=JS(6);return Np(p.focus())}),bd(),$s(8,`div`,7)(9,`button`,8),Zv(`click`,function(){Sp(l);let p=JS(7);return Np(p.toggle())}),$s(10,`span`,9),wN(11,`Toggle datepicker`),bd()()()()(),fv(12,pt,2,7,`ng-template`,null,1,JN),bd(),Nv(14,`df-separator`,10),$s(15,`pre`),wN(16),zN(17,`json`),bd()}if(e&2){let l=JS(13);ib(5),TE(`ngModel`,t.model),Sv(`displayMonths`,1)(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`showWeekNumbers`,!1)(`dayTemplate`,l)(`markDisabled`,t.isDisabled),h_(),ib(11),Od(`Model: `,YN(17,8,t.model()))}},dependencies:[sr,nr,et,Jn,er,fn,ln$1,oi,p,M$1,ln],encapsulation:2})}};function st(n,a){n&1&&Nv(0,`df-demo-datepicker-deprecated-popup`)}function mt(n,a){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function ct(n,a){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var ye=class n{constructor(){this.title=k$(`In a menu`);this.layout=k$(`default`);this.files=[{name:`datepicker-popup.html`,code:`<form class="row" autocomplete="off">
  <div class="col-lg-3">
    <df-label class="mb-3" for="datepicker-popup">Date to pick</df-label>
    <div class="input-group">
      <input
        id="datepicker-popup"
        #dpin
        class="form-control df-input-withicon"
        placeholder="YYYY-MM-DD"
        aria-label="Date"
        name="dp"
        [(ngModel)]="model"
        ngbDatepicker
        #dp="ngbDatepicker"
        [displayMonths]="1"
        [navigation]="'arrows'"
        [outsideDays]="'collapsed'"
        [showWeekNumbers]="false"
        [dayTemplate]="dpdt"
        [markDisabled]="isDisabled"
        (dateSelect)="dpin.focus()"
      />
      <div class="input-group-append">
        <button class="input-group-text fa-light fa-calendar" (click)="dp.toggle()" type="button">
          <span class="visually-hidden">Toggle datepicker</span>
        </button>
      </div>
    </div>
  </div>
  <ng-template #dpdt let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
    <div
      class="df-datepicker-date"
      [class.df-datepicker-date-disabled]="disabled"
      [class.df-datepicker-date-focused]="focused"
      [class.df-datepicker-date-selected]="selected"
      role="link"
    >
      {{ date.day }}
    </div>
  </ng-template>
</form>

<df-separator class="my-6" />
<pre>Model: {{ model() | json }}</pre>
`},{name:`datepicker-popup.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  NgbCalendar,
  NgbDate,
  NgbDateStruct,
  NgbInputDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { JsonPipe } from '@angular/common';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-datepicker-deprecated-popup',
  templateUrl: './datepicker-popup.html',
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [FormsModule, JsonPipe, NgbInputDatepicker, DfSeparator, DfLabel]
})
export class NgbdDatepickerPopup {
  private readonly ngbCalendar = inject(NgbCalendar);

  readonly model = signal<NgbDateStruct | null>(null);
  readonly isDisabled = (date: NgbDate) => date.before(this.ngbCalendar.getToday());
}
`}];this.mainImport={name:`NgbdDatepickerPopup`,path:`datepicker-popup`,tag:`df-demo-datepicker-deprecated-popup`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-popup-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,st,1,0,`ng-template`,null,0,JN),lS(2,mt,2,4,`df-portal-common-demo-compact`,1)(3,ct,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[ge,j$1,L,en],encapsulation:2})}};function ut(n,a){if(n&1&&($s(0,`div`,27),wN(1),bd()),n&2){let e=a.$implicit,t=a.disabled,l=a.focused,m=a.selected;cE(`df-datepicker-date-disabled`,t)(`df-datepicker-date-focused`,l)(`df-datepicker-date-selected`,m),ib(),Od(` `,e.day,` `)}}var De=class n{constructor(){this.displayMonths=1;this.navigation=`arrows`;this.showWeekNumbers=!1;this.outsideDays=`collapsed`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-multiple`]],features:[LN([{provide:_e$1,useClass:be$1}])],decls:51,vars:14,consts:[[`dp`,`ngbDatepicker`],[`dpdt`,``],[1,`row`],[1,`col-lg-3`],[1,`input-group`],[`placeholder`,`YYYY-MM-DD`,`name`,`dp`,`ngbDatepicker`,``,`aria-label`,`multiple months date picker`,1,`form-control`,`df-input-withicon`,3,`displayMonths`,`navigation`,`outsideDays`,`showWeekNumbers`,`dayTemplate`],[1,`input-group-append`],[`type`,`button`,1,`input-group-text`,`fa-light`,`fa-calendar`,3,`click`],[1,`visually-hidden`],[1,`my-6`],[1,`row`,`align-items-center`,`gy-2`,`gx-3`],[1,`col-auto`],[`for`,`datepicker-multiple-select-month`,1,`visually-hidden`],[`id`,`datepicker-multiple-select-month`,1,`form-select`,3,`ngModelChange`,`ngModel`],[3,`ngValue`],[`for`,`datepicker-multiple-select-navigation`,1,`visually-hidden`],[`id`,`datepicker-multiple-select-navigation`,1,`form-select`,3,`ngModelChange`,`ngModel`],[`value`,`none`],[`value`,`select`],[`value`,`arrows`],[`for`,`datepicker-multiple-select-week`,1,`visually-hidden`],[`id`,`datepicker-multiple-select-week`,1,`form-select`,3,`ngModelChange`,`ngModel`],[`for`,`datepicker-multiple-select-days`,1,`visually-hidden`],[`id`,`datepicker-multiple-select-days`,1,`form-select`,3,`ngModelChange`,`ngModel`],[`value`,`visible`],[`value`,`hidden`],[`value`,`collapsed`],[1,`df-datepicker-date`]],template:function(e,t){if(e&1){let l=TS();$s(0,`form`,2)(1,`div`,3)(2,`div`,4),Nv(3,`input`,5,0),fv(5,ut,2,7,`ng-template`,null,1,JN),$s(7,`div`,6)(8,`button`,7),Zv(`click`,function(){Sp(l);let p=JS(4);return Np(p.toggle())}),$s(9,`span`,8),wN(10,`Toggle datepicker`),bd()()()()()(),Nv(11,`df-separator`,9),$s(12,`div`,10)(13,`div`,11)(14,`label`,12),wN(15,`Select number of month to display of the example`),bd(),$s(16,`select`,13),p_(),wE(`ngModelChange`,function(p){return Sp(l),_N(t.displayMonths,p)||(t.displayMonths=p),Np(p)}),$s(17,`option`,14),wN(18,`One month`),bd(),$s(19,`option`,14),wN(20,`Two months`),bd(),$s(21,`option`,14),wN(22,`Three months`),bd()()(),$s(23,`div`,11)(24,`label`,15),wN(25,`Select navigation type of the example`),bd(),$s(26,`select`,16),p_(),wE(`ngModelChange`,function(p){return Sp(l),_N(t.navigation,p)||(t.navigation=p),Np(p)}),$s(27,`option`,17),wN(28,`Without navigation`),bd(),$s(29,`option`,18),wN(30,`With select boxes`),bd(),$s(31,`option`,19),wN(32,`Without select boxes`),bd()()(),$s(33,`div`,11)(34,`label`,20),wN(35,`Select if the week numbers of the example has to be displayed`),bd(),$s(36,`select`,21),p_(),wE(`ngModelChange`,function(p){return Sp(l),_N(t.showWeekNumbers,p)||(t.showWeekNumbers=p),Np(p)}),$s(37,`option`,14),wN(38,`Week numbers`),bd(),$s(39,`option`,14),wN(40,`No week numbers`),bd()()(),$s(41,`div`,11)(42,`label`,22),wN(43,`Select display type of the outside days of the example`),bd(),$s(44,`select`,23),p_(),wE(`ngModelChange`,function(p){return Sp(l),_N(t.outsideDays,p)||(t.outsideDays=p),Np(p)}),$s(45,`option`,24),wN(46,`Visible outside days`),bd(),$s(47,`option`,25),wN(48,`Hidden outside days`),bd(),$s(49,`option`,26),wN(50,`Collapsed outside days`),bd()()()()}if(e&2){let l=JS(6);ib(3),Sv(`displayMonths`,t.displayMonths)(`navigation`,t.navigation)(`outsideDays`,t.outsideDays)(`showWeekNumbers`,t.showWeekNumbers)(`dayTemplate`,l),ib(13),TE(`ngModel`,t.displayMonths),h_(),ib(),Sv(`ngValue`,1),ib(2),Sv(`ngValue`,2),ib(2),Sv(`ngValue`,3),ib(5),TE(`ngModel`,t.navigation),h_(),ib(10),TE(`ngModel`,t.showWeekNumbers),h_(),ib(),Sv(`ngValue`,!0),ib(2),Sv(`ngValue`,!1),ib(5),TE(`ngModel`,t.outsideDays),h_()}},dependencies:[sr,nr,rr,ir,Nt$1,Jn,er,fn,ln$1,oi,p],encapsulation:2})}};function ft(n,a){n&1&&Nv(0,`df-demo-datepicker-deprecated-multiple`)}function gt(n,a){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function yt(n,a){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var be=class n{constructor(){this.title=k$(`Multiple months`);this.layout=k$(`default`);this.files=[{name:`datepicker-multiple.html`,code:`<form class="row">
  <div class="col-lg-3">
    <div class="input-group">
      <input
        class="form-control df-input-withicon"
        placeholder="YYYY-MM-DD"
        name="dp"
        ngbDatepicker
        #dp="ngbDatepicker"
        [displayMonths]="displayMonths"
        [navigation]="navigation"
        [outsideDays]="outsideDays"
        [showWeekNumbers]="showWeekNumbers"
        [dayTemplate]="dpdt"
        aria-label="multiple months date picker"
      />
      <ng-template #dpdt let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
        <div
          class="df-datepicker-date"
          [class.df-datepicker-date-disabled]="disabled"
          [class.df-datepicker-date-focused]="focused"
          [class.df-datepicker-date-selected]="selected"
        >
          {{ date.day }}
        </div>
      </ng-template>
      <div class="input-group-append">
        <button class="input-group-text fa-light fa-calendar" (click)="dp.toggle()" type="button">
          <span class="visually-hidden">Toggle datepicker</span>
        </button>
      </div>
    </div>
  </div>
</form>

<df-separator class="my-6" />

<div class="row align-items-center gy-2 gx-3">
  <div class="col-auto">
    <label class="visually-hidden" for="datepicker-multiple-select-month"
      >Select number of month to display of the example</label
    >
    <select class="form-select" [(ngModel)]="displayMonths" id="datepicker-multiple-select-month">
      <option [ngValue]="1">One month</option>
      <option [ngValue]="2">Two months</option>
      <option [ngValue]="3">Three months</option>
    </select>
  </div>
  <div class="col-auto">
    <label class="visually-hidden" for="datepicker-multiple-select-navigation"
      >Select navigation type of the example</label
    >
    <select class="form-select" [(ngModel)]="navigation" id="datepicker-multiple-select-navigation">
      <option value="none">Without navigation</option>
      <option value="select">With select boxes</option>
      <option value="arrows">Without select boxes</option>
    </select>
  </div>

  <div class="col-auto">
    <label class="visually-hidden" for="datepicker-multiple-select-week"
      >Select if the week numbers of the example has to be displayed</label
    >
    <select class="form-select" [(ngModel)]="showWeekNumbers" id="datepicker-multiple-select-week">
      <option [ngValue]="true">Week numbers</option>
      <option [ngValue]="false">No week numbers</option>
    </select>
  </div>

  <div class="col-auto">
    <label class="visually-hidden" for="datepicker-multiple-select-days"
      >Select display type of the outside days of the example</label
    >
    <select class="form-select" [(ngModel)]="outsideDays" id="datepicker-multiple-select-days">
      <option value="visible">Visible outside days</option>
      <option value="hidden">Hidden outside days</option>
      <option value="collapsed">Collapsed outside days</option>
    </select>
  </div>
</div>
`},{name:`datepicker-multiple.ts`,code:`import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbInputDatepicker, NgbDatepickerKeyboardService } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-datepicker-deprecated-multiple',
  templateUrl: './datepicker-multiple.html',
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [FormsModule, NgbInputDatepicker, DfSeparator]
})
export class NgbdDatepickerMultiple {
  displayMonths = 1;
  navigation = 'arrows';
  showWeekNumbers = false;
  outsideDays = 'collapsed';
}
`}];this.mainImport={name:`NgbdDatepickerMultiple`,path:`datepicker-multiple`,tag:`df-demo-datepicker-deprecated-multiple`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-multiple-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,ft,1,0,`ng-template`,null,0,JN),lS(2,gt,2,4,`df-portal-common-demo-compact`,1)(3,yt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[De,j$1,L,en],encapsulation:2})}};var Dt=()=>[`bottom-left`,`top-left`];function bt(n,a){if(n&1){let e=TS();$s(0,`div`,17),Zv(`mouseenter`,function(){let l=Sp(e).$implicit,m=WS();return Np(m.hoveredDate=l)})(`mouseleave`,function(){Sp(e);let l=WS();return Np(l.hoveredDate=null)}),wN(1),bd()}if(n&2){let e=a.$implicit,t=a.disabled,l=a.focused,m=WS();cE(`df-datepicker-date-disabled`,t)(`df-datepicker-date-focused`,l)(`df-datepicker-date-selected`,m.isSelected(e))(`df-datepicker-date-from`,m.isFrom(e))(`df-datepicker-date-to`,m.isTo(e))(`df-datepicker-date-between`,m.isBetween(e)),ib(),Od(` `,e.day,` `)}}var Pe=class n extends Be{constructor(){super(...arguments);this.DELIMITER=`/`}parse(e){if(e){let t=e.split(this.DELIMITER);return{day:parseInt(t[0],10),month:parseInt(t[1],10),year:parseInt(t[2],10)}}return null}format(e){return e?e.day+this.DELIMITER+e.month+this.DELIMITER+e.year:``}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac,autoProvided:!1})}};var ke=class n{constructor(){this.calendar=I(Y);this.formatter=I(Be);this.dpConfig=I(ft$1);this.fromDate=this.calendar.getToday();this.toDate=this.calendar.getNext(this.calendar.getToday(),`d`,10);this.hoveredDate=null;this.startDate=null}onDateSelection(a){!this.fromDate&&!this.toDate?this.fromDate=a:this.fromDate&&!this.toDate&&(a.equals(this.fromDate)||a.after(this.fromDate))?this.toDate=a:(this.toDate=null,this.fromDate=a)}isSelected(a){return a.equals(this.fromDate)||a.equals(this.toDate)}isFrom(a){return a.equals(this.fromDate)&&!a.equals(this.toDate)}isTo(a){let e=this.effectiveToDate();return!a.equals(this.fromDate)&&a.equals(e)}isBetween(a){let e=this.effectiveToDate();return a.after(this.fromDate)&&a.before(e)}effectiveToDate(){return!this.toDate&&this.hoveredDate?this.hoveredDate:this.toDate}parseInput(a,e){let t=this.formatter.parse(e);return t&&this.calendar.isValid(_.from(t))?_.from(t):a}toggle(a,e){this.startDate=a,e.toggle()}getNgbDpStartDate(a){return a!==null?{year:a.year,month:a.month,day:a.day}:this.dpConfig.startDate}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-range`]],features:[LN([{provide:Be,useClass:Pe},{provide:_e$1,useClass:be$1}])],decls:35,vars:17,consts:[[`dppop`,`ngbDatepicker`],[`dayTemplate`,``],[`dpFromDate`,``],[`dpToDate`,``],[1,`row`,`g-5`],[1,`col-lg-3`],[`for`,`from-date`,1,`d-inline-block`],[1,`input-group`,`df-w-0`,`position-absolute`],[`name`,`datepicker`,`ngbDatepicker`,``,`tabindex`,`-1`,`aria-hidden`,`true`,1,`form-control`,3,`dateSelect`,`autoClose`,`showWeekNumbers`,`displayMonths`,`placement`,`navigation`,`dayTemplate`,`outsideDays`,`startDate`],[1,`input-group`],[`id`,`from-date`,`placeholder`,`DD/MM/YYYY`,`name`,`from-date`,1,`form-control`,`df-input-withicon`,3,`input`,`value`],[1,`input-group-append`],[`type`,`button`,1,`input-group-text`,`fa-light`,`fa-calendar`,3,`click`],[1,`visually-hidden`],[`for`,`to-date`,1,`d-inline-block`],[`id`,`to-date`,`placeholder`,`DD/MM/YYYY`,`name`,`to-date`,1,`form-control`,`df-input-withicon`,3,`input`,`value`],[1,`my-6`],[1,`df-datepicker-date`,3,`mouseenter`,`mouseleave`]],template:function(e,t){if(e&1){let l=TS();$s(0,`p`),wN(1,`Example of the range selection`),bd(),$s(2,`form`,4)(3,`div`,5)(4,`df-label`,6),wN(5,`From date:`),bd(),$s(6,`div`,7)(7,`input`,8,0),Zv(`dateSelect`,function(p){return t.onDateSelection(p)}),bd(),fv(9,bt,2,13,`ng-template`,null,1,JN),bd(),$s(11,`div`,9)(12,`input`,10,2),Zv(`input`,function(){Sp(l);let p=JS(13);return Np(t.fromDate=t.parseInput(t.fromDate,p.value))}),bd(),$s(14,`div`,11)(15,`button`,12),Zv(`click`,function(){Sp(l);let p=JS(8);return Np(t.toggle(t.fromDate,p))}),$s(16,`span`,13),wN(17,`Toggle datepicker`),bd()()()()(),$s(18,`div`,5)(19,`df-label`,14),wN(20,`To date:`),bd(),$s(21,`div`,9)(22,`input`,15,3),Zv(`input`,function(){Sp(l);let p=JS(23);return Np(t.toDate=t.parseInput(t.toDate,p.value))}),bd(),$s(24,`div`,11)(25,`button`,12),Zv(`click`,function(){Sp(l);let p=JS(8);return Np(t.toggle(t.toDate,p))}),$s(26,`span`,13),wN(27,`Toggle datepicker`),bd()()()()()(),Nv(28,`df-separator`,16),$s(29,`pre`),wN(30),zN(31,`json`),bd(),$s(32,`pre`),wN(33),zN(34,`json`),bd()}if(e&2){let l=JS(10);ib(7),Sv(`autoClose`,`outside`)(`showWeekNumbers`,!1)(`displayMonths`,2)(`placement`,jN(16,Dt))(`navigation`,`arrows`)(`dayTemplate`,l)(`outsideDays`,`collapsed`)(`startDate`,t.getNgbDpStartDate(t.startDate)),ib(5),Sv(`value`,t.formatter.format(t.fromDate)),ib(10),Sv(`value`,t.formatter.format(t.toDate)),ib(8),Od(`From date model: `,YN(31,12,t.fromDate)),ib(3),Od(`To date model: `,YN(34,14,t.toDate))}},dependencies:[oi,p,M$1,ln],encapsulation:2})}};function kt(n,a){n&1&&Nv(0,`df-demo-datepicker-deprecated-range`)}function vt(n,a){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function ht(n,a){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var ve=class n{constructor(){this.title=k$(`Range`);this.layout=k$(`default`);this.files=[{name:`datepicker-range.html`,code:`<p>Example of the range selection</p>

<form class="row g-5">
  <div class="col-lg-3">
    <df-label for="from-date" class="d-inline-block">From date:</df-label>
    <div class="input-group df-w-0 position-absolute">
      <input
        name="datepicker"
        class="form-control"
        ngbDatepicker
        #dppop="ngbDatepicker"
        [autoClose]="'outside'"
        [showWeekNumbers]="false"
        (dateSelect)="onDateSelection($event)"
        [displayMonths]="2"
        [placement]="['bottom-left', 'top-left']"
        [navigation]="'arrows'"
        [dayTemplate]="dayTemplate"
        [outsideDays]="'collapsed'"
        [startDate]="getNgbDpStartDate(startDate)"
        tabindex="-1"
        aria-hidden="true"
      />
      <ng-template #dayTemplate let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
        <div
          class="df-datepicker-date"
          [class.df-datepicker-date-disabled]="disabled"
          [class.df-datepicker-date-focused]="focused"
          [class.df-datepicker-date-selected]="isSelected(date)"
          [class.df-datepicker-date-from]="isFrom(date)"
          [class.df-datepicker-date-to]="isTo(date)"
          [class.df-datepicker-date-between]="isBetween(date)"
          (mouseenter)="hoveredDate = date"
          (mouseleave)="hoveredDate = null"
        >
          {{ date.day }}
        </div>
      </ng-template>
    </div>
    <div class="input-group">
      <input
        id="from-date"
        #dpFromDate
        class="form-control df-input-withicon"
        placeholder="DD/MM/YYYY"
        name="from-date"
        [value]="formatter.format(fromDate)"
        (input)="fromDate = parseInput(fromDate, dpFromDate.value)"
      />
      <div class="input-group-append">
        <button class="input-group-text fa-light fa-calendar" (click)="toggle(fromDate, dppop)" type="button">
          <span class="visually-hidden">Toggle datepicker</span>
        </button>
      </div>
    </div>
  </div>
  <div class="col-lg-3">
    <df-label for="to-date" class="d-inline-block">To date:</df-label>
    <div class="input-group">
      <input
        id="to-date"
        #dpToDate
        class="form-control df-input-withicon"
        placeholder="DD/MM/YYYY"
        name="to-date"
        [value]="formatter.format(toDate)"
        (input)="toDate = parseInput(toDate, dpToDate.value)"
      />
      <div class="input-group-append">
        <button class="input-group-text fa-light fa-calendar" (click)="toggle(toDate, dppop)" type="button">
          <span class="visually-hidden">Toggle datepicker</span>
        </button>
      </div>
    </div>
  </div>
</form>

<df-separator class="my-6" />
<pre>From date model: {{ fromDate | json }}</pre>
<pre>To date model: {{ toDate | json }}</pre>
`},{name:`datepicker-range.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, inject, Service } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { DfSeparator } from '@design-factory/angular/separator';
import {
  NgbDate,
  NgbCalendar,
  NgbDateParserFormatter,
  NgbDateStruct,
  NgbInputDatepicker,
  NgbDatepickerConfig,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Service({ autoProvided: false })
export class CustomDateParserFormatter extends NgbDateParserFormatter {
  readonly DELIMITER = '/';

  parse(value: string): NgbDateStruct | null {
    if (value) {
      const date = value.split(this.DELIMITER);
      return {
        day: parseInt(date[0], 10),
        month: parseInt(date[1], 10),
        year: parseInt(date[2], 10)
      };
    }
    return null;
  }

  format(date: NgbDateStruct): string {
    if (date) {
      return date.day + this.DELIMITER + date.month + this.DELIMITER + date.year;
    }
    return '';
  }
}

@Component({
  selector: 'df-demo-datepicker-deprecated-range',
  templateUrl: './datepicker-range.html',
  providers: [
    { provide: NgbDateParserFormatter, useClass: CustomDateParserFormatter },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [JsonPipe, NgbInputDatepicker, DfSeparator, DfLabel]
})
export class NgbdDatepickerRange {
  private readonly calendar = inject(NgbCalendar);
  public readonly formatter = inject(NgbDateParserFormatter);
  private readonly dpConfig = inject(NgbDatepickerConfig);

  fromDate: NgbDate | null = this.calendar.getToday();
  toDate: NgbDate | null = this.calendar.getNext(this.calendar.getToday(), 'd', 10);
  hoveredDate: NgbDate | null = null;
  startDate: NgbDate | null = null;

  onDateSelection(date: NgbDate) {
    if (!this.fromDate && !this.toDate) {
      this.fromDate = date;
    } else if (this.fromDate && !this.toDate && (date.equals(this.fromDate) || date.after(this.fromDate))) {
      this.toDate = date;
    } else {
      this.toDate = null;
      this.fromDate = date;
    }
  }

  isSelected(date: NgbDate): boolean {
    return date.equals(this.fromDate) || date.equals(this.toDate);
  }

  isFrom(date: NgbDate): boolean {
    return date.equals(this.fromDate) && !date.equals(this.toDate);
  }

  isTo(date: NgbDate): boolean {
    const toDate = this.effectiveToDate();
    return !date.equals(this.fromDate) && date.equals(toDate);
  }

  isBetween(date: NgbDate): boolean {
    const toDate = this.effectiveToDate();
    return date.after(this.fromDate) && date.before(toDate);
  }

  effectiveToDate(): NgbDate | null {
    return !this.toDate && this.hoveredDate ? this.hoveredDate : this.toDate;
  }

  parseInput(previous: NgbDate | null, typed: string): NgbDate | null {
    const parsed = this.formatter.parse(typed);
    return parsed && this.calendar.isValid(NgbDate.from(parsed)) ? NgbDate.from(parsed) : previous;
  }

  toggle(date: NgbDate | null, dppop: NgbInputDatepicker) {
    this.startDate = date;
    dppop.toggle();
  }

  getNgbDpStartDate(startDate: NgbDate | null): { year: number; month: number; day?: number } {
    if (startDate !== null) {
      return {
        year: startDate.year,
        month: startDate.month,
        day: startDate.day
      };
    }
    return this.dpConfig.startDate;
  }
}
`}];this.mainImport={name:`NgbdDatepickerRange`,path:`datepicker-range`,tag:`df-demo-datepicker-deprecated-range`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-range-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,kt,1,0,`ng-template`,null,0,JN),lS(2,vt,2,4,`df-portal-common-demo-compact`,1)(3,ht,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[ke,j$1,L,en],encapsulation:2})}};function Nt(n,a){if(n&1){let e=TS();$s(0,`div`,22),Zv(`mouseenter`,function(){let l=Sp(e).$implicit,m=WS();return Np(m.dfDatepickerRS1.hoveredDate=l)})(`mouseleave`,function(){Sp(e);let l=WS();return Np(l.dfDatepickerRS1.hoveredDate=null)}),wN(1),bd()}if(n&2){let e=a.$implicit,t=a.disabled,l=a.focused,m=WS();cE(`df-datepicker-date-disabled`,t)(`df-datepicker-date-focused`,l)(`df-datepicker-date-selected`,m.dfDatepickerRS1.isSelected(e))(`df-datepicker-date-from`,m.dfDatepickerRS1.isFrom(e))(`df-datepicker-date-to`,m.dfDatepickerRS1.isTo(e))(`df-datepicker-date-between`,m.dfDatepickerRS1.isBetween(e)),ib(),Od(` `,e.day,` `)}}var Le=class n extends Be{constructor(){super(...arguments);this.DELIMITER=`/`}parse(e){if(e){let t=e.split(this.DELIMITER);return{day:parseInt(t[0],10),month:parseInt(t[1],10),year:parseInt(t[2],10)}}return null}format(e){return e?e.day+this.DELIMITER+e.month+this.DELIMITER+e.year:``}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac,autoProvided:!1})}};var Ve=class n{constructor(){this.dropdown=I(Q);this.nativeElement=I(Lo).nativeElement}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵdir=dM({type:n,selectors:[[``,`dfDemoDatepickerRangeAnchor`,``]],features:[LN([{provide:m,useExisting:Fi(()=>n)}])]})}};var he=class n{constructor(){this.isDisabled=it$1(!1);this.myPlacement=[`bottom-start`,`top-start`];this.dfDatepickerRS1=I(Dt$1);this.dpConfig=I(ft$1)}getNgbDpStartDate(a){return a?{year:a.year,month:a.month,day:a.day}:this.dpConfig.startDate}toggleDisabled(){this.isDisabled.update(a=>!a)}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-range-single`]],features:[LN([{provide:Be,useClass:Le},{provide:`DfDatepickerRangeService2`,useClass:Dt$1},Dt$1,{provide:_e$1,useClass:be$1}])],decls:37,vars:20,consts:[[`drop1`,`ngbDropdown`],[`dpSRFromDate1`,``],[`dpSRToDate1`,``],[`buttonTofocus1`,``],[`datepicker1`,`ngbDatepicker`],[`dayTemplate1`,``],[`autocomplete`,`off`,1,`row`],[`ngbDropdown`,``,`container`,`body`,1,`col-lg-5`,3,`openChange`,`placement`,`autoClose`],[1,`w-100`,`d-flex`,`flex-nowrap`],[`for`,`datepicker-singlerange-from-date1`,1,`w-50`,`mb-3`],[`for`,`datepicker-singlerange-to-date1`,1,`w-50`,`mb-3`],[`dfDatepickerRange`,``,`dfDemoDatepickerRangeAnchor`,``,1,`mb-5`,`w-100`,`d-flex`,`flex-nowrap`],[1,`input-group`,`w-50`],[`id`,`datepicker-singlerange-from-date1`,`placeholder`,`DD/MM/YYYY`,`name`,`datepicker-singlerange-from-date1`,1,`form-control`,3,`input`,`value`,`disabled`],[1,`input-group-append`],[1,`input-group-text`,`fa-light`,`fa-long-arrow-right`],[`id`,`datepicker-singlerange-to-date1`,`placeholder`,`DD/MM/YYYY`,`name`,`datepicker-singlerange-to-date1`,1,`form-control`,3,`input`,`value`,`disabled`],[`type`,`button`,`aria-controls`,`dropdownMenu`,1,`input-group-text`,`fa-light`,`fa-calendar`,3,`click`,`disabled`],[1,`visually-hidden`],[`ngbDropdownMenu`,``,`id`,`dropdownMenu`,1,`df-datepicker-range-dropdown`],[1,`show`,3,`dateSelect`,`displayMonths`,`dayTemplate`,`outsideDays`,`navigation`,`showWeekNumbers`,`startDate`],[`dfButton`,``,1,`my-5`,3,`click`],[1,`df-datepicker-date`,3,`mouseenter`,`mouseleave`]],template:function(e,t){if(e&1){let l=TS();$s(0,`p`),wN(1,`Example of the range selection`),bd(),$s(2,`form`,6)(3,`div`,7,0),Zv(`openChange`,function(p){return t.dfDatepickerRS1.openChange(p)}),$s(5,`div`,8)(6,`df-label`,9),wN(7,`From date:`),bd(),$s(8,`df-label`,10),wN(9,`To date:`),bd()(),$s(10,`div`,11)(11,`div`,12)(12,`input`,13,1),Zv(`input`,function(){Sp(l);let p=JS(13);return Np(t.dfDatepickerRS1.updateFrom(p.value))}),bd(),$s(14,`div`,14),Nv(15,`span`,15),bd()(),$s(16,`div`,12)(17,`input`,16,2),Zv(`input`,function(){Sp(l);let p=JS(18);return Np(t.dfDatepickerRS1.updateTo(p.value))}),bd(),$s(19,`div`,14)(20,`button`,17,3),Zv(`click`,function(){Sp(l);let p=JS(4),Ee=JS(21),ot=JS(26);return Np(t.dfDatepickerRS1.toggle(p,Ee,ot))}),$s(22,`span`,18),wN(23,`Toggle datepicker`),bd()()()()(),$s(24,`div`,19)(25,`ngb-datepicker`,20,4),Zv(`dateSelect`,function(p){return t.dfDatepickerRS1.onDateSelection(p)}),fv(27,Nt,2,13,`ng-template`,null,5,JN),bd()()()(),$s(29,`button`,21),Zv(`click`,function(){return t.toggleDisabled()}),wN(30),bd(),$s(31,`pre`),wN(32),zN(33,`json`),bd(),$s(34,`pre`),wN(35),zN(36,`json`),bd()}if(e&2){let l=JS(28);ib(3),Sv(`placement`,t.myPlacement)(`autoClose`,`outside`),ib(9),Sv(`value`,t.dfDatepickerRS1.fromDateAsStr)(`disabled`,t.isDisabled()),ib(5),Sv(`value`,t.dfDatepickerRS1.toDateAsStr)(`disabled`,t.isDisabled()),ib(3),Sv(`disabled`,t.isDisabled()),ib(5),Sv(`displayMonths`,2)(`dayTemplate`,l)(`outsideDays`,`collapsed`)(`navigation`,`arrows`)(`showWeekNumbers`,!1)(`startDate`,t.getNgbDpStartDate(t.dfDatepickerRS1.startDate)),ib(5),Od(` `,t.isDisabled()?`Enable`:`Disable`,` the Datepicker range
`),ib(2),Od(`From date model: `,YN(33,16,t.dfDatepickerRS1.fromDate)),ib(3),Od(`To date model: `,YN(36,18,t.dfDatepickerRS1.toDate))}},dependencies:[qt,yt$1,Q,q,Ve,M,M$1,ln],encapsulation:2})}};function _t(n,a){n&1&&Nv(0,`df-demo-datepicker-deprecated-range-single`)}function Ct(n,a){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function St(n,a){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Ne=class n{constructor(){this.title=k$(`Range Single`);this.layout=k$(`default`);this.files=[{name:`datepicker-range-single.html`,code:`<p>Example of the range selection</p>

<form class="row" autocomplete="off">
  <div
    class="col-lg-5"
    [placement]="myPlacement"
    [autoClose]="'outside'"
    ngbDropdown
    #drop1="ngbDropdown"
    container="body"
    (openChange)="dfDatepickerRS1.openChange($event)"
  >
    <div class="w-100 d-flex flex-nowrap">
      <df-label for="datepicker-singlerange-from-date1" class="w-50 mb-3">From date:</df-label>
      <df-label for="datepicker-singlerange-to-date1" class="w-50 mb-3">To date:</df-label>
    </div>
    <div class="mb-5 w-100 d-flex flex-nowrap" dfDatepickerRange dfDemoDatepickerRangeAnchor>
      <div class="input-group w-50">
        <input
          id="datepicker-singlerange-from-date1"
          #dpSRFromDate1
          class="form-control"
          placeholder="DD/MM/YYYY"
          name="datepicker-singlerange-from-date1"
          [value]="dfDatepickerRS1.fromDateAsStr"
          (input)="dfDatepickerRS1.updateFrom(dpSRFromDate1.value)"
          [disabled]="isDisabled()"
        />
        <div class="input-group-append">
          <span class="input-group-text fa-light fa-long-arrow-right"></span>
        </div>
      </div>
      <div class="input-group w-50">
        <input
          id="datepicker-singlerange-to-date1"
          #dpSRToDate1
          class="form-control"
          placeholder="DD/MM/YYYY"
          name="datepicker-singlerange-to-date1"
          [value]="dfDatepickerRS1.toDateAsStr"
          (input)="dfDatepickerRS1.updateTo(dpSRToDate1.value)"
          [disabled]="isDisabled()"
        />
        <div class="input-group-append">
          <button
            #buttonTofocus1
            class="input-group-text fa-light fa-calendar"
            type="button"
            (click)="dfDatepickerRS1.toggle(drop1, buttonTofocus1, datepicker1)"
            [disabled]="isDisabled()"
            aria-controls="dropdownMenu"
          >
            <span class="visually-hidden">Toggle datepicker</span>
          </button>
        </div>
      </div>
    </div>
    <div ngbDropdownMenu class="df-datepicker-range-dropdown" id="dropdownMenu">
      <ngb-datepicker
        #datepicker1="ngbDatepicker"
        class="show"
        [displayMonths]="2"
        [dayTemplate]="dayTemplate1"
        [outsideDays]="'collapsed'"
        [navigation]="'arrows'"
        [showWeekNumbers]="false"
        [startDate]="getNgbDpStartDate(dfDatepickerRS1.startDate)"
        (dateSelect)="dfDatepickerRS1.onDateSelection($event)"
      >
        <ng-template #dayTemplate1 let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
          <div
            class="df-datepicker-date"
            [class.df-datepicker-date-disabled]="disabled"
            [class.df-datepicker-date-focused]="focused"
            [class.df-datepicker-date-selected]="dfDatepickerRS1.isSelected(date)"
            [class.df-datepicker-date-from]="dfDatepickerRS1.isFrom(date)"
            [class.df-datepicker-date-to]="dfDatepickerRS1.isTo(date)"
            [class.df-datepicker-date-between]="dfDatepickerRS1.isBetween(date)"
            (mouseenter)="dfDatepickerRS1.hoveredDate = date"
            (mouseleave)="dfDatepickerRS1.hoveredDate = null"
          >
            {{ date.day }}
          </div>
        </ng-template>
      </ngb-datepicker>
    </div>
  </div>
</form>

<button dfButton class="my-5" (click)="toggleDisabled()">
  {{ isDisabled() ? 'Enable' : 'Disable' }} the Datepicker range
</button>

<pre>From date model: {{ dfDatepickerRS1.fromDate | json }}</pre>
<pre>To date model: {{ dfDatepickerRS1.toDate | json }}</pre>
`},{name:`datepicker-range-single.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, Directive, ElementRef, forwardRef, inject, Service, signal } from '@angular/core';
import {
  DfDatepickerKeyboardService,
  DfDatepickerRangeDirective,
  DfDatepickerRangeService
} from '@design-factory/design-factory/datepicker';
import { DfButton } from '@design-factory/angular/button';
import {
  NgbDateParserFormatter,
  NgbDateStruct,
  NgbDate,
  NgbDatepickerConfig,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { JsonPipe } from '@angular/common';
import { NgbDropdown, NgbDropdownAnchor, NgbDropdownMenu } from '@ng-bootstrap/ng-bootstrap/dropdown';
import { NgbDatepicker } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { Placement } from '@ng-bootstrap/ng-bootstrap';

@Service({ autoProvided: false })
export class CustomDateParserFormatter extends NgbDateParserFormatter {
  readonly DELIMITER = '/';

  parse(value: string): NgbDateStruct | null {
    if (value) {
      const date = value.split(this.DELIMITER);
      return {
        day: parseInt(date[0], 10),
        month: parseInt(date[1], 10),
        year: parseInt(date[2], 10)
      };
    }
    return null;
  }

  format(date: NgbDateStruct): string {
    if (date) {
      return date.day + this.DELIMITER + date.month + this.DELIMITER + date.year;
    }
    return '';
  }
}

@Directive({
  selector: '[dfDemoDatepickerRangeAnchor]',
  providers: [{ provide: NgbDropdownAnchor, useExisting: forwardRef(() => DfDemoDatepickerRangeAnchor) }]
})
export class DfDemoDatepickerRangeAnchor {
  readonly dropdown = inject(NgbDropdown);
  readonly nativeElement = inject(ElementRef).nativeElement;
}

@Component({
  selector: 'df-demo-datepicker-deprecated-range-single',
  templateUrl: './datepicker-range-single.html',
  providers: [
    { provide: NgbDateParserFormatter, useClass: CustomDateParserFormatter },
    { provide: 'DfDatepickerRangeService2', useClass: DfDatepickerRangeService },
    DfDatepickerRangeService,
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [
    JsonPipe,
    NgbDatepicker,
    DfDatepickerRangeDirective,
    NgbDropdown,
    NgbDropdownMenu,
    DfDemoDatepickerRangeAnchor,
    DfButton,
    DfLabel
  ]
})
export class NgbdDatepickerRangeSingle {
  readonly isDisabled = signal(false);
  // TODO refactor this after migration of ng-bootstrap to BS5 and popper
  // This will be more easy to handle
  readonly myPlacement: Placement[] = ['bottom-start', 'top-start'];

  public readonly dfDatepickerRS1 = inject(DfDatepickerRangeService);
  private readonly dpConfig = inject(NgbDatepickerConfig);

  getNgbDpStartDate(startDate: NgbDate | null): { year: number; month: number; day?: number } {
    if (startDate) {
      return {
        year: startDate.year,
        month: startDate.month,
        day: startDate.day
      };
    }
    return this.dpConfig.startDate;
  }

  toggleDisabled() {
    this.isDisabled.update((current) => !current);
  }
}
`}];this.mainImport={name:`NgbdDatepickerRangeSingle`,path:`datepicker-range-single`,tag:`df-demo-datepicker-deprecated-range-single`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-range-single-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,_t,1,0,`ng-template`,null,0,JN),lS(2,Ct,2,4,`df-portal-common-demo-compact`,1)(3,St,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[he,j$1,L,en],encapsulation:2})}};function Tt(n,a){if(n&1&&($s(0,`div`,5),wN(1),bd()),n&2){let e=a.$implicit,t=a.disabled,l=a.focused,m=a.selected;cE(`df-datepicker-date-disabled`,t)(`df-datepicker-date-focused`,l)(`df-datepicker-date-selected`,m),ib(),Od(` `,e.day,` `)}}var _e=class n{constructor(){this.calendar=I(Y);this.model=it$1(this.calendar.getToday());this.disabled=it$1(!0)}toggleDisabled(){this.disabled.update(a=>!a)}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-disabled`]],features:[LN([{provide:_e$1,useClass:be$1}])],decls:9,vars:9,consts:[[`dp`,``],[`t`,``],[3,`ngModelChange`,`ngModel`,`disabled`,`dayTemplate`,`displayMonths`,`navigation`,`outsideDays`,`showWeekNumbers`],[1,`my-6`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,3,`click`,`variant`],[1,`df-datepicker-date`]],template:function(e,t){if(e&1){let l=TS();$s(0,`p`),wN(1,`Disabled datepicker`),bd(),$s(2,`ngb-datepicker`,2,0),p_(),wE(`ngModelChange`,function(p){return Sp(l),_N(t.model,p)||(t.model=p),Np(p)}),fv(4,Tt,2,7,`ng-template`,null,1,JN),bd(),Nv(6,`df-separator`,3),$s(7,`button`,4),Zv(`click`,function(){return t.toggleDisabled()}),wN(8),bd()}if(e&2){let l=JS(5);ib(2),TE(`ngModel`,t.model),Sv(`disabled`,t.disabled())(`dayTemplate`,l)(`displayMonths`,1)(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`showWeekNumbers`,!1),h_(),ib(5),Sv(`variant`,t.disabled()?`danger`:`primary`),ib(),Od(` `,t.disabled()?`disabled`:`enabled`,`
`)}},dependencies:[sr,Jn,fn,qt,M,p],encapsulation:2})}};function wt(n,a){n&1&&Nv(0,`df-demo-datepicker-deprecated-disabled`)}function Mt(n,a){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function xt(n,a){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Ce=class n{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`datepicker-disabled.html`,code:`<p>Disabled datepicker</p>

<ngb-datepicker
  #dp
  [(ngModel)]="model"
  [disabled]="disabled()"
  [dayTemplate]="t"
  [displayMonths]="1"
  [navigation]="'arrows'"
  [outsideDays]="'collapsed'"
  [showWeekNumbers]="false"
>
  <ng-template #t let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
    <div
      class="df-datepicker-date"
      [class.df-datepicker-date-disabled]="disabled"
      [class.df-datepicker-date-focused]="focused"
      [class.df-datepicker-date-selected]="selected"
    >
      {{ date.day }}
    </div>
  </ng-template>
</ngb-datepicker>

<df-separator class="my-6" />

<button
  dfButton
  appearance="outline"
  size="sm"
  [variant]="disabled() ? 'danger' : 'primary'"
  (click)="toggleDisabled()"
>
  {{ disabled() ? 'disabled' : 'enabled' }}
</button>
`},{name:`datepicker-disabled.ts`,code:`import { Component, inject, signal } from '@angular/core';
import {
  NgbCalendar,
  NgbDateStruct,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { FormsModule } from '@angular/forms';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-datepicker-deprecated-disabled',
  templateUrl: './datepicker-disabled.html',
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [FormsModule, NgbDatepicker, DfButton, DfSeparator]
})
export class NgbdDatepickerDisabled {
  private readonly calendar = inject(NgbCalendar);
  readonly model = signal<NgbDateStruct | null>(this.calendar.getToday());
  readonly disabled = signal(true);

  toggleDisabled() {
    this.disabled.update((value) => !value);
  }
}
`}];this.mainImport={name:`NgbdDatepickerDisabled`,path:`datepicker-disabled`,tag:`df-demo-datepicker-deprecated-disabled`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,wt,1,0,`ng-template`,null,0,JN),lS(2,Mt,2,4,`df-portal-common-demo-compact`,1)(3,xt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[_e,j$1,L,en],encapsulation:2})}};function It(n,a){if(n&1&&($s(0,`div`,16),wN(1),bd()),n&2){let e=a.$implicit,t=a.disabled,l=a.focused,m=a.selected;cE(`df-datepicker-date-disabled`,t)(`df-datepicker-date-focused`,l)(`df-datepicker-date-selected`,m),ib(),Od(` `,e.day,` `)}}function Et(n,a){if(n&1&&($s(0,`div`,16),wN(1),bd()),n&2){let e=a.$implicit,t=a.disabled,l=a.focused,m=a.selected;cE(`df-datepicker-date-disabled`,t)(`df-datepicker-date-focused`,l)(`df-datepicker-date-selected`,m),ib(),Od(` `,e.day,` `)}}function Rt(n,a){n&1&&($s(0,`div`,15),wN(1,`Please enter a valid date format`),bd())}var We=class n extends Ge{constructor(){super(...arguments);this.DELIMITER=`-`}fromModel(e){if(e){let t=e.split(this.DELIMITER);return{day:parseInt(t[0],10),month:parseInt(t[1],10),year:parseInt(t[2],10)}}return null}toModel(e){return e?e.day+this.DELIMITER+e.month+this.DELIMITER+e.year:``}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac,autoProvided:!1})}};var Ae=class n extends Be{constructor(){super(...arguments);this.DELIMITER=`/`}parse(e){if(e){let t=e.split(this.DELIMITER);return{day:parseInt(t[1],10),month:parseInt(t[0],10),year:parseInt(t[2],10)}}return null}format(e){return e?e.month+this.DELIMITER+e.day+this.DELIMITER+e.year:``}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac,autoProvided:!1})}};var Se=class n{constructor(){this.ngbCalendar=I(Y);this.dateAdapter=I(Ge);this.model1=it$1(null);this.model2=it$1(null)}get today(){return this.dateAdapter.toModel(this.ngbCalendar.getToday())}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-adapter`]],features:[LN([{provide:Ge,useClass:We},{provide:Be,useClass:Ae},{provide:_e$1,useClass:be$1}])],decls:39,vars:17,consts:[[`d1`,``,`c1`,`ngModel`],[`t1`,``],[`c2`,`ngModel`,`d2`,`ngbDatepicker`],[`t2`,``],[1,`row`],[1,`col-6`],[3,`ngModelChange`,`ngModel`,`dayTemplate`,`displayMonths`,`navigation`,`outsideDays`,`showWeekNumbers`],[1,`my-6`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,3,`click`],[1,`col-lg-6`],[1,`input-group`],[`placeholder`,`MM/DD/YYYY`,`name`,`d2`,`ngbDatepicker`,``,1,`form-control`,`df-input-withicon`,3,`ngModelChange`,`ngModel`,`displayMonths`,`navigation`,`outsideDays`,`showWeekNumbers`,`dayTemplate`],[1,`input-group-append`],[`type`,`button`,1,`input-group-text`,`fa-light`,`fa-calendar`,3,`click`],[1,`visually-hidden`],[1,`w-100`,2,`color`,`var(--red)`],[1,`df-datepicker-date`]],template:function(e,t){if(e&1){let l=TS();$s(0,`p`),wN(1,` These datepickers use custom Date adapter that lets you use your own model implementation. In this example we are converting from and to a JS native Date object
`),bd(),$s(2,`div`,4)(3,`div`,5)(4,`ngb-datepicker`,6,0),p_(),wE(`ngModelChange`,function(p){return Sp(l),_N(t.model1,p)||(t.model1=p),Np(p)}),fv(7,It,2,7,`ng-template`,null,1,JN),bd(),Nv(9,`df-separator`,7),$s(10,`button`,8),Zv(`click`,function(){return t.model1.set(t.today)}),wN(11,`Select Today`),bd(),Nv(12,`df-separator`,7),$s(13,`pre`),wN(14),bd(),$s(15,`pre`),wN(16),bd()(),$s(17,`div`,5)(18,`form`,4)(19,`div`,9)(20,`div`,10)(21,`input`,11,2),p_(),wE(`ngModelChange`,function(p){return Sp(l),_N(t.model2,p)||(t.model2=p),Np(p)}),bd(),fv(24,Et,2,7,`ng-template`,null,3,JN),$s(26,`div`,12)(27,`button`,13),Zv(`click`,function(){Sp(l);let p=JS(23);return Np(p.toggle())}),$s(28,`span`,14),wN(29,`Toggle datepicker`),bd()()()(),lS(30,Rt,2,0,`div`,15),bd()(),Nv(31,`df-separator`,7),$s(32,`button`,8),Zv(`click`,function(){return t.model2.set(t.today)}),wN(33,`Select Today`),bd(),Nv(34,`df-separator`,7),$s(35,`pre`),wN(36),bd(),$s(37,`pre`),wN(38),bd()()()}if(e&2){let l=JS(6),m=JS(8),p=JS(22),Ee=JS(25);ib(4),TE(`ngModel`,t.model1),Sv(`dayTemplate`,m)(`displayMonths`,1)(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`showWeekNumbers`,!1),h_(),ib(10),Od(`Model: `,t.model1()),ib(2),Od(`State: `,l.status),ib(5),TE(`ngModel`,t.model2),Sv(`displayMonths`,1)(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`showWeekNumbers`,!1)(`dayTemplate`,Ee),h_(),ib(9),dS(p.status===`INVALID`?30:-1),ib(6),Od(`Model: `,t.model2()),ib(2),Od(`State: `,p.status)}},dependencies:[sr,nr,et,Jn,er,fn,ln$1,qt,oi,M,p],encapsulation:2})}};function Ft(n,a){n&1&&Nv(0,`df-demo-datepicker-deprecated-adapter`)}function Pt(n,a){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function Lt(n,a){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Te=class n{constructor(){this.title=k$(`Custom date model`);this.layout=k$(`default`);this.files=[{name:`datepicker-adapter.html`,code:`<p>
  These datepickers use custom Date adapter that lets you use your own model implementation. In this example we are
  converting from and to a JS native Date object
</p>

<div class="row">
  <div class="col-6">
    <ngb-datepicker
      #d1
      [(ngModel)]="model1"
      #c1="ngModel"
      [dayTemplate]="t1"
      [displayMonths]="1"
      [navigation]="'arrows'"
      [outsideDays]="'collapsed'"
      [showWeekNumbers]="false"
    >
      <ng-template #t1 let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
        <div
          class="df-datepicker-date"
          [class.df-datepicker-date-disabled]="disabled"
          [class.df-datepicker-date-focused]="focused"
          [class.df-datepicker-date-selected]="selected"
        >
          {{ date.day }}
        </div>
      </ng-template>
    </ngb-datepicker>

    <df-separator class="my-6" />
    <button dfButton appearance="outline" size="sm" (click)="model1.set(today)">Select Today</button>
    <df-separator class="my-6" />

    <pre>Model: {{ model1() }}</pre>
    <pre>State: {{ c1.status }}</pre>
  </div>

  <div class="col-6">
    <form class="row">
      <div class="col-lg-6">
        <div class="input-group">
          <input
            class="form-control df-input-withicon"
            placeholder="MM/DD/YYYY"
            name="d2"
            [(ngModel)]="model2"
            #c2="ngModel"
            ngbDatepicker
            #d2="ngbDatepicker"
            [displayMonths]="1"
            [navigation]="'arrows'"
            [outsideDays]="'collapsed'"
            [showWeekNumbers]="false"
            [dayTemplate]="t2"
          />
          <ng-template #t2 let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
            <div
              class="df-datepicker-date"
              [class.df-datepicker-date-disabled]="disabled"
              [class.df-datepicker-date-focused]="focused"
              [class.df-datepicker-date-selected]="selected"
            >
              {{ date.day }}
            </div>
          </ng-template>
          <div class="input-group-append">
            <button class="input-group-text fa-light fa-calendar" (click)="d2.toggle()" type="button">
              <span class="visually-hidden">Toggle datepicker</span>
            </button>
          </div>
        </div>
        @if (c2.status === 'INVALID') {
          <div class="w-100" style="color: var(--red)">Please enter a valid date format</div>
        }
      </div>
    </form>

    <df-separator class="my-6" />
    <button dfButton appearance="outline" size="sm" (click)="model2.set(today)">Select Today</button>
    <df-separator class="my-6" />

    <pre>Model: {{ model2() }}</pre>
    <pre>State: {{ c2.status }}</pre>
  </div>
</div>
`},{name:`datepicker-adapter.ts`,code:`import { Component, inject, Service, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import {
  NgbDateAdapter,
  NgbDateStruct,
  NgbDateParserFormatter,
  NgbCalendar,
  NgbDatepicker,
  NgbInputDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Service({ autoProvided: false })
export class CustomAdapter extends NgbDateAdapter<string> {
  readonly DELIMITER = '-';

  fromModel(value: string): NgbDateStruct | null {
    if (value) {
      const date = value.split(this.DELIMITER);
      return {
        day: parseInt(date[0], 10),
        month: parseInt(date[1], 10),
        year: parseInt(date[2], 10)
      };
    }
    return null;
  }

  toModel(date: NgbDateStruct): string {
    if (date) {
      return date.day + this.DELIMITER + date.month + this.DELIMITER + date.year;
    }
    return '';
  }
}

@Service({ autoProvided: false })
export class CustomDateParserFormatter extends NgbDateParserFormatter {
  readonly DELIMITER = '/';

  parse(value: string): NgbDateStruct | null {
    if (value) {
      const date = value.split(this.DELIMITER);
      return {
        day: parseInt(date[1], 10),
        month: parseInt(date[0], 10),
        year: parseInt(date[2], 10)
      };
    }
    return null;
  }

  format(date: NgbDateStruct): string {
    if (date) {
      return date.month + this.DELIMITER + date.day + this.DELIMITER + date.year;
    }
    return '';
  }
}

@Component({
  selector: 'df-demo-datepicker-deprecated-adapter',
  templateUrl: './datepicker-adapter.html',
  // NOTE: For this example we are only providing current component, but probably
  // NOTE: you will want to provide your main App Module
  providers: [
    { provide: NgbDateAdapter, useClass: CustomAdapter },
    { provide: NgbDateParserFormatter, useClass: CustomDateParserFormatter },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [FormsModule, NgbDatepicker, NgbInputDatepicker, DfButton, DfSeparator]
})
export class NgbdDatepickerAdapter {
  private readonly ngbCalendar = inject(NgbCalendar);
  private readonly dateAdapter = inject(NgbDateAdapter<string>);

  readonly model1 = signal<string | null>(null);
  readonly model2 = signal<string | null>(null);

  get today() {
    return this.dateAdapter.toModel(this.ngbCalendar.getToday());
  }
}
`}];this.mainImport={name:`NgbdDatepickerAdapter`,path:`datepicker-adapter`,tag:`df-demo-datepicker-deprecated-adapter`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-adapter-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,Ft,1,0,`ng-template`,null,0,JN),lS(2,Pt,2,4,`df-portal-common-demo-compact`,1)(3,Lt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[Se,j$1,L,en],encapsulation:2})}};function Vt(n,a){if(n&1&&($s(0,`div`,10),wN(1),bd()),n&2){let e=a.$implicit,t=a.disabled,l=a.focused,m=a.selected;cE(`df-datepicker-date-disabled`,t)(`df-datepicker-date-focused`,l)(`df-datepicker-date-selected`,m),ib(),Od(` `,e.day,` `)}}function Wt(n,a){if(n&1&&($s(0,`div`)(1,`ngb-datepicker`,9,0),fv(3,Vt,2,7,`ng-template`,null,1,JN),bd()()),n&2){let e=JS(4),t=WS();ib(),Sv(`dayTemplate`,e)(`displayMonths`,1)(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`showWeekNumbers`,!1),Mv(`lang`,t.locale())}}var at={en:{weekdays:[`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`,`Su`],months:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`]},fr:{weekdays:[`Lu`,`Ma`,`Me`,`Je`,`Ve`,`Sa`,`Di`],months:[`Jan`,`Fév`,`Mar`,`Avr`,`Mai`,`Juin`,`Juil`,`Aou`,`Sep`,`Oct`,`Nov`,`Déc`]},el:{weekdays:[`Δε`,`Τρ`,`Τε`,`Πε`,`Πα`,`Σα`,`Κυ`],months:[`Ιαν`,`Φεβ`,`Μάρ`,`Απρ`,`Μάι`,`Ιούν`,`Ιούλ`,`Αύγ`,`Σεπ`,`Οκτ`,`Νοέ`,`Δεκ`]}};var pe=class n{constructor(){this.lang=it$1(`en`)}setLocale(a){this.lang.set(a)}get locale(){return this.lang.asReadonly()}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac,autoProvided:!1})}};var je=class n extends j{constructor(){super(...arguments);this._i18n=I(pe)}getWeekdayLabel(e){return at[this._i18n.locale()].weekdays[e-1]}getWeekLabel(){return``}getMonthShortName(e){return at[this._i18n.locale()].months[e-1]}getMonthFullName(e){return this.getMonthShortName(e)}getDayAriaLabel(e){return`${e.day}-${e.month}-${e.year}`}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac,autoProvided:!1})}};var we=class n{constructor(){this.i18n=I(pe);this.locale=this.i18n.locale;this.show=it$1(!0)}select(a){this.show.set(!1),this.i18n.setLocale(a),setTimeout(()=>{this.show.set(!0)})}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-i18n`]],features:[LN([pe,{provide:j,useClass:je},{provide:_e$1,useClass:be$1}])],decls:17,vars:1,consts:[[`dp`,``],[`t`,``],[1,`mb-5`],[`href`,`https://angular.io/guide/i18n`],[`for`,`localeSelect`,1,`mb-3`],[`id`,`localeSelect`,1,`form-select`,`mb-5`,3,`change`],[`selected`,``,`value`,`en`],[`value`,`fr`],[`value`,`el`],[3,`dayTemplate`,`displayMonths`,`navigation`,`outsideDays`,`showWeekNumbers`],[1,`df-datepicker-date`]],template:function(e,t){e&1&&($s(0,`df-alert`,2),wN(1,` If you configure the locale and register the locale data as explained in the `),$s(2,`a`,3),wN(3,`i18n guide`),bd(),wN(4,`, the date picker will honor the locale and use days and months names from the locale data. You can however provide a custom service, as demonstrated in this example, to customize the days and months names the way you want to.
`),bd(),$s(5,`form`)(6,`div`,2)(7,`df-label`,4),wN(8,`Select locale`),bd(),$s(9,`select`,5),Zv(`change`,function(m){return t.select(m.target?.value)}),$s(10,`option`,6),wN(11,`English`),bd(),$s(12,`option`,7),wN(13,`French`),bd(),$s(14,`option`,8),wN(15,`Greek`),bd()()()(),lS(16,Wt,5,6,`div`)),e&2&&(ib(16),dS(t.show()?16:-1))},dependencies:[qt,Te$1,M$1],encapsulation:2})}};function At(n,a){n&1&&Nv(0,`df-demo-datepicker-deprecated-i18n`)}function jt(n,a){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function Yt(n,a){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Me=class n{constructor(){this.title=k$(`Internationalization`);this.layout=k$(`default`);this.files=[{name:`datepicker-i18n.html`,code:`<df-alert class="mb-5">
  If you configure the locale and register the locale data as explained in the
  <a href="https://angular.io/guide/i18n">i18n guide</a>, the date picker will honor the locale and use days and months
  names from the locale data. You can however provide a custom service, as demonstrated in this example, to customize
  the days and months names the way you want to.
</df-alert>

<form>
  <div class="mb-5">
    <df-label for="localeSelect" class="mb-3">Select locale</df-label>
    <select id="localeSelect" class="form-select mb-5" (change)="select($any($event.target)?.value)">
      <option selected value="en">English</option>
      <option value="fr">French</option>
      <option value="el">Greek</option>
    </select>
  </div>
</form>

@if (show()) {
  <div>
    <ngb-datepicker
      #dp
      [dayTemplate]="t"
      [displayMonths]="1"
      [navigation]="'arrows'"
      [outsideDays]="'collapsed'"
      [showWeekNumbers]="false"
      [attr.lang]="locale()"
    >
      <ng-template #t let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
        <div
          class="df-datepicker-date"
          [class.df-datepicker-date-disabled]="disabled"
          [class.df-datepicker-date-focused]="focused"
          [class.df-datepicker-date-selected]="selected"
        >
          {{ date.day }}
        </div>
      </ng-template>
    </ngb-datepicker>
  </div>
}
`},{name:`datepicker-i18n.ts`,code:`import { DfLabel } from '@design-factory/angular/form-field';
import { Component, inject, Service, signal } from '@angular/core';
import {
  NgbDatepicker,
  NgbDatepickerI18n,
  NgbDateStruct,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { DfAlert } from '@design-factory/angular/alert';

const I18N_VALUES: { [language: string]: { weekdays: string[]; months: string[] } } = {
  en: {
    weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  },
  fr: {
    weekdays: ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'],
    months: ['Jan', 'F\xE9v', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Aou', 'Sep', 'Oct', 'Nov', 'D\xE9c']
  },
  el: {
    weekdays: ['\u0394\u03B5', '\u03A4\u03C1', '\u03A4\u03B5', '\u03A0\u03B5', '\u03A0\u03B1', '\u03A3\u03B1', '\u039A\u03C5'],
    months: ['\u0399\u03B1\u03BD', '\u03A6\u03B5\u03B2', '\u039C\u03AC\u03C1', '\u0391\u03C0\u03C1', '\u039C\u03AC\u03B9', '\u0399\u03BF\u03CD\u03BD', '\u0399\u03BF\u03CD\u03BB', '\u0391\u03CD\u03B3', '\u03A3\u03B5\u03C0', '\u039F\u03BA\u03C4', '\u039D\u03BF\u03AD', '\u0394\u03B5\u03BA']
  }
  // other languages you would support
};

// Define a service holding the language. You probably already have one if your app is i18ned. Or you could also
// use the Angular LOCALE_ID value
@Service({ autoProvided: false })
export class I18n {
  private readonly lang = signal('en');

  setLocale(locale: string) {
    this.lang.set(locale);
  }

  get locale() {
    return this.lang.asReadonly();
  }
}

// Define custom service providing the months and weekdays translations
@Service({ autoProvided: false })
export class CustomDatepickerI18n extends NgbDatepickerI18n {
  private readonly _i18n = inject(I18n);

  getWeekdayLabel(weekday: number): string {
    return I18N_VALUES[this._i18n.locale()].weekdays[weekday - 1];
  }
  override getWeekLabel(): string {
    return '';
  }
  getMonthShortName(month: number): string {
    return I18N_VALUES[this._i18n.locale()].months[month - 1];
  }
  getMonthFullName(month: number): string {
    return this.getMonthShortName(month);
  }

  getDayAriaLabel(date: NgbDateStruct): string {
    return \`\${date.day}-\${date.month}-\${date.year}\`;
  }
}

@Component({
  selector: 'df-demo-datepicker-deprecated-i18n',
  templateUrl: './datepicker-i18n.html',
  providers: [
    I18n,
    { provide: NgbDatepickerI18n, useClass: CustomDatepickerI18n },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [NgbDatepicker, DfAlert, DfLabel]
})
export class NgbdDatepickerI18n {
  private readonly i18n = inject(I18n);

  locale = this.i18n.locale;
  readonly show = signal(true);

  select(locale: string) {
    this.show.set(false);
    this.i18n.setLocale(locale);
    setTimeout(() => {
      this.show.set(true);
    });
  }
}
`}];this.mainImport={name:`NgbdDatepickerI18n`,path:`datepicker-i18n`,tag:`df-demo-datepicker-deprecated-i18n`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-i18n-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,At,1,0,`ng-template`,null,0,JN),lS(2,jt,2,4,`df-portal-common-demo-compact`,1)(3,Yt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[we,j$1,L,en],encapsulation:2})}};function Bt(n,a){if(n&1&&($s(0,`div`,3),wN(1),bd()),n&2){let e=a.$implicit,t=a.disabled,l=a.focused,m=a.selected;cE(`df-datepicker-date-disabled`,t)(`df-datepicker-date-focused`,l)(`df-datepicker-date-selected`,m),ib(),Od(` `,e.day,` `)}}var xe=class n{constructor(){this.model=it$1(null);let a=I(ft$1),e=I(Y);a.minDate={year:1900,month:1,day:1},a.maxDate={year:2099,month:12,day:31},a.outsideDays=`hidden`,a.markDisabled=t=>e.getWeekday(_.from(t))>=6}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-config`]],features:[LN([ft$1,{provide:_e$1,useClass:be$1}])],decls:6,vars:6,consts:[[`dp`,``],[`t`,``],[3,`ngModelChange`,`ngModel`,`dayTemplate`,`displayMonths`,`navigation`,`outsideDays`,`showWeekNumbers`],[1,`df-datepicker-date`]],template:function(e,t){if(e&1){let l=TS();$s(0,`p`),wN(1,`This datepicker uses customized default values.`),bd(),$s(2,`ngb-datepicker`,2,0),p_(),wE(`ngModelChange`,function(p){return Sp(l),_N(t.model,p)||(t.model=p),Np(p)}),fv(4,Bt,2,7,`ng-template`,null,1,JN),bd()}if(e&2){let l=JS(5);ib(2),TE(`ngModel`,t.model),Sv(`dayTemplate`,l)(`displayMonths`,1)(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`showWeekNumbers`,!1),h_()}},dependencies:[sr,Jn,fn,qt],encapsulation:2})}};function Kt(n,a){n&1&&Nv(0,`df-demo-datepicker-deprecated-config`)}function Ot(n,a){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function Jt(n,a){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var Ie=class n{constructor(){this.title=k$(`Global configuration`);this.layout=k$(`default`);this.files=[{name:`datepicker-config.html`,code:`<p>This datepicker uses customized default values.</p>

<ngb-datepicker
  #dp
  [(ngModel)]="model"
  [dayTemplate]="t"
  [displayMonths]="1"
  [navigation]="'arrows'"
  [outsideDays]="'collapsed'"
  [showWeekNumbers]="false"
>
  <ng-template #t let-date let-disabled="disabled" let-focused="focused" let-selected="selected">
    <div
      class="df-datepicker-date"
      [class.df-datepicker-date-disabled]="disabled"
      [class.df-datepicker-date-focused]="focused"
      [class.df-datepicker-date-selected]="selected"
    >
      {{ date.day }}
    </div>
  </ng-template>
</ngb-datepicker>
`},{name:`datepicker-config.ts`,code:`import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  NgbDatepickerConfig,
  NgbCalendar,
  NgbDate,
  NgbDateStruct,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Component({
  selector: 'df-demo-datepicker-deprecated-config',
  templateUrl: './datepicker-config.html',
  providers: [NgbDatepickerConfig, { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [FormsModule, NgbDatepicker]
})
export class NgbdDatepickerConfig {
  readonly model = signal<NgbDateStruct | null>(null);

  constructor() {
    const config = inject(NgbDatepickerConfig);
    const calendar = inject(NgbCalendar);
    // customize default values of datepickers used by this component tree
    config.minDate = { year: 1900, month: 1, day: 1 };
    config.maxDate = { year: 2099, month: 12, day: 31 };

    // days that don't belong to current month are not visible
    config.outsideDays = 'hidden';

    // weekends are disabled
    config.markDisabled = (date: NgbDateStruct) => calendar.getWeekday(NgbDate.from(date)!) >= 6;
  }
}
`}];this.mainImport={name:`NgbdDatepickerConfig`,path:`datepicker-config`,tag:`df-demo-datepicker-deprecated-config`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-config-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,Kt,1,0,`ng-template`,null,0,JN),lS(2,Ot,2,4,`df-portal-common-demo-compact`,1)(3,Jt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[xe,j$1,L,en],encapsulation:2})}};var Ye=class n{static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`md-route-components-datepicker-deprecated-examples`]],decls:115,vars:0,consts:[[`routerLink`,`/components/form-deprecated`],[`routerLink`,`/components/input`],[`routerLink`,`/components/button/developer`,`fragment`,`icons`],[`routerLink`,`/components/autocomplete`],[1,`mb-5`]],template:function(e,t){e&1&&(Nv(0,`df-demo-datepicker-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Include the `),$s(8,`strong`),wN(9,`accepted date format`),bd(),wN(10,` or desired date string format in the `),$s(11,`a`,0),wN(12,`form`),bd(),wN(13,` input (placeholder), to maximize clarity and ease keyboard `),$s(14,`a`,1),wN(15,`input`),bd(),wN(16,`. For example: `),$s(17,`strong`),wN(18,`"MM/DD/YYYY"`),bd()(),wN(19,`
`),$s(20,`li`),wN(21,`An `),$s(22,`strong`),wN(23,`external triggering element`),bd(),wN(24,` should activate the datepicker (`),$s(25,`a`,2),wN(26,`icon button`),bd(),wN(27,`)`),bd(),wN(28,`
`),$s(29,`li`),wN(30,`Weeks can display `),$s(31,`strong`),wN(32,`up to 3 letters`),bd(),wN(33,` per day`),bd(),wN(34,`
`),$s(35,`li`),wN(36,`Calendar must be `),$s(37,`strong`),wN(38,`accompanied by labels`),bd(),wN(39,`, and follow the accessibility guidelines for all `),$s(40,`a`,0),wN(41,`forms`),bd()(),wN(42,`
`),bd(),wN(43,`
`),bd(),wN(44,`
`),$s(45,`df-md-donts`)(46,`ul`),wN(47,`
`),$s(48,`li`),wN(49,`Don't set up the `),$s(50,`a`,1),wN(51,`input`),bd(),wN(52,` field to `),$s(53,`strong`),wN(54,`read-only`),bd(),wN(55,`, so that users can manually edit date string entries`),bd(),wN(56,`
`),$s(57,`li`),wN(58,`Don't `),$s(59,`strong`),wN(60,`change the date string format`),bd(),wN(61,` between calendars`),bd(),wN(62,`
`),$s(63,`li`),wN(64,`Don't use `),$s(65,`a`,3),wN(66,`autocomplete`),bd()(),wN(67,`
`),bd(),wN(68,`
`),bd(),wN(69,`
`),bd(),Nv(70,`df-demo-datepicker-deprecated-popup-wrapped`),$s(71,`df-md-col-2`),wN(72,`
`),$s(73,`df-md-dos`)(74,`div`,4),wN(75,`N/A`),bd()(),wN(76,`
`),$s(77,`df-md-donts`)(78,`ul`),wN(79,`
`),$s(80,`li`),wN(81,`Don't set up the `),$s(82,`a`,1),wN(83,`input`),bd(),wN(84,` field to `),$s(85,`strong`),wN(86,`read-only`),bd(),wN(87,`, so that users can manually edit date string entries`),bd(),wN(88,`
`),bd(),wN(89,`
`),bd(),wN(90,`
`),bd(),Nv(91,`df-demo-datepicker-deprecated-multiple-wrapped`)(92,`df-demo-datepicker-deprecated-range-wrapped`),$s(93,`df-md-col-2`),wN(94,`
`),$s(95,`df-md-dos`)(96,`ul`),wN(97,`
`),$s(98,`li`),wN(99,`Range datepicker `),$s(100,`strong`),wN(101,`allow selection`),bd(),wN(102,` of a range of dates`),bd(),wN(103,`
`),bd(),wN(104,`
`),bd(),wN(105,`
`),$s(106,`df-md-donts`)(107,`div`,4),wN(108,`N/A`),bd()(),wN(109,`
`),bd(),Nv(110,`df-demo-datepicker-deprecated-range-single-wrapped`)(111,`df-demo-datepicker-deprecated-disabled-wrapped`)(112,`df-demo-datepicker-deprecated-adapter-wrapped`)(113,`df-demo-datepicker-deprecated-i18n-wrapped`)(114,`df-demo-datepicker-deprecated-config-wrapped`))},dependencies:[fe,c,_$1,Lt$1,h,ye,be,ve,Ne,Ce,Te,Me,Ie],encapsulation:2})}};export{Ye as default};