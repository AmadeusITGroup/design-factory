import{t as oe}from"./chunk-DNHyaOXe.js";import{n as j,t as L}from"./chunk-D97RCcSM.js";import{r as h,t as _}from"./chunk-DQL-1P31.js";import{t as c}from"./chunk-BRE1pY0p.js";import"./chunk-CB5Fyd-h.js";import"./chunk-NiWE3u5T.js";import{A as M$1,Ai as en$1,Bi as $$,Bt as sr,Cs as lS,Ct as ar,Da as Md,Do as Yv,Dt as et,Fo as Zv,Fs as p_,Ga as Qo,Gi as AN,Go as cE,Ha as Pv,Hi as $S,Io as _N,Ki as AT,La as Od,Lo as _d,Mi as ft,N as g,Na as Np,Oa as Mv,Pa as Nv,Pi as ln,Pt as mn,Qi as EE,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Ya as Rv,Ys as ud,Zn as M,Zo as dS,ac as xv,bs as ko,bt as Vn,dc as zN,ds as h_,ec as wE,eo as Sp,ga as JS,gs as it,gt as Jn,ha as JN,ho as WS,ic as xd,io as TS,kt as fn,lo as US,ms as ib,mt as Ce$1,pi as Lt$1,ra as Fi,ro as TE,rs as fv,tc as wN,to as Sv,ua as I,vn as p,wa as LN,wt as b,x as W,xa as Kv,xo as YN,xt as X,ys as k$}from"./main-YKGU6HH7.js";import{S as oo,d as Rs,l as Os,x as no}from"./chunk-CVVa4J66.js";var _e=class{constructor(o,e,n){this.hour=oo(o),this.minute=oo(e),this.second=oo(n)}changeHour(o=1){this.updateHour((isNaN(this.hour)?0:this.hour)+o)}updateHour(o){no(o)?this.hour=(o<0?24+o:o)%24:this.hour=NaN}changeMinute(o=1){this.updateMinute((isNaN(this.minute)?0:this.minute)+o)}updateMinute(o){no(o)?(this.minute=o%60<0?60+o%60:o%60,this.changeHour(Math.floor(o/60))):this.minute=NaN}changeSecond(o=1){this.updateSecond((isNaN(this.second)?0:this.second)+o)}updateSecond(o){no(o)?(this.second=o<0?60+o%60:o%60,this.changeMinute(Math.floor(o/60))):this.second=NaN}isValid(o=!0){return no(this.hour)&&no(this.minute)&&(o?no(this.second):!0)}toString(){return`${this.hour||0}:${this.minute||0}:${this.second||0}`}};var ge=(()=>{class t{constructor(){this.meridian=!1,this.spinners=!0,this.seconds=!1,this.hourStep=1,this.minuteStep=1,this.secondStep=1,this.disabled=!1,this.readonlyInputs=!1,this.size=`medium`}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=ko({token:t,factory:t.ɵfac})}}return t})();function Dt(){return new Nt}var ue=(()=>{class t{static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=ko({token:t,factory:()=>Dt()})}}return t})();var Nt=(()=>{class t extends ue{fromModel(e){return e&&Os(e.hour)&&Os(e.minute)?{hour:e.hour,minute:e.minute,second:Os(e.second)?e.second:null}:null}toModel(e){return e&&Os(e.hour)&&Os(e.minute)?{hour:e.hour,minute:e.minute,second:Os(e.second)?e.second:null}:null}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=ko({token:t,factory:t.ɵfac,autoProvided:!1})}}return t})();var St=(()=>{class t{static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=ko({token:t,factory:()=>new kt})}}return t})();var kt=(()=>{class t extends St{constructor(){super(...arguments),this._locale=I(ud),this._periods=[ft(/* @__PURE__ */ new Date(36e5),`a`,this._locale,`UTC`),ft(/* @__PURE__ */ new Date(468e5),`a`,this._locale,`UTC`)]}getMorningPeriod(){return this._periods[0]}getAfternoonPeriod(){return this._periods[1]}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=ko({token:t,factory:t.ɵfac,autoProvided:!1})}}return t})();var Mt=/[^0-9]/g;var B=(()=>{class t{set hourStep(e){this._hourStep=Os(e)?e:this._config.hourStep}get hourStep(){return this._hourStep}set minuteStep(e){this._minuteStep=Os(e)?e:this._config.minuteStep}get minuteStep(){return this._minuteStep}set secondStep(e){this._secondStep=Os(e)?e:this._config.secondStep}get secondStep(){return this._secondStep}constructor(e,n,D,c){this._config=e,this._ngbTimeAdapter=n,this._cd=D,this.i18n=c,this.onChange=Be=>{},this.onTouched=()=>{},this.meridian=e.meridian,this.spinners=e.spinners,this.seconds=e.seconds,this.hourStep=e.hourStep,this.minuteStep=e.minuteStep,this.secondStep=e.secondStep,this.disabled=e.disabled,this.readonlyInputs=e.readonlyInputs,this.size=e.size}writeValue(e){let n=this._ngbTimeAdapter.fromModel(e);this.model=n?new _e(n.hour,n.minute,n.second):new _e,!this.seconds&&(!n||!no(n.second))&&(this.model.second=0),this._cd.markForCheck()}registerOnChange(e){this.onChange=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e}changeHour(e){this.model?.changeHour(e),this.propagateModelChange()}changeMinute(e){this.model?.changeMinute(e),this.propagateModelChange()}changeSecond(e){this.model?.changeSecond(e),this.propagateModelChange()}updateHour(e){let n=this.model?this.model.hour>=12:!1,D=oo(e);this.meridian&&(n&&D<12||!n&&D===12)?this.model?.updateHour(D+12):this.model?.updateHour(D),this.propagateModelChange()}updateMinute(e){this.model?.updateMinute(oo(e)),this.propagateModelChange()}updateSecond(e){this.model?.updateSecond(oo(e)),this.propagateModelChange()}toggleMeridian(){this.model&&no(this.model.hour)&&this.meridian&&this.changeHour(12)}formatInput(e){e.value=e.value.replace(Mt,``)}formatHour(e){return no(e)?this.meridian?Rs(e%12===0?12:e%12):Rs(e%24):Rs(NaN)}formatMinSec(e){return Rs(no(e)?e:NaN)}handleBlur(){this.onTouched()}get isSmallSize(){return this.size===`small`}get isLargeSize(){return this.size===`large`}ngOnChanges(e){e.seconds&&!this.seconds&&this.model&&!no(this.model.second)&&(this.model.second=0,this.propagateModelChange(!1))}propagateModelChange(e=!0){e&&this.onTouched(),this.model?.isValid(this.seconds)?this.onChange(this._ngbTimeAdapter.toModel({hour:this.model.hour,minute:this.model.minute,second:this.model.second})):this.onChange(this._ngbTimeAdapter.toModel(null))}static{this.ɵfac=function(n){return new(n||t)(Qo(ge),Qo(ue),Qo($$),Qo(St))}}static{this.ɵcmp=(function(){function e(f,z){if(f&1){let i=TS();_d(0,`button`,15),Kv(`click`,function(){Sp(i);let d=WS();return Np(d.changeHour(d.hourStep))}),xv(1,`span`,16),_d(2,`span`,17),US(3,0),Md()()}if(f&2){let i=WS();cE(`btn-sm`,i.isSmallSize)(`btn-lg`,i.isLargeSize)(`disabled`,i.disabled),Pv(`disabled`,i.disabled)}}function n(f,z){if(f&1){let i=TS();_d(0,`button`,15),Kv(`click`,function(){Sp(i);let d=WS();return Np(d.changeHour(-d.hourStep))}),xv(1,`span`,18),_d(2,`span`,17),US(3,1),Md()()}if(f&2){let i=WS();cE(`btn-sm`,i.isSmallSize)(`btn-lg`,i.isLargeSize)(`disabled`,i.disabled),Pv(`disabled`,i.disabled)}}function D(f,z){if(f&1){let i=TS();_d(0,`button`,15),Kv(`click`,function(){Sp(i);let d=WS();return Np(d.changeMinute(d.minuteStep))}),xv(1,`span`,16),_d(2,`span`,17),US(3,2),Md()()}if(f&2){let i=WS();cE(`btn-sm`,i.isSmallSize)(`btn-lg`,i.isLargeSize)(`disabled`,i.disabled),Pv(`disabled`,i.disabled)}}function c(f,z){if(f&1){let i=TS();_d(0,`button`,15),Kv(`click`,function(){Sp(i);let d=WS();return Np(d.changeMinute(-d.minuteStep))}),xv(1,`span`,18),_d(2,`span`,17),US(3,3),Md()()}if(f&2){let i=WS();cE(`btn-sm`,i.isSmallSize)(`btn-lg`,i.isLargeSize)(`disabled`,i.disabled),Pv(`disabled`,i.disabled)}}function Be(f,z){if(f&1){let i=TS();_d(0,`button`,15),Kv(`click`,function(){Sp(i);let d=WS(2);return Np(d.changeSecond(d.secondStep))}),xv(1,`span`,16),_d(2,`span`,17),US(3,4),Md()()}if(f&2){let i=WS(2);cE(`btn-sm`,i.isSmallSize)(`btn-lg`,i.isLargeSize)(`disabled`,i.disabled),Pv(`disabled`,i.disabled)}}function Tt(f,z){if(f&1){let i=TS();_d(0,`button`,15),Kv(`click`,function(){Sp(i);let d=WS(2);return Np(d.changeSecond(-d.secondStep))}),xv(1,`span`,18),_d(2,`span`,17),US(3,5),Md()()}if(f&2){let i=WS(2);cE(`btn-sm`,i.isSmallSize)(`btn-lg`,i.isLargeSize)(`disabled`,i.disabled),Pv(`disabled`,i.disabled)}}function yt(f,z){if(f&1){let i=TS();_d(0,`div`,12),wN(1,`:`),Md(),_d(2,`div`,19),lS(3,Be,4,7,`button`,10),_d(4,`input`,20),Kv(`change`,function(d){Sp(i);let Y=WS();return Np(Y.updateSecond(d.target.value))})(`blur`,function(){Sp(i);let d=WS();return Np(d.handleBlur())})(`input`,function(d){Sp(i);let Y=WS();return Np(Y.formatInput(d.target))})(`keydown.ArrowUp`,function(d){Sp(i);let Y=WS();return Y.changeSecond(Y.secondStep),Np(d.preventDefault())})(`keydown.ArrowDown`,function(d){Sp(i);let Y=WS();return Y.changeSecond(-Y.secondStep),Np(d.preventDefault())}),Md(),lS(5,Tt,4,7,`button`,10),Md()}if(f&2){let i=WS();ib(3),dS(i.spinners?3:-1),ib(),cE(`form-control-sm`,i.isSmallSize)(`form-control-lg`,i.isLargeSize),Pv(`value`,i.formatMinSec(i.model==null?null:i.model.second))(`readOnly`,i.readonlyInputs)(`disabled`,i.disabled),ib(),dS(i.spinners?5:-1)}}function bt(f,z){if(f&1&&(xd(0),US(1,6),Rv()),f&2){let i=WS(2);ib(),Yv(i.i18n.getAfternoonPeriod()),$S(1)}}function Ct(f,z){if(f&1&&(xd(0),wN(1),Rv()),f&2){let i=WS(2);ib(),EE(i.i18n.getMorningPeriod())}}function ht(f,z){if(f&1){let i=TS();xv(0,`div`,12),_d(1,`div`,21)(2,`button`,22),Kv(`click`,function(){Sp(i);let d=WS();return Np(d.toggleMeridian())}),lS(3,bt,2,1,`ng-container`)(4,Ct,2,1,`ng-container`),Md()()}if(f&2){let i=WS();ib(2),cE(`btn-sm`,i.isSmallSize)(`btn-lg`,i.isLargeSize)(`disabled`,i.disabled),Pv(`disabled`,i.disabled),ib(),dS(i.model&&i.model.hour>=12?3:4)}}return sM({type:t,selectors:[[`ngb-timepicker`]],inputs:{meridian:`meridian`,spinners:`spinners`,seconds:`seconds`,hourStep:`hourStep`,minuteStep:`minuteStep`,secondStep:`secondStep`,readonlyInputs:`readonlyInputs`,size:`size`},exportAs:[`ngbTimepicker`],features:[LN([{provide:b,useExisting:Fi(()=>t),multi:!0}]),AT],decls:14,vars:23,consts:()=>{let f;f=$localize`:@@ngb.timepicker.HH:HH`;let z;z=$localize`:@@ngb.timepicker.hours:Hours`;let i;i=$localize`:@@ngb.timepicker.MM:MM`;let T;T=$localize`:@@ngb.timepicker.minutes:Minutes`;let d;d=$localize`:@@ngb.timepicker.increment-hours:Increment hours`;let Y;Y=$localize`:@@ngb.timepicker.decrement-hours:Decrement hours`;let Le;Le=$localize`:@@ngb.timepicker.increment-minutes:Increment minutes`;let ze;ze=$localize`:@@ngb.timepicker.decrement-minutes:Decrement minutes`;let Ue;Ue=$localize`:@@ngb.timepicker.SS:SS`;let He;He=$localize`:@@ngb.timepicker.seconds:Seconds`;let Ve;Ve=$localize`:@@ngb.timepicker.increment-seconds:Increment seconds`;let We;We=$localize`:@@ngb.timepicker.decrement-seconds:Decrement seconds`;let Ke;return Ke=$localize`:@@ngb.timepicker.PM:${`�0�`}:INTERPOLATION:`,[d,Y,Le,ze,Ve,We,Ke,[3,`disabled`],[1,`ngb-tp`],[1,`ngb-tp-input-container`,`ngb-tp-hour`],[`tabindex`,`-1`,`type`,`button`,1,`btn`,`btn-link`,3,`btn-sm`,`btn-lg`,`disabled`],[`type`,`text`,`maxlength`,`2`,`inputmode`,`numeric`,`placeholder`,f,`aria-label`,z,1,`ngb-tp-input`,`form-control`,3,`change`,`blur`,`input`,`keydown.ArrowUp`,`keydown.ArrowDown`,`value`,`readOnly`,`disabled`],[1,`ngb-tp-spacer`],[1,`ngb-tp-input-container`,`ngb-tp-minute`],[`type`,`text`,`maxlength`,`2`,`inputmode`,`numeric`,`placeholder`,i,`aria-label`,T,1,`ngb-tp-input`,`form-control`,3,`change`,`blur`,`input`,`keydown.ArrowUp`,`keydown.ArrowDown`,`value`,`readOnly`,`disabled`],[`tabindex`,`-1`,`type`,`button`,1,`btn`,`btn-link`,3,`click`,`disabled`],[1,`chevron`,`ngb-tp-chevron`],[1,`visually-hidden`],[1,`chevron`,`ngb-tp-chevron`,`bottom`],[1,`ngb-tp-input-container`,`ngb-tp-second`],[`type`,`text`,`maxlength`,`2`,`inputmode`,`numeric`,`placeholder`,Ue,`aria-label`,He,1,`ngb-tp-input`,`form-control`,3,`change`,`blur`,`input`,`keydown.ArrowUp`,`keydown.ArrowDown`,`value`,`readOnly`,`disabled`],[1,`ngb-tp-meridian`],[`type`,`button`,1,`btn`,`btn-outline-primary`,3,`click`,`disabled`]]},template:function(z,i){z&1&&(_d(0,`fieldset`,7)(1,`div`,8)(2,`div`,9),lS(3,e,4,7,`button`,10),_d(4,`input`,11),Kv(`change`,function(d){return i.updateHour(d.target.value)})(`blur`,function(){return i.handleBlur()})(`input`,function(d){return i.formatInput(d.target)})(`keydown.ArrowUp`,function(d){return i.changeHour(i.hourStep),d.preventDefault()})(`keydown.ArrowDown`,function(d){return i.changeHour(-i.hourStep),d.preventDefault()}),Md(),lS(5,n,4,7,`button`,10),Md(),_d(6,`div`,12),wN(7,`:`),Md(),_d(8,`div`,13),lS(9,D,4,7,`button`,10),_d(10,`input`,14),Kv(`change`,function(d){return i.updateMinute(d.target.value)})(`blur`,function(){return i.handleBlur()})(`input`,function(d){return i.formatInput(d.target)})(`keydown.ArrowUp`,function(d){return i.changeMinute(i.minuteStep),d.preventDefault()})(`keydown.ArrowDown`,function(d){return i.changeMinute(-i.minuteStep),d.preventDefault()}),Md(),lS(11,c,4,7,`button`,10),Md(),lS(12,yt,6,9),lS(13,ht,5,8),Md()()),z&2&&(cE(`disabled`,i.disabled),Pv(`disabled`,i.disabled),ib(3),dS(i.spinners?3:-1),ib(),cE(`form-control-sm`,i.isSmallSize)(`form-control-lg`,i.isLargeSize),Pv(`value`,i.formatHour(i.model==null?null:i.model.hour))(`readOnly`,i.readonlyInputs)(`disabled`,i.disabled),ib(),dS(i.spinners?5:-1),ib(4),dS(i.spinners?9:-1),ib(),cE(`form-control-sm`,i.isSmallSize)(`form-control-lg`,i.isLargeSize),Pv(`value`,i.formatMinSec(i.model==null?null:i.model.minute))(`readOnly`,i.readonlyInputs)(`disabled`,i.disabled),ib(),dS(i.spinners?11:-1),ib(),dS(i.seconds?12:-1),ib(),dS(i.meridian?13:-1))},styles:[`ngb-timepicker{font-size:1rem}.ngb-tp{display:flex;align-items:center}.ngb-tp-input-container{width:4em}.ngb-tp-chevron:before{border-style:solid;border-width:.29em .29em 0 0;content:"";display:inline-block;height:.69em;left:.05em;position:relative;top:.15em;transform:rotate(-45deg);vertical-align:middle;width:.69em}.ngb-tp-chevron.bottom:before{top:-.3em;transform:rotate(135deg)}.ngb-tp-input{text-align:center}.ngb-tp-hour,.ngb-tp-minute,.ngb-tp-second,.ngb-tp-meridian{display:flex;flex-direction:column;align-items:center;justify-content:space-around}.ngb-tp-spacer{width:1em;text-align:center}
`],encapsulation:2,changeDetection:1})})()}}return t})();var Se=class t{constructor(){this.time={hour:13,minute:30}}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-basic`]],decls:5,vars:4,consts:[[3,`ngModelChange`,`ngModel`],[1,`my-6`]],template:function(e,n){e&1&&($s(0,`ngb-timepicker`,0),p_(),wE(`ngModelChange`,function(c){return _N(n.time,c)||(n.time=c),c}),bd(),Nv(1,`df-separator`,1),$s(2,`pre`),wN(3),zN(4,`json`),bd()),e&2&&(TE(`ngModel`,n.time),h_(),ib(3),Od(`Selected time: `,YN(4,2,n.time)))},dependencies:[B,sr,Jn,fn,p,ln],encapsulation:2})}};function Ot(t,o){t&1&&Nv(0,`df-demo-timepicker-deprecated-basic`)}function Et(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function vt(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var Te=class t{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`timepicker-basic.html`,code:`<ngb-timepicker [(ngModel)]="time" />
<df-separator class="my-6" />
<pre>Selected time: {{ time | json }}</pre>
`},{name:`timepicker-basic.ts`,code:`import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-timepicker-deprecated-basic',
  templateUrl: './timepicker-basic.html',
  imports: [NgbTimepicker, FormsModule, JsonPipe, DfSeparator]
})
export class DfdTimepickerDeprecatedBasic {
  time = { hour: 13, minute: 30 };
}
`}];this.mainImport={name:`DfdTimepickerDeprecatedBasic`,path:`timepicker-basic`,tag:`df-demo-timepicker-deprecated-basic`};this.componentName=`Timepicker`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,Ot,1,0,`ng-template`,null,0,JN),lS(2,Et,2,4,`df-portal-common-demo-compact`,1)(3,vt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[Se,j,L,en$1],encapsulation:2})}};var ye=class t{constructor(){this.time={hour:13,minute:30,second:30};this.seconds=!0}toggleSeconds(){this.seconds=!this.seconds}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-seconds`]],decls:7,vars:7,consts:[[3,`ngModelChange`,`ngModel`,`seconds`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,3,`click`,`variant`],[1,`my-6`]],template:function(e,n){e&1&&($s(0,`ngb-timepicker`,0),p_(),wE(`ngModelChange`,function(c){return _N(n.time,c)||(n.time=c),c}),bd(),$s(1,`button`,1),Zv(`click`,function(){return n.toggleSeconds()}),wN(2),bd(),Nv(3,`df-separator`,2),$s(4,`pre`),wN(5),zN(6,`json`),bd()),e&2&&(TE(`ngModel`,n.time),Sv(`seconds`,n.seconds),h_(),ib(),Sv(`variant`,n.seconds?`primary`:`danger`),ib(),Od(` Seconds - `,n.seconds?`ON`:`OFF`,`
`),ib(3),Od(`Selected time: `,YN(6,5,n.time)))},dependencies:[B,sr,Jn,fn,M,p,ln],encapsulation:2})}};function It(t,o){t&1&&Nv(0,`df-demo-timepicker-deprecated-seconds`)}function Rt(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function xt(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var be=class t{constructor(){this.title=k$(`With seconds`);this.layout=k$(`default`);this.files=[{name:`timepicker-seconds.html`,code:`<ngb-timepicker [(ngModel)]="time" [seconds]="seconds" />
<button dfButton appearance="outline" size="sm" [variant]="seconds ? 'primary' : 'danger'" (click)="toggleSeconds()">
  Seconds - {{ seconds ? 'ON' : 'OFF' }}
</button>
<df-separator class="my-6" />
<pre>Selected time: {{ time | json }}</pre>
`},{name:`timepicker-seconds.ts`,code:`import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTimepicker, NgbTimeStruct } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { JsonPipe } from '@angular/common';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-timepicker-deprecated-seconds',
  templateUrl: './timepicker-seconds.html',
  imports: [NgbTimepicker, FormsModule, JsonPipe, DfButton, DfSeparator]
})
export class DfdTimepickerDeprecatedSeconds {
  time: NgbTimeStruct = { hour: 13, minute: 30, second: 30 };
  seconds = true;

  toggleSeconds() {
    this.seconds = !this.seconds;
  }
}
`}];this.mainImport={name:`DfdTimepickerDeprecatedSeconds`,path:`timepicker-seconds`,tag:`df-demo-timepicker-deprecated-seconds`};this.componentName=`Timepicker`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-seconds-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,It,1,0,`ng-template`,null,0,JN),lS(2,Rt,2,4,`df-portal-common-demo-compact`,1)(3,xt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[ye,j,L,en$1],encapsulation:2})}};var Ce=class t{constructor(){this.time={hour:13,minute:30};this.meridian=!0}toggleMeridian(){this.meridian=!this.meridian}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-meridian`]],decls:7,vars:7,consts:[[3,`ngModelChange`,`ngModel`,`meridian`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,3,`click`,`variant`],[1,`my-6`]],template:function(e,n){e&1&&($s(0,`ngb-timepicker`,0),p_(),wE(`ngModelChange`,function(c){return _N(n.time,c)||(n.time=c),c}),bd(),$s(1,`button`,1),Zv(`click`,function(){return n.toggleMeridian()}),wN(2),bd(),Nv(3,`df-separator`,2),$s(4,`pre`),wN(5),zN(6,`json`),bd()),e&2&&(TE(`ngModel`,n.time),Sv(`meridian`,n.meridian),h_(),ib(),Sv(`variant`,n.meridian?`primary`:`danger`),ib(),Od(` Meridian - `,n.meridian?`ON`:`OFF`,`
`),ib(3),Od(`Selected time: `,YN(6,5,n.time)))},dependencies:[B,sr,Jn,fn,M,p,ln],encapsulation:2})}};function At(t,o){t&1&&Nv(0,`df-demo-timepicker-deprecated-meridian`)}function Pt(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function wt(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var he=class t{constructor(){this.title=k$(`12-hour clock`);this.layout=k$(`default`);this.files=[{name:`timepicker-meridian.html`,code:`<ngb-timepicker [(ngModel)]="time" [meridian]="meridian" />
<button dfButton appearance="outline" size="sm" [variant]="meridian ? 'primary' : 'danger'" (click)="toggleMeridian()">
  Meridian - {{ meridian ? 'ON' : 'OFF' }}
</button>
<df-separator class="my-6" />
<pre>Selected time: {{ time | json }}</pre>
`},{name:`timepicker-meridian.ts`,code:`import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { FormsModule } from '@angular/forms';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-timepicker-deprecated-meridian',
  templateUrl: './timepicker-meridian.html',
  imports: [NgbTimepicker, FormsModule, JsonPipe, DfButton, DfSeparator]
})
export class DfdTimepickerDeprecatedMeridian {
  time = { hour: 13, minute: 30 };
  meridian = true;

