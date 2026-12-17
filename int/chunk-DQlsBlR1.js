import{t as p}from"./chunk-C2q-KmFo.js";import{Pa as Nv,Ui as $s,Us as sM,Wo as bd,ms as ib,tc as wN,to as Sv}from"./main-WDKYYAA2.js";var a=class i{constructor(){this.f1=`import { NgModule } from '@angular/core';
import { NgbDatepickerModule, NgbDatepickerKeyboardService } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap/dropdown';
import { DfAdvancedInputModule } from '@design-factory/design-factory/advanced-input';
import { DfDatepickerKeyboardService } from './datepicker-keyboard-nav.service';
import { DfDatepickerRangeDirective } from './datepicker-range.directive';

@NgModule({
  imports: [NgbDropdownModule, DfDatepickerRangeDirective],
  exports: [NgbDatepickerModule, DfAdvancedInputModule, DfDatepickerRangeDirective, NgbDropdownModule],
  providers: [{ provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }]
})
export class DfDatePickerModule {}
`;this.f2=`ts`}static{this.ɵfac=function(o){return new(o||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`md-route-components-datepicker-deprecated-module`]],decls:11,vars:2,consts:[[1,`mb-5`],[3,`code`,`language`],[`href`,`https://ng-bootstrap.github.io/#/components/datepicker/overview`,`target`,`_blank`],[`alt`,`ng-bootstrap icon`,`src`,`./assets/img/ng-bootstrap_icon.webp`,`width`,`15`]],template:function(o,p){o&1&&($s(0,`div`,0),wN(1,`Module or component name to import: `),$s(2,`strong`),wN(3,`DfDatePickerModule`),bd()(),$s(4,`div`,0),wN(5,`Content of the module:`),bd(),Nv(6,`df-portal-common-code`,1),$s(7,`div`,0)(8,`a`,2),Nv(9,`img`,3),wN(10,` External dependency`),bd()()),o&2&&(ib(6),Sv(`code`,p.f1)(`language`,p.f2))},dependencies:[p],encapsulation:2})}};export{a as default};