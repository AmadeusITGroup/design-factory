import{t as p}from"./chunk-Bd-5nQ5p.js";import{Pa as Nv,Ui as $s,Us as sM,Wo as bd,ms as ib,tc as wN,to as Sv}from"./main-3VXLESVR.js";var r=class a{constructor(){this.f1=`// app.config.ts
import { provideAgGrid } from '@design-factory/design-factory';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... other providers
    provideAgGrid()
  ]
};`;this.f2=`typescript`}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-table-deprecated-module`]],decls:26,vars:2,consts:[[1,`mb-5`],[`href`,`https://www.ag-grid.com/`,`target`,`_blank`],[`alt`,`aggrid icon`,`src`,`./assets/img/ag-grid_icon.webp`,`width`,`15`],[1,`mt-8`,`mb-6`],[3,`code`,`language`]],template:function(i,d){i&1&&($s(0,`div`,0),wN(1,`Module or component name to import: `),$s(2,`strong`),wN(3,`AgGridAngular`),bd(),wN(4,` from `),$s(5,`code`),wN(6,`ag-grid-angular`),bd()(),$s(7,`div`,0)(8,`a`,1),Nv(9,`img`,2),wN(10,` External dependency`),bd()(),$s(11,`h3`,3),wN(12,`Mandatory provider setup`),bd(),$s(13,`div`,0),wN(14,`You `),$s(15,`strong`),wN(16,`must`),bd(),wN(17,` register `),$s(18,`code`),wN(19,`provideAgGrid()`),bd(),wN(20,` in your application config. Without it, AG Grid will not load the required community modules or the legacy theme.`),bd(),Nv(21,`df-portal-common-code`,4),$s(22,`div`,0)(23,`code`),wN(24,`provideAgGrid()`),bd(),wN(25,` registers AG Grid community modules and applies the Design Factory legacy theme.`),bd()),i&2&&(ib(21),Sv(`code`,d.f1)(`language`,d.f2))},dependencies:[p],encapsulation:2})}};export{r as default};