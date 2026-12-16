import{a as Te$1,c as gt$1,i as Mt$1,l as ht$1,n as Ee$1,r as Lt$1,t as Ce$1,u as mt$1}from"./chunk-CRtJVJem.js";import{t as oe}from"./chunk-20TJqyHb.js";import{c as be$1,m as oi,s as _e$1}from"./chunk-sWPN6Uxb.js";import"./chunk-Bv1EfudD.js";import"./chunk-nR-1NoH1.js";import{n as j,t as L}from"./chunk-99ncSIwC.js";import{r as h,t as _}from"./chunk-D569mEc9.js";import{t as c}from"./chunk-BYybUDX4.js";import"./chunk-BpFUpAtQ.js";import"./chunk-CtX0248F.js";import{Ai as en$1,Bt as sr,Cs as lS,Ct as ar,Da as Md,Dt as et,Et as er,Fo as Zv,Fs as p_,Go as cE,Io as _N,It as nr,K as rr,La as Od,Lo as _d,Na as Np,Nt as ln,Pa as Nv,Ps as pS,Qi as EE,Ra as Ov,Sn as te,Ui as $s,Us as sM,Wa as Qa,Wo as bd,Xa as S,Zn as M,Zo as dS,ac as xv,bi as V,bt as Vn,ds as h_,ec as wE,eo as Sp,ga as JS,gs as it,gt as Jn,ha as JN,ho as WS,io as TS,is as gS,kt as fn,ls as hS,ms as ib,oa as HN,pi as Lt$2,qi as At$1,ro as TE,rs as fv,st as mt$2,tc as wN,to as Sv,vi as U,vn as p,vs as jN,wa as LN,xi as W,xn as ne,xt as X$1,yn as H,ys as k$}from"./main-D3HUKU6M.js";import{t as m}from"./chunk-Cmqd1NU2.js";import"./chunk-DBeo2uN2.js";var Re=class{request(l){let a=[1,3,4,7,11,18,29,37,53,66,81,100,101],o=new S(f=>{a.forEach(d=>setTimeout(()=>{d>100?f.complete():f.next({type:U.UploadProgress,loaded:d,total:100})},d*10))});return At$1(o,Qa(new W))}};var de=class i{constructor(){this.percentDone=it(0);this.http=new Re;this.fileText=it(`No file selected`)}onFileChange(l){let o=l.target?.files?.[0];if(!o)return;this.percentDone.set(0);let f=new V(`POST`,`/components/input-deprecated/examples`,o,{reportProgress:!0});this.http.request(f).subscribe(d=>{let{type:v,loaded:te,total:dt}=d;v===U.UploadProgress?this.percentDone.set(Math.round(100*te/dt)):d instanceof W&&(this.percentDone.set(100),this.fileText.set(`${o.name} is completely uploaded!`))})}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-basic`]],decls:29,vars:4,consts:[[`novalidate`,``,`autocomplete`,`off`,1,`row`],[1,`col-md-6`],[1,`mb-5`],[`for`,`exampleFormControlText`,1,`form-label`],[`type`,`text`,`id`,`exampleFormControlText`,`placeholder`,`Name`,1,`form-control`],[`for`,`exampleFormControlNumber`,1,`form-label`],[`type`,`number`,`id`,`exampleFormControlNumber`,`placeholder`,`Age`,1,`form-control`],[`for`,`exampleFormControlEmail`,1,`form-label`],[`type`,`email`,`id`,`exampleFormControlEmail`,`placeholder`,`name@example.com`,1,`form-control`],[`for`,`exampleFormControlPassword`,1,`form-label`],[`type`,`password`,`id`,`exampleFormControlPassword`,`value`,`Apassword`,1,`form-control`],[`id`,`input-file-label`,1,`form-label`],[1,`col`,`mb-3`],[`for`,`upload`],[`tabindex`,`0`,`role`,`button`,`aria-controls`,`upload`,`dfTriggerClick`,``,`aria-describedby`,`input-file-label`,1,`btn`,`btn-outline-primary`],[`type`,`file`,`id`,`upload`,1,`d-none`,3,`change`],[`id`,`file-text`,`role`,`status`,1,`pt-2`,`ms-2`],[3,`value`,`maxValue`,`ariaLabel`]],template:function(a,o){a&1&&($s(0,`form`,0)(1,`div`,1)(2,`div`,2)(3,`label`,3),wN(4,`Text example`),bd(),Nv(5,`input`,4),bd(),$s(6,`div`,2)(7,`label`,5),wN(8,`Number example`),bd(),Nv(9,`input`,6),bd(),$s(10,`div`,2)(11,`label`,7),wN(12,`Email example`),bd(),Nv(13,`input`,8),bd(),$s(14,`div`,2)(15,`label`,9),wN(16,`Password example`),bd(),Nv(17,`input`,10),bd(),$s(18,`div`,2)(19,`span`,11),wN(20,`Example file input`),bd(),$s(21,`div`,12)(22,`label`,13)(23,`span`,14),wN(24,`Browse`),bd(),$s(25,`input`,15),Zv(`change`,function(d){return o.onFileChange(d)}),bd()(),$s(26,`span`,16),wN(27),bd()(),Nv(28,`df-progressbar`,17),bd()()()),a&2&&(ib(27),EE(o.fileText()),ib(),Sv(`value`,o.percentDone())(`maxValue`,100)(`ariaLabel`,`File uploading status`))},dependencies:[m],encapsulation:2})}};function st(i,l){i&1&&Nv(0,`df-demo-inputs-deprecated-basic`)}function ct(i,l){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function ut(i,l){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`title`,a.title())(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var se=class i{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`inputs-basic.html`,code:`<form novalidate autocomplete="off" class="row">
  <div class="col-md-6">
    <div class="mb-5">
      <label for="exampleFormControlText" class="form-label">Text example</label>
      <input type="text" class="form-control" id="exampleFormControlText" placeholder="Name" />
    </div>
    <div class="mb-5">
      <label for="exampleFormControlNumber" class="form-label">Number example</label>
      <input type="number" class="form-control" id="exampleFormControlNumber" placeholder="Age" />
    </div>
    <div class="mb-5">
      <label for="exampleFormControlEmail" class="form-label">Email example</label>
      <input type="email" class="form-control" id="exampleFormControlEmail" placeholder="name@example.com" />
    </div>
    <div class="mb-5">
      <label for="exampleFormControlPassword" class="form-label">Password example</label>
      <input type="password" class="form-control" id="exampleFormControlPassword" value="Apassword" />
    </div>
    <div class="mb-5">
      <span class="form-label" id="input-file-label">Example file input</span>
      <div class="col mb-3">
        <label for="upload">
          <span
            class="btn btn-outline-primary"
            tabindex="0"
            role="button"
            aria-controls="upload"
            dfTriggerClick
            aria-describedby="input-file-label"
            >Browse</span
          >
          <input type="file" id="upload" class="d-none" (change)="onFileChange($event)" />
        </label>
        <span class="pt-2 ms-2" id="file-text" role="status">{{ fileText() }}</span>
      </div>
      <df-progressbar [value]="percentDone()" [maxValue]="100" [ariaLabel]="'File uploading status'" />
    </div>
  </div>
</form>
`},{name:`inputs-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { HttpEventType, HttpRequest, HttpResponse } from '@angular/common/http';
import { of, concat, Observable } from 'rxjs';
import { DfProgressbarComponent } from '@design-factory/design-factory/progressbar';

class DummyHttp {
  request(_req: HttpRequest<any>) {
    const values = [1, 3, 4, 7, 11, 18, 29, 37, 53, 66, 81, 100, 101];
    const observable = new Observable((subscriber) => {
      values.forEach((value) =>
        setTimeout(() => {
          if (value > 100) {
            subscriber.complete();
          } else {
            subscriber.next({
              type: HttpEventType.UploadProgress,
              loaded: value,
              total: 100
            });
          }
        }, value * 10)
      );
    });
    return concat(observable, of(new HttpResponse()));
  }
}

@Component({
  selector: 'df-demo-inputs-deprecated-basic',
  templateUrl: './inputs-basic.html',
  imports: [DfProgressbarComponent]
})
export class NgbdInputsBasic {
  readonly percentDone = signal(0);
  readonly http = new DummyHttp();

  readonly fileText = signal('No file selected');

  onFileChange(event: Event) {
    const target = event.target as HTMLInputElement;
    const file = target?.files?.[0];
    if (!file) {
      return;
    }
    this.percentDone.set(0);

    const req = new HttpRequest('POST', '/components/input-deprecated/examples', file, {
      reportProgress: true
    });

    this.http.request(req).subscribe((e) => {
      const { type, loaded, total } = e as any;
      // Via this API, you get access to the raw event stream.
      // Look for upload progress events.
      if (type === HttpEventType.UploadProgress) {
        // This is an upload progress event. Compute and show the % done:
        this.percentDone.set(Math.round((100 * loaded) / total));
      } else if (e instanceof HttpResponse) {
        this.percentDone.set(100);
        this.fileText.set(\`\${file.name} is completely uploaded!\`);
      }
    });
  }
}
`}];this.mainImport={name:`NgbdInputsBasic`,path:`inputs-basic`,tag:`df-demo-inputs-deprecated-basic`};this.componentName=`Input`}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(a,o){a&1&&(fv(0,st,1,0,`ng-template`,null,0,JN),lS(2,ct,2,4,`df-portal-common-demo-compact`,1)(3,ut,2,5,`df-portal-common-demo`,2)),a&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[de,j,L,en$1],encapsulation:2})}};function ft(i,l){if(i&1&&($s(0,`div`,22),wN(1),bd()),i&2){let a=l.$implicit,o=l.disabled,f=l.focused,d=l.selected;cE(`df-datepicker-date-disabled`,o)(`df-datepicker-date-focused`,f)(`df-datepicker-date-selected`,d),ib(),Od(` `,a.day,` `)}}var ce=class i{constructor(){this.model=it(``);this.formText=mt$2(this.model);this.model2=it(``);this.formText2=mt$2(this.model2);this.dateCtrl=new X$1(void 0,{nonNullable:!0});this.modelDateForm=it(new X$1(void 0,{nonNullable:!0}));this.dateForm=oe(this.modelDateForm)}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-withicon`]],features:[LN([{provide:_e$1,useClass:be$1}])],decls:40,vars:12,consts:[[`textInput`,``],[`searchInput`,``],[`idp`,``,`d`,`ngbDatepicker`],[`dpdt`,``],[`novalidate`,``,`autocomplete`,`off`,1,`row`],[1,`col-md-6`],[`for`,`exampleFormControlFile1`,1,`form-label`],[1,`input-group`,`mb-5`],[`type`,`text`,`id`,`exampleFormControlFile1`,`placeholder`,`Recipient's username`,`aria-label`,`Recipient's username`,1,`form-control`,`df-input-withicon`,3,`formField`],[1,`input-group-append`],[1,`input-group-text`,`fa-light`,`fa-times`,3,`click`],[1,`visually-hidden`],[`for`,`exampleFormControlFile2`,1,`form-label`],[1,`input-group-prepend`],[1,`input-group-text`,`fa-light`,`fa-search`],[`type`,`search`,`id`,`exampleFormControlFile2`,`placeholder`,`Search`,`aria-label`,`Search`,1,`form-control`,`df-input-withicon`],[`for`,`exampleFormControlFile3`,1,`form-label`],[`type`,`search`,`id`,`exampleFormControlFile3`,`placeholder`,`Recipient's search`,`aria-label`,`Recipient's search`,1,`form-control`,`df-input-withicon`,3,`formField`],[`for`,`exampleFormControlFile4`,1,`form-label`],[1,`input-group`],[`type`,`text`,`name`,`dp`,`ngbDatepicker`,``,`id`,`exampleFormControlFile4`,`placeholder`,`Recipient's date`,`aria-label`,`Recipient's date`,1,`form-control`,`df-input-withicon`,3,`dateSelect`,`formControl`,`navigation`,`outsideDays`,`dayTemplate`],[`type`,`button`,1,`input-group-text`,`fa-light`,`fa-calendar`,3,`click`],[`role`,`link`,1,`df-datepicker-date`]],template:function(a,o){if(a&1){let f=TS();$s(0,`form`,4)(1,`div`,5)(2,`label`,6),wN(3,`Example input with clearance:`),bd(),$s(4,`div`,7)(5,`input`,8,0),p_(),bd(),$s(7,`div`,9)(8,`button`,10),Zv(`click`,function(v){Sp(f);let te=JS(6);return o.model.set(``),te.focus(),Np(v.preventDefault())}),$s(9,`span`,11),wN(10,`Clear text`),bd()()()(),$s(11,`label`,12),wN(12,`Example search icon left:`),bd(),$s(13,`div`,7)(14,`div`,13),Nv(15,`span`,14),bd(),Nv(16,`input`,15),bd(),$s(17,`label`,16),wN(18,`Example search input with clearance:`),bd(),$s(19,`div`,7)(20,`div`,13),Nv(21,`span`,14),bd(),$s(22,`input`,17,1),p_(),bd(),$s(24,`div`,9)(25,`button`,10),Zv(`click`,function(v){Sp(f);let te=JS(23);return o.model2.set(``),te.focus(),Np(v.preventDefault())}),$s(26,`span`,11),wN(27,`Clear text`),bd()()()(),$s(28,`label`,18),wN(29,`Example with datepicker icon:`),bd(),$s(30,`div`,19)(31,`input`,20,2),p_(),Zv(`dateSelect`,function(){Sp(f);let v=JS(32);return Np(v.focus())}),bd(),fv(34,ft,2,7,`ng-template`,null,3,JN),$s(36,`div`,9)(37,`button`,21),Zv(`click`,function(){Sp(f);let v=JS(33);return Np(v.toggle())}),$s(38,`span`,11),wN(39,`Toggle datepicker`),bd()()()()()()}if(a&2){let f=JS(35);ib(5),Sv(`formField`,o.formText),h_(),ib(2),cE(`df-is-empty`,o.model()===``),ib(15),Sv(`formField`,o.formText2),h_(),ib(2),cE(`df-is-empty`,o.model2()===``),ib(6),cE(`is-invalid`,o.dateForm().invalid()&&o.dateForm().touched()),ib(),Sv(`formControl`,o.dateCtrl)(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`dayTemplate`,f),h_()}},dependencies:[oi,ar,nr,et,Jn,er,Vn,rr],encapsulation:2})}};function gt(i,l){i&1&&Nv(0,`df-demo-inputs-deprecated-withicon`)}function bt(i,l){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function yt(i,l){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`title`,a.title())(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var ue=class i{constructor(){this.title=k$(`With clickable icon`);this.layout=k$(`default`);this.files=[{name:`inputs-withicon.html`,code:`<form class="row" novalidate autocomplete="off">
  <div class="col-md-6">
    <label for="exampleFormControlFile1" class="form-label">Example input with clearance:</label>
    <div class="input-group mb-5">
      <input
        type="text"
        id="exampleFormControlFile1"
        [formField]="formText"
        class="form-control df-input-withicon"
        placeholder="Recipient's username"
        aria-label="Recipient's username"
        #textInput
      />
      <div class="input-group-append" [class.df-is-empty]="model() === ''">
        <button
          class="input-group-text fa-light fa-times"
          (click)="model.set(''); textInput.focus(); $event.preventDefault()"
        >
          <span class="visually-hidden">Clear text</span>
        </button>
      </div>
    </div>
    <label for="exampleFormControlFile2" class="form-label">Example search icon left:</label>
    <div class="input-group mb-5">
      <div class="input-group-prepend">
        <span class="input-group-text fa-light fa-search"></span>
      </div>
      <input
        type="search"
        id="exampleFormControlFile2"
        class="form-control df-input-withicon"
        placeholder="Search"
        aria-label="Search"
      />
    </div>
    <label for="exampleFormControlFile3" class="form-label">Example search input with clearance:</label>
    <div class="input-group mb-5">
      <div class="input-group-prepend">
        <span class="input-group-text fa-light fa-search"></span>
      </div>
      <input
        type="search"
        id="exampleFormControlFile3"
        [formField]="formText2"
        class="form-control df-input-withicon"
        placeholder="Recipient's search"
        aria-label="Recipient's search"
        #searchInput
      />
      <div class="input-group-append" [class.df-is-empty]="model2() === ''">
        <button
          class="input-group-text fa-light fa-times"
          (click)="model2.set(''); searchInput.focus(); $event.preventDefault()"
        >
          <span class="visually-hidden">Clear text</span>
        </button>
      </div>
    </div>
    <label for="exampleFormControlFile4" class="form-label">Example with datepicker icon:</label>
    <div class="input-group" [class.is-invalid]="dateForm().invalid() && dateForm().touched()">
      <input
        #idp
        type="text"
        name="dp"
        [formControl]="dateCtrl"
        ngbDatepicker
        #d="ngbDatepicker"
        (dateSelect)="idp.focus()"
        [navigation]="'arrows'"
        [outsideDays]="'collapsed'"
        [dayTemplate]="dpdt"
        id="exampleFormControlFile4"
        class="form-control df-input-withicon"
        placeholder="Recipient's date"
        aria-label="Recipient's date"
      />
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
      <div class="input-group-append">
        <button class="input-group-text fa-light fa-calendar" (click)="d.toggle()" type="button">
          <span class="visually-hidden">Toggle datepicker</span>
        </button>
      </div>
    </div>
  </div>
</form>
`},{name:`inputs-withicon.ts`,code:`import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NgbDateStruct, NgbInputDatepicker, NgbDatepickerKeyboardService } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { compatForm } from '@angular/forms/signals/compat';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-inputs-deprecated-withicon',
  templateUrl: './inputs-withicon.html',
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [NgbInputDatepicker, ReactiveFormsModule, FormField]
})
export class DfdInputsWithIconComponent {
  readonly model = signal('');
  readonly formText = form(this.model);
  readonly model2 = signal('');
  readonly formText2 = form(this.model2);