  toggleMeridian() {
    this.meridian = !this.meridian;
  }
}
`}];this.mainImport={name:`DfdTimepickerDeprecatedMeridian`,path:`timepicker-meridian`,tag:`df-demo-timepicker-deprecated-meridian`};this.componentName=`Timepicker`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-meridian-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,At,1,0,`ng-template`,null,0,JN),lS(2,Pt,2,4,`df-portal-common-demo-compact`,1)(3,wt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[Ce,j,L,en$1],encapsulation:2})}};var De=class t{constructor(){this.time={hour:13,minute:30,second:0};this.hourStep=1;this.minuteStep=15;this.secondStep=30}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-steps`]],decls:18,vars:11,consts:[[3,`ngModelChange`,`ngModel`,`seconds`,`hourStep`,`minuteStep`,`secondStep`],[1,`row`],[`size`,`sm`,1,`col-sm-3`],[`dfInput`,``,`type`,`number`,3,`ngModelChange`,`ngModel`],[1,`my-6`]],template:function(e,n){e&1&&($s(0,`ngb-timepicker`,0),p_(),wE(`ngModelChange`,function(c){return _N(n.time,c)||(n.time=c),c}),bd(),$s(1,`div`,1)(2,`df-form-field`,2)(3,`df-label`),wN(4,`Hour Step`),bd(),$s(5,`input`,3),p_(),wE(`ngModelChange`,function(c){return _N(n.hourStep,c)||(n.hourStep=c),c}),bd()(),$s(6,`df-form-field`,2)(7,`df-label`),wN(8,`Minute Step`),bd(),$s(9,`input`,3),p_(),wE(`ngModelChange`,function(c){return _N(n.minuteStep,c)||(n.minuteStep=c),c}),bd()(),$s(10,`df-form-field`,2)(11,`df-label`),wN(12,`Second Step`),bd(),$s(13,`input`,3),p_(),wE(`ngModelChange`,function(c){return _N(n.secondStep,c)||(n.secondStep=c),c}),bd()()(),Nv(14,`df-separator`,4),$s(15,`pre`),wN(16),zN(17,`json`),bd()),e&2&&(TE(`ngModel`,n.time),Sv(`seconds`,!0)(`hourStep`,n.hourStep)(`minuteStep`,n.minuteStep)(`secondStep`,n.secondStep),h_(),ib(5),TE(`ngModel`,n.hourStep),h_(),ib(4),TE(`ngModel`,n.minuteStep),h_(),ib(4),TE(`ngModel`,n.secondStep),h_(),ib(3),Od(`Selected time: `,YN(17,9,n.time)))},dependencies:[B,sr,et,mn,Jn,fn,p,g,M$1,W,ln],encapsulation:2})}};function Gt(t,o){t&1&&Nv(0,`df-demo-timepicker-deprecated-steps`)}function Ft(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function Bt(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var Ne=class t{constructor(){this.title=k$(`Custom steps`);this.layout=k$(`default`);this.files=[{name:`timepicker-steps.html`,code:`<ngb-timepicker
  [(ngModel)]="time"
  [seconds]="true"
  [hourStep]="hourStep"
  [minuteStep]="minuteStep"
  [secondStep]="secondStep"
/>

<div class="row">
  <df-form-field class="col-sm-3" size="sm">
    <df-label>Hour Step</df-label>
    <input dfInput type="number" [(ngModel)]="hourStep" />
  </df-form-field>
  <df-form-field class="col-sm-3" size="sm">
    <df-label>Minute Step</df-label>
    <input dfInput type="number" [(ngModel)]="minuteStep" />
  </df-form-field>
  <df-form-field class="col-sm-3" size="sm">
    <df-label>Second Step</df-label>
    <input dfInput type="number" [(ngModel)]="secondStep" />
  </df-form-field>
</div>
<df-separator class="my-6" />
<pre>Selected time: {{ time | json }}</pre>
`},{name:`timepicker-steps.ts`,code:`import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTimepicker, NgbTimeStruct } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { JsonPipe } from '@angular/common';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-timepicker-deprecated-steps',
  templateUrl: './timepicker-steps.html',
  imports: [NgbTimepicker, FormsModule, JsonPipe, DfSeparator, DfFormField, DfLabel, DfInput]
})
export class DfdTimepickerDeprecatedSteps {
  time: NgbTimeStruct = { hour: 13, minute: 30, second: 0 };
  hourStep = 1;
  minuteStep = 15;
  secondStep = 30;
}
`}];this.mainImport={name:`DfdTimepickerDeprecatedSteps`,path:`timepicker-steps`,tag:`df-demo-timepicker-deprecated-steps`};this.componentName=`Timepicker`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-steps-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,Gt,1,0,`ng-template`,null,0,JN),lS(2,Ft,2,4,`df-portal-common-demo-compact`,1)(3,Bt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[De,j,L,en$1],encapsulation:2})}};var ke=class t{constructor(){this.time={hour:13,minute:30};this.spinners=!0}toggleSpinners(){this.spinners=!this.spinners}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-spinners`]],decls:4,vars:4,consts:[[3,`ngModelChange`,`ngModel`,`spinners`],[1,`my-6`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,1,`m-t-1`,3,`click`,`variant`]],template:function(e,n){e&1&&($s(0,`ngb-timepicker`,0),p_(),wE(`ngModelChange`,function(c){return _N(n.time,c)||(n.time=c),c}),bd(),Nv(1,`df-separator`,1),$s(2,`button`,2),Zv(`click`,function(){return n.toggleSpinners()}),wN(3),bd()),e&2&&(TE(`ngModel`,n.time),Sv(`spinners`,n.spinners),h_(),ib(2),Sv(`variant`,n.spinners?`primary`:`danger`),ib(),Od(` Spinners - `,n.spinners?`ON`:`OFF`,`
`))},dependencies:[B,sr,Jn,fn,M,p],encapsulation:2})}};function Lt(t,o){t&1&&Nv(0,`df-demo-timepicker-deprecated-spinners`)}function zt(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function Ut(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var Me=class t{constructor(){this.title=k$(`Toggle spinners`);this.layout=k$(`default`);this.files=[{name:`timepicker-spinners.html`,code:`<ngb-timepicker [(ngModel)]="time" [spinners]="spinners" />

<df-separator class="my-6" />

<button
  dfButton
  appearance="outline"
  size="sm"
  [variant]="spinners ? 'primary' : 'danger'"
  class="m-t-1"
  (click)="toggleSpinners()"
>
  Spinners - {{ spinners ? 'ON' : 'OFF' }}
</button>
`},{name:`timepicker-spinners.ts`,code:`import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-timepicker-deprecated-spinners',
  templateUrl: './timepicker-spinners.html',
  imports: [NgbTimepicker, FormsModule, DfButton, DfSeparator]
})
export class DfdTimepickerDeprecatedSpinners {
  time = { hour: 13, minute: 30 };
  spinners = true;

