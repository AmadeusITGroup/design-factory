import{n as j,t as L}from"./chunk-CJlljEtL.js";import"./chunk-C5MLUZS2.js";import"./chunk-CXkIf4Zi.js";import{$a as Sv,$s as wN,Ba as Pv,Ca as Lo,Co as Yf,Fi as qi,Go as ce,Ho as bd,Ia as Ov,Ma as Nv,No as Zv,Oi as en,Oo as ZS,Ri as $$,Ro as aE,Sa as LN,Ss as le,Uo as cE,Vi as $s,Vs as sM,Yo as dS,_s as k$,bo as YS,ca as I,cs as hT,di as Lt,ea as Fe,fc as r,fs as ib,go as Xv,ma as JS,oa as Ht,pa as JN,po as WS,qo as dM,ti as U$1,ts as fv,vs as ko,xs as lS}from"./main-DZ5NSPC2.js";import{h as bs}from"./chunk-C14FkI3O.js";function $(t,l){return!t||l==null?null:bs(l)?t.querySelector(`#${CSS.escape(l)}`):l}function ye(t,l){let e=[...l].map(({id:n})=>`#${CSS.escape(n)}`).join(`,`);return Array.from(t.querySelectorAll(e))}var ge=(t,l,e)=>{let{rootElement:n,fragments:o,scrollSpy:u,options:f,entries:S}=t,d=ye(n,o);if(!e.initialized){e.initialized=!0,e.gapFragment=null,e.visibleFragments=/* @__PURE__ */ new Set;let c=$(n,f?.initialFragment);if(c){u.scrollTo(c);return}}for(let c of S){let{isIntersecting:q,target:h}=c;if(q)e.gapFragment&&(e.visibleFragments.delete(e.gapFragment),e.gapFragment=null),e.visibleFragments.add(h);else if(e.visibleFragments.delete(h),e.visibleFragments.size===0&&u.active!==``)if(c.boundingClientRect.top<c.rootBounds.top)e.gapFragment=h,e.visibleFragments.add(e.gapFragment);else if(h===d[0]){e.gapFragment=null,e.visibleFragments.clear(),l(``);return}else e.gapFragment=d[d.indexOf(h)-1]||null,e.gapFragment&&e.visibleFragments.add(e.gapFragment)}for(let c of d)if(e.visibleFragments.has(c)){l(c.id);break}};var fe=(()=>{class t{constructor(){this.scrollBehavior=`smooth`,this.processChanges=ge}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=ko({token:t,factory:t.ɵfac})}}return t})();var be=3;var V=(()=>{class t{constructor(){this._observer=null,this._containerElement=null,this._fragments=/* @__PURE__ */ new Set,this._preRegisteredFragments=/* @__PURE__ */ new Set,this._active$=new ce,this._distinctActive$=this._active$.pipe(Yf()),this._active=``,this._config=I(fe),this._document=I(Ht),this._platformId=I(hT),this._scrollBehavior=this._config.scrollBehavior,this._diChangeDetectorRef=I($$,{optional:!0}),this._changeDetectorRef=this._diChangeDetectorRef,this._zone=I(Fe),this._distinctActive$.pipe(U$1()).subscribe(e=>{this._active=e,this._changeDetectorRef?.markForCheck()})}get active(){return this._active}get active$(){return this._distinctActive$}start(e){if(qi(this._platformId)){this._cleanup();let{root:n,rootMargin:o,scrollBehavior:u,threshold:f,fragments:S,changeDetectorRef:d,processChanges:c}=r({},e);this._containerElement=n??this._document.documentElement,this._changeDetectorRef=d??this._diChangeDetectorRef,this._scrollBehavior=u??this._config.scrollBehavior;let q=c??this._config.processChanges,h={};this._observer=new IntersectionObserver(x=>q({entries:x,rootElement:this._containerElement,fragments:this._fragments,scrollSpy:this,options:r({},e)},de=>this._active$.next(de),h),r(r({root:n??this._document},o&&{rootMargin:o}),f&&{threshold:f}));for(let x of[...this._preRegisteredFragments,...S??[]])this.observe(x);this._preRegisteredFragments.clear()}}stop(){this._cleanup(),this._active$.next(``)}scrollTo(e,n){let{behavior:o}=r({behavior:this._scrollBehavior},n);if(this._containerElement){let u=$(this._containerElement,e);if(u){let f=u.offsetTop-this._containerElement.offsetTop;this._containerElement.scrollTo({top:f,behavior:o});let S=this._containerElement.scrollTop,d=0,c=this._containerElement;this._zone.runOutsideAngular(()=>{let q=()=>{let h=S===c.scrollTop;h?d++:d=0,!h||h&&d<be?(S=c.scrollTop,requestAnimationFrame(q)):this._zone.run(()=>this._active$.next(u.id))};requestAnimationFrame(q)})}}}observe(e){if(!this._observer){this._preRegisteredFragments.add(e);return}let n=$(this._containerElement,e);n&&!this._fragments.has(n)&&(this._fragments.add(n),this._observer.observe(n))}unobserve(e){if(!this._observer){this._preRegisteredFragments.delete(e);return}let n=$(this._containerElement,e);if(n){this._fragments.delete(n),this._observer.disconnect();for(let o of this._fragments)this._observer.observe(o)}}ngOnDestroy(){this._cleanup()}_cleanup(){this._fragments.clear(),this._observer?.disconnect(),this._changeDetectorRef=this._diChangeDetectorRef,this._scrollBehavior=this._config.scrollBehavior,this._observer=null,this._containerElement=null}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=ko({token:t,factory:t.ɵfac})}}return t})();var D=(()=>{class t{constructor(){this._changeDetector=I($$),this._scrollSpyMenu=I(F,{optional:!0}),this._scrollSpyAPI=this._scrollSpyMenu??I(V),this._destroyRef=I(le),this._isActive=!1}set data(e){Array.isArray(e)?(this._scrollSpyAPI=e[0],this.fragment=e[1],this.parent??=e[2]):e instanceof C?this._scrollSpyAPI=e:bs(e)&&(this.fragment=e)}ngOnInit(){this._scrollSpyMenu||this._scrollSpyAPI.active$.pipe(U$1(this._destroyRef)).subscribe(e=>{e===this.fragment?this._activate():this._deactivate(),this._changeDetector.markForCheck()})}_activate(){this._isActive=!0,this._scrollSpyMenu&&this._scrollSpyMenu.getItem(this.parent??``)?._activate()}_deactivate(){this._isActive=!1,this._scrollSpyMenu&&this._scrollSpyMenu.getItem(this.parent??``)?._deactivate()}isActive(){return this._isActive}scrollTo(e){this._scrollSpyAPI.scrollTo(this.fragment,e)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵdir=dM({type:t,selectors:[[``,`ngbScrollSpyItem`,``]],hostVars:2,hostBindings:function(n,o){n&1&&Zv(`click`,function(){return o.scrollTo()}),n&2&&cE(`active`,o.isActive())},inputs:{data:[0,`ngbScrollSpyItem`,`data`],fragment:`fragment`,parent:`parent`},exportAs:[`ngbScrollSpyItem`]})}}return t})();var F=(()=>{class t{constructor(){this._scrollSpyRef=I(V),this._destroyRef=I(le),this._map=/* @__PURE__ */ new Map,this._lastActiveItem=null}set scrollSpy(e){this._scrollSpyRef=e}get active(){return this._scrollSpyRef.active}get active$(){return this._scrollSpyRef.active$}scrollTo(e,n){this._scrollSpyRef.scrollTo(e,n)}getItem(e){return this._map.get(e)}ngAfterViewInit(){this._items.changes.pipe(U$1(this._destroyRef)).subscribe(()=>this._rebuildMap()),this._rebuildMap(),this._scrollSpyRef.active$.pipe(U$1(this._destroyRef)).subscribe(e=>{this._lastActiveItem?._deactivate();let n=this._map.get(e);n&&(n._activate(),this._lastActiveItem=n)})}_rebuildMap(){this._map.clear();for(let e of this._items)this._map.set(e.fragment,e)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵdir=dM({type:t,selectors:[[``,`ngbScrollSpyMenu`,``]],contentQueries:function(n,o,u){if(n&1&&Xv(u,D,5),n&2){let f;YS(f=ZS())&&(o._items=f)}},inputs:{scrollSpy:[0,`ngbScrollSpyMenu`,`scrollSpy`]}})}}return t})();var C=(()=>{class t{constructor(){this._initialFragment=null,this._service=I(V),this._nativeElement=I(Lo).nativeElement,this.activeChange=this._service.active$}set active(e){this._initialFragment=e,this.scrollTo(e)}get active(){return this._service.active}get active$(){return this._service.active$}ngAfterViewInit(){this._service.start(r({processChanges:this.processChanges,root:this._nativeElement,rootMargin:this.rootMargin,threshold:this.threshold},this._initialFragment&&{initialFragment:this._initialFragment}))}_registerFragment(e){this._service.observe(e.id)}_unregisterFragment(e){this._service.unobserve(e.id)}scrollTo(e,n){this._service.scrollTo(e,r(r({},this.scrollBehavior&&{behavior:this.scrollBehavior}),n))}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵdir=dM({type:t,selectors:[[``,`ngbScrollSpy`,``]],hostAttrs:[`tabindex`,`0`],hostVars:2,hostBindings:function(n,o){n&2&&aE(`overflow-y`,`auto`)},inputs:{processChanges:`processChanges`,rootMargin:`rootMargin`,scrollBehavior:`scrollBehavior`,threshold:`threshold`,active:`active`},outputs:{activeChange:`activeChange`},exportAs:[`ngbScrollSpy`],features:[LN([V])]})}}return t})();var H=(()=>{class t{constructor(){this._destroyRef=I(le),this._scrollSpy=I(C)}ngAfterViewInit(){this._scrollSpy._registerFragment(this),this._destroyRef.onDestroy(()=>this._scrollSpy._unregisterFragment(this))}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵdir=dM({type:t,selectors:[[``,`ngbScrollSpyFragment`,``]],hostVars:1,hostBindings:function(n,o){n&2&&Pv(`id`,o.id)},inputs:{id:[0,`ngbScrollSpyFragment`,`id`]}})}}return t})();var U=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-scrollspy-deprecated-basic`]],decls:51,vars:1,consts:[[`spy`,`ngbScrollSpy`],[1,`row`],[1,`col-4`],[1,`h-100`,`flex-column`,`align-items-stretch`,`pe-4`,`border-end`,3,`ngbScrollSpyMenu`],[1,`nav`,`nav-pills`,`flex-column`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`nested-1`,1,`nav-link`],[1,`nav`,`nav-pills`,`flex-column`,`ps-5`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`nested-1-1`,1,`nav-link`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`nested-1-2`,1,`nav-link`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`nested-2`,1,`nav-link`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`nested-3`,1,`nav-link`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`nested-3-1`,1,`nav-link`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`nested-3-2`,1,`nav-link`],[1,`col-8`],[`ngbScrollSpy`,``,`rootMargin`,`16px`,1,`p-3`,`rounded-2`,`mb-3`,`myScrollSection`],[`ngbScrollSpyFragment`,`nested-1`],[`ngbScrollSpyFragment`,`nested-1-1`],[`ngbScrollSpyFragment`,`nested-1-2`],[`ngbScrollSpyFragment`,`nested-2`],[`ngbScrollSpyFragment`,`nested-3`],[`ngbScrollSpyFragment`,`nested-3-1`],[`ngbScrollSpyFragment`,`nested-3-2`]],template:function(e,n){if(e&1&&($s(0,`div`,1)(1,`div`,2)(2,`nav`,3)(3,`nav`,4)(4,`a`,5),wN(5,`Item 1`),bd(),$s(6,`nav`,6)(7,`a`,7),wN(8,`Item 1-1`),bd(),$s(9,`a`,8),wN(10,`Item 1-2`),bd()(),$s(11,`a`,9),wN(12,`Item 2`),bd(),$s(13,`a`,10),wN(14,`Item 3`),bd(),$s(15,`nav`,6)(16,`a`,11),wN(17,`Item 3-1`),bd(),$s(18,`a`,12),wN(19,`Item 3-2`),bd()()()()(),$s(20,`div`,13)(21,`div`,14,0)(23,`h4`,15),wN(24,`Item 1`),bd(),$s(25,`p`),wN(26,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd(),$s(27,`h5`,16),wN(28,`Item 1-1`),bd(),$s(29,`p`),wN(30,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd(),$s(31,`h5`,17),wN(32,`Item 1-2`),bd(),$s(33,`p`),wN(34,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd(),$s(35,`h4`,18),wN(36,`Item 2`),bd(),$s(37,`p`),wN(38,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd(),$s(39,`h4`,19),wN(40,`Item 3`),bd(),$s(41,`p`),wN(42,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd(),$s(43,`h5`,20),wN(44,`Item 3-1`),bd(),$s(45,`p`),wN(46,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd(),$s(47,`h5`,21),wN(48,`Item 3-2`),bd(),$s(49,`p`),wN(50,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd()()()()),e&2){let o=JS(22);ib(2),Sv(`ngbScrollSpyMenu`,o)}},dependencies:[C,D,H,F,Lt],styles:[`.myScrollSection[_ngcontent-%COMP%]{height:300px;overflow:auto}`]})}};function ve(t,l){t&1&&Nv(0,`df-demo-scrollspy-deprecated-basic`)}function Se(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function qe(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var Q=class t{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`scrollspy-basic.html`,code:`<div class="row">
  <div class="col-4">
    <nav [ngbScrollSpyMenu]="spy" class="h-100 flex-column align-items-stretch pe-4 border-end">
      <nav class="nav nav-pills flex-column">
        <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="nested-1">Item 1</a>
        <nav class="nav nav-pills flex-column ps-5">
          <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="nested-1-1">Item 1-1</a>
          <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="nested-1-2">Item 1-2</a>
        </nav>
        <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="nested-2">Item 2</a>
        <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="nested-3">Item 3</a>
        <nav class="nav nav-pills flex-column ps-5">
          <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="nested-3-1">Item 3-1</a>
          <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="nested-3-2">Item 3-2</a>
        </nav>
      </nav>
    </nav>
  </div>

  <div class="col-8">
    <div ngbScrollSpy #spy="ngbScrollSpy" rootMargin="16px" class="p-3 rounded-2 mb-3 myScrollSection">
      <h4 ngbScrollSpyFragment="nested-1">Item 1</h4>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
      <h5 ngbScrollSpyFragment="nested-1-1">Item 1-1</h5>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
      <h5 ngbScrollSpyFragment="nested-1-2">Item 1-2</h5>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
      <h4 ngbScrollSpyFragment="nested-2">Item 2</h4>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
      <h4 ngbScrollSpyFragment="nested-3">Item 3</h4>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
      <h5 ngbScrollSpyFragment="nested-3-1">Item 3-1</h5>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
      <h5 ngbScrollSpyFragment="nested-3-2">Item 3-2</h5>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </div>
  </div>
