import{t as p}from"./chunk-DNV2eDaE.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,fs as ib}from"./main-WZZTA22C.js";var a=class i{constructor(){this.f1=`import { NgModule } from '@angular/core';
import { DfProgressbarModule } from '@design-factory/design-factory/progressbar';
import { DfProgressIndicatorContainerComponent } from './progressindicator-container.component';
import { DfDefaultSpinnerComponent } from './default/default-spinner.component';
import { DfProgressIndicatorBackdropComponent } from './progressindicator-backdrop.component';
import { DfProgressIndicatorDirective } from './progressindicator.directive';

export { DfProgressIndicatorContainerComponent } from './progressindicator-container.component';
export { DfDefaultSpinnerComponent } from './default/default-spinner.component';
export { DfProgressIndicatorBackdropComponent } from './progressindicator-backdrop.component';
export { DfProgressIndicatorDirective } from './progressindicator.directive';

/**
 * @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from \`@design-factory/angular/progressindicator\` instead.
 */
@NgModule({
  imports: [
    DfDefaultSpinnerComponent,
    DfProgressbarModule,
    DfProgressIndicatorBackdropComponent,
    DfProgressIndicatorContainerComponent,
    DfProgressIndicatorDirective
  ],
  exports: [
    DfProgressbarModule,
    DfProgressIndicatorContainerComponent,
    DfProgressIndicatorDirective,
    DfProgressIndicatorBackdropComponent,
    DfDefaultSpinnerComponent
  ]
})
export class DfProgressIndicatorModule {}
`;this.f2=`ts`}static{this.ɵfac=function(n){return new(n||i)}}static{this.ɵcmp=sM({type:i,selectors:[[`md-route-components-progressindicator-deprecated-module`]],decls:11,vars:2,consts:[[1,`mb-5`],[3,`code`,`language`],[`href`,`https://ng-bootstrap.github.io/#/components/progressbar/examples`,`target`,`_blank`],[`alt`,`ng-bootstrap icon`,`src`,`./assets/img/ng-bootstrap_icon.webp`,`width`,`15`]],template:function(n,s){n&1&&($s(0,`div`,0),wN(1,`Module or component name to import: `),$s(2,`strong`),wN(3,`DfProgressIndicatorModule`),bd()(),$s(4,`div`,0),wN(5,`Content of the module:`),bd(),Nv(6,`df-portal-common-code`,1),$s(7,`div`,0)(8,`a`,2),Nv(9,`img`,3),wN(10,` External dependency`),bd()()),n&2&&(ib(6),Sv(`code`,s.f1)(`language`,s.f2))},dependencies:[p],encapsulation:2})}};export{a as default};