  toggleSpinners() {
    this.spinners = !this.spinners;
  }
}
`}];this.mainImport={name:`DfdTimepickerDeprecatedSpinners`,path:`timepicker-spinners`,tag:`df-demo-timepicker-deprecated-spinners`};this.componentName=`Timepicker`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-spinners-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,Lt,1,0,`ng-template`,null,0,JN),lS(2,zt,2,4,`df-portal-common-demo-compact`,1)(3,Ut,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[ke,j,L,en$1],encapsulation:2})}};var Ht=(t,o)=>e=>`timepicker-invalid-`+e.kind;function Vt(t,o){t&1&&($s(0,`div`,1),wN(1,`Select some time during lunchtime`),bd())}function Wt(t,o){t&1&&($s(0,`div`,2),wN(1,`Oh no, it's way too late`),bd())}function Kt(t,o){t&1&&($s(0,`div`,3),wN(1,`It's a bit too early`),bd())}var Oe=class t{constructor(){this.ctrl=new X(null,[(o=>{let e=o.value;return e?e.hour<12?{tooEarly:!0}:e.hour>13?{tooLate:!0}:null:null}),Ce$1.required]);this.model=it(this.ctrl);this.form=oe(this.model);this.form().markAsTouched()}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-validation`]],decls:10,vars:9,consts:[[`role`,`group`,3,`formControl`],[`role`,`status`,`id`,`timepicker-invalid-required`,1,`invalid-feedback`],[`role`,`status`,`id`,`timepicker-invalid-tooLate`,1,`invalid-feedback`],[`role`,`status`,`id`,`timepicker-invalid-tooEarly`,1,`invalid-feedback`],[1,`my-6`]],template:function(e,n){e&1&&($s(0,`p`),wN(1,`Illustrates custom validation, you have to select time between 12:00 and 13:59`),bd(),$s(2,`ngb-timepicker`,0),p_(),bd(),lS(3,Vt,2,0,`div`,1),lS(4,Wt,2,0,`div`,2),lS(5,Kt,2,0,`div`,3),Nv(6,`df-separator`,4),$s(7,`pre`),wN(8),zN(9,`json`),bd()),e&2&&(ib(2),Sv(`formControl`,n.ctrl),Mv(`aria-describedby`,n.form().errors().map(AN(6,Ht,n)).join(` `)||null),h_(),ib(),dS(n.ctrl.hasError(`required`)?3:-1),ib(),dS(n.ctrl.hasError(`tooLate`)?4:-1),ib(),dS(n.ctrl.hasError(`tooEarly`)?5:-1),ib(3),Od(`Selected time: `,YN(9,7,n.form().value())))},dependencies:[B,ar,Jn,Vn,p,ln],encapsulation:2})}};function Yt(t,o){t&1&&Nv(0,`df-demo-timepicker-deprecated-validation`)}function jt(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function Jt(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var Ee=class t{constructor(){this.title=k$(`Validation`);this.layout=k$(`default`);this.files=[{name:`timepicker-validation.html`,code:`<p>Illustrates custom validation, you have to select time between 12:00 and 13:59</p>

<ngb-timepicker
  [formControl]="ctrl"
  role="group"
  [attr.aria-describedby]="
    form()
      .errors()
      .map((error) => 'timepicker-invalid-' + error.kind)
      .join(' ') || null
  "
/>
@if (ctrl.hasError('required')) {
  <div role="status" id="timepicker-invalid-required" class="invalid-feedback">Select some time during lunchtime</div>
}
@if (ctrl.hasError('tooLate')) {
  <div role="status" id="timepicker-invalid-tooLate" class="invalid-feedback">Oh no, it's way too late</div>
}
@if (ctrl.hasError('tooEarly')) {
  <div role="status" id="timepicker-invalid-tooEarly" class="invalid-feedback">It's a bit too early</div>
}

<df-separator class="my-6" />
<pre>Selected time: {{ form().value() | json }}</pre>
`},{name:`timepicker-validation.ts`,code:`import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { JsonPipe } from '@angular/common';
import { FieldTree } from '@angular/forms/signals';
import { compatForm } from '@angular/forms/signals/compat';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-timepicker-deprecated-validation',
  templateUrl: './timepicker-validation.html',
  imports: [NgbTimepicker, ReactiveFormsModule, JsonPipe, DfSeparator]
})
export class DfdTimepickerDeprecatedValidation {
  readonly ctrl = new FormControl<null | { hour: number; minute: number }>(null, [
    ((control: FormControl) => {
      const value = control.value;

      if (!value) {
        return null;
      }

      if (value.hour < 12) {
        return { tooEarly: true };
      }
      if (value.hour > 13) {
        return { tooLate: true };
      }

      return null;
    }) as ValidatorFn,
    Validators.required
  ]);
  private readonly model = signal(this.ctrl);
  readonly form: FieldTree<FormControl<null | { hour: number; minute: number }>> = compatForm(this.model);

  constructor() {
    this.form().markAsTouched();
  }
}
`}];this.mainImport={name:`DfdTimepickerDeprecatedValidation`,path:`timepicker-validation`,tag:`df-demo-timepicker-deprecated-validation`};this.componentName=`Timepicker`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-validation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,Yt,1,0,`ng-template`,null,0,JN),lS(2,jt,2,4,`df-portal-common-demo-compact`,1)(3,Jt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[Oe,j,L,en$1],encapsulation:2})}};var Ge=class t extends ue{fromModel(o){if(!o)return null;let e=o.split(`:`);return{hour:parseInt(e[0],10),minute:parseInt(e[1],10),second:parseInt(e[2],10)}}toModel(o){return o?`${this.pad(o.hour)}:${this.pad(o.minute)}:${this.pad(o.second)}`:null}pad(o){return o<10?`0${o}`:`${o}`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵprov=ko({token:t,factory:t.ɵfac,autoProvided:!1})}};var ve=class t{constructor(){this.time=`13:30:00`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-adapter`]],features:[LN([{provide:ue,useClass:Ge}])],decls:9,vars:2,consts:[[3,`ngModelChange`,`ngModel`],[1,`my-6`]],template:function(e,n){e&1&&($s(0,`p`),wN(1,` This timepicker uses a custom Time adapter that lets you use your own model implementation. In this example we are converting from and to an ISO string (with the format `),$s(2,`code`),wN(3,`HH:mm:ss`),bd(),wN(4,`)
`),bd(),$s(5,`ngb-timepicker`,0),p_(),wE(`ngModelChange`,function(c){return _N(n.time,c)||(n.time=c),c}),bd(),Nv(6,`df-separator`,1),$s(7,`pre`),wN(8),bd()),e&2&&(ib(5),TE(`ngModel`,n.time),h_(),ib(3),Od(`Selected time: `,n.time))},dependencies:[B,sr,Jn,fn,p],encapsulation:2})}};function $t(t,o){t&1&&Nv(0,`df-demo-timepicker-deprecated-adapter`)}function qt(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function Xt(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var Ie=class t{constructor(){this.title=k$(`Custom time model`);this.layout=k$(`default`);this.files=[{name:`timepicker-adapter.html`,code:`<p>
  This timepicker uses a custom Time adapter that lets you use your own model implementation. In this example we are
  converting from and to an ISO string (with the format <code>HH:mm:ss</code>)
</p>

<ngb-timepicker [(ngModel)]="time" />
<df-separator class="my-6" />
<pre>Selected time: {{ time }}</pre>
`},{name:`timepicker-adapter.ts`,code:`import { Component, Service } from '@angular/core';
import { NgbTimeStruct, NgbTimeAdapter, NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { FormsModule } from '@angular/forms';
import { DfSeparator } from '@design-factory/angular/separator';

/**
 * Example of a String Time adapter
 */
@Service({ autoProvided: false })
export class NgbTimeStringAdapter extends NgbTimeAdapter<string> {
  fromModel(value: string): NgbTimeStruct | null {
    if (!value) {
      return null;
    }
    const split = value.split(':');
    return {
      hour: parseInt(split[0], 10),
      minute: parseInt(split[1], 10),
      second: parseInt(split[2], 10)
    };
  }

  toModel(time: NgbTimeStruct): string | null {
    if (!time) {
      return null;
    }
    return \`\${this.pad(time.hour)}:\${this.pad(time.minute)}:\${this.pad(time.second)}\`;
  }

  private pad(i: number): string {
    return i < 10 ? \`0\${i}\` : \`\${i}\`;
  }
}

@Component({
  selector: 'df-demo-timepicker-deprecated-adapter',
  templateUrl: './timepicker-adapter.html',
  // NOTE: For this example we are only providing current component, but probably
  // NOTE: you will want to provide your main App Module
  providers: [{ provide: NgbTimeAdapter, useClass: NgbTimeStringAdapter }],
  imports: [NgbTimepicker, FormsModule, DfSeparator]
})
export class DfdTimepickerDeprecatedAdapter {
  time = '13:30:00';
}
`}];this.mainImport={name:`DfdTimepickerDeprecatedAdapter`,path:`timepicker-adapter`,tag:`df-demo-timepicker-deprecated-adapter`};this.componentName=`Timepicker`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-adapter-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,$t,1,0,`ng-template`,null,0,JN),lS(2,qt,2,4,`df-portal-common-demo-compact`,1)(3,Xt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[ve,j,L,en$1],encapsulation:2})}};var Re=class t{constructor(){this.time={hour:13,minute:30,second:0};let o=I(ge);o.seconds=!0,o.spinners=!1}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-config`]],features:[LN([ge])],decls:3,vars:1,consts:[[3,`ngModelChange`,`ngModel`]],template:function(e,n){e&1&&($s(0,`p`),wN(1,`This timepicker uses customized default values.`),bd(),$s(2,`ngb-timepicker`,0),p_(),wE(`ngModelChange`,function(c){return _N(n.time,c)||(n.time=c),c}),bd()),e&2&&(ib(2),TE(`ngModel`,n.time),h_())},dependencies:[B,sr,Jn,fn],encapsulation:2})}};function Qt(t,o){t&1&&Nv(0,`df-demo-timepicker-deprecated-config`)}function Zt(t,o){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function en(t,o){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var xe=class t{constructor(){this.title=k$(`Global configuration`);this.layout=k$(`default`);this.files=[{name:`timepicker-config.html`,code:`<p>This timepicker uses customized default values.</p>

<ngb-timepicker [(ngModel)]="time" />
`},{name:`timepicker-config.ts`,code:`import { Component, inject } from '@angular/core';
import { NgbTimepicker, NgbTimepickerConfig, NgbTimeStruct } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'df-demo-timepicker-deprecated-config',
  templateUrl: './timepicker-config.html',
  providers: [NgbTimepickerConfig],
  imports: [NgbTimepicker, FormsModule]
})
export class DfdTimepickerDeprecatedConfig {
  time: NgbTimeStruct = { hour: 13, minute: 30, second: 0 };

