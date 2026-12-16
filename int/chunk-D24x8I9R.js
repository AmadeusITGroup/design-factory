import{a as Y,c as be,f as j,g as si,h as qt,i as Tn,l as ci,o as _,p as li,s as _e$1,u as di}from"./chunk-By_fDDr9.js";import"./chunk-CEjKGm6y.js";import"./chunk-BKOBj82j.js";import{n as j$1,t as L}from"./chunk-CJlljEtL.js";import{t as p}from"./chunk-sNa5cuS_.js";import{t as P}from"./chunk-DLfRMetJ.js";import"./chunk-C5MLUZS2.js";import"./chunk-CXkIf4Zi.js";import{$a as Sv,$s as wN,Bt as sr,Fa as Od,Ho as bd,Ia as Ov,Ma as Nv,Mi as ln,No as Zv,Ns as p_,Oi as en,Po as _N,Qa as Sp,Qs as wE,Sa as LN,Uo as cE,Vi as $s,Vs as sM,Xi as EE,Yo as dS,Zn as M,_s as k$,ca as I,fs as ib,gt as Jn,ja as Np,kt as fn,lc as zN,ls as h_,ma as JS,ms as it,no as TS,pa as JN,po as WS,to as TE,ts as fv,vn as p$1,vs as ko,xs as lS,yo as YN}from"./main-DZ5NSPC2.js";import"./chunk-C14FkI3O.js";function Me(n,t){if(n&1&&($s(0,`div`,5)(1,`div`,6),wN(2),bd(),$s(3,`div`,7),wN(4),bd()()),n&2){let e=t.$implicit,a=t.data,s=t.disabled,u=t.focused,m=t.selected,Se=t.currentMonth,we=WS();cE(`outside`,e.month!==Se)(`df-datepicker-date-disabled`,s)(`df-datepicker-date-focused`,u)(`df-datepicker-date-selected`,m),ib(2),EE(a.gregorian.day+`/`+a.gregorian.month),ib(2),EE(we.i18n.getDayNumerals(e))}}var te=class n{constructor(){this.calendar=I(Y);this.i18n=I(j);this.model=it(null);this.dayTemplateData=t=>({gregorian:this.calendar.toGregorian(_.from(t))})}selectToday(){this.model.set(this.calendar.getToday())}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-hebrew`]],features:[LN([{provide:Y,useClass:ci},{provide:j,useClass:di},{provide:_e$1,useClass:be}])],decls:15,vars:11,consts:[[`dp`,``],[`dt`,``],[1,`hebrew`,`rtl`,3,`ngModelChange`,`firstDayOfWeek`,`ngModel`,`dayTemplate`,`dayTemplateData`,`displayMonths`,`navigation`,`outsideDays`,`showWeekNumbers`],[1,`my-6`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,1,`me-2`,3,`click`],[1,`hebrew-day`,`df-datepicker-date`],[1,`gregorian-num`],[1,`hebrew-num`]],template:function(e,a){if(e&1){let s=TS();$s(0,`p`),wN(1,` The Hebrew or Jewish calendar is a lunisolar calendar. In Israel it is used for religious purposes and frequently as an official calendar for civil purposes.
`),bd(),$s(2,`ngb-datepicker`,2,0),p_(),wE(`ngModelChange`,function(m){return Sp(s),_N(a.model,m)||(a.model=m),Np(m)}),bd(),fv(4,Me,5,10,`ng-template`,null,1,JN),Nv(6,`df-separator`,3),$s(7,`button`,4),Zv(`click`,function(){return a.selectToday()}),wN(8,`Select Today`),bd(),$s(9,`button`,4),Zv(`click`,function(){Sp(s);let m=JS(3);return Np(m.navigateTo())}),wN(10,`To current month`),bd(),Nv(11,`df-separator`,3),$s(12,`pre`),wN(13),zN(14,`json`),bd()}if(e&2){let s=JS(5);ib(2),Sv(`firstDayOfWeek`,7),TE(`ngModel`,a.model),Sv(`dayTemplate`,s)(`dayTemplateData`,a.dayTemplateData)(`displayMonths`,1)(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`showWeekNumbers`,!1),h_(),ib(11),Od(`Model: `,YN(14,9,a.model()))}},dependencies:[sr,Jn,fn,qt,M,p$1,ln],styles:[`.hebrew-day[_ngcontent-%COMP%]{text-align:right;padding:.25rem .65rem .25rem .25rem;border-radius:.25rem;display:inline-block;height:2.75rem;width:2.75rem}.gregorian-num[_ngcontent-%COMP%]{font-size:.5rem;direction:ltr}`]})}};function Ie(n,t){n&1&&Nv(0,`df-demo-datepicker-deprecated-hebrew`)}function xe(n,t){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Ee(n,t){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var ne=class n{constructor(){this.title=k$(`Hebrew`);this.layout=k$(`default`);this.files=[{name:`datepicker-hebrew.html`,code:`<p>
  The Hebrew or Jewish calendar is a lunisolar calendar. In Israel it is used for religious purposes and frequently as
  an official calendar for civil purposes.
</p>

<ngb-datepicker
  class="hebrew rtl"
  [firstDayOfWeek]="7"
  #dp
  [(ngModel)]="model"
  [dayTemplate]="dt"
  [dayTemplateData]="dayTemplateData"
  [displayMonths]="1"
  [navigation]="'arrows'"
  [outsideDays]="'collapsed'"
  [showWeekNumbers]="false"
/>

<ng-template
  #dt
  let-date
  let-data="data"
  let-disabled="disabled"
  let-focused="focused"
  let-selected="selected"
  let-currentMonth="currentMonth"
>
  <div
    class="hebrew-day df-datepicker-date"
    [class.outside]="date.month !== currentMonth"
    [class.df-datepicker-date-disabled]="disabled"
    [class.df-datepicker-date-focused]="focused"
    [class.df-datepicker-date-selected]="selected"
  >
    <div class="gregorian-num">{{ data.gregorian.day + '/' + data.gregorian.month }}</div>
    <div class="hebrew-num">{{ i18n.getDayNumerals(date) }}</div>
  </div>
</ng-template>

<df-separator class="my-6" />

<button dfButton appearance="outline" size="sm" class="me-2" (click)="selectToday()">Select Today</button>
<button dfButton appearance="outline" size="sm" class="me-2" (click)="dp.navigateTo()">To current month</button>

<df-separator class="my-6" />

<pre>Model: {{ model() | json }}</pre>
`},{name:`datepicker-hebrew.ts`,code:`import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import {
  NgbCalendar,
  NgbCalendarHebrew,
  NgbDate,
  NgbDatepickerI18n,
  NgbDatepickerI18nHebrew,
  NgbDateStruct,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Component({
  selector: 'df-demo-datepicker-deprecated-hebrew',
  templateUrl: './datepicker-hebrew.html',
  styles: [
    \`
      .hebrew-day {
        text-align: right;
        padding: 0.25rem 0.65rem 0.25rem 0.25rem;
        border-radius: 0.25rem;
        display: inline-block;
        height: 2.75rem;
        width: 2.75rem;
      }
      .gregorian-num {
        font-size: 0.5rem;
        direction: ltr;
      }
    \`
  ],
  providers: [
    { provide: NgbCalendar, useClass: NgbCalendarHebrew },
    { provide: NgbDatepickerI18n, useClass: NgbDatepickerI18nHebrew },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [FormsModule, JsonPipe, NgbDatepicker, DfButton, DfSeparator]
})
export class NgbdDatepickerHebrew {
  private readonly calendar = inject(NgbCalendar);
  public readonly i18n = inject(NgbDatepickerI18n);

  readonly model = signal<NgbDateStruct | null>(null);

  readonly dayTemplateData = (date: NgbDateStruct) => ({
    gregorian: (this.calendar as NgbCalendarHebrew).toGregorian(NgbDate.from(date)!)
  });

  selectToday() {
    this.model.set(this.calendar.getToday());
  }
}
`}];this.mainImport={name:`NgbdDatepickerHebrew`,path:`datepicker-hebrew`,tag:`df-demo-datepicker-deprecated-hebrew`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-hebrew-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,Ie,1,0,`ng-template`,null,0,JN),lS(2,xe,2,4,`df-portal-common-demo-compact`,1)(3,Ee,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[te,j$1,L,en],encapsulation:2})}};function We(n,t){if(n&1&&($s(0,`div`,5),wN(1),bd()),n&2){let e=t.$implicit,a=t.disabled,s=t.focused,u=t.selected;cE(`df-datepicker-date-disabled`,a)(`df-datepicker-date-focused`,s)(`df-datepicker-date-selected`,u),ib(),Od(` `,e.day,` `)}}var Pe=[`د`,`س`,`چ`,`پ`,`ج`,`ش`,`ی`];var he=[`فروردین`,`اردیبهشت`,`خرداد`,`تیر`,`مرداد`,`شهریور`,`مهر`,`آبان`,`آذر`,`دی`,`بهمن`,`اسفند`];var ce=class n extends j{getWeekdayLabel(t){return Pe[t-1]}getMonthShortName(t){return he[t-1]}getMonthFullName(t){return he[t-1]}getDayAriaLabel(t){return`${t.year}-${this.getMonthFullName(t.month)}-${t.day}`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac,autoProvided:!1})}};var ae=class n{constructor(){this.calendar=I(Y);this.model=it(null)}selectToday(){this.model.set(this.calendar.getToday())}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-jalali`]],features:[LN([{provide:Y,useClass:li},{provide:j,useClass:ce},{provide:_e$1,useClass:be}])],decls:17,vars:10,consts:[[`dp`,``],[`t`,``],[3,`ngModelChange`,`ngModel`,`firstDayOfWeek`,`dayTemplate`,`displayMonths`,`navigation`,`outsideDays`,`showWeekNumbers`],[1,`my-6`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,1,`me-2`,3,`click`],[1,`df-datepicker-date`]],template:function(e,a){if(e&1){let s=TS();$s(0,`p`),wN(1,` The Jalali calendar is a solar calendar that was used in Persia. Variants of it are still in use in Iran and Afghanistan
`),bd(),$s(2,`ngb-datepicker`,2,0),p_(),wE(`ngModelChange`,function(m){return Sp(s),_N(a.model,m)||(a.model=m),Np(m)}),fv(4,We,2,7,`ng-template`,null,1,JN),bd(),Nv(6,`df-separator`,3),$s(7,`button`,4),Zv(`click`,function(){return a.selectToday()}),wN(8,`Select Today`),bd(),$s(9,`button`,4),Zv(`click`,function(){Sp(s);let m=JS(3);return Np(m.navigateTo())}),wN(10,`To current month`),bd(),$s(11,`button`,4),Zv(`click`,function(){Sp(s);let m=JS(3);return Np(m.navigateTo({year:1396,month:4}))}),wN(12,` To Tir. 1396
`),bd(),Nv(13,`df-separator`,3),$s(14,`pre`),wN(15),zN(16,`json`),bd()}if(e&2){let s=JS(5);ib(2),TE(`ngModel`,a.model),Sv(`firstDayOfWeek`,6)(`dayTemplate`,s)(`displayMonths`,1)(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`showWeekNumbers`,!1),h_(),ib(13),Od(`Model: `,YN(16,8,a.model()))}},dependencies:[sr,Jn,fn,qt,M,p$1,ln],encapsulation:2})}};function je(n,t){n&1&&Nv(0,`df-demo-datepicker-deprecated-jalali`)}function He(n,t){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Oe(n,t){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var ie=class n{constructor(){this.title=k$(`Jalali`);this.layout=k$(`default`);this.files=[{name:`datepicker-jalali.html`,code:`<p>
  The Jalali calendar is a solar calendar that was used in Persia. Variants of it are still in use in Iran and
  Afghanistan
</p>

<ngb-datepicker
  #dp
  [(ngModel)]="model"
  [firstDayOfWeek]="6"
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

<button dfButton appearance="outline" size="sm" class="me-2" (click)="selectToday()">Select Today</button>
<button dfButton appearance="outline" size="sm" class="me-2" (click)="dp.navigateTo()">To current month</button>
<button dfButton appearance="outline" size="sm" class="me-2" (click)="dp.navigateTo({ year: 1396, month: 4 })">
  To Tir. 1396
</button>

<df-separator class="my-6" />

<pre>Model: {{ model() | json }}</pre>
`},{name:`datepicker-jalali.ts`,code:`import { Component, inject, Service, signal } from '@angular/core';
import {
  NgbDateStruct,
  NgbCalendar,
  NgbDatepickerI18n,
  NgbCalendarPersian,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { FormsModule } from '@angular/forms';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { JsonPipe } from '@angular/common';

const WEEKDAYS_SHORT = ['\u062F', '\u0633', '\u0686', '\u067E', '\u062C', '\u0634', '\u06CC'];
const MONTHS = ['\u0641\u0631\u0648\u0631\u062F\u06CC\u0646', '\u0627\u0631\u062F\u06CC\u0628\u0647\u0634\u062A', '\u062E\u0631\u062F\u0627\u062F', '\u062A\u06CC\u0631', '\u0645\u0631\u062F\u0627\u062F', '\u0634\u0647\u0631\u06CC\u0648\u0631', '\u0645\u0647\u0631', '\u0622\u0628\u0627\u0646', '\u0622\u0630\u0631', '\u062F\u06CC', '\u0628\u0647\u0645\u0646', '\u0627\u0633\u0641\u0646\u062F'];

@Service({ autoProvided: false })
export class NgbDatepickerI18nPersian extends NgbDatepickerI18n {
  getWeekdayLabel(weekday: number) {
    return WEEKDAYS_SHORT[weekday - 1];
  }
  getMonthShortName(month: number) {
    return MONTHS[month - 1];
  }
  getMonthFullName(month: number) {
    return MONTHS[month - 1];
  }
  getDayAriaLabel(date: NgbDateStruct): string {
    return \`\${date.year}-\${this.getMonthFullName(date.month)}-\${date.day}\`;
  }
}

@Component({
  selector: 'df-demo-datepicker-deprecated-jalali',
  templateUrl: './datepicker-jalali.html',
  providers: [
    { provide: NgbCalendar, useClass: NgbCalendarPersian },
    { provide: NgbDatepickerI18n, useClass: NgbDatepickerI18nPersian },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [FormsModule, JsonPipe, NgbDatepicker, DfButton, DfSeparator]
})
export class NgbdDatepickerJalali {
  private readonly calendar = inject(NgbCalendar);

  readonly model = signal<NgbDateStruct | null>(null);

  selectToday() {
    this.model.set(this.calendar.getToday());
  }
}
`}];this.mainImport={name:`NgbdDatepickerJalali`,path:`datepicker-jalali`,tag:`df-demo-datepicker-deprecated-jalali`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-jalali-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,je,1,0,`ng-template`,null,0,JN),lS(2,He,2,4,`df-portal-common-demo-compact`,1)(3,Oe,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[ae,j$1,L,en],encapsulation:2})}};function Fe(n,t){if(n&1&&($s(0,`div`,5),wN(1),bd()),n&2){let e=t.$implicit,a=t.disabled,s=t.focused,u=t.selected;cE(`df-datepicker-date-disabled`,a)(`df-datepicker-date-focused`,s)(`df-datepicker-date-selected`,u),ib(),Od(` `,e.day,` `)}}var Be=[`ن`,`ث`,`ر`,`خ`,`ج`,`س`,`ح`];var Te=[`محرم`,`صفر`,`ربيع الأول`,`ربيع الآخر`,`جمادى الأولى`,`جمادى الآخرة`,`رجب`,`شعبان`,`رمضان`,`شوال`,`ذو القعدة`,`ذو الحجة`];var pe=class n extends j{getMonthShortName(t){return Te[t-1]}getMonthFullName(t){return Te[t-1]}getWeekdayLabel(t){return Be[t-1]}getDayAriaLabel(t){return`${t.day}-${t.month}-${t.year}`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac,autoProvided:!1})}};var oe=class n{constructor(){this.calendar=I(Y);this.model=it(null)}selectToday(){this.model.set(this.calendar.getToday())}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-islamiccivil`]],features:[LN([{provide:Y,useClass:Tn},{provide:j,useClass:pe},{provide:_e$1,useClass:be}])],decls:17,vars:10,consts:[[`dp`,``],[`t`,``],[1,`rtl`,3,`ngModelChange`,`ngModel`,`firstDayOfWeek`,`dayTemplate`,`displayMonths`,`navigation`,`outsideDays`,`showWeekNumbers`],[1,`my-6`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,1,`me-2`,3,`click`],[1,`df-datepicker-date`]],template:function(e,a){if(e&1){let s=TS();$s(0,`p`),wN(1,` The civil calendar is a type of Hijri calendars used in islamic countries. It uses a fixed cycle of alternating 29- and 30-day months, with a leap day added to the last month of 11 out of every 30 years
`),bd(),$s(2,`ngb-datepicker`,2,0),p_(),wE(`ngModelChange`,function(m){return Sp(s),_N(a.model,m)||(a.model=m),Np(m)}),fv(4,Fe,2,7,`ng-template`,null,1,JN),bd(),Nv(6,`df-separator`,3),$s(7,`button`,4),Zv(`click`,function(){return a.selectToday()}),wN(8,`Select Today`),bd(),$s(9,`button`,4),Zv(`click`,function(){Sp(s);let m=JS(3);return Np(m.navigateTo())}),wN(10,`To current month`),bd(),$s(11,`button`,4),Zv(`click`,function(){Sp(s);let m=JS(3);return Np(m.navigateTo({year:1434,month:2}))}),wN(12,` To Saf. 1434
`),bd(),Nv(13,`df-separator`,3),$s(14,`pre`),wN(15),zN(16,`json`),bd()}if(e&2){let s=JS(5);ib(2),TE(`ngModel`,a.model),Sv(`firstDayOfWeek`,7)(`dayTemplate`,s)(`displayMonths`,1)(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`showWeekNumbers`,!1),h_(),ib(13),Od(`Model: `,YN(16,8,a.model()))}},dependencies:[sr,Jn,fn,qt,M,p$1,ln],encapsulation:2})}};function Ke(n,t){n&1&&Nv(0,`df-demo-datepicker-deprecated-islamiccivil`)}function qe(n,t){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Je(n,t){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var re=class n{constructor(){this.title=k$(`Islamic Civil`);this.layout=k$(`default`);this.files=[{name:`datepicker-islamiccivil.html`,code:`<p>
  The civil calendar is a type of Hijri calendars used in islamic countries. It uses a fixed cycle of alternating 29-
  and 30-day months, with a leap day added to the last month of 11 out of every 30 years
</p>

<ngb-datepicker
  #dp
  class="rtl"
  [(ngModel)]="model"
  [firstDayOfWeek]="7"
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

<button dfButton appearance="outline" size="sm" class="me-2" (click)="selectToday()">Select Today</button>
<button dfButton appearance="outline" size="sm" class="me-2" (click)="dp.navigateTo()">To current month</button>
<button dfButton appearance="outline" size="sm" class="me-2" (click)="dp.navigateTo({ year: 1434, month: 2 })">
  To Saf. 1434
</button>

<df-separator class="my-6" />

<pre>Model: {{ model() | json }}</pre>
`},{name:`datepicker-islamiccivil.ts`,code:`import { Component, inject, Service, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import {
  NgbDateStruct,
  NgbCalendar,
  NgbCalendarIslamicCivil,
  NgbDatepickerI18n,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { FormsModule } from '@angular/forms';

const WEEKDAYS = ['\u0646', '\u062B', '\u0631', '\u062E', '\u062C', '\u0633', '\u062D'];
const MONTHS = [
  '\u0645\u062D\u0631\u0645',
  '\u0635\u0641\u0631',
  '\u0631\u0628\u064A\u0639 \u0627\u0644\u0623\u0648\u0644',
  '\u0631\u0628\u064A\u0639 \u0627\u0644\u0622\u062E\u0631',
  '\u062C\u0645\u0627\u062F\u0649 \u0627\u0644\u0623\u0648\u0644\u0649',
  '\u062C\u0645\u0627\u062F\u0649 \u0627\u0644\u0622\u062E\u0631\u0629',
  '\u0631\u062C\u0628',
  '\u0634\u0639\u0628\u0627\u0646',
  '\u0631\u0645\u0636\u0627\u0646',
  '\u0634\u0648\u0627\u0644',
  '\u0630\u0648 \u0627\u0644\u0642\u0639\u062F\u0629',
  '\u0630\u0648 \u0627\u0644\u062D\u062C\u0629'
];

@Service({ autoProvided: false })
export class IslamicI18n extends NgbDatepickerI18n {
  getMonthShortName(month: number): string {
    return MONTHS[month - 1];
  }

  getMonthFullName(month: number): string {
    return MONTHS[month - 1];
  }

  getWeekdayLabel(weekday: number): string {
    return WEEKDAYS[weekday - 1];
  }

  getDayAriaLabel(date: NgbDateStruct): string {
    return \`\${date.day}-\${date.month}-\${date.year}\`;
  }
}

@Component({
  selector: 'df-demo-datepicker-deprecated-islamiccivil',
  templateUrl: './datepicker-islamiccivil.html',
  providers: [
    { provide: NgbCalendar, useClass: NgbCalendarIslamicCivil },
    { provide: NgbDatepickerI18n, useClass: IslamicI18n },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [FormsModule, JsonPipe, NgbDatepicker, DfButton, DfSeparator]
})
export class NgbdDatepickerIslamiccivil {
  private readonly calendar = inject(NgbCalendar);

  readonly model = signal<NgbDateStruct | null>(null);

  selectToday() {
    this.model.set(this.calendar.getToday());
  }
}
`}];this.mainImport={name:`NgbdDatepickerIslamiccivil`,path:`datepicker-islamiccivil`,tag:`df-demo-datepicker-deprecated-islamiccivil`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-islamiccivil-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,Ke,1,0,`ng-template`,null,0,JN),lS(2,qe,2,4,`df-portal-common-demo-compact`,1)(3,Je,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[oe,j$1,L,en],encapsulation:2})}};function Ve(n,t){if(n&1&&($s(0,`div`,5),wN(1),bd()),n&2){let e=t.$implicit,a=t.disabled,s=t.focused,u=t.selected;cE(`df-datepicker-date-disabled`,a)(`df-datepicker-date-focused`,s)(`df-datepicker-date-selected`,u),ib(),Od(` `,e.day,` `)}}var Ae=[`ن`,`ث`,`ر`,`خ`,`ج`,`س`,`ح`];var _e=[`محرم`,`صفر`,`ربيع الأول`,`ربيع الآخر`,`جمادى الأولى`,`جمادى الآخرة`,`رجب`,`شعبان`,`رمضان`,`شوال`,`ذو القعدة`,`ذو الحجة`];var ue=class n extends j{getMonthShortName(t){return _e[t-1]}getMonthFullName(t){return _e[t-1]}getWeekdayLabel(t){return Ae[t-1]}getDayAriaLabel(t){return`${t.day}-${t.month}-${t.year}`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac,autoProvided:!1})}};var le=class n{constructor(){this.calendar=I(Y);this.model=it(null)}selectToday(){this.model.set(this.calendar.getToday())}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-islamicumalqura`]],features:[LN([{provide:Y,useClass:si},{provide:j,useClass:ue},{provide:_e$1,useClass:be}])],decls:17,vars:10,consts:[[`dp`,``],[`t`,``],[1,`rtl`,3,`ngModelChange`,`ngModel`,`firstDayOfWeek`,`dayTemplate`,`displayMonths`,`navigation`,`outsideDays`,`showWeekNumbers`],[1,`my-6`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,1,`me-2`,3,`click`],[1,`df-datepicker-date`]],template:function(e,a){if(e&1){let s=TS();$s(0,`p`),wN(1,` Umm al-Qura calendar is a type of Hijri calendars based on astronomical calculations and used in Saudi Arabia for administrative purposes
`),bd(),$s(2,`ngb-datepicker`,2,0),p_(),wE(`ngModelChange`,function(m){return Sp(s),_N(a.model,m)||(a.model=m),Np(m)}),fv(4,Ve,2,7,`ng-template`,null,1,JN),bd(),Nv(6,`df-separator`,3),$s(7,`button`,4),Zv(`click`,function(){return a.selectToday()}),wN(8,`Select Today`),bd(),$s(9,`button`,4),Zv(`click`,function(){Sp(s);let m=JS(3);return Np(m.navigateTo())}),wN(10,`To current month`),bd(),$s(11,`button`,4),Zv(`click`,function(){Sp(s);let m=JS(3);return Np(m.navigateTo({year:1434,month:2}))}),wN(12,` To Saf. 1434
`),bd(),Nv(13,`df-separator`,3),$s(14,`pre`),wN(15),zN(16,`json`),bd()}if(e&2){let s=JS(5);ib(2),TE(`ngModel`,a.model),Sv(`firstDayOfWeek`,7)(`dayTemplate`,s)(`displayMonths`,1)(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`showWeekNumbers`,!1),h_(),ib(13),Od(`Model: `,YN(16,8,a.model()))}},dependencies:[sr,Jn,fn,qt,M,p$1,ln],encapsulation:2})}};function Le(n,t){n&1&&Nv(0,`df-demo-datepicker-deprecated-islamicumalqura`)}function ze(n,t){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),a=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function $e(n,t){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),a=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var de=class n{constructor(){this.title=k$(`Islamic Umalqura`);this.layout=k$(`default`);this.files=[{name:`datepicker-islamicumalqura.html`,code:`<p>
  Umm al-Qura calendar is a type of Hijri calendars based on astronomical calculations and used in Saudi Arabia for
  administrative purposes
</p>

<ngb-datepicker
  #dp
  class="rtl"
  [(ngModel)]="model"
  [firstDayOfWeek]="7"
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

<button dfButton appearance="outline" size="sm" class="me-2" (click)="selectToday()">Select Today</button>
<button dfButton appearance="outline" size="sm" class="me-2" (click)="dp.navigateTo()">To current month</button>
<button dfButton appearance="outline" size="sm" class="me-2" (click)="dp.navigateTo({ year: 1434, month: 2 })">
  To Saf. 1434
</button>

<df-separator class="my-6" />

<pre>Model: {{ model() | json }}</pre>
`},{name:`datepicker-islamicumalqura.ts`,code:`import { Component, inject, Service, signal } from '@angular/core';
import {
  NgbDateStruct,
  NgbCalendar,
  NgbCalendarIslamicUmalqura,
  NgbDatepickerI18n,
  NgbDatepicker,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { JsonPipe } from '@angular/common';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { FormsModule } from '@angular/forms';

const WEEKDAYS = ['\u0646', '\u062B', '\u0631', '\u062E', '\u062C', '\u0633', '\u062D'];
const MONTHS = [
  '\u0645\u062D\u0631\u0645',
  '\u0635\u0641\u0631',
  '\u0631\u0628\u064A\u0639 \u0627\u0644\u0623\u0648\u0644',
  '\u0631\u0628\u064A\u0639 \u0627\u0644\u0622\u062E\u0631',
  '\u062C\u0645\u0627\u062F\u0649 \u0627\u0644\u0623\u0648\u0644\u0649',
  '\u062C\u0645\u0627\u062F\u0649 \u0627\u0644\u0622\u062E\u0631\u0629',
  '\u0631\u062C\u0628',
  '\u0634\u0639\u0628\u0627\u0646',
  '\u0631\u0645\u0636\u0627\u0646',
  '\u0634\u0648\u0627\u0644',
  '\u0630\u0648 \u0627\u0644\u0642\u0639\u062F\u0629',
  '\u0630\u0648 \u0627\u0644\u062D\u062C\u0629'
];

@Service({ autoProvided: false })
export class IslamicI18n extends NgbDatepickerI18n {
  getMonthShortName(month: number): string {
    return MONTHS[month - 1];
  }

  getMonthFullName(month: number): string {
    return MONTHS[month - 1];
  }

  getWeekdayLabel(weekday: number): string {
    return WEEKDAYS[weekday - 1];
  }

  getDayAriaLabel(date: NgbDateStruct): string {
    return \`\${date.day}-\${date.month}-\${date.year}\`;
  }
}

@Component({
  selector: 'df-demo-datepicker-deprecated-islamicumalqura',
  templateUrl: './datepicker-islamicumalqura.html',
  providers: [
    { provide: NgbCalendar, useClass: NgbCalendarIslamicUmalqura },
    { provide: NgbDatepickerI18n, useClass: IslamicI18n },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [FormsModule, JsonPipe, NgbDatepicker, DfButton, DfSeparator]
})
export class NgbdDatepickerIslamicumalqura {
  private readonly calendar = inject(NgbCalendar);

  readonly model = signal<NgbDateStruct | null>(null);

  selectToday() {
    this.model.set(this.calendar.getToday());
  }
}
`}];this.mainImport={name:`NgbdDatepickerIslamicumalqura`,path:`datepicker-islamicumalqura`,tag:`df-demo-datepicker-deprecated-islamicumalqura`};this.componentName=`Datepicker`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-datepicker-deprecated-islamicumalqura-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,a){e&1&&(fv(0,Le,1,0,`ng-template`,null,0,JN),lS(2,ze,2,4,`df-portal-common-demo-compact`,1)(3,$e,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[le,j$1,L,en],encapsulation:2})}};var fe=class n{constructor(){this.f1=`providers: [
  { provide: NgbCalendar, useClass: NgbCalendarHebrew },
  { provide: NgbDatepickerI18n, useClass: NgbDatepickerI18nHebrew }
];`;this.f2=`typescript`;this.f3=`warning`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`md-route-components-datepicker-deprecated-calendars`]],decls:46,vars:3,consts:[[1,`mb-5`],[3,`type`],[3,`code`,`language`]],template:function(e,a){e&1&&($s(0,`div`,0),wN(1,`Datepicker relies on the `),$s(2,`code`),wN(3,`NgbCalendar`),bd(),wN(4,` abstract class for calendar-related calculations. The default implementation is `),$s(5,`code`),wN(6,`NgbCalendarGregorian`),bd(),wN(7,`, but you can use any calendar that has the notion of days, months, and years.`),bd(),$s(8,`div`,0),wN(9,`For instance, other calendar implementations available are:`),bd(),$s(10,`ul`),wN(11,`
`),$s(12,`li`)(13,`code`),wN(14,`NgbCalendarHebrew`),bd(),wN(15,` + `),$s(16,`code`),wN(17,`NgbDatepickerI18nHebrew`),bd()(),wN(18,`
`),$s(19,`li`)(20,`code`),wN(21,`NgbCalendarPersian`),bd()(),wN(22,`
`),$s(23,`li`)(24,`code`),wN(25,`NgbCalendarIslamicCivil`),bd()(),wN(26,`
`),$s(27,`li`)(28,`code`),wN(29,`NgbCalendarIslamicUmalqura`),bd()(),wN(30,`
`),bd(),wN(31,`
`),$s(32,`df-md-alert`,1),wN(33,`Please note that calendar support is experimental! We're not calendar experts and any community help is very much appreciated.`),bd(),$s(34,`div`,0),wN(35,`To use any of these, simply provide a different calendar implementation. Some calendars (like Hebrew) also come with i18n support to override the way day/week/year numerals and weekday/month names are displayed.`),bd(),Nv(36,`df-portal-common-code`,2),$s(37,`div`,0),wN(38,`Here are some demos of the calendars you can use:`),bd(),Nv(39,`df-demo-datepicker-deprecated-hebrew-wrapped`),wN(40,`
`),Nv(41,`df-demo-datepicker-deprecated-jalali-wrapped`),wN(42,`
`),Nv(43,`df-demo-datepicker-deprecated-islamiccivil-wrapped`),wN(44,`
`),Nv(45,`df-demo-datepicker-deprecated-islamicumalqura-wrapped`)),e&2&&(ib(32),Sv(`type`,a.f3),ib(4),Sv(`code`,a.f1)(`language`,a.f2))},dependencies:[p,P,ne,ie,re,de],encapsulation:2})}};export{fe as default};