  readonly dateCtrl = new FormControl<NgbDateStruct | undefined>(undefined, { nonNullable: true });
  private readonly modelDateForm = signal(new FormControl<NgbDateStruct | undefined>(undefined, { nonNullable: true }));
  readonly dateForm = compatForm(this.modelDateForm);
}
`}];this.mainImport={name:`DfdInputsWithIconComponent`,path:`inputs-withicon`,tag:`df-demo-inputs-deprecated-withicon`};this.componentName=`Input`}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-withicon-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(a,o){a&1&&(fv(0,gt,1,0,`ng-template`,null,0,JN),lS(2,bt,2,4,`df-portal-common-demo-compact`,1)(3,yt,2,5,`df-portal-common-demo`,2)),a&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[ce,j,L,en$1],encapsulation:2})}};var fe=class i{static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-help`]],decls:16,vars:0,consts:[[`for`,`accountId`,1,`form-label`],[`type`,`text`,`id`,`accountId`,`aria-describedby`,`helpAccountId`,1,`form-control`],[`id`,`helpAccountId`,1,`form-text`,`text-muted`],[1,`my-6`],[`for`,`inputPassword6`,1,`col-form-label`],[`type`,`password`,`id`,`inputPassword6`,`aria-describedby`,`passwordHelpInline`,1,`form-control`,`mx-sm-3`,`d-inline`,`w-auto`],[`id`,`passwordHelpInline`,1,`form-text`,`d-inline`,`text-muted`,`mt-0`]],template:function(a,o){a&1&&($s(0,`h3`),wN(1,`Helptext in default form`),bd(),$s(2,`label`,0),wN(3,`Account Id`),bd(),Nv(4,`input`,1),$s(5,`div`,2),wN(6,`Your account ID is located at the top of your invoice.`),bd(),Nv(7,`df-separator`,3),$s(8,`h3`),wN(9,`Helptext in inline form`),bd(),$s(10,`form`)(11,`label`,4),wN(12,`Password`),bd(),Nv(13,`input`,5),$s(14,`div`,6),wN(15,`Must be 8-20 characters long.`),bd()())},dependencies:[p],encapsulation:2})}};function vt(i,l){i&1&&Nv(0,`df-demo-inputs-deprecated-help`)}function xt(i,l){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function ht(i,l){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`title`,a.title())(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var ge=class i{constructor(){this.title=k$(`With help text`);this.layout=k$(`default`);this.files=[{name:`inputs-help.html`,code:`<h3>Helptext in default form</h3>
<label for="accountId" class="form-label">Account Id</label>
<input type="text" id="accountId" class="form-control" aria-describedby="helpAccountId" />
<div id="helpAccountId" class="form-text text-muted">Your account ID is located at the top of your invoice.</div>
<df-separator class="my-6" />
<h3>Helptext in inline form</h3>
<form>
  <label for="inputPassword6" class="col-form-label">Password</label>
  <input
    type="password"
    id="inputPassword6"
    class="form-control mx-sm-3 d-inline w-auto"
    aria-describedby="passwordHelpInline"
  />
  <div id="passwordHelpInline" class="form-text d-inline text-muted mt-0">Must be 8-20 characters long.</div>
</form>
`},{name:`inputs-help.ts`,code:`import { Component } from '@angular/core';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-inputs-deprecated-help',
  templateUrl: './inputs-help.html',
  imports: [DfSeparator]
})
export class NgbdInputsHelp {}
`}];this.mainImport={name:`NgbdInputsHelp`,path:`inputs-help`,tag:`df-demo-inputs-deprecated-help`};this.componentName=`Input`}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-help-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(a,o){a&1&&(fv(0,vt,1,0,`ng-template`,null,0,JN),lS(2,xt,2,4,`df-portal-common-demo-compact`,1)(3,ht,2,5,`df-portal-common-demo`,2)),a&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[fe,j,L,en$1],encapsulation:2})}};var ee=()=>[];var St=()=>({"aria-describedby":`error-exampleInputBadges5`,"aria-invalid":`true`});var X=(i,l)=>[i,l];function Ct(i,l){if(i&1&&($s(0,`div`,24),wN(1),$s(2,`button`,25),Zv(`keydown.enter`,function(o){return o.preventDefault()}),$s(3,`span`,26),wN(4),bd(),Nv(5,`span`,27),bd()()),i&2){let a=l.item,o=l.clear;ib(),Od(` `,a,` `),ib(),Sv(`dfManageBadgeEventsSelect`,HN(3,X,o,a)),ib(2),Od(`Remove `,a)}}function Dt(i,l){if(i&1&&($s(0,`div`,28),wN(1),bd()),i&2){let a=l.item;ib(),Od(` `,a.label,` `)}}function It(i,l){if(i&1&&($s(0,`div`,28),wN(1),bd()),i&2){let a=l.item;ib(),Od(` `,a.label,` `)}}function _t(i,l){if(i&1&&($s(0,`div`,24),wN(1),$s(2,`button`,25),Zv(`keydown.enter`,function(o){return o.preventDefault()}),$s(3,`span`,26),wN(4),bd(),Nv(5,`span`,27),bd()()),i&2){let a=l.item,o=l.clear;ib(),Od(` `,a.label,` `),ib(),Sv(`dfManageBadgeEventsSelect`,HN(3,X,o,a)),ib(2),Od(`Remove `,a.label)}}function Nt(i,l){if(i&1&&($s(0,`div`,29),wN(1),$s(2,`button`,25),Zv(`keydown.enter`,function(o){return o.preventDefault()}),$s(3,`span`,26),wN(4),bd(),Nv(5,`span`,27),bd()()),i&2){let a=l.item,o=l.clear;ib(),Od(` `,a.label,` `),ib(),Sv(`dfManageBadgeEventsSelect`,HN(3,X,o,a)),ib(2),Od(`Remove `,a.label)}}function Et(i,l){if(i&1&&($s(0,`div`,24),wN(1),$s(2,`button`,25),Zv(`keydown.enter`,function(o){return o.preventDefault()}),$s(3,`span`,26),wN(4),bd(),Nv(5,`span`,27),bd()()),i&2){let a=l.item,o=l.clear;ib(),Od(` `,a,` `),ib(),Sv(`dfManageBadgeEventsSelect`,HN(3,X,o,a)),ib(2),Od(`Remove `,a)}}function Tt(i,l){if(i&1&&($s(0,`div`,24),wN(1),$s(2,`button`,25),Zv(`keydown.enter`,function(o){return o.preventDefault()}),$s(3,`span`,26),wN(4),bd(),Nv(5,`span`,27),bd()()),i&2){let a=l.item,o=l.clear;ib(),Od(` `,a,` `),ib(),Sv(`dfManageBadgeEventsSelect`,HN(3,X,o,a)),ib(2),Od(`Remove `,a)}}function wt(i,l){if(i&1&&($s(0,`div`,24),wN(1),$s(2,`button`,25),Zv(`keydown.enter`,function(o){return o.preventDefault()}),$s(3,`span`,26),wN(4),bd(),Nv(5,`span`,27),bd()()),i&2){let a=l.item,o=l.clear;ib(),Od(` `,a,` `),ib(),Sv(`dfManageBadgeEventsSelect`,HN(3,X,o,a)),ib(2),Od(`Remove `,a)}}function Mt(i,l){if(i&1&&($s(0,`div`,24),wN(1),$s(2,`button`,25),Zv(`keydown.enter`,function(o){return o.preventDefault()}),$s(3,`span`,26),wN(4),bd(),Nv(5,`span`,27),bd()()),i&2){let a=l.item,o=l.clear;ib(),Od(` `,a,` `),ib(),Sv(`dfManageBadgeEventsSelect`,HN(3,X,o,a)),ib(2),Od(`Remove `,a)}}var be=class i{constructor(){this.itemsMock=[{value:1,label:`Item #1`},{value:2,label:`Item #2`}];this.selectedItems1=[];this.selectedItems2=[];this.selectedItems3=[];this.selectedItems4=[];this.selectedItems5=[]}ngOnInit(){this.selectedItem=this.itemsMock[0],this.selectedItems1.push(this.itemsMock[0],this.itemsMock[1]),this.selectedItems2.push(this.itemsMock[0],this.itemsMock[1]),this.selectedItems3.push(this.itemsMock[0],this.itemsMock[1]),this.selectedItems4.push(this.itemsMock[0],this.itemsMock[1]),this.selectedItems5.push(this.itemsMock[0],this.itemsMock[1])}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-badges`]],decls:78,vars:56,consts:[[1,`mb-5`],[`for`,`exampleInputBadges1`,1,`form-label`],[`dfManageNavSelect`,``,`labelForId`,`exampleInputBadges1`,`name`,`exampleInputBadges1`,1,`df-selectno-arrow`,`form-control`,3,`items`,`addTag`,`multiple`,`isOpen`,`clearable`],[`ng-label-tmp`,``],[1,`my-6`],[`for`,`exampleInputBadges2`,1,`form-label`],[`labelForId`,`exampleInputBadges2`,`name`,`exampleInputBadges2`,1,`df-selectno-arrow`,`df-ng-select-readonly`,`form-control`,3,`ngModelChange`,`readonly`,`ngModel`,`items`,`searchable`,`multiple`,`isOpen`,`clearable`],[`for`,`exampleInputBadges3`,1,`form-label`],[`disabled`,``,`labelForId`,`exampleInputBadges3`,`name`,`exampleInputBadges3`,1,`df-selectno-arrow`,`form-control`,3,`ngModelChange`,`ngModel`,`items`,`multiple`,`isOpen`,`clearable`],[`for`,`exampleInputBadges4`,1,`form-label`],[`dfManageNavSelect`,``,`labelForId`,`exampleInputBadges4`,`name`,`exampleInputBadges4`,1,`df-selectno-arrow`,`form-control`,3,`ngModelChange`,`ngModel`,`items`,`addTag`,`multiple`,`isOpen`,`clearable`],[`for`,`exampleInputBadges5`,1,`form-label`],[`dfManageNavSelect`,``,`labelForId`,`exampleInputBadges5`,`name`,`exampleInputBadges5`,1,`df-selectno-arrow`,`is-invalid`,`form-control`,3,`ngModelChange`,`ngModel`,`items`,`addTag`,`multiple`,`isOpen`,`clearable`,`inputAttrs`],[`id`,`error-exampleInputBadges5`,1,`invalid-feedback`],[`for`,`exampleInputBadges8`,1,`form-label`],[`dfManageNavSelect`,``,`labelForId`,`exampleInputBadges8`,1,`df-selectno-arrow`,`form-control`,3,`items`,`addTag`,`multiple`,`isOpen`],[`ng-label-tmp`,``,1,`form-control-lg`],[`for`,`exampleInputBadges9`,1,`form-label`],[`dfManageNavSelect`,``,`labelForId`,`exampleInputBadges9`,`name`,`exampleInputBadges9`,1,`df-selectno-arrow`,`form-control`,3,`items`,`addTag`,`multiple`,`isOpen`,`clearable`],[1,`mb-5`,`form-sm`],[`for`,`exampleInputBadges10`,1,`form-label`],[`dfManageNavSelect`,``,`labelForId`,`exampleInputBadges10`,`name`,`exampleInputBadges10`,1,`df-selectno-arrow`,`form-control-sm`,`p-0`,3,`items`,`addTag`,`multiple`,`isOpen`,`clearable`],[`for`,`exampleInputBadges11`,1,`form-label`],[`dfManageNavSelect`,``,`labelForId`,`exampleInputBadges11`,`name`,`exampleInputBadges11`,1,`df-selectno-arrow`,`form-control-lg`,`p-0`,3,`items`,`addTag`,`multiple`,`isOpen`,`clearable`],[1,`badge`,`rounded-pill`,`df-closable`,`me-2`,`bg-neutral-soft`],[`type`,`button`,3,`keydown.enter`,`dfManageBadgeEventsSelect`],[1,`visually-hidden`],[`aria-hidden`,`true`,1,`fa-light`,`fa-times`],[1,`badge`,`rounded-pill`,`me-2`,`bg-neutral-soft`],[1,`badge`,`rounded-pill`,`bg-danger`,`df-closable`,`me-2`]],template:function(a,o){a&1&&($s(0,`form`)(1,`h3`),wN(2,`Basic`),bd(),$s(3,`h4`),wN(4,`Default`),bd(),$s(5,`div`,0)(6,`label`,1),wN(7,`Label`),bd(),$s(8,`ng-select`,2),fv(9,Ct,6,6,`ng-template`,3),bd()(),Nv(10,`df-separator`,4),$s(11,`h3`),wN(12,`States`),bd(),$s(13,`h4`),wN(14,`Readonly`),bd(),$s(15,`div`,0)(16,`label`,5),wN(17,`Label`),bd(),$s(18,`ng-select`,6),p_(),wE(`ngModelChange`,function(d){return _N(o.selectedItems1,d)||(o.selectedItems1=d),d}),fv(19,Dt,2,1,`ng-template`,3),bd()(),$s(20,`h4`),wN(21,`Disabled`),bd(),$s(22,`div`,0)(23,`label`,7),wN(24,`Label`),bd(),$s(25,`ng-select`,8),p_(),wE(`ngModelChange`,function(d){return _N(o.selectedItems2,d)||(o.selectedItems2=d),d}),fv(26,It,2,1,`ng-template`,3),bd()(),Nv(27,`df-separator`,4),$s(28,`h3`),wN(29,`Inline validation`),bd(),$s(30,`h4`),wN(31,`Success`),bd(),$s(32,`div`,0)(33,`label`,9),wN(34,`Label`),bd(),$s(35,`ng-select`,10),p_(),wE(`ngModelChange`,function(d){return _N(o.selectedItems3,d)||(o.selectedItems3=d),d}),fv(36,_t,6,6,`ng-template`,3),bd()(),$s(37,`h4`),wN(38,`Error`),bd(),$s(39,`div`,0)(40,`label`,11),wN(41,`Label`),bd(),$s(42,`ng-select`,12),p_(),wE(`ngModelChange`,function(d){return _N(o.selectedItems4,d)||(o.selectedItems4=d),d}),fv(43,Nt,6,6,`ng-template`,3),bd(),$s(44,`div`,13),wN(45,`Please provide a valid state`),bd()(),Nv(46,`df-separator`,4),$s(47,`h3`),wN(48,`With clearance`),bd(),$s(49,`div`,0)(50,`label`,14),wN(51,`Label`),bd(),$s(52,`ng-select`,15),fv(53,Et,6,6,`ng-template`,16),bd()(),Nv(54,`df-separator`,4),$s(55,`h3`),wN(56,`Sizes`),bd(),$s(57,`h4`),wN(58,`Default`),bd(),$s(59,`div`,0)(60,`label`,17),wN(61,`Label`),bd(),$s(62,`ng-select`,18),fv(63,Tt,6,6,`ng-template`,3),bd()(),$s(64,`h4`),wN(65,`Small`),bd(),$s(66,`div`,19)(67,`label`,20),wN(68,`Label`),bd(),$s(69,`ng-select`,21),fv(70,wt,6,6,`ng-template`,3),bd()(),$s(71,`h4`),wN(72,`Large`),bd(),$s(73,`div`,0)(74,`label`,22),wN(75,`Label`),bd(),$s(76,`ng-select`,23),fv(77,Mt,6,6,`ng-template`,3),bd()()()),a&2&&(ib(8),Sv(`items`,jN(49,ee))(`addTag`,!0)(`multiple`,!0)(`isOpen`,!1)(`clearable`,!1),ib(10),Sv(`readonly`,!0),TE(`ngModel`,o.selectedItems1),Sv(`items`,o.itemsMock)(`searchable`,!1)(`multiple`,!0)(`isOpen`,!1)(`clearable`,!1),h_(),ib(7),TE(`ngModel`,o.selectedItems2),Sv(`items`,jN(50,ee))(`multiple`,!0)(`isOpen`,!1)(`clearable`,!1),h_(),ib(10),TE(`ngModel`,o.selectedItems3),Sv(`items`,o.itemsMock)(`addTag`,!0)(`multiple`,!0)(`isOpen`,!1)(`clearable`,!1),h_(),ib(7),TE(`ngModel`,o.selectedItems4),Sv(`items`,o.itemsMock)(`addTag`,!0)(`multiple`,!0)(`isOpen`,!1)(`clearable`,!1)(`inputAttrs`,jN(51,St)),h_(),ib(10),Sv(`items`,jN(52,ee))(`addTag`,!0)(`multiple`,!0)(`isOpen`,!1),ib(10),Sv(`items`,jN(53,ee))(`addTag`,!0)(`multiple`,!0)(`isOpen`,!1)(`clearable`,!1),ib(7),Sv(`items`,jN(54,ee))(`addTag`,!0)(`multiple`,!0)(`isOpen`,!1)(`clearable`,!1),ib(7),Sv(`items`,jN(55,ee))(`addTag`,!0)(`multiple`,!0)(`isOpen`,!1)(`clearable`,!1))},dependencies:[Te$1,Ee$1,Lt$1,Mt$1,mt$1,sr,nr,Jn,er,fn,ln,p],encapsulation:2})}};function Ft(i,l){i&1&&Nv(0,`df-demo-inputs-deprecated-badges`)}function kt(i,l){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Bt(i,l){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`title`,a.title())(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var ye=class i{constructor(){this.title=k$(`With badges`);this.layout=k$(`default`);this.files=[{name:`inputs-badges.html`,code:`<form>
  <h3>Basic</h3>
  <h4>Default</h4>

  <div class="mb-5">
    <label for="exampleInputBadges1" class="form-label">Label</label>
    <ng-select
      dfManageNavSelect
      class="df-selectno-arrow form-control"
      labelForId="exampleInputBadges1"
      name="exampleInputBadges1"
      [items]="[]"
      [addTag]="true"
      [multiple]="true"
      [isOpen]="false"
      [clearable]="false"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill df-closable me-2 bg-neutral-soft">
          {{ item }}
          <button type="button" [dfManageBadgeEventsSelect]="[clear, item]" (keydown.enter)="$event.preventDefault()">
            <span class="visually-hidden">Remove {{ item }}</span>
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
    </ng-select>
  </div>
  <df-separator class="my-6" />

  <h3>States</h3>
  <h4>Readonly</h4>
  <div class="mb-5">
    <label for="exampleInputBadges2" class="form-label">Label</label>
    <ng-select
      [readonly]="true"
      class="df-selectno-arrow df-ng-select-readonly form-control"
      labelForId="exampleInputBadges2"
      name="exampleInputBadges2"
      [(ngModel)]="selectedItems1"
      [items]="itemsMock"
      [searchable]="false"
      [multiple]="true"
      [isOpen]="false"
      [clearable]="false"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill me-2 bg-neutral-soft">
          {{ item.label }}
        </div>
      </ng-template>
    </ng-select>
  </div>

  <h4>Disabled</h4>
  <div class="mb-5">
    <label for="exampleInputBadges3" class="form-label">Label</label>
    <ng-select
      disabled
      class="df-selectno-arrow form-control"
      [(ngModel)]="selectedItems2"
      labelForId="exampleInputBadges3"
      name="exampleInputBadges3"
      [items]="[]"
      [multiple]="true"
      [isOpen]="false"
      [clearable]="false"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill me-2 bg-neutral-soft">
          {{ item.label }}
        </div>
      </ng-template>
    </ng-select>
  </div>
  <df-separator class="my-6" />

  <h3>Inline validation</h3>
  <h4>Success</h4>
  <div class="mb-5">
    <label for="exampleInputBadges4" class="form-label">Label</label>
    <ng-select
      dfManageNavSelect
      class="df-selectno-arrow form-control"
      labelForId="exampleInputBadges4"
      name="exampleInputBadges4"
      [(ngModel)]="selectedItems3"
      [items]="itemsMock"
      [addTag]="true"
      [multiple]="true"
      [isOpen]="false"
      [clearable]="false"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill df-closable me-2 bg-neutral-soft">
          {{ item.label }}
          <button type="button" [dfManageBadgeEventsSelect]="[clear, item]" (keydown.enter)="$event.preventDefault()">
            <span class="visually-hidden">Remove {{ item.label }}</span>
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
    </ng-select>
  </div>
  <h4>Error</h4>
  <div class="mb-5">
    <label for="exampleInputBadges5" class="form-label">Label</label>
    <ng-select
      dfManageNavSelect
      class="df-selectno-arrow is-invalid form-control"
      labelForId="exampleInputBadges5"
      name="exampleInputBadges5"
      [(ngModel)]="selectedItems4"
      [items]="itemsMock"
      [addTag]="true"
      [multiple]="true"
      [isOpen]="false"
      [clearable]="false"
      [inputAttrs]="{ 'aria-describedby': 'error-exampleInputBadges5', 'aria-invalid': 'true' }"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill bg-danger df-closable me-2">
          {{ item.label }}
          <button type="button" [dfManageBadgeEventsSelect]="[clear, item]" (keydown.enter)="$event.preventDefault()">
            <span class="visually-hidden">Remove {{ item.label }}</span>
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
    </ng-select>
    <div id="error-exampleInputBadges5" class="invalid-feedback">Please provide a valid state</div>
  </div>
  <df-separator class="my-6" />

  <h3>With clearance</h3>
  <div class="mb-5">
    <label for="exampleInputBadges8" class="form-label">Label</label>
    <ng-select
      dfManageNavSelect
      class="df-selectno-arrow form-control"
      labelForId="exampleInputBadges8"
      [items]="[]"
      [addTag]="true"
      [multiple]="true"
      [isOpen]="false"
    >
      <ng-template class="form-control-lg" ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill df-closable me-2 bg-neutral-soft">
          {{ item }}
          <button type="button" [dfManageBadgeEventsSelect]="[clear, item]" (keydown.enter)="$event.preventDefault()">
            <span class="visually-hidden">Remove {{ item }}</span>
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
    </ng-select>
  </div>
  <df-separator class="my-6" />

  <h3>Sizes</h3>
  <h4>Default</h4>
  <div class="mb-5">
    <label for="exampleInputBadges9" class="form-label">Label</label>
    <ng-select
      dfManageNavSelect
      class="df-selectno-arrow form-control"
      labelForId="exampleInputBadges9"
      name="exampleInputBadges9"
      [items]="[]"
      [addTag]="true"
      [multiple]="true"
      [isOpen]="false"
      [clearable]="false"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill df-closable me-2 bg-neutral-soft">
          {{ item }}
          <button type="button" [dfManageBadgeEventsSelect]="[clear, item]" (keydown.enter)="$event.preventDefault()">
            <span class="visually-hidden">Remove {{ item }}</span>
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
    </ng-select>
  </div>

  <h4>Small</h4>
  <div class="mb-5 form-sm">
    <label for="exampleInputBadges10" class="form-label">Label</label>
    <ng-select
      dfManageNavSelect
      class="df-selectno-arrow form-control-sm p-0"
      labelForId="exampleInputBadges10"
      name="exampleInputBadges10"
      [items]="[]"
      [addTag]="true"
      [multiple]="true"
      [isOpen]="false"
      [clearable]="false"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill df-closable me-2 bg-neutral-soft">
          {{ item }}
          <button type="button" [dfManageBadgeEventsSelect]="[clear, item]" (keydown.enter)="$event.preventDefault()">
            <span class="visually-hidden">Remove {{ item }}</span>
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
    </ng-select>
  </div>

  <h4>Large</h4>
  <div class="mb-5">
    <label for="exampleInputBadges11" class="form-label">Label</label>
    <ng-select
      dfManageNavSelect
      class="df-selectno-arrow form-control-lg p-0"
      labelForId="exampleInputBadges11"
      name="exampleInputBadges11"
      [items]="[]"
      [addTag]="true"
      [multiple]="true"
      [isOpen]="false"
      [clearable]="false"
    >
      <ng-template ng-label-tmp let-item="item" let-clear="clear">
        <div class="badge rounded-pill df-closable me-2 bg-neutral-soft">
          {{ item }}
          <button type="button" [dfManageBadgeEventsSelect]="[clear, item]" (keydown.enter)="$event.preventDefault()">
            <span class="visually-hidden">Remove {{ item }}</span>
            <span aria-hidden="true" class="fa-light fa-times"></span>
          </button>
        </div>
      </ng-template>
    </ng-select>
  </div>
</form>
`},{name:`inputs-badges.ts`,code:`import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DfManageNavSelectDirective, DfManageBadgeEventsDirective } from '@design-factory/design-factory/select';
import { DfSeparator } from '@design-factory/angular/separator';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'df-demo-inputs-deprecated-badges',
  templateUrl: './inputs-badges.html',
  imports: [DfManageNavSelectDirective, DfManageBadgeEventsDirective, NgSelectModule, FormsModule, DfSeparator]
})
export class NgbdInputsBadges implements OnInit {
  itemsMock = [
    { value: 1, label: 'Item #1' },
    { value: 2, label: 'Item #2' }
  ];
  selectedItem!: { value: number; label: string };
  selectedItems1: { value: number; label: string }[] = [];
  selectedItems2: { value: number; label: string }[] = [];
  selectedItems3: { value: number; label: string }[] = [];
  selectedItems4: { value: number; label: string }[] = [];
  selectedItems5: { value: number; label: string }[] = [];

