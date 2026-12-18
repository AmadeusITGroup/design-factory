import{t as p}from"./chunk-CzsVy9lp.js";import{Pa as Nv,Ui as $s,Us as sM,Wo as bd,ms as ib,tc as wN,to as Sv,vn as p$1}from"./main-YKGU6HH7.js";var r=class d{constructor(){this.f1=`import { NgModule } from '@angular/core';
import { DfSliderDirectionDirective } from './direction/sliderdirection.directive';
import { SliderComponent } from './lib/slider.component';
import { SliderElementDirective } from './lib/slider-element.directive';
import { SliderHandleDirective } from './lib/slider-handle.directive';
import { SliderLabelDirective } from './lib/slider-label.directive';
import { TooltipWrapperComponent } from './lib/tooltip-wrapper.component';

/**
 * @deprecated DfSliderModule is deprecated.
 * Use {@link https://design-factory.amadeus.net/components/slider the new Slider component} instead.
 */
@NgModule({
  imports: [
    SliderComponent,
    SliderElementDirective,
    SliderHandleDirective,
    SliderLabelDirective,
    TooltipWrapperComponent,
    DfSliderDirectionDirective
  ],
  exports: [DfSliderDirectionDirective, SliderComponent]
})
export class DfSliderModule {}
`;this.f2=`ts`}static{this.ɵfac=function(o){return new(o||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`md-route-components-slider-deprecated-module`]],decls:16,vars:2,consts:[[1,`mb-5`],[`href`,`https://www.agnosui.dev/main/docs/angular/components/slider/examples`,`target`,`_blank`],[`alt`,`agnosui icon`,`src`,`./assets/img/agnos-ui_icon.webp`,`width`,`15`],[1,`my-6`],[3,`code`,`language`]],template:function(o,l){o&1&&($s(0,`div`,0),wN(1,`Module or component name to import: `),$s(2,`strong`),wN(3,`SliderComponent`),bd()(),$s(4,`div`,0)(5,`a`,1),Nv(6,`img`,2),wN(7,` External dependency`),bd()(),Nv(8,`df-separator`,3),$s(9,`div`,0),wN(10,`Module or component name to import: `),$s(11,`strong`),wN(12,`DfSliderModule`),bd()(),$s(13,`div`,0),wN(14,`Content of the module:`),bd(),Nv(15,`df-portal-common-code`,4)),o&2&&(ib(15),Sv(`code`,l.f1)(`language`,l.f2))},dependencies:[p$1,p],encapsulation:2})}};export{r as default};