  constructor() {
    const config = inject(NgbTimepickerConfig);
    // customize default values of ratings used by this component tree
    config.seconds = true;
    config.spinners = false;
  }
}
`}];this.mainImport={name:`DfdTimepickerDeprecatedConfig`,path:`timepicker-config`,tag:`df-demo-timepicker-deprecated-config`};this.componentName=`Timepicker`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-timepicker-deprecated-config-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,Qt,1,0,`ng-template`,null,0,JN),lS(2,Zt,2,4,`df-portal-common-demo-compact`,1)(3,en,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[Re,j,L,en$1],encapsulation:2})}};var Fe=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-timepicker-deprecated-examples`]],decls:106,vars:0,consts:[[`routerLink`,`/components/select`],[`routerLink`,`/components/input`],[`routerLink`,`/components/icon`],[`routerLink`,`/components/dropdown`],[`routerLink`,`/components/stepper-deprecated`]],template:function(e,n){e&1&&(Nv(0,`df-demo-timepicker-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Consider using a timepicker to offer `),$s(8,`strong`),wN(9,`medium-to-long lists`),bd(),wN(10,` of items`),bd(),wN(11,`
`),$s(12,`li`),wN(13,`If the user has to set a time that is time zone-sensitive, `),$s(14,`strong`),wN(15,`offer a `),$s(16,`a`,0),wN(17,`select`),bd(),wN(18,` control`),bd(),wN(19,` next to the timepicker control (to choose the appropriate time zone)`),bd(),wN(20,`
`),$s(21,`li`),wN(22,`Use predictable and `),$s(23,`strong`),wN(24,`logically ordered values`),bd()(),wN(25,`
`),$s(26,`li`),wN(27,`Use `),$s(28,`strong`),wN(29,`placeholders`),bd(),wN(30,` to indicate the `),$s(31,`a`,1),wN(32,`input`),bd(),wN(33,` format`),bd(),wN(34,`
`),$s(35,`li`),wN(36,`Provide `),$s(37,`strong`),wN(38,`format suggestions`),bd(),wN(39,` when the user activates the field`),bd(),wN(40,`
`),$s(41,`li`)(42,`strong`),wN(43,`On mobile`),bd(),wN(44,` devices, timepickers should allow manual time entry through text input, rather than exclusive use of the dial picker. The text `),$s(45,`a`,1),wN(46,`input`),bd(),wN(47,` picker should be an available option, that's accessed from the dial picker when a user selects the keyboard `),$s(48,`a`,2),wN(49,`icon`),bd(),wN(50,`. This interaction allows multiple input methods, and makes the timepicker accessible to assistive technology users`),bd(),wN(51,`
`),bd(),wN(52,`
`),bd(),wN(53,`
`),$s(54,`df-md-donts`)(55,`ul`),wN(56,`
`),$s(57,`li`),wN(58,`Don't use `),$s(59,`strong`),wN(60,`3 `),$s(61,`a`,1),wN(62,`input`),bd(),wN(63,` fields or 3 `),$s(64,`a`,3),wN(65,`dropdowns`),bd()(),wN(66,` to enter a date`),bd(),wN(67,`
`),$s(68,`li`),wN(69,`Don't use `),$s(70,`strong`),wN(71,`only `),$s(72,`a`,4),wN(73,`steppers`),bd()(),wN(74,` to enter time (provide an `),$s(75,`a`,1),wN(76,`input`),bd(),wN(77,`)`),bd(),wN(78,`
`),$s(79,`li`),wN(80,`Don't let the user select time in `),$s(81,`strong`),wN(82,`seconds`),bd(),wN(83,`, unless this information is really necessary`),bd(),wN(84,`
`),$s(85,`li`),wN(86,`Avoid `),$s(87,`strong`),wN(88,`switching screens`),bd(),wN(89,` to show a timepicker`),bd(),wN(90,`
`),$s(91,`li`),wN(92,`Don't `),$s(93,`strong`),wN(94,`mix timepicker`),bd(),wN(95,` in the product`),bd(),wN(96,`
`),bd(),wN(97,`
`),bd(),wN(98,`
`),bd(),Nv(99,`df-demo-timepicker-deprecated-seconds-wrapped`)(100,`df-demo-timepicker-deprecated-meridian-wrapped`)(101,`df-demo-timepicker-deprecated-steps-wrapped`)(102,`df-demo-timepicker-deprecated-spinners-wrapped`)(103,`df-demo-timepicker-deprecated-validation-wrapped`)(104,`df-demo-timepicker-deprecated-adapter-wrapped`)(105,`df-demo-timepicker-deprecated-config-wrapped`))},dependencies:[Te,c,_,Lt$1,h,be,he,Ne,Me,Ee,Ie,xe],encapsulation:2})}};export{Fe as default};