  ngOnInit(): void {
    this.selectedItem = this.itemsMock[0];
    this.selectedItems1.push(this.itemsMock[0], this.itemsMock[1]);
    this.selectedItems2.push(this.itemsMock[0], this.itemsMock[1]);
    this.selectedItems3.push(this.itemsMock[0], this.itemsMock[1]);
    this.selectedItems4.push(this.itemsMock[0], this.itemsMock[1]);
    this.selectedItems5.push(this.itemsMock[0], this.itemsMock[1]);
  }
}
`}];this.mainImport={name:`NgbdInputsBadges`,path:`inputs-badges`,tag:`df-demo-inputs-deprecated-badges`};this.componentName=`Input`}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-badges-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(a,o){a&1&&(fv(0,Ft,1,0,`ng-template`,null,0,JN),lS(2,kt,2,4,`df-portal-common-demo-compact`,1)(3,Bt,2,5,`df-portal-common-demo`,2)),a&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[be,j,L,en$1],encapsulation:2})}};var mt=[{isCity:!1,airportName:`Beauvais Tille`,cityName:`Paris`,iataCode:`BVA`,country:`France`},{isCity:!1,airportName:`Chalons Vatry`,cityName:`Paris`,iataCode:`XCR`,country:`France`},{isCity:!1,airportName:`Charles De Gaulle`,cityName:`Paris`,iataCode:`CDG`,country:`France`},{isCity:!1,airportName:`Le Bourget`,cityName:`Paris`,iataCode:`LBG`,country:`France`},{isCity:!1,airportName:`Orly`,cityName:`Paris`,iataCode:`ORY`,country:`France`}];var pt=[{isCity:!0,airportName:`Paris, France - All Airports`,cityName:`Paris`,iataCode:`PAR`,country:`France`}];function Ot(i,l){if(i&1&&($s(0,`span`,21),wN(1),bd()),i&2){let a=l.item,o=l.searchTerm;Sv(`dfOptionHighlight`,o),ib(),EE(a.airportName)}}function At(i,l){if(i&1&&($s(0,`span`,22),wN(1),bd()),i&2){let a=l.item,o=l.searchTerm;Sv(`dfOptionHighlight`,o),ib(),EE(a.airportName)}}function Pt(i,l){if(i&1&&($s(0,`span`,21),wN(1),bd()),i&2){let a=l.item,o=l.searchTerm;Sv(`dfOptionHighlight`,o),ib(),EE(a.airportName)}}function Rt(i,l){if(i&1&&($s(0,`span`,22),wN(1),bd()),i&2){let a=l.item,o=l.searchTerm;Sv(`dfOptionHighlight`,o),ib(),EE(a.airportName)}}function Lt(i,l){if(i&1&&($s(0,`button`,17),wN(1),bd()),i&2){let a=l.$implicit;ib(),EE(a)}}function Wt(i,l){if(i&1&&($s(0,`button`,17),wN(1),bd()),i&2){let a=l.$implicit;ib(),EE(a)}}var ve=class i{constructor(){this.selectedAirport=it(``);this.selectedAirport2=it(``);this.options=[`Action 1`,`Another action`,`Something else is here`];this.airportsData=mt;this.airportsCityData=pt;this.groupValueFn=l=>this.airportsCityData.find(a=>a.cityName===l)}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-input-group`]],decls:47,vars:20,consts:[[`inputDropdown1`,``],[`inputDropdown2`,``],[1,`row`],[1,`input-group`,`mb-5`],[`id`,`inputgroup-basic-prepend`,1,`input-group-text`],[`type`,`text`,`aria-label`,`Example input group`,`placeholder`,`Type an input`,`aria-describedby`,`inputgroup-basic-prepend`,1,`form-control`],[`type`,`text`,`aria-label`,`Example input group`,`placeholder`,`Type an input`,`aria-describedby`,`inputgroup-basic-append`,1,`form-control`],[`id`,`inputgroup-basic-append`,1,`input-group-text`],[`for`,`inputgroup-basic-label`,1,`form-label`],[`id`,`inputgroup-basic-label-append`,1,`input-group-text`],[`type`,`text`,`id`,`inputgroup-basic-label`,`placeholder`,`Type an input`,`aria-describedby`,`inputgroup-basic-label-append`,1,`form-control`],[`type`,`text`,`placeholder`,`Type an input`,`aria-label`,`Example text with autocomplete`,1,`form-control`,`w-50`],[`labelForId`,`inputgroup-typeahead1`,`dfManageNavSelect`,``,`placeholder`,`Select airports`,`bindLabel`,`airportName`,`groupBy`,`cityName`,`bindValue`,`iataCode`,`name`,`inputgroup-typeahead1`,1,`form-control`,`df-selectno-arrow`,`w-50`,3,`ngModelChange`,`items`,`multiple`,`groupValue`,`selectableGroupAsModel`,`selectableGroup`,`closeOnSelect`,`searchable`,`clearSearchOnAdd`,`ngModel`],[`ng-optgroup-tmp`,``],[`ng-option-tmp`,``],[`labelForId`,`inputgroup-typeahead2`,`dfManageNavSelect`,``,`placeholder`,`Select airports`,`bindLabel`,`airportName`,`groupBy`,`cityName`,`bindValue`,`iataCode`,`name`,`inputgroup-typeahead2`,1,`form-control`,`df-selectno-arrow`,`w-50`,3,`ngModelChange`,`items`,`multiple`,`groupValue`,`selectableGroupAsModel`,`selectableGroup`,`closeOnSelect`,`searchable`,`clearSearchOnAdd`,`ngModel`],[3,`dfDropdownToggle`],[`dfDropdownItem`,``],[`type`,`text`,`aria-label`,`Example text with dropdown button`,1,`form-control`],[1,`input-group`],[`appearance`,`outline`,3,`dfDropdownToggle`],[3,`dfOptionHighlight`],[1,`ms-3`,3,`dfOptionHighlight`]],template:function(a,o){if(a&1){let f=TS();$s(0,`form`,2)(1,`h3`),wN(2,`Basic`),bd(),$s(3,`div`,3)(4,`span`,4),wN(5,`@`),bd(),Nv(6,`input`,5),bd(),$s(7,`div`,3),Nv(8,`input`,6),$s(9,`span`,7),wN(10,`@`),bd()(),$s(11,`label`,8),wN(12,`Your vanity URL`),bd(),$s(13,`div`,3)(14,`span`,9),wN(15,`https://example.com/users/`),bd(),Nv(16,`input`,10),bd(),$s(17,`h3`),wN(18,`With Autocomplete`),bd(),$s(19,`div`,3),Nv(20,`input`,11),$s(21,`ng-select`,12),p_(),wE(`ngModelChange`,function(v){return Sp(f),_N(o.selectedAirport,v)||(o.selectedAirport=v),Np(v)}),fv(22,Ot,2,2,`ng-template`,13)(23,At,2,2,`ng-template`,14),bd()(),$s(24,`div`,3)(25,`ng-select`,15),p_(),wE(`ngModelChange`,function(v){return Sp(f),_N(o.selectedAirport2,v)||(o.selectedAirport2=v),Np(v)}),fv(26,Pt,2,2,`ng-template`,13)(27,Rt,2,2,`ng-template`,14),bd(),Nv(28,`input`,11),bd(),$s(29,`h3`),wN(30,`With dropdown`),bd(),$s(31,`div`,3)(32,`button`,16),wN(33,`Dropdown`),bd(),$s(34,`df-dropdown`,null,0),hS(36,Lt,2,1,`button`,17,pS),bd(),Nv(38,`input`,18),bd(),$s(39,`div`,19),Nv(40,`input`,18),$s(41,`button`,20),wN(42,`Dropdown`),bd(),$s(43,`df-dropdown`,null,1),hS(45,Wt,2,1,`button`,17,pS),bd()()()}if(a&2){let f=JS(35),d=JS(44);ib(21),Sv(`items`,o.airportsData)(`multiple`,!1)(`groupValue`,o.groupValueFn)(`selectableGroupAsModel`,!1)(`selectableGroup`,!1)(`closeOnSelect`,!0)(`searchable`,!0)(`clearSearchOnAdd`,!0),TE(`ngModel`,o.selectedAirport),h_(),ib(4),Sv(`items`,o.airportsData)(`multiple`,!1)(`groupValue`,o.groupValueFn)(`selectableGroupAsModel`,!1)(`selectableGroup`,!1)(`closeOnSelect`,!0)(`searchable`,!0)(`clearSearchOnAdd`,!0),TE(`ngModel`,o.selectedAirport2),h_(),ib(7),Sv(`dfDropdownToggle`,f),ib(4),gS(o.options),ib(5),Sv(`dfDropdownToggle`,d),ib(4),gS(o.options)}},dependencies:[Lt$1,Mt$1,ht$1,gt$1,Te$1,Ce$1,sr,nr,Jn,er,fn,ln,H,ne,te],encapsulation:2})}};function Vt(i,l){i&1&&Nv(0,`df-demo-inputs-deprecated-input-group`)}function Ht(i,l){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function qt(i,l){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`title`,a.title())(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var xe=class i{constructor(){this.title=k$(`Input group`);this.layout=k$(`default`);this.files=[{name:`inputs-input-group-data.ts`,code:`export interface AirportData {
  isCity: boolean;
  airportName?: string;
  cityName: string;
  iataCode: string;
  country: string;
}

export const AIRPORT_DATA: AirportData[] = [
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

export const AIRPORT_CITY_DATA: AirportData[] = [
  {
    isCity: true,
    airportName: 'Paris, France - All Airports',
    cityName: 'Paris',
    iataCode: 'PAR',
    country: 'France'
  }
];
`},{name:`inputs-input-group.html`,code:`<form class="row">
  <h3>Basic</h3>
  <div class="input-group mb-5">
    <span class="input-group-text" id="inputgroup-basic-prepend">&#64;</span>
    <input
      type="text"
      class="form-control"
      aria-label="Example input group"
      placeholder="Type an input"
      aria-describedby="inputgroup-basic-prepend"
    />
  </div>
  <div class="input-group mb-5">
    <input
      type="text"
      class="form-control"
      aria-label="Example input group"
      placeholder="Type an input"
      aria-describedby="inputgroup-basic-append"
    />
    <span class="input-group-text" id="inputgroup-basic-append">&#64;</span>
  </div>
  <label for="inputgroup-basic-label" class="form-label">Your vanity URL</label>
  <div class="input-group mb-5">
    <span class="input-group-text" id="inputgroup-basic-label-append">https://example.com/users/</span>
    <input
      type="text"
      class="form-control"
      id="inputgroup-basic-label"
      placeholder="Type an input"
      aria-describedby="inputgroup-basic-label-append"
    />
  </div>

  <h3>With Autocomplete</h3>
  <div class="input-group mb-5">
    <input
      type="text"
      class="form-control w-50"
      placeholder="Type an input"
      aria-label="Example text with autocomplete"
    />
    <ng-select
      class="form-control df-selectno-arrow w-50"
      labelForId="inputgroup-typeahead1"
      dfManageNavSelect
      [items]="airportsData"
      [multiple]="false"
      placeholder="Select airports"
      bindLabel="airportName"
      groupBy="cityName"
      [groupValue]="groupValueFn"
      [selectableGroupAsModel]="false"
      [selectableGroup]="false"
      [closeOnSelect]="true"
      bindValue="iataCode"
      [searchable]="true"
      [clearSearchOnAdd]="true"
      [(ngModel)]="selectedAirport"
      name="inputgroup-typeahead1"
    >
      <ng-template ng-optgroup-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <span [dfOptionHighlight]="search">{{ item.airportName }}</span>
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <span [dfOptionHighlight]="search" class="ms-3">{{ item.airportName }}</span>
      </ng-template>
    </ng-select>
  </div>
  <div class="input-group mb-5">
    <ng-select
      class="form-control df-selectno-arrow w-50"
      labelForId="inputgroup-typeahead2"
      dfManageNavSelect
      [items]="airportsData"
      [multiple]="false"
      placeholder="Select airports"
      bindLabel="airportName"
      groupBy="cityName"
      [groupValue]="groupValueFn"
      [selectableGroupAsModel]="false"
      [selectableGroup]="false"
      [closeOnSelect]="true"
      bindValue="iataCode"
      [searchable]="true"
      [clearSearchOnAdd]="true"
      [(ngModel)]="selectedAirport2"
      name="inputgroup-typeahead2"
    >
      <ng-template ng-optgroup-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <span [dfOptionHighlight]="search">{{ item.airportName }}</span>
      </ng-template>
      <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
        <span [dfOptionHighlight]="search" class="ms-3">{{ item.airportName }}</span>
      </ng-template>
    </ng-select>
    <input
      type="text"
      class="form-control w-50"
      placeholder="Type an input"
      aria-label="Example text with autocomplete"
    />
  </div>

  <h3>With dropdown</h3>
  <div class="input-group mb-5">
    <button [dfDropdownToggle]="inputDropdown1">Dropdown</button>
    <df-dropdown #inputDropdown1>
      @for (label of options; track label) {
        <button dfDropdownItem>{{ label }}</button>
      }
    </df-dropdown>
    <input type="text" class="form-control" aria-label="Example text with dropdown button" />
  </div>
  <div class="input-group">
    <input type="text" class="form-control" aria-label="Example text with dropdown button" />
    <button [dfDropdownToggle]="inputDropdown2" appearance="outline">Dropdown</button>
    <df-dropdown #inputDropdown2>
      @for (label of options; track label) {
        <button dfDropdownItem>{{ label }}</button>
      }
    </df-dropdown>
  </div>
</form>
`},{name:`inputs-input-group.ts`,code:`import { Component, signal } from '@angular/core';
import { DfManageNavSelectDirective, DfOptionHighlightDirective } from '@design-factory/design-factory/select';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { AIRPORT_CITY_DATA, AIRPORT_DATA, AirportData } from './inputs-input-group-data';

@Component({
  selector: 'df-demo-inputs-deprecated-input-group',
  templateUrl: './inputs-input-group.html',
  imports: [
    NgSelectModule,
    DfManageNavSelectDirective,
    DfOptionHighlightDirective,
    FormsModule,
    DfDropdown,
    DfDropdownToggle,
    DfDropdownItemButton
  ]
})
export class NgbdInputsInputGroup {
  readonly selectedAirport = signal('');
  readonly selectedAirport2 = signal('');
  // Dropdown
  readonly options = ['Action 1', 'Another action', 'Something else is here'];
  // With badges grouping
  readonly airportsData: AirportData[] = AIRPORT_DATA;
  readonly airportsCityData: AirportData[] = AIRPORT_CITY_DATA;

  // With badges grouping
  readonly groupValueFn = (groupName: string) => this.airportsCityData.find((item) => item.cityName === groupName);
}
`}];this.mainImport={name:`NgbdInputsInputGroup`,path:`inputs-input-group`,tag:`df-demo-inputs-deprecated-input-group`};this.componentName=`Input`}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-input-group-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(a,o){a&1&&(fv(0,Vt,1,0,`ng-template`,null,0,JN),lS(2,Ht,2,4,`df-portal-common-demo-compact`,1)(3,qt,2,5,`df-portal-common-demo`,2)),a&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[ve,j,L,en$1],encapsulation:2})}};function Gt(i,l){if(i&1&&($s(0,`div`,16),wN(1),bd()),i&2){let a=l.$implicit,o=l.disabled,f=l.focused,d=l.selected;cE(`df-datepicker-date-disabled`,o)(`df-datepicker-date-focused`,f)(`df-datepicker-date-selected`,d),ib(),Od(` `,a.day,` `)}}var he=class i{constructor(){this.fieldDisabled=it(!0);this.model1=it(void 0)}toggleDisabled(){this.fieldDisabled.update(l=>!l)}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-disabled`]],features:[LN([{provide:_e$1,useClass:be$1}])],decls:30,vars:8,consts:[[`idp`,``,`ctrl`,`ngModel`,`d`,`ngbDatepicker`],[`dpdt`,``],[`dfButton`,``,1,`mb-2`,3,`click`],[1,`mb-5`],[`for`,`disabledTextInput`,1,`form-label`],[`type`,`text`,`id`,`disabledTextInput`,`placeholder`,`Disabled input`,1,`form-control`,3,`disabled`],[`for`,`exampleFormControlCalendar2`,1,`form-label`],[1,`input-group`],[1,`input-group-prepend`],[1,`input-group-text`,`fa-light`,`fa-search`],[`type`,`text`,`name`,`dp`,`ngbDatepicker`,``,`id`,`exampleFormControlCalendar2`,`placeholder`,`Recipient's date`,`aria-label`,`Recipient's date`,1,`form-control`,`df-input-withicon`,3,`ngModelChange`,`dateSelect`,`disabled`,`ngModel`,`navigation`,`outsideDays`,`dayTemplate`],[1,`input-group-append`],[1,`input-group-text`,`fa-light`,`fa-calendar`,3,`click`,`disabled`],[1,`visually-hidden`],[`for`,`exampleFormControlSearch3`,1,`form-label`],[`type`,`search`,`id`,`exampleFormControlSearch3`,`placeholder`,`Search`,`aria-label`,`Search`,1,`form-control`,`df-input-withicon`,3,`disabled`],[`role`,`link`,1,`df-datepicker-date`]],template:function(a,o){if(a&1){let f=TS();$s(0,`form`)(1,`button`,2),Zv(`click`,function(){return o.toggleDisabled()}),wN(2,`Toggle disabled`),bd(),$s(3,`div`,3)(4,`label`,4),wN(5,`Disabled input`),bd(),Nv(6,`input`,5),bd(),$s(7,`div`,3)(8,`label`,6),wN(9,`Example with datepicker icon:`),bd(),$s(10,`div`,7)(11,`div`,8),Nv(12,`span`,9),bd(),$s(13,`input`,10,0),p_(),wE(`ngModelChange`,function(v){return Sp(f),_N(o.model1,v)||(o.model1=v),Np(v)}),Zv(`dateSelect`,function(){Sp(f);let v=JS(14);return Np(v.focus())}),bd(),fv(17,Gt,2,7,`ng-template`,null,1,JN),$s(19,`div`,11)(20,`button`,12),Zv(`click`,function(){Sp(f);let v=JS(16);return Np(v.toggle())}),$s(21,`span`,13),wN(22,`Toggle datepicker`),bd()()()()(),$s(23,`div`,3)(24,`label`,14),wN(25,`Example search icon left:`),bd(),$s(26,`div`,7)(27,`div`,8),Nv(28,`span`,9),bd(),Nv(29,`input`,15),bd()()()}if(a&2){let f=JS(15),d=JS(18);ib(6),Sv(`disabled`,o.fieldDisabled()),ib(7),Sv(`disabled`,o.fieldDisabled()),TE(`ngModel`,o.model1),Sv(`navigation`,`arrows`)(`outsideDays`,`collapsed`)(`dayTemplate`,d),h_(),ib(7),Sv(`disabled`,f.disabled),ib(9),Sv(`disabled`,o.fieldDisabled())}},dependencies:[oi,sr,nr,et,Jn,er,fn,ln,M],encapsulation:2})}};function zt(i,l){i&1&&Nv(0,`df-demo-inputs-deprecated-disabled`)}function Ut(i,l){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function jt(i,l){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`title`,a.title())(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var Se=class i{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`inputs-disabled.html`,code:`<form>
  <button dfButton class="mb-2" (click)="toggleDisabled()">Toggle disabled</button>
  <div class="mb-5">
    <label for="disabledTextInput" class="form-label">Disabled input</label>
    <input
      type="text"
      id="disabledTextInput"
      class="form-control"
      placeholder="Disabled input"
      [disabled]="fieldDisabled()"
    />
  </div>
  <div class="mb-5">
    <label for="exampleFormControlCalendar2" class="form-label">Example with datepicker icon:</label>
    <div class="input-group">
      <div class="input-group-prepend">
        <span class="input-group-text fa-light fa-search"></span>
      </div>
      <input
        [disabled]="fieldDisabled()"
        #idp
        type="text"
        name="dp"
        #ctrl="ngModel"
        [(ngModel)]="model1"
        ngbDatepicker
        #d="ngbDatepicker"
        (dateSelect)="idp.focus()"
        [navigation]="'arrows'"
        [outsideDays]="'collapsed'"
        [dayTemplate]="dpdt"
        id="exampleFormControlCalendar2"
        class="form-control df-input-withicon"
        placeholder="Recipient's date"
        aria-label="Recipient's date"
      />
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
      <div class="input-group-append">
        <button class="input-group-text fa-light fa-calendar" (click)="d.toggle()" [disabled]="ctrl.disabled">
          <span class="visually-hidden">Toggle datepicker</span>
        </button>
      </div>
    </div>
  </div>
  <div class="mb-5">
    <label for="exampleFormControlSearch3" class="form-label">Example search icon left:</label>
    <div class="input-group">
      <div class="input-group-prepend">
        <span class="input-group-text fa-light fa-search"></span>
      </div>
      <input
        [disabled]="fieldDisabled()"
        type="search"
        id="exampleFormControlSearch3"
        class="form-control df-input-withicon"
        placeholder="Search"
        aria-label="Search"
      />
    </div>
  </div>
</form>
`},{name:`inputs-disabled.ts`,code:`import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DfButton } from '@design-factory/angular/button';
import { NgbDateStruct, NgbInputDatepicker, NgbDatepickerKeyboardService } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';