</div>
`},{name:`scrollspy-basic.scss`,code:`.myScrollSection {
  height: 300px;
  overflow: auto;
}
`},{name:`scrollspy-basic.ts`,code:`import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  NgbScrollSpy,
  NgbScrollSpyItem,
  NgbScrollSpyFragment,
  NgbScrollSpyMenu
} from '@ng-bootstrap/ng-bootstrap/scrollspy';

@Component({
  selector: 'df-demo-scrollspy-deprecated-basic',
  templateUrl: './scrollspy-basic.html',
  styleUrls: ['./scrollspy-basic.scss'],
  imports: [NgbScrollSpy, NgbScrollSpyItem, NgbScrollSpyFragment, NgbScrollSpyMenu, RouterLink]
})
export class DfdScrollSpyDeprecatedBasic {}
`}];this.mainImport={name:`DfdScrollSpyDeprecatedBasic`,path:`scrollspy-basic`,tag:`df-demo-scrollspy-deprecated-basic`};this.componentName=`Scrollspy`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-scrollspy-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,ve,1,0,`ng-template`,null,0,JN),lS(2,Se,2,4,`df-portal-common-demo-compact`,1)(3,qe,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[U,j,L,en],encapsulation:2})}};var W=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-scrollspy-deprecated-validation`]],decls:53,vars:1,consts:[[`spy`,`ngbScrollSpy`],[1,`row`],[1,`col-4`],[1,`h-100`,`flex-column`,`align-items-stretch`,`pe-4`,`border-end`,3,`ngbScrollSpyMenu`],[1,`nav`,`nav-pills`,`flex-column`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`validation-nested-1`,1,`nav-link`],[1,`nav`,`nav-pills`,`flex-column`,`ps-5`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`validation-nested-1-1`,1,`nav-link`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`validation-nested-1-2`,1,`nav-link`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`validation-nested-2`,1,`nav-link`],[`aria-hidden`,`true`,1,`df-icon-inlink`,`text-warning`,`fa-solid`,`fa-exclamation-triangle`,`float-end`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`validation-nested-3`,1,`nav-link`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`validation-nested-3-1`,1,`nav-link`],[`aria-hidden`,`true`,1,`df-icon-inlink`,`text-danger`,`fa-solid`,`fa-minus-circle`,`float-end`],[`role`,`button`,`ngbScrollSpyItem`,``,`routerLink`,`.`,`fragment`,`validation-nested-3-2`,1,`nav-link`],[1,`col-8`],[`ngbScrollSpy`,``,`rootMargin`,`16px`,1,`p-3`,`rounded-2`,`mb-3`,`myScrollSection`],[`ngbScrollSpyFragment`,`validation-nested-1`],[`ngbScrollSpyFragment`,`validation-nested-1-1`],[`ngbScrollSpyFragment`,`validation-nested-1-2`],[`ngbScrollSpyFragment`,`validation-nested-2`],[`ngbScrollSpyFragment`,`validation-nested-3`],[`ngbScrollSpyFragment`,`validation-nested-3-1`],[`ngbScrollSpyFragment`,`validation-nested-3-2`]],template:function(e,n){if(e&1&&($s(0,`div`,1)(1,`div`,2)(2,`nav`,3)(3,`nav`,4)(4,`a`,5),wN(5,`Item 1`),bd(),$s(6,`nav`,6)(7,`a`,7),wN(8,`Item 1-1`),bd(),$s(9,`a`,8),wN(10,`Item 1-2`),bd()(),$s(11,`a`,9),wN(12,`Item 2 `),Nv(13,`span`,10),bd(),$s(14,`a`,11),wN(15,`Item 3`),bd(),$s(16,`nav`,6)(17,`a`,12),wN(18,`Item 3-1 `),Nv(19,`span`,13),bd(),$s(20,`a`,14),wN(21,`Item 3-2`),bd()()()()(),$s(22,`div`,15)(23,`div`,16,0)(25,`h4`,17),wN(26,`Item 1`),bd(),$s(27,`p`),wN(28,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd(),$s(29,`h5`,18),wN(30,`Item 1-1`),bd(),$s(31,`p`),wN(32,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd(),$s(33,`h5`,19),wN(34,`Item 1-2`),bd(),$s(35,`p`),wN(36,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd(),$s(37,`h4`,20),wN(38,`Item 2`),bd(),$s(39,`p`),wN(40,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd(),$s(41,`h4`,21),wN(42,`Item 3`),bd(),$s(43,`p`),wN(44,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd(),$s(45,`h5`,22),wN(46,`Item 3-1`),bd(),$s(47,`p`),wN(48,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd(),$s(49,`h5`,23),wN(50,`Item 3-2`),bd(),$s(51,`p`),wN(52,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd()()()()),e&2){let o=JS(24);ib(2),Sv(`ngbScrollSpyMenu`,o)}},dependencies:[C,D,H,F,Lt],styles:[`.myScrollSection[_ngcontent-%COMP%]{height:300px;overflow:auto}`]})}};function _e(t,l){t&1&&Nv(0,`df-demo-scrollspy-deprecated-validation`)}function Ie(t,l){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function we(t,l){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var Z=class t{constructor(){this.title=k$(`Validation`);this.layout=k$(`default`);this.files=[{name:`scrollspy-validation.html`,code:`<div class="row">
  <div class="col-4">
    <nav [ngbScrollSpyMenu]="spy" class="h-100 flex-column align-items-stretch pe-4 border-end">
      <nav class="nav nav-pills flex-column">
        <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="validation-nested-1">Item 1</a>
        <nav class="nav nav-pills flex-column ps-5">
          <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="validation-nested-1-1"
            >Item 1-1</a
          >
          <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="validation-nested-1-2"
            >Item 1-2</a
          >
        </nav>
        <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="validation-nested-2"
          >Item 2
          <span class="df-icon-inlink text-warning fa-solid fa-exclamation-triangle float-end" aria-hidden="true">
          </span>
        </a>
        <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="validation-nested-3">Item 3</a>
        <nav class="nav nav-pills flex-column ps-5">
          <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="validation-nested-3-1"
            >Item 3-1
            <span class="df-icon-inlink text-danger fa-solid fa-minus-circle float-end" aria-hidden="true"> </span>
          </a>
          <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="validation-nested-3-2"
            >Item 3-2</a
          >
        </nav>
      </nav>
    </nav>
  </div>

  <div class="col-8">
    <div ngbScrollSpy #spy="ngbScrollSpy" rootMargin="16px" class="p-3 rounded-2 mb-3 myScrollSection">
      <h4 ngbScrollSpyFragment="validation-nested-1">Item 1</h4>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
      <h5 ngbScrollSpyFragment="validation-nested-1-1">Item 1-1</h5>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
      <h5 ngbScrollSpyFragment="validation-nested-1-2">Item 1-2</h5>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
      <h4 ngbScrollSpyFragment="validation-nested-2">Item 2</h4>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
      <h4 ngbScrollSpyFragment="validation-nested-3">Item 3</h4>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
      <h5 ngbScrollSpyFragment="validation-nested-3-1">Item 3-1</h5>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
      <h5 ngbScrollSpyFragment="validation-nested-3-2">Item 3-2</h5>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </div>
  </div>
</div>
`},{name:`scrollspy-validation.scss`,code:`.myScrollSection {
  height: 300px;
  overflow: auto;
}
`},{name:`scrollspy-validation.ts`,code:`import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  NgbScrollSpy,
  NgbScrollSpyItem,
  NgbScrollSpyFragment,
  NgbScrollSpyMenu
} from '@ng-bootstrap/ng-bootstrap/scrollspy';

@Component({
  selector: 'df-demo-scrollspy-deprecated-validation',
  templateUrl: './scrollspy-validation.html',
  styleUrls: ['./scrollspy-validation.scss'],
  imports: [NgbScrollSpy, NgbScrollSpyItem, NgbScrollSpyFragment, NgbScrollSpyMenu, RouterLink]
})
export class DfdScrollSpyDeprecatedValidation {}
`}];this.mainImport={name:`DfdScrollSpyDeprecatedValidation`,path:`scrollspy-validation`,tag:`df-demo-scrollspy-deprecated-validation`};this.componentName=`Scrollspy`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-scrollspy-deprecated-validation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,_e,1,0,`ng-template`,null,0,JN),lS(2,Ie,2,4,`df-portal-common-demo-compact`,1)(3,we,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[W,j,L,en],encapsulation:2})}};var X=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-scrollspy-deprecated-examples`]],decls:2,vars:0,template:function(e,n){e&1&&Nv(0,`df-demo-scrollspy-deprecated-basic-wrapped`)(1,`df-demo-scrollspy-deprecated-validation-wrapped`)},dependencies:[Q,Z],encapsulation:2})}};export{X as default};