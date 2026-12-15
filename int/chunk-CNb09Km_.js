import{t as p}from"./chunk-C7fLrJap.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,fs as ib}from"./main-QVZUXMDL.js";var r=class a{constructor(){this.f1=`import { NgModule } from '@angular/core';
import { NgbPopoverModule, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';
import { DfPopoverConfig } from './config/popover.config';

/**
 * @deprecated The DfPopoverModule module was deprecated in 22.1, use the {@link https://design-factory.amadeus.net/components/popover|new popover} from \`@design-factory/angular/popover\` instead.
 */
@NgModule({
  exports: [NgbPopoverModule],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }]
})
export class DfPopoverModule {}
`;this.f2=`ts`}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-popover-deprecated-module`]],decls:11,vars:2,consts:[[1,`mb-5`],[3,`code`,`language`],[`href`,`https://ng-bootstrap.github.io/#/components/popover/examples`,`target`,`_blank`],[`alt`,`ng-bootstrap icon`,`src`,`./assets/img/ng-bootstrap_icon.webp`,`width`,`15`]],template:function(t,i){t&1&&($s(0,`div`,0),wN(1,`Module or component name to import: `),$s(2,`strong`),wN(3,`DfPopoverModule`),bd()(),$s(4,`div`,0),wN(5,`Content of the module:`),bd(),Nv(6,`df-portal-common-code`,1),$s(7,`div`,0)(8,`a`,2),Nv(9,`img`,3),wN(10,` External dependency`),bd()()),t&2&&(ib(6),Sv(`code`,i.f1)(`language`,i.f2))},dependencies:[p],encapsulation:2})}};export{r as default};