@Component({
  selector: 'df-demo-inputs-deprecated-disabled',
  templateUrl: './inputs-disabled.html',
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }],
  imports: [NgbInputDatepicker, FormsModule, DfButton]
})
export class NgbdInputsDisabled {
  readonly fieldDisabled = signal(true);
  readonly model1 = signal<NgbDateStruct | undefined>(undefined);

  toggleDisabled() {
    this.fieldDisabled.update((v) => !v);
  }
}
`}];this.mainImport={name:`NgbdInputsDisabled`,path:`inputs-disabled`,tag:`df-demo-inputs-deprecated-disabled`};this.componentName=`Input`}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(a,o){a&1&&(fv(0,zt,1,0,`ng-template`,null,0,JN),lS(2,Ut,2,4,`df-portal-common-demo-compact`,1)(3,jt,2,5,`df-portal-common-demo`,2)),a&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[he,j,L,en$1],encapsulation:2})}};var Ce=class i{static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-readonly`]],decls:21,vars:0,consts:[[1,`mb-5`],[`for`,`readOnlyTextInput`,1,`form-label`],[`id`,`readOnlyTextInput`,`type`,`text`,`value`,`Readonly input`,`readonly`,``,1,`form-control`],[`for`,`readOnlyPlainTextColumn`,1,`form-label`],[`id`,`readOnlyPlainTextColumn`,`type`,`text`,`value`,`Plain text example`,`readonly`,``,1,`form-control-plaintext`],[1,`mb-5`,`row`],[`for`,`readOnlyPlainText`,1,`col-sm-3`,`col-form-label`],[1,`col-sm-9`],[`type`,`text`,`readonly`,``,`id`,`readOnlyPlainText`,`value`,`Plain text example`,1,`form-control-plaintext`],[`for`,`inputgroup-readonly-text`,1,`form-label`],[1,`input-group`,`mb-3`],[`id`,`inputgroup-readonly`,1,`input-group-text`],[`type`,`text`,`readonly`,``,`id`,`inputgroup-readonly-text`,`aria-label`,`Readonly example input group`,`aria-describedby`,`inputgroup-readonly`,1,`form-control`]],template:function(a,o){a&1&&(_d(0,`form`)(1,`div`,0)(2,`label`,1),wN(3,`Readonly input`),Md(),xv(4,`input`,2),Md(),_d(5,`div`,0)(6,`label`,3),wN(7,`Readonly plaintext`),Md(),xv(8,`input`,4),Md(),_d(9,`div`,5)(10,`label`,6),wN(11,`Readonly plaintext inline`),Md(),_d(12,`div`,7),xv(13,`input`,8),Md()(),_d(14,`div`,0)(15,`label`,9),wN(16,`Readonly input group`),Md(),_d(17,`div`,10)(18,`span`,11),wN(19,`@`),Md(),xv(20,`input`,12),Md()()())},encapsulation:2})}};function Kt(i,l){i&1&&Nv(0,`df-demo-inputs-deprecated-readonly`)}function Yt(i,l){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function $t(i,l){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`title`,a.title())(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var De=class i{constructor(){this.title=k$(`Readonly`);this.layout=k$(`default`);this.files=[{name:`inputs-readonly.html`,code:`<form>
  <div class="mb-5">
    <label for="readOnlyTextInput" class="form-label">Readonly input</label>
    <input class="form-control" id="readOnlyTextInput" type="text" value="Readonly input" readonly />
  </div>
  <div class="mb-5">
    <label for="readOnlyPlainTextColumn" class="form-label">Readonly plaintext</label>
    <input
      class="form-control"
      class="form-control-plaintext"
      id="readOnlyPlainTextColumn"
      type="text"
      value="Plain text example"
      readonly
    />
  </div>
  <div class="mb-5 row">
    <label for="readOnlyPlainText" class="col-sm-3 col-form-label">Readonly plaintext inline</label>
    <div class="col-sm-9">
      <input type="text" readonly class="form-control-plaintext" id="readOnlyPlainText" value="Plain text example" />
    </div>
  </div>
  <div class="mb-5">
    <label for="inputgroup-readonly-text" class="form-label">Readonly input group</label>
    <div class="input-group mb-3">
      <span class="input-group-text" id="inputgroup-readonly">&#64;</span>
      <input
        type="text"
        readonly
        id="inputgroup-readonly-text"
        class="form-control"
        aria-label="Readonly example input group"
        aria-describedby="inputgroup-readonly"
      />
    </div>
  </div>
</form>
`},{name:`inputs-readonly.ts`,code:`import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-inputs-deprecated-readonly',
  templateUrl: './inputs-readonly.html'
})
export class NgbdInputsReadonly {}
`}];this.mainImport={name:`NgbdInputsReadonly`,path:`inputs-readonly`,tag:`df-demo-inputs-deprecated-readonly`};this.componentName=`Input`}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-readonly-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(a,o){a&1&&(fv(0,Kt,1,0,`ng-template`,null,0,JN),lS(2,Yt,2,4,`df-portal-common-demo-compact`,1)(3,$t,2,5,`df-portal-common-demo`,2)),a&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[Ce,j,L,en$1],encapsulation:2})}};var Ie=class i{static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-mandatory`]],decls:16,vars:0,consts:[[`aria-hidden`,`true`],[1,`mandatory-indicator`],[1,`mt-2`,`mb-6`],[1,`mb-5`],[`for`,`exampleRequiredWithStar`,1,`form-label`],[`aria-hidden`,`true`,1,`mandatory-indicator`],[`type`,`password`,`id`,`exampleRequiredWithStar`,`required`,``,1,`form-control`],[`for`,`exampleRequiredWithWord`,1,`form-label`],[`type`,`password`,`id`,`exampleRequiredWithWord`,`required`,``,1,`form-control`]],template:function(a,o){a&1&&($s(0,`form`)(1,`span`,0)(2,`span`,1),wN(3,`*`),bd(),wN(4,`Mandatory fields`),bd(),Nv(5,`df-separator`,2),$s(6,`div`,3)(7,`label`,4),wN(8,`Password`),$s(9,`span`,5),wN(10,`*`),bd()(),Nv(11,`input`,6),bd(),$s(12,`div`,3)(13,`label`,7),wN(14,`Password (mandatory)`),bd(),Nv(15,`input`,8),bd()())},dependencies:[p],encapsulation:2})}};function Zt(i,l){i&1&&Nv(0,`df-demo-inputs-deprecated-mandatory`)}function Xt(i,l){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Jt(i,l){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`title`,a.title())(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var _e=class i{constructor(){this.title=k$(`Mandatory`);this.layout=k$(`default`);this.files=[{name:`inputs-mandatory.html`,code:`<form>
  <span aria-hidden="true"><span class="mandatory-indicator">*</span>Mandatory fields</span>
  <df-separator class="mt-2 mb-6" />
  <div class="mb-5">
    <label for="exampleRequiredWithStar" class="form-label"
      >Password<span class="mandatory-indicator" aria-hidden="true">*</span></label
    >
    <input class="form-control" type="password" id="exampleRequiredWithStar" required />
  </div>
  <div class="mb-5">
    <label for="exampleRequiredWithWord" class="form-label">Password (mandatory)</label>
    <input class="form-control" type="password" id="exampleRequiredWithWord" required />
  </div>
</form>
`},{name:`inputs-mandatory.ts`,code:`import { Component } from '@angular/core';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-inputs-deprecated-mandatory',
  templateUrl: './inputs-mandatory.html',
  imports: [DfSeparator]
})
export class NgbdInputsMandatory {}
`}];this.mainImport={name:`NgbdInputsMandatory`,path:`inputs-mandatory`,tag:`df-demo-inputs-deprecated-mandatory`};this.componentName=`Input`}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-mandatory-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(a,o){a&1&&(fv(0,Zt,1,0,`ng-template`,null,0,JN),lS(2,Xt,2,4,`df-portal-common-demo-compact`,1)(3,Jt,2,5,`df-portal-common-demo`,2)),a&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[Ie,j,L,en$1],encapsulation:2})}};var Ne=class i{constructor(){this.selectedNumber1=null;this.selectedNumber2=null;this.defaultBindingsList=[{value:1,label:`1`},{value:2,label:`2`},{value:3,label:`3`},{value:4,label:`4`},{value:5,label:`5`,disabled:!0},{value:5,label:`6`},{value:5,label:`7`},{value:5,label:`8`},{value:5,label:`9`},{value:5,label:`10`},{value:5,label:`11`},{value:5,label:`12`},{value:5,label:`13`},{value:5,label:`14`},{value:5,label:`15`}]}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-validation`]],decls:56,vars:3,consts:[[1,`row`],[1,`col-md-6`,`mb-5`],[`for`,`validationServer01`,1,`form-label`],[`type`,`text`,`id`,`validationServer01`,`placeholder`,`First name`,`value`,`Mark`,`required`,``,1,`form-control`],[`for`,`validationServer02`,1,`form-label`],[`type`,`text`,`id`,`validationServer02`,`placeholder`,`Last name`,`value`,`Otto`,`required`,``,1,`form-control`],[`for`,`validationServer03`,1,`form-label`],[`type`,`text`,`id`,`validationServer03`,`placeholder`,`City`,`aria-describedby`,`error-validationServer03`,`aria-invalid`,`true`,`required`,``,1,`form-control`,`is-invalid`],[`id`,`error-validationServer03`,1,`invalid-feedback`],[1,`col-md-3`,`mb-5`],[`for`,`validationServer04`,1,`form-label`],[`type`,`text`,`id`,`validationServer04`,`placeholder`,`State`,`aria-describedby`,`error-validationServer04`,`aria-invalid`,`true`,`required`,``,1,`form-control`,`is-invalid`],[`id`,`error-validationServer04`,1,`invalid-feedback`],[`for`,`validationServer05`,1,`form-label`],[`type`,`text`,`id`,`validationServer05`,`placeholder`,`Zip`,`aria-describedby`,`error-validationServer05`,`aria-invalid`,`true`,`required`,``,1,`form-control`,`is-invalid`],[`id`,`error-validationServer05`,1,`invalid-feedback`],[1,`col`,`mb-5`],[`for`,`validationServer07`,1,`form-label`],[1,`input-group`,`is-invalid`],[1,`input-group-prepend`],[1,`input-group-text`,`fa-light`,`fa-search`],[`type`,`search`,`id`,`validationServer07`,`placeholder`,`Search`,`aria-label`,`Search`,`aria-describedby`,`error-validationServer07`,`aria-invalid`,`true`,1,`form-control`,`df-input-withicon`],[`id`,`error-validationServer07`,1,`invalid-feedback`],[`for`,`inputgroup-validation-error-label`,1,`form-label`],[1,`input-group`,`mb-5`,`has-validation`],[`id`,`inputgroup-validation-invalid`,1,`input-group-text`],[`id`,`inputgroup-validation-error-label`,`type`,`text`,`aria-describedby`,`error-inputgroup-validation-error-label`,`aria-invalid`,`true`,1,`form-control`,`is-invalid`],[`id`,`error-inputgroup-validation-error-label`,1,`invalid-feedback`],[`placeholder`,`Type a number`,`labelForId`,`inputgroup-error-autocomplete`,`name`,`inputgroup-error-autocomplete`,1,`form-control`,`w-50`,`df-selectno-arrow`,3,`ngModelChange`,`items`,`ngModel`,`clearable`],[`id`,`input-group-error`,`type`,`text`,`placeholder`,`Type an input`,`aria-label`,`Example input group with error`,`aria-describedby`,`error-input-group-error`,`aria-invalid`,`true`,1,`form-control`,`w-50`,`is-invalid`],[`id`,`error-input-group-error`,1,`invalid-feedback`]],template:function(a,o){a&1&&($s(0,`form`)(1,`h3`),wN(2,`Success`),bd(),$s(3,`div`,0)(4,`div`,1)(5,`label`,2),wN(6,`First name`),bd(),Nv(7,`input`,3),bd(),$s(8,`div`,1)(9,`label`,4),wN(10,`Last name`),bd(),Nv(11,`input`,5),bd()(),$s(12,`h3`),wN(13,`Error`),bd(),$s(14,`div`,0)(15,`div`,1)(16,`label`,6),wN(17,`City`),bd(),Nv(18,`input`,7),$s(19,`div`,8),wN(20,`Please provide a valid city.`),bd()(),$s(21,`div`,9)(22,`label`,10),wN(23,`State`),bd(),Nv(24,`input`,11),$s(25,`div`,12),wN(26,`Please provide a valid state.`),bd()(),$s(27,`div`,9)(28,`label`,13),wN(29,`Zip`),bd(),Nv(30,`input`,14),$s(31,`div`,15),wN(32,`Please provide a valid zip.`),bd()()(),$s(33,`div`,0)(34,`div`,16)(35,`label`,17),wN(36,`Input with left icon`),bd(),$s(37,`div`,18)(38,`div`,19),Nv(39,`span`,20),bd(),Nv(40,`input`,21),bd(),$s(41,`div`,22),wN(42,`Please provide a valid state.`),bd()()(),$s(43,`label`,23),wN(44,`Example invalid input group`),bd(),$s(45,`div`,24)(46,`span`,25),wN(47,`@`),bd(),Nv(48,`input`,26),$s(49,`div`,27),wN(50,`Please provide a valid city.`),bd()(),$s(51,`div`,24)(52,`ng-select`,28),p_(),wE(`ngModelChange`,function(d){return _N(o.selectedNumber1,d)||(o.selectedNumber1=d),d}),bd(),Nv(53,`input`,29),$s(54,`div`,30),wN(55,`Please provide a valid city.`),bd()()()),a&2&&(ib(52),Sv(`items`,o.defaultBindingsList),TE(`ngModel`,o.selectedNumber1),Sv(`clearable`,!1),h_())},dependencies:[Lt$1,Mt$1,sr,nr,Jn,er,fn,ln],encapsulation:2})}};function Qt(i,l){i&1&&Nv(0,`df-demo-inputs-deprecated-validation`)}function en(i,l){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function tn(i,l){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`title`,a.title())(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var Ee=class i{constructor(){this.title=k$(`Validation`);this.layout=k$(`default`);this.files=[{name:`inputs-validation.html`,code:`<form>
  <h3>Success</h3>
  <div class="row">
    <div class="col-md-6 mb-5">
      <label for="validationServer01" class="form-label">First name</label>
      <input type="text" class="form-control" id="validationServer01" placeholder="First name" value="Mark" required />
    </div>
    <div class="col-md-6 mb-5">
      <label for="validationServer02" class="form-label">Last name</label>
      <input type="text" class="form-control" id="validationServer02" placeholder="Last name" value="Otto" required />
    </div>
  </div>
  <h3>Error</h3>
  <div class="row">
    <div class="col-md-6 mb-5">
      <label for="validationServer03" class="form-label">City</label>
      <input
        type="text"
        class="form-control is-invalid"
        id="validationServer03"
        placeholder="City"
        aria-describedby="error-validationServer03"
        aria-invalid="true"
        required
      />
      <div id="error-validationServer03" class="invalid-feedback">Please provide a valid city.</div>
    </div>
    <div class="col-md-3 mb-5">
      <label for="validationServer04" class="form-label">State</label>
      <input
        type="text"
        class="form-control is-invalid"
        id="validationServer04"
        placeholder="State"
        aria-describedby="error-validationServer04"
        aria-invalid="true"
        required
      />
      <div id="error-validationServer04" class="invalid-feedback">Please provide a valid state.</div>
    </div>
    <div class="col-md-3 mb-5">
      <label for="validationServer05" class="form-label">Zip</label>
      <input
        type="text"
        class="form-control is-invalid"
        id="validationServer05"
        placeholder="Zip"
        aria-describedby="error-validationServer05"
        aria-invalid="true"
        required
      />
      <div id="error-validationServer05" class="invalid-feedback">Please provide a valid zip.</div>
    </div>
  </div>
  <div class="row">
    <div class="col mb-5">
      <label for="validationServer07" class="form-label">Input with left icon</label>
      <div class="input-group is-invalid">
        <div class="input-group-prepend">
          <span class="input-group-text fa-light fa-search"></span>
        </div>
        <input
          type="search"
          id="validationServer07"
          class="form-control df-input-withicon"
          placeholder="Search"
          aria-label="Search"
          aria-describedby="error-validationServer07"
          aria-invalid="true"
        />
      </div>
      <div id="error-validationServer07" class="invalid-feedback">Please provide a valid state.</div>
    </div>
  </div>
  <label for="inputgroup-validation-error-label" class="form-label">Example invalid input group</label>
  <div class="input-group mb-5 has-validation">
    <span class="input-group-text" id="inputgroup-validation-invalid">&#64;</span>
    <input
      id="inputgroup-validation-error-label"
      type="text"
      class="form-control is-invalid"
      aria-describedby="error-inputgroup-validation-error-label"
      aria-invalid="true"
    />
    <div id="error-inputgroup-validation-error-label" class="invalid-feedback">Please provide a valid city.</div>
  </div>
  <div class="input-group mb-5 has-validation">
    <ng-select
      placeholder="Type a number"
      labelForId="inputgroup-error-autocomplete"
      name="inputgroup-error-autocomplete"
      [items]="defaultBindingsList"
      [(ngModel)]="selectedNumber1"
      [clearable]="false"
      class="form-control w-50 df-selectno-arrow"
    />
    <input
      id="input-group-error"
      type="text"
      class="form-control w-50 is-invalid"
      placeholder="Type an input"
      aria-label="Example input group with error"
      aria-describedby="error-input-group-error"
      aria-invalid="true"
    />
    <div id="error-input-group-error" class="invalid-feedback">Please provide a valid city.</div>
  </div>
</form>
`},{name:`inputs-validation.ts`,code:`import { Component } from '@angular/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'df-demo-inputs-deprecated-validation',
  templateUrl: './inputs-validation.html',
  imports: [NgSelectModule, FormsModule]
})
export class NgbdInputsValidation {
  selectedNumber1 = null;
  selectedNumber2 = null;

  defaultBindingsList = [
    { value: 1, label: '1' },
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5', disabled: true },
    { value: 5, label: '6' },
    { value: 5, label: '7' },
    { value: 5, label: '8' },
    { value: 5, label: '9' },
    { value: 5, label: '10' },
    { value: 5, label: '11' },
    { value: 5, label: '12' },
    { value: 5, label: '13' },
    { value: 5, label: '14' },
    { value: 5, label: '15' }
  ];
}
`}];this.mainImport={name:`NgbdInputsValidation`,path:`inputs-validation`,tag:`df-demo-inputs-deprecated-validation`};this.componentName=`Input`}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-validation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(a,o){a&1&&(fv(0,Qt,1,0,`ng-template`,null,0,JN),lS(2,en,2,4,`df-portal-common-demo-compact`,1)(3,tn,2,5,`df-portal-common-demo`,2)),a&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[Ne,j,L,en$1],encapsulation:2})}};var Te=class i{constructor(){this.selectedNumber=null;this.defaultBindingsList=[{value:1,label:`1`},{value:2,label:`2`},{value:3,label:`3`},{value:4,label:`4`},{value:5,label:`5`,disabled:!0},{value:5,label:`6`},{value:5,label:`7`},{value:5,label:`8`},{value:5,label:`9`},{value:5,label:`10`},{value:5,label:`11`},{value:5,label:`12`},{value:5,label:`13`},{value:5,label:`14`},{value:5,label:`15`}]}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-size`]],decls:32,vars:3,consts:[[1,`mb-5`,`form-sm`],[`for`,`exampleSmallText`,1,`form-label`],[`id`,`exampleSmallText`,`type`,`text`,`placeholder`,`.form-control-sm`,1,`form-control`,`form-control-sm`],[1,`input-group`,`input-group-sm`,`mb-5`],[`id`,`inputgroup-size-small-prepend`,1,`input-group-text`],[`type`,`text`,`aria-label`,`Example input group`,`placeholder`,`Type an input`,`aria-describedby`,`inputgroup-size-small-prepend`,1,`form-control`],[1,`mb-5`],[`for`,`exampleNormalText`,1,`form-label`],[`type`,`text`,`id`,`exampleNormalText`,`placeholder`,`Default input`,1,`form-control`],[1,`input-group`],[`type`,`text`,`aria-label`,`Example input group`,`placeholder`,`Type an input`,`aria-describedby`,`inputgroup-size-default-append`,1,`form-control`],[`id`,`inputgroup-size-default-append`,1,`input-group-text`],[1,`mb-5`,`form-lg`],[`for`,`exampleLargeText`,1,`form-label`],[`type`,`text`,`id`,`exampleLargeText`,`placeholder`,`.form-control-lg`,1,`form-control`,`form-control-lg`],[1,`input-group`,`input-group-lg`],[`type`,`text`,`placeholder`,`Type an input`,`aria-label`,`Example large input group text`,1,`form-control`],[`placeholder`,`Type a number`,`labelForId`,`groupSelectNgSelect3`,`name`,`groupSelectNgSelect3`,1,`form-control`,`form-control-lg`,`df-selectno-arrow`,3,`ngModelChange`,`items`,`ngModel`,`clearable`]],template:function(a,o){a&1&&($s(0,`form`)(1,`h3`),wN(2,`Small`),bd(),$s(3,`div`,0)(4,`label`,1),wN(5,`Small text input example`),bd(),Nv(6,`input`,2),bd(),$s(7,`div`,3)(8,`span`,4),wN(9,`@`),bd(),Nv(10,`input`,5),bd(),$s(11,`h3`),wN(12,`Default`),bd(),$s(13,`div`,6)(14,`label`,7),wN(15,`Normal text input example`),bd(),Nv(16,`input`,8),bd(),$s(17,`div`,6)(18,`div`,9),Nv(19,`input`,10),$s(20,`span`,11),wN(21,`@`),bd()()(),$s(22,`h3`),wN(23,`Large`),bd(),$s(24,`div`,12)(25,`label`,13),wN(26,`Large text input example`),bd(),Nv(27,`input`,14),bd(),$s(28,`div`,6)(29,`div`,15),Nv(30,`input`,16),$s(31,`ng-select`,17),p_(),wE(`ngModelChange`,function(d){return _N(o.selectedNumber,d)||(o.selectedNumber=d),d}),bd()()()()),a&2&&(ib(31),Sv(`items`,o.defaultBindingsList),TE(`ngModel`,o.selectedNumber),Sv(`clearable`,!1),h_())},dependencies:[Lt$1,Mt$1,sr,nr,Jn,er,fn,ln],encapsulation:2})}};function nn(i,l){i&1&&Nv(0,`df-demo-inputs-deprecated-size`)}function an(i,l){if(i&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function on(i,l){if(i&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),i&2){let a=WS(),o=JS(1);Sv(`title`,a.title())(`files`,a.files)(`mainImport`,a.mainImport)(`componentName`,a.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var we=class i{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`inputs-size.html`,code:`<form>
  <h3>Small</h3>
  <div class="mb-5 form-sm">
    <label for="exampleSmallText" class="form-label">Small text input example</label>
    <input class="form-control form-control-sm" id="exampleSmallText" type="text" placeholder=".form-control-sm" />
  </div>
  <div class="input-group input-group-sm mb-5">
    <span class="input-group-text" id="inputgroup-size-small-prepend">&#64;</span>
    <input
      type="text"
      class="form-control"
      aria-label="Example input group"
      placeholder="Type an input"
      aria-describedby="inputgroup-size-small-prepend"
    />
  </div>
  <h3>Default</h3>
  <div class="mb-5">
    <label for="exampleNormalText" class="form-label">Normal text input example</label>
    <input class="form-control" type="text" id="exampleNormalText" placeholder="Default input" />
  </div>
  <div class="mb-5">
    <div class="input-group">
      <input
        type="text"
        class="form-control"
        aria-label="Example input group"
        placeholder="Type an input"
        aria-describedby="inputgroup-size-default-append"
      />
      <span class="input-group-text" id="inputgroup-size-default-append">&#64;</span>
    </div>
  </div>
  <h3>Large</h3>
  <div class="mb-5 form-lg">
    <label for="exampleLargeText" class="form-label">Large text input example</label>
    <input class="form-control form-control-lg" type="text" id="exampleLargeText" placeholder=".form-control-lg" />
  </div>
  <div class="mb-5">
    <div class="input-group input-group-lg">
      <input type="text" class="form-control" placeholder="Type an input" aria-label="Example large input group text" />
      <ng-select
        placeholder="Type a number"
        labelForId="groupSelectNgSelect3"
        name="groupSelectNgSelect3"
        [items]="defaultBindingsList"
        [(ngModel)]="selectedNumber"
        [clearable]="false"
        class="form-control form-control-lg df-selectno-arrow"
      />
    </div>
  </div>
</form>
`},{name:`inputs-size.ts`,code:`import { Component } from '@angular/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'df-demo-inputs-deprecated-size',
  templateUrl: './inputs-size.html',
  imports: [NgSelectModule, FormsModule]
})
export class NgbdInputsSize {
  selectedNumber = null;
  defaultBindingsList = [
    { value: 1, label: '1' },
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5', disabled: true },
    { value: 5, label: '6' },
    { value: 5, label: '7' },
    { value: 5, label: '8' },
    { value: 5, label: '9' },
    { value: 5, label: '10' },
    { value: 5, label: '11' },
    { value: 5, label: '12' },
    { value: 5, label: '13' },
    { value: 5, label: '14' },
    { value: 5, label: '15' }
  ];
}
`}];this.mainImport={name:`NgbdInputsSize`,path:`inputs-size`,tag:`df-demo-inputs-deprecated-size`};this.componentName=`Input`}static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`df-demo-inputs-deprecated-size-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(a,o){a&1&&(fv(0,nn,1,0,`ng-template`,null,0,JN),lS(2,an,2,4,`df-portal-common-demo-compact`,1)(3,on,2,5,`df-portal-common-demo`,2)),a&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[Te,j,L,en$1],encapsulation:2})}};var We=class i{static{this.ɵfac=function(a){return new(a||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`md-route-components-input-deprecated-examples`]],decls:302,vars:0,consts:[[`routerLink`,`/components/form-deprecated`],[`routerLink`,`/components/badge-deprecated`],[`routerLink`,`/components/icon`],[`routerLink`,`/components/button/developer`,`fragment`,`icons`],[`routerLink`,`/components/datepicker`],[1,`mb-5`],[`routerLink`,`/foundations/color`]],template:function(a,o){a&1&&(Nv(0,`df-demo-inputs-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Check weight for `),$s(8,`strong`),wN(9,`optional/required`),bd(),wN(10,`: assign `),$s(11,`strong`),wN(12,`star or parenthesis`),bd(),wN(13,` to the `),$s(14,`a`,0),wN(15,`form`),bd(),wN(16,` items that have less count`),bd(),wN(17,`
`),$s(18,`li`),wN(19,`Use `),$s(20,`strong`),wN(21,`caption`),bd(),wN(22,` when using star`),bd(),wN(23,`
`),$s(24,`li`),wN(25,`Use `),$s(26,`strong`),wN(27,`large size`),bd(),wN(28,` for main and simple `),$s(29,`a`,0),wN(30,`form`),bd(),wN(31,`. For example: search bar`),bd(),wN(32,`
`),$s(33,`li`),wN(34,`For input with `),$s(35,`a`,1),wN(36,`badges`),bd(),wN(37,`, use only closeable badges`),bd(),wN(38,`
`),$s(39,`li`),wN(40,`Add `),$s(41,`strong`),wN(42,`validation`),bd(),wN(43,` whenever possible, in order to help the user fill in the input correctly`),bd(),wN(44,`
`),$s(45,`li`),wN(46,`States:`),$s(47,`ul`),wN(48,`
`),$s(49,`li`)(50,`strong`),wN(51,`Success:`),bd(),wN(52,` Used to provide positive feedback and indicate a successful or positive action taken by the user`),bd(),wN(53,`
`),$s(54,`li`)(55,`strong`),wN(56,`Information:`),bd(),wN(57,` Used to provide neutral information, or a change that has occurred`),bd(),wN(58,`
`),$s(59,`li`)(60,`strong`),wN(61,`Warning:`),bd(),wN(62,` Used to warn that something requires the user's attention`),bd(),wN(63,`
`),$s(64,`li`)(65,`strong`),wN(66,`Error:`),bd(),wN(67,` Used to warn that something went wrong. A potentially negative action`),bd(),wN(68,`
`),bd(),wN(69,`
`),bd(),wN(70,`
`),$s(71,`li`),wN(72,`Use in a `),$s(73,`a`,0),wN(74,`form field`),bd(),wN(75,` or alone`),bd(),wN(76,`
`),$s(77,`li`),wN(78,`Make sure the size of inputs is appropriate for the data it should contain on `),$s(79,`strong`),wN(80,`all breakpoints`),bd()(),wN(81,`
`),bd(),wN(82,`
`),bd(),wN(83,`
`),$s(84,`df-md-donts`)(85,`ul`),wN(86,`
`),$s(87,`li`),wN(88,`Don't use `),$s(89,`strong`),wN(90,`different sizes`),bd(),wN(91,` in the same `),$s(92,`a`,0),wN(93,`form`),bd()(),wN(94,`
`),$s(95,`li`),wN(96,`Don't use both parenthesis and star to `),$s(97,`strong`),wN(98,`highlight required or optional fields`),bd()(),wN(99,`
`),$s(100,`li`),wN(101,`Don't `),$s(102,`strong`),wN(103,`use the placeholder to provide information`),bd(),wN(104,` that is required to fill the input, or as label`),bd(),wN(105,`
`),$s(106,`li`),wN(107,`Don't use `),$s(108,`strong`),wN(109,`clickable icons`),bd(),wN(110,` on the left`),bd(),wN(111,`
`),bd(),wN(112,`
`),bd(),wN(113,`
`),bd(),Nv(114,`df-demo-inputs-deprecated-withicon-wrapped`),$s(115,`df-md-col-2`),wN(116,`
`),$s(117,`df-md-dos`)(118,`ul`),wN(119,`
`),$s(120,`li`),wN(121,`Use `),$s(122,`strong`),wN(123,`relevant `),$s(124,`a`,2),wN(125,`icon`),bd()(),wN(126,` depending on your `),$s(127,`strong`),wN(128,`context`),bd()(),wN(129,`
`),$s(130,`li`)(131,`strong`)(132,`a`,2),wN(133,`Icons`),bd(),wN(134,` in text fields are optional`),bd(),wN(135,`. Text field icons can describe valid input methods (such as a microphone icon), and provide affordances to access additional functionalities (such as clearing the content of a field)`),bd(),wN(136,`
`),$s(137,`li`),wN(138,`Put a button-icon on the left only when it is necessary to `),$s(139,`strong`),wN(140,`configure`),bd(),wN(141,` before triggering the action`),bd(),wN(142,`
`),$s(143,`li`),wN(144,`When it is `),$s(145,`strong`),wN(146,`interactive`),bd(),wN(147,`, the button-icon must be primary and when it is `),$s(148,`strong`),wN(149,`inert`),bd(),wN(150,`, the icon should be in #1A1A1A ($gray-900 in the code and cloud-100 in Figma)`),bd(),wN(151,`
`),$s(152,`li`),wN(153,`The `),$s(154,`strong`),wN(155,`leading `),$s(156,`a`,2),wN(157,`icon`),bd()(),wN(158,` is always visible from the start. The `),$s(159,`strong`),wN(160,`cross `),$s(161,`a`,2),wN(162,`icon`),bd()(),wN(163,` only appears when text is present`),bd(),wN(164,`
`),$s(165,`li`),wN(166,`The user can click or tap the "`),$s(167,`strong`),wN(168,`X`),bd(),wN(169,`" `),$s(170,`a`,3),wN(171,`icon button`),bd(),wN(172,` to `),$s(173,`strong`),wN(174,`remove the text`),bd(),wN(175,` from the field. In case of a live search, this also resets the research`),bd(),wN(176,`
`),$s(177,`li`)(178,`a`,2),wN(179,`Icons`),bd(),wN(180,` can `),$s(181,`strong`),wN(182,`describe the type of input`),bd(),wN(183,` a text field requires, and be touch targets for nested components. For example: a calendar icon may be tapped to reveal a `),$s(184,`a`,4),wN(185,`datepicker`),bd()(),wN(186,`
`),$s(187,`li`)(188,`strong`),wN(189,`Search `),$s(190,`a`,2),wN(191,`icon`),bd()(),wN(192,`: Use a search field if you want to enable users to search for information entering text. The search field is also the control of choice for filtering down a given amount of information`),bd(),wN(193,`
`),bd(),wN(194,`
`),bd(),wN(195,`
`),$s(196,`df-md-donts`)(197,`ul`),wN(198,`
`),$s(199,`li`),wN(200,`Don't `),$s(201,`strong`),wN(202,`use the cross `),$s(203,`a`,2),wN(204,`icon`),bd(),wN(205,` on the left`),bd(),wN(206,`. It will be always visible on the right`),bd(),wN(207,`
`),$s(208,`li`),wN(209,`For multiple input with clickable `),$s(210,`a`,2),wN(211,`icons`),bd(),wN(212,`, use the icons `),$s(213,`strong`),wN(214,`always in the same position`),bd()(),wN(215,`
`),$s(216,`li`),wN(217,`Don't use an input if you have a `),$s(218,`strong`),wN(219,`list of predefined options`),bd()(),wN(220,`
`),bd(),wN(221,`
`),bd(),wN(222,`
`),bd(),Nv(223,`df-demo-inputs-deprecated-help-wrapped`),$s(224,`df-md-col-2`),wN(225,`
`),$s(226,`df-md-dos`)(227,`ul`),wN(228,`
`),$s(229,`li`),wN(230,`Use it to provide `),$s(231,`strong`),wN(232,`help and more information`),bd(),wN(233,` on how to properly fill the input`),bd(),wN(234,`
`),$s(235,`li`),wN(236,`A label can be placed either on `),$s(237,`strong`),wN(238,`top or on the side`),bd(),wN(239,` of an input. This option affects the bounding box of the component, to ensure proper alignment`),bd(),wN(240,`
`),bd(),wN(241,`
`),bd(),wN(242,`
`),$s(243,`df-md-donts`)(244,`div`,5),wN(245,`N/A`),bd()(),wN(246,`
`),bd(),Nv(247,`df-demo-inputs-deprecated-badges-wrapped`),$s(248,`df-md-col-2`),wN(249,`
`),$s(250,`df-md-dos`)(251,`div`,5),wN(252,`N/A`),bd()(),wN(253,`
`),$s(254,`df-md-donts`)(255,`ul`),wN(256,`
`),$s(257,`li`),wN(258,`Don't `),$s(259,`strong`),wN(260,`use multiple `),$s(261,`a`,6),wN(262,`colors`),bd()(),wN(263,` for the `),$s(264,`a`,1),wN(265,`badge`),bd()(),wN(266,`
`),bd(),wN(267,`
`),bd(),wN(268,`
`),bd(),Nv(269,`df-demo-inputs-deprecated-input-group-wrapped`),$s(270,`df-md-col-2`),wN(271,`
`),$s(272,`df-md-dos`)(273,`div`,5),wN(274,`N/A`),bd()(),wN(275,`
`),$s(276,`df-md-donts`)(277,`ul`),wN(278,`
`),$s(279,`li`),wN(280,`Don't use `),$s(281,`strong`),wN(282,`more than 3 fields`),bd()(),wN(283,`
`),$s(284,`li`),wN(285,`Don't use `),$s(286,`strong`),wN(287,`multi-selection`),bd(),wN(288,` within a component`),bd(),wN(289,`
`),$s(290,`li`),wN(291,`Avoid `),$s(292,`strong`),wN(293,`multi-column layouts`),bd()(),wN(294,`
`),bd(),wN(295,`
`),bd(),wN(296,`
`),bd(),Nv(297,`df-demo-inputs-deprecated-disabled-wrapped`)(298,`df-demo-inputs-deprecated-readonly-wrapped`)(299,`df-demo-inputs-deprecated-mandatory-wrapped`)(300,`df-demo-inputs-deprecated-validation-wrapped`)(301,`df-demo-inputs-deprecated-size-wrapped`))},dependencies:[se,c,_,Lt$2,h,ue,ge,ye,xe,Se,De,_e,Ee,we],encapsulation:2})}};export{We as default};