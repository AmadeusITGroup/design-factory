import{n as j,r as le$1,t as L}from"./chunk-CgQpYPvy.js";import{r as h$1,t as _}from"./chunk-D2KhwLYk.js";import{t as c}from"./chunk-CBBob1H3.js";import"./chunk-B_nwdTiF.js";import{t as J}from"./chunk-BNDijfeM.js";import{t as i}from"./chunk-BmfFyqOZ.js";import{t as a}from"./chunk-B1717pHL.js";import{$a as Sv,$s as wN,At as hn$1,Ba as Pv,Ca as Lo,Ct as ar,Dt as et$1,Ea as Mv,Et as er,Fa as Od,Ho as bd,Ia as Ov,Ii as qt$1,Io as _o,It as nr,Ma as Nv,Ms as pS,No as Zv,Ns as p_,Oi as en,Oo as ZS,Ps as pa,Qa as Sp,Ri as $$,Rs as qS,Rt as or,Ss as le$2,St as _n$1,Uo as cE,Vi as $s,Vs as sM,Xi as EE,Xo as eE,Yo as dS,_s as k$,_t as Mn$1,as as gt$1,bo as YS,bs as kv,ca as I$1,di as Lt,fs as ib,go as Xv,gt as Jn$1,ja as Np,ls as h_,ma as JS,no as TS,ns as gS,pa as JN,po as WS,qo as dM,ss as hS,ti as U,ts as fv,uc as zS,vs as ko,ws as mM,xs as lS}from"./main-ICBTC4J6.js";import{h as bs}from"./chunk-BD6xlsd3.js";var an=(()=>{class e{constructor(){this._ngbConfig=I$1(a),this.closeOthers=!1,this.destroyOnHide=!0}get animation(){return this._animation??this._ngbConfig.animation}set animation(n){this._animation=n}static{this.ɵfac=function(a){return new(a||e)}}static{this.ɵprov=ko({token:e,factory:e.ɵfac})}}return e})();var rn=0;var I=(()=>{class e{constructor(){this._item=I$1(h),this._viewRef=null,this.elementRef=I$1(Lo)}ngAfterContentChecked(){this._bodyTpl&&(this._item._shouldBeInDOM?this._createViewIfNotExists():this._destroyViewIfExists())}ngOnDestroy(){this._destroyViewIfExists()}_destroyViewIfExists(){this._viewRef?.destroy(),this._viewRef=null}_createViewIfNotExists(){this._viewRef||(this._viewRef=this._vcr.createEmbeddedView(this._bodyTpl),this._viewRef.detectChanges())}static{this.ɵfac=function(a){return new(a||e)}}static{this.ɵcmp=(function(){let n=[`container`];return sM({type:e,selectors:[[``,`ngbAccordionBody`,``]],contentQueries:function(A,N,F){if(A&1&&Xv(F,_o,7),A&2){let Ve;YS(Ve=ZS())&&(N._bodyTpl=Ve.first)}},viewQuery:function(A,N){if(A&1&&eE(n,7,pa),A&2){let F;YS(F=ZS())&&(N._vcr=F.first)}},hostAttrs:[1,`accordion-body`],ngContentSelectors:[`*`],decls:3,vars:0,consts:[[`container`,``]],template:function(A,N){A&1&&(qS(),kv(0,null,0),zS(2))},encapsulation:2})})()}}return e})();var w=(()=>{class e{constructor(){this.item=I$1(h),this.ngbCollapse=I$1(le$1)}static{this.ɵfac=function(a){return new(a||e)}}static{this.ɵdir=dM({type:e,selectors:[[``,`ngbAccordionCollapse`,``]],hostAttrs:[`role`,`region`,1,`accordion-collapse`],hostVars:2,hostBindings:function(a,p){a&2&&(Pv(`id`,p.item.collapseId),Mv(`aria-labelledby`,p.item.toggleId))},exportAs:[`ngbAccordionCollapse`],features:[mM([le$1])]})}}return e})();var cn=(()=>{class e{constructor(){this.item=I$1(h),this.accordion=I$1(x)}static{this.ɵfac=function(a){return new(a||e)}}static{this.ɵdir=dM({type:e,selectors:[[``,`ngbAccordionToggle`,``]],hostVars:5,hostBindings:function(a,p){a&1&&Zv(`click`,function(){return!p.item.disabled&&p.accordion.toggle(p.item.id)}),a&2&&(Pv(`id`,p.item.toggleId),Mv(`aria-controls`,p.item.collapseId)(`aria-expanded`,!p.item.collapsed),cE(`collapsed`,p.item.collapsed))}})}}return e})();var E=(()=>{class e{constructor(){this.item=I$1(h)}static{this.ɵfac=function(a){return new(a||e)}}static{this.ɵdir=dM({type:e,selectors:[[`button`,`ngbAccordionButton`,``]],hostAttrs:[`type`,`button`,1,`accordion-button`],hostVars:1,hostBindings:function(a,p){a&2&&Pv(`disabled`,p.item.disabled)},features:[mM([cn])]})}}return e})();var q=(()=>{class e{constructor(){this.item=I$1(h)}static{this.ɵfac=function(a){return new(a||e)}}static{this.ɵdir=dM({type:e,selectors:[[``,`ngbAccordionHeader`,``]],hostAttrs:[`role`,`heading`,1,`accordion-header`],hostVars:2,hostBindings:function(a,p){a&2&&cE(`collapsed`,p.item.collapsed)}})}}return e})();var h=(()=>{class e{constructor(){this._accordion=I$1(x),this._cd=I$1($$),this._destroyRef=I$1(le$2),this._collapsed=!0,this._id=`ngb-accordion-item-${rn++}`,this._collapseAnimationRunning=!1,this.disabled=!1,this.show=new gt$1,this.shown=new gt$1,this.hide=new gt$1,this.hidden=new gt$1}set id(n){bs(n)&&n!==``&&(this._id=n)}set destroyOnHide(n){this._destroyOnHide=n}get destroyOnHide(){return this._destroyOnHide===void 0?this._accordion.destroyOnHide:this._destroyOnHide}set collapsed(n){n?this.collapse():this.expand()}get collapsed(){return this._collapsed}get id(){return`${this._id}`}get toggleId(){return`${this.id}-toggle`}get collapseId(){return`${this.id}-collapse`}get _shouldBeInDOM(){return!this.collapsed||this._collapseAnimationRunning||!this.destroyOnHide}ngAfterContentInit(){let{ngbCollapse:n}=this._collapse;n.animation=!1,n.collapsed=this.collapsed,n.animation=this._accordion.animation,n.hidden.pipe(U(this._destroyRef)).subscribe(()=>{this._collapseAnimationRunning=!1,this.hidden.emit(),this._accordion.hidden.emit(this.id),this._cd.markForCheck()}),n.shown.pipe(U(this._destroyRef)).subscribe(()=>{this.shown.emit(),this._accordion.shown.emit(this.id),this._cd.markForCheck()})}toggle(){this.collapsed=!this.collapsed}expand(){if(this.collapsed){if(!this._accordion._ensureCanExpand(this))return;this._collapsed=!1,this._cd.markForCheck(),this._cd.detectChanges(),this.show.emit(),this._accordion.show.emit(this.id),this._collapse.ngbCollapse.animation=this._accordion.animation,this._collapse.ngbCollapse.collapsed=!1}}collapse(){this.collapsed||(this._collapsed=!0,this._collapseAnimationRunning=!0,this._cd.markForCheck(),this.hide.emit(),this._accordion.hide.emit(this.id),this._collapse.ngbCollapse.animation=this._accordion.animation,this._collapse.ngbCollapse.collapsed=!0)}static{this.ɵfac=function(a){return new(a||e)}}static{this.ɵdir=dM({type:e,selectors:[[``,`ngbAccordionItem`,``]],contentQueries:function(a,p,A){if(a&1&&Xv(A,w,7),a&2){let N;YS(N=ZS())&&(p._collapse=N.first)}},hostAttrs:[1,`accordion-item`],hostVars:1,hostBindings:function(a,p){a&2&&Pv(`id`,p.id)},inputs:{id:[0,`ngbAccordionItem`,`id`],destroyOnHide:`destroyOnHide`,disabled:`disabled`,collapsed:`collapsed`},outputs:{show:`show`,shown:`shown`,hide:`hide`,hidden:`hidden`},exportAs:[`ngbAccordionItem`]})}}return e})();var x=(()=>{class e{constructor(){this._config=I$1(an),this._anItemWasAlreadyExpandedDuringInitialisation=!1,this.animation=this._config.animation,this.closeOthers=this._config.closeOthers,this.destroyOnHide=this._config.destroyOnHide,this.show=new gt$1,this.shown=new gt$1,this.hide=new gt$1,this.hidden=new gt$1}toggle(n){this._getItem(n)?.toggle()}expand(n){this._getItem(n)?.expand()}expandAll(){this._items&&(this.closeOthers?this._items.find(n=>!n.collapsed)||this._items.first.expand():this._items.forEach(n=>n.expand()))}collapse(n){this._getItem(n)?.collapse()}collapseAll(){this._items?.forEach(n=>n.collapse())}isExpanded(n){let a=this._getItem(n);return a?!a.collapsed:!1}_ensureCanExpand(n){return this.closeOthers?this._items?(this._items.find(a=>!a.collapsed&&n!==a)?.collapse(),!0):this._anItemWasAlreadyExpandedDuringInitialisation?!1:(this._anItemWasAlreadyExpandedDuringInitialisation=!0,!0):!0}_getItem(n){return this._items?.find(a=>a.id===n)}static{this.ɵfac=function(a){return new(a||e)}}static{this.ɵdir=dM({type:e,selectors:[[``,`ngbAccordion`,``]],contentQueries:function(a,p,A){if(a&1&&Xv(A,h,4),a&2){let N;YS(N=ZS())&&(p._items=N)}},hostAttrs:[1,`accordion`],inputs:{animation:`animation`,closeOthers:`closeOthers`,destroyOnHide:`destroyOnHide`},outputs:{show:`show`,shown:`shown`,hide:`hide`,hidden:`hidden`},exportAs:[`ngbAccordion`]})}}return e})();function dn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function sn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function ln(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}var de=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-basic`]],decls:22,vars:2,consts:[[`ngbAccordion`,``],[`ngbAccordionItem`,``,3,`collapsed`],[`ngbAccordionHeader`,``],[`ngbAccordionButton`,``],[`ngbAccordionCollapse`,``],[`ngbAccordionBody`,``],[`ngbAccordionItem`,``],[`ngbAccordionItem`,``,3,`disabled`]],template:function(n,a){n&1&&($s(0,`div`,0)(1,`div`,1)(2,`h3`,2)(3,`button`,3),wN(4,`Simple`),bd()(),$s(5,`div`,4)(6,`div`,5),fv(7,dn,1,0,`ng-template`),bd()()(),$s(8,`div`,6)(9,`h3`,2)(10,`button`,3),wN(11,`Focus`),bd()(),$s(12,`div`,4)(13,`div`,5),fv(14,sn,1,0,`ng-template`),bd()()(),$s(15,`div`,7)(16,`h3`,2)(17,`button`,3),wN(18,`Disabled`),bd()(),$s(19,`div`,4)(20,`div`,5),fv(21,ln,1,0,`ng-template`),bd()()()()),n&2&&(ib(),Sv(`collapsed`,!1),ib(14),Sv(`disabled`,!0))},dependencies:[E,x,h,q,I,w],encapsulation:2})}};function mn(e,r){e&1&&Nv(0,`df-demo-accordion-deprecated-basic`)}function un(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function pn(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`title`,n.title())(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var se=class e{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`accordion-basic.html`,code:`<div ngbAccordion>
  <div [collapsed]="false" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Simple</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Focus</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div [disabled]="true" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Disabled</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>
`},{name:`accordion-basic.ts`,code:`import { Component } from '@angular/core';
import {
  NgbAccordionButton,
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionToggle,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'df-demo-accordion-deprecated-basic',
  templateUrl: './accordion-basic.html',
  imports: [
    NgbAccordionButton,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionToggle,
    NgbAccordionBody,
    NgbAccordionCollapse
  ]
})
export class NgbdAccordionBasic {}
`}];this.mainImport={name:`NgbdAccordionBasic`,path:`accordion-basic`,tag:`df-demo-accordion-deprecated-basic`};this.componentName=`Accordion`}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(n,a){n&1&&(fv(0,mn,1,0,`ng-template`,null,0,JN),lS(2,un,2,4,`df-portal-common-demo-compact`,1)(3,pn,2,5,`df-portal-common-demo`,2)),n&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[de,j,L,en],encapsulation:2})}};function bn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function fn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function gn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}var le=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-reverse`]],decls:22,vars:2,consts:[[`ngbAccordion`,``,1,`df-accordion-reverse`],[`ngbAccordionItem`,``,3,`collapsed`],[`ngbAccordionHeader`,``],[`ngbAccordionButton`,``],[`ngbAccordionCollapse`,``],[`ngbAccordionBody`,``],[`ngbAccordionItem`,``],[`ngbAccordionItem`,``,3,`disabled`]],template:function(n,a){n&1&&($s(0,`div`,0)(1,`div`,1)(2,`h3`,2)(3,`button`,3),wN(4,`Simple`),bd()(),$s(5,`div`,4)(6,`div`,5),fv(7,bn,1,0,`ng-template`),bd()()(),$s(8,`div`,6)(9,`h3`,2)(10,`button`,3),wN(11,`Focus`),bd()(),$s(12,`div`,4)(13,`div`,5),fv(14,fn,1,0,`ng-template`),bd()()(),$s(15,`div`,7)(16,`h3`,2)(17,`button`,3),wN(18,`Disabled`),bd()(),$s(19,`div`,4)(20,`div`,5),fv(21,gn,1,0,`ng-template`),bd()()()()),n&2&&(ib(),Sv(`collapsed`,!1),ib(14),Sv(`disabled`,!0))},dependencies:[E,x,h,q,I,w],encapsulation:2})}};function hn(e,r){e&1&&Nv(0,`df-demo-accordion-deprecated-reverse`)}function yn(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function vn(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`title`,n.title())(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var me=class e{constructor(){this.title=k$(`Left Arrow`);this.layout=k$(`default`);this.files=[{name:`accordion-reverse.html`,code:`<div ngbAccordion class="df-accordion-reverse">
  <div [collapsed]="false" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Simple</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Focus</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div [disabled]="true" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Disabled</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>
`},{name:`accordion-reverse.ts`,code:`import { Component } from '@angular/core';
import {
  NgbAccordionButton,
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionToggle,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'df-demo-accordion-deprecated-reverse',
  templateUrl: './accordion-reverse.html',
  imports: [
    NgbAccordionButton,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionToggle,
    NgbAccordionBody,
    NgbAccordionCollapse
  ]
})
export class NgbdAccordionReverse {}
`}];this.mainImport={name:`NgbdAccordionReverse`,path:`accordion-reverse`,tag:`df-demo-accordion-deprecated-reverse`};this.componentName=`Accordion`}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-reverse-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(n,a){n&1&&(fv(0,hn,1,0,`ng-template`,null,0,JN),lS(2,yn,2,4,`df-portal-common-demo-compact`,1)(3,vn,2,5,`df-portal-common-demo`,2)),n&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[le,j,L,en],encapsulation:2})}};function An(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function Nn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function xn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}var ue=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-with-separator`]],decls:22,vars:2,consts:[[`ngbAccordion`,``,1,`df-accordion-withsep`],[`ngbAccordionItem`,``,3,`collapsed`],[`ngbAccordionHeader`,``],[`ngbAccordionButton`,``],[`ngbAccordionCollapse`,``],[`ngbAccordionBody`,``],[`ngbAccordionItem`,``],[`ngbAccordionItem`,``,3,`disabled`]],template:function(n,a){n&1&&($s(0,`div`,0)(1,`div`,1)(2,`h3`,2)(3,`button`,3),wN(4,`Simple`),bd()(),$s(5,`div`,4)(6,`div`,5),fv(7,An,1,0,`ng-template`),bd()()(),$s(8,`div`,6)(9,`h3`,2)(10,`button`,3),wN(11,`Focus`),bd()(),$s(12,`div`,4)(13,`div`,5),fv(14,Nn,1,0,`ng-template`),bd()()(),$s(15,`div`,7)(16,`h3`,2)(17,`button`,3),wN(18,`Disabled`),bd()(),$s(19,`div`,4)(20,`div`,5),fv(21,xn,1,0,`ng-template`),bd()()()()),n&2&&(ib(),Sv(`collapsed`,!1),ib(14),Sv(`disabled`,!0))},dependencies:[E,x,h,q,I,w],encapsulation:2})}};function Cn(e,r){e&1&&Nv(0,`df-demo-accordion-deprecated-with-separator`)}function wn(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function _n(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`title`,n.title())(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var pe=class e{constructor(){this.title=k$(`With Separator`);this.layout=k$(`default`);this.files=[{name:`accordion-withsep.html`,code:`<div ngbAccordion class="df-accordion-withsep">
  <div [collapsed]="false" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Simple</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Focus</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div [disabled]="true" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Disabled</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>
`},{name:`accordion-withsep.ts`,code:`import { Component } from '@angular/core';
import {
  NgbAccordionButton,
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionToggle,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'df-demo-accordion-deprecated-with-separator',
  templateUrl: './accordion-withsep.html',
  imports: [
    NgbAccordionButton,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionToggle,
    NgbAccordionBody,
    NgbAccordionCollapse
  ]
})
export class NgbdAccordionWithsep {}
`}];this.mainImport={name:`NgbdAccordionWithsep`,path:`accordion-withsep`,tag:`df-demo-accordion-deprecated-with-separator`};this.componentName=`Accordion`}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-with-separator-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(n,a){n&1&&(fv(0,Cn,1,0,`ng-template`,null,0,JN),lS(2,wn,2,4,`df-portal-common-demo-compact`,1)(3,_n,2,5,`df-portal-common-demo`,2)),n&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[ue,j,L,en],encapsulation:2})}};function Dn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function Sn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function kn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function In(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function qn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function Tn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function Bn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function En(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function Hn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}var be=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-sizes`]],decls:72,vars:6,consts:[[`ngbAccordion`,``,1,`df-accordion-sm`,`mb-5`],[`ngbAccordionItem`,``,3,`collapsed`],[`ngbAccordionHeader`,``],[`ngbAccordionButton`,``],[`ngbAccordionCollapse`,``],[`ngbAccordionBody`,``],[`ngbAccordionItem`,``],[`ngbAccordionItem`,``,3,`disabled`],[`ngbAccordion`,``,1,`mb-5`],[`ngbAccordion`,``,1,`df-accordion-lg`]],template:function(n,a){n&1&&($s(0,`h3`),wN(1,`Small`),bd(),$s(2,`div`,0)(3,`div`,1)(4,`h4`,2)(5,`button`,3),wN(6,`Simple`),bd()(),$s(7,`div`,4)(8,`div`,5),fv(9,Dn,1,0,`ng-template`),bd()()(),$s(10,`div`,6)(11,`h4`,2)(12,`button`,3),wN(13,`Focus`),bd()(),$s(14,`div`,4)(15,`div`,5),fv(16,Sn,1,0,`ng-template`),bd()()(),$s(17,`div`,7)(18,`h4`,2)(19,`button`,3),wN(20,`Disabled`),bd()(),$s(21,`div`,4)(22,`div`,5),fv(23,kn,1,0,`ng-template`),bd()()()(),$s(24,`h3`),wN(25,`Default`),bd(),$s(26,`div`,8)(27,`div`,1)(28,`h4`,2)(29,`button`,3),wN(30,`Simple`),bd()(),$s(31,`div`,4)(32,`div`,5),fv(33,In,1,0,`ng-template`),bd()()(),$s(34,`div`,6)(35,`h4`,2)(36,`button`,3),wN(37,`Focus`),bd()(),$s(38,`div`,4)(39,`div`,5),fv(40,qn,1,0,`ng-template`),bd()()(),$s(41,`div`,7)(42,`h4`,2)(43,`button`,3),wN(44,`Disabled`),bd()(),$s(45,`div`,4)(46,`div`,5),fv(47,Tn,1,0,`ng-template`),bd()()()(),$s(48,`h3`),wN(49,`Large`),bd(),$s(50,`div`,9)(51,`div`,1)(52,`h4`,2)(53,`button`,3),wN(54,`Simple`),bd()(),$s(55,`div`,4)(56,`div`,5),fv(57,Bn,1,0,`ng-template`),bd()()(),$s(58,`div`,6)(59,`h4`,2)(60,`button`,3),wN(61,`Focus`),bd()(),$s(62,`div`,4)(63,`div`,5),fv(64,En,1,0,`ng-template`),bd()()(),$s(65,`div`,7)(66,`h4`,2)(67,`button`,3),wN(68,`Disabled`),bd()(),$s(69,`div`,4)(70,`div`,5),fv(71,Hn,1,0,`ng-template`),bd()()()()),n&2&&(ib(3),Sv(`collapsed`,!1),ib(14),Sv(`disabled`,!0),ib(10),Sv(`collapsed`,!1),ib(14),Sv(`disabled`,!0),ib(10),Sv(`collapsed`,!1),ib(14),Sv(`disabled`,!0))},dependencies:[E,x,h,q,I,w],encapsulation:2})}};function Fn(e,r){e&1&&Nv(0,`df-demo-accordion-deprecated-sizes`)}function Vn(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Mn(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`title`,n.title())(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var fe=class e{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`accordion-sizes.html`,code:`<h3>Small</h3>
<div ngbAccordion class="df-accordion-sm mb-5">
  <div [collapsed]="false" ngbAccordionItem>
    <h4 ngbAccordionHeader>
      <button ngbAccordionButton>Simple</button>
    </h4>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem>
    <h4 ngbAccordionHeader>
      <button ngbAccordionButton>Focus</button>
    </h4>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div [disabled]="true" ngbAccordionItem>
    <h4 ngbAccordionHeader>
      <button ngbAccordionButton>Disabled</button>
    </h4>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>

<h3>Default</h3>
<div ngbAccordion class="mb-5">
  <div [collapsed]="false" ngbAccordionItem>
    <h4 ngbAccordionHeader>
      <button ngbAccordionButton>Simple</button>
    </h4>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem>
    <h4 ngbAccordionHeader>
      <button ngbAccordionButton>Focus</button>
    </h4>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div [disabled]="true" ngbAccordionItem>
    <h4 ngbAccordionHeader>
      <button ngbAccordionButton>Disabled</button>
    </h4>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>

<h3>Large</h3>
<div ngbAccordion class="df-accordion-lg">
  <div [collapsed]="false" ngbAccordionItem>
    <h4 ngbAccordionHeader>
      <button ngbAccordionButton>Simple</button>
    </h4>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem>
    <h4 ngbAccordionHeader>
      <button ngbAccordionButton>Focus</button>
    </h4>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div [disabled]="true" ngbAccordionItem>
    <h4 ngbAccordionHeader>
      <button ngbAccordionButton>Disabled</button>
    </h4>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>
`},{name:`accordion-sizes.ts`,code:`import { Component } from '@angular/core';
import {
  NgbAccordionButton,
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionToggle,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'df-demo-accordion-deprecated-sizes',
  templateUrl: './accordion-sizes.html',
  imports: [
    NgbAccordionButton,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionToggle,
    NgbAccordionBody,
    NgbAccordionCollapse
  ]
})
export class NgbdAccordionSizes {}
`}];this.mainImport={name:`NgbdAccordionSizes`,path:`accordion-sizes`,tag:`df-demo-accordion-deprecated-sizes`};this.componentName=`Accordion`}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(n,a){n&1&&(fv(0,Fn,1,0,`ng-template`,null,0,JN),lS(2,Vn,2,4,`df-portal-common-demo-compact`,1)(3,Mn,2,5,`df-portal-common-demo`,2)),n&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[be,j,L,en],encapsulation:2})}};function Ln(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function On(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function Rn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function Pn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function jn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function zn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}var ge=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-subtitles`]],decls:67,vars:4,consts:[[`ngbAccordion`,``,1,`df-withsubtitle`],[`ngbAccordionItem`,``,3,`collapsed`],[`ngbAccordionHeader`,``],[`ngbAccordionButton`,``],[1,`flex-grow-1`],[1,`me-4`,`df-subtitle`],[`ngbAccordionCollapse`,``],[`ngbAccordionBody`,``],[`ngbAccordionItem`,``,3,`disabled`],[`ngbAccordionItem`,``],[1,`mb-2`],[1,`df-subtitle`]],template:function(n,a){n&1&&($s(0,`div`,0)(1,`div`,1)(2,`h3`,2)(3,`button`,3)(4,`div`,4),wN(5,`Simple`),bd(),$s(6,`div`,5),wN(7,`Sub Simple`),bd()()(),$s(8,`div`,6)(9,`div`,7),fv(10,Ln,1,0,`ng-template`),bd()()(),$s(11,`div`,8)(12,`h3`,2)(13,`button`,3)(14,`div`,4),wN(15,`Disabled`),bd(),$s(16,`div`,5),wN(17,`Sub Disabled`),bd()()(),$s(18,`div`,6)(19,`div`,7),fv(20,On,1,0,`ng-template`),bd()()(),$s(21,`div`,9)(22,`h3`,2)(23,`button`,3)(24,`div`,4),wN(25,`Focus`),bd(),$s(26,`div`,5),wN(27,`Sub Focus`),bd()()(),$s(28,`div`,6)(29,`div`,7),fv(30,Rn,1,0,`ng-template`),bd()()()(),Nv(31,`br`)(32,`br`),$s(33,`div`,0)(34,`div`,1)(35,`h3`,2)(36,`button`,3)(37,`div`)(38,`div`,10),wN(39,`Simple`),bd(),$s(40,`div`,11),wN(41,`Sub Simple`),bd()()()(),$s(42,`div`,6)(43,`div`,7),fv(44,Pn,1,0,`ng-template`),bd()()(),$s(45,`div`,8)(46,`h3`,2)(47,`button`,3)(48,`div`)(49,`div`,10),wN(50,`Disabled`),bd(),$s(51,`div`,11),wN(52,`Sub Disabled`),bd()()()(),$s(53,`div`,6)(54,`div`,7),fv(55,jn,1,0,`ng-template`),bd()()(),$s(56,`div`,9)(57,`h3`,2)(58,`button`,3)(59,`div`)(60,`div`,10),wN(61,`Focus`),bd(),$s(62,`div`,11),wN(63,`Sub Focus`),bd()()()(),$s(64,`div`,6)(65,`div`,7),fv(66,zn,1,0,`ng-template`),bd()()()()),n&2&&(ib(),Sv(`collapsed`,!1),ib(10),Sv(`disabled`,!0),ib(23),Sv(`collapsed`,!1),ib(11),Sv(`disabled`,!0))},dependencies:[E,x,h,q,I,w],encapsulation:2})}};function Wn(e,r){e&1&&Nv(0,`df-demo-accordion-deprecated-subtitles`)}function Gn(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Un(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`title`,n.title())(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var he=class e{constructor(){this.title=k$(`With subtitles`);this.layout=k$(`default`);this.files=[{name:`accordion-subtitles.html`,code:`<div ngbAccordion class="df-withsubtitle">
  <div [collapsed]="false" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>
        <div class="flex-grow-1">Simple</div>
        <div class="me-4 df-subtitle">Sub Simple</div>
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div [disabled]="true" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>
        <div class="flex-grow-1">Disabled</div>
        <div class="me-4 df-subtitle">Sub Disabled</div>
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>
        <div class="flex-grow-1">Focus</div>
        <div class="me-4 df-subtitle">Sub Focus</div>
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>
<br />
<br />

<div ngbAccordion class="df-withsubtitle">
  <div [collapsed]="false" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>
        <div>
          <div class="mb-2">Simple</div>
          <div class="df-subtitle">Sub Simple</div>
        </div>
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div [disabled]="true" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>
        <div>
          <div class="mb-2">Disabled</div>
          <div class="df-subtitle">Sub Disabled</div>
        </div>
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>
        <div>
          <div class="mb-2">Focus</div>
          <div class="df-subtitle">Sub Focus</div>
        </div>
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>
`},{name:`accordion-subtitles.ts`,code:`import { Component } from '@angular/core';
import {
  NgbAccordionButton,
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionToggle,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'df-demo-accordion-deprecated-subtitles',
  templateUrl: './accordion-subtitles.html',
  imports: [
    NgbAccordionButton,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionToggle,
    NgbAccordionBody,
    NgbAccordionCollapse
  ]
})
export class NgbdAccordionSubtitles {}
`}];this.mainImport={name:`NgbdAccordionSubtitles`,path:`accordion-subtitles`,tag:`df-demo-accordion-deprecated-subtitles`};this.componentName=`Accordion`}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-subtitles-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(n,a){n&1&&(fv(0,Wn,1,0,`ng-template`,null,0,JN),lS(2,Gn,2,4,`df-portal-common-demo-compact`,1)(3,Un,2,5,`df-portal-common-demo`,2)),n&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[ge,j,L,en],encapsulation:2})}};function Qn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function $n(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function Xn(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}var ye=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-icons`]],decls:28,vars:2,consts:[[`ngbAccordion`,``],[`ngbAccordionItem`,``,3,`collapsed`],[`ngbAccordionHeader`,``],[`ngbAccordionButton`,``,1,`d-flex`,`align-items-center`],[1,`fa-light`,`fa-user`,`me-3`],[`ngbAccordionCollapse`,``],[`ngbAccordionBody`,``],[`ngbAccordionItem`,``],[1,`fa-light`,`fa-star`,`me-3`],[`ngbAccordionItem`,``,3,`disabled`],[1,`fa-light`,`fa-alarm-clock`,`me-3`]],template:function(n,a){n&1&&($s(0,`div`,0)(1,`div`,1)(2,`h3`,2)(3,`button`,3),Nv(4,`span`,4),$s(5,`span`),wN(6,`First`),bd()()(),$s(7,`div`,5)(8,`div`,6),fv(9,Qn,1,0,`ng-template`),bd()()(),$s(10,`div`,7)(11,`h3`,2)(12,`button`,3),Nv(13,`span`,8),$s(14,`span`),wN(15,`Second`),bd()()(),$s(16,`div`,5)(17,`div`,6),fv(18,$n,1,0,`ng-template`),bd()()(),$s(19,`div`,9)(20,`h3`,2)(21,`button`,3),Nv(22,`span`,10),$s(23,`span`),wN(24,`Disabled`),bd()()(),$s(25,`div`,5)(26,`div`,6),fv(27,Xn,1,0,`ng-template`),bd()()()()),n&2&&(ib(),Sv(`collapsed`,!1),ib(18),Sv(`disabled`,!0))},dependencies:[E,x,h,q,I,w],encapsulation:2})}};function Jn(e,r){e&1&&Nv(0,`df-demo-accordion-deprecated-icons`)}function Kn(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Yn(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`title`,n.title())(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var ve=class e{constructor(){this.title=k$(`With icons`);this.layout=k$(`default`);this.files=[{name:`accordion-icons.html`,code:`<div ngbAccordion>
  <div [collapsed]="false" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button class="d-flex align-items-center" ngbAccordionButton>
        <span class="fa-light fa-user me-3"></span>
        <span>First</span>
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button class="d-flex align-items-center" ngbAccordionButton>
        <span class="fa-light fa-star me-3"></span>
        <span>Second</span>
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div [disabled]="true" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button class="d-flex align-items-center" ngbAccordionButton>
        <span class="fa-light fa-alarm-clock me-3"></span>
        <span>Disabled</span>
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>
`},{name:`accordion-icons.ts`,code:`import { Component } from '@angular/core';
import {
  NgbAccordionButton,
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionToggle,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'df-demo-accordion-deprecated-icons',
  templateUrl: './accordion-icons.html',
  imports: [
    NgbAccordionButton,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionToggle,
    NgbAccordionBody,
    NgbAccordionCollapse
  ]
})
export class NgbdAccordionIcons {}
`}];this.mainImport={name:`NgbdAccordionIcons`,path:`accordion-icons`,tag:`df-demo-accordion-deprecated-icons`};this.componentName=`Accordion`}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-icons-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(n,a){n&1&&(fv(0,Jn,1,0,`ng-template`,null,0,JN),lS(2,Kn,2,4,`df-portal-common-demo-compact`,1)(3,Yn,2,5,`df-portal-common-demo`,2)),n&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[ye,j,L,en],encapsulation:2})}};function et(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function nt(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function tt(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}var Ae=class e{constructor(){this.items=[{id:`panel1`,value:`option1`,disabled:!1},{id:`panel2`,value:`option2`,disabled:!1},{id:`panel3`,value:`option3`,disabled:!0}];this.formGroup=I$1(or).group({option:``})}onShow(r){let n=this.items.find(a=>a.id===r);this.formGroup.patchValue({option:n.value})}clickPanel(r,n){r.disabled||(r.expand(),n.focus())}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-radio`]],decls:48,vars:18,consts:[[`item1`,`ngbAccordionItem`],[`input1`,``],[`item2`,`ngbAccordionItem`],[`input2`,``],[`item3`,`ngbAccordionItem`],[`input3`,``],[`dfInsertAlertIcon`,``,1,`mb-7`,3,`dismissible`],[1,`my-4`],[3,`formGroup`],[`ngbAccordion`,``,`role`,`radiogroup`,1,`df-accordion-radio`,`form-check`,`ps-0`,3,`show`,`closeOthers`],[3,`ngbAccordionItem`],[`ngbAccordionHeader`,``,1,`d-flex`],[1,`flex-grow-1`,`d-flex`,`accordion-button`,`align-center`,3,`click`,`id`],[`formControlName`,`option`,`id`,`option1-id`,`type`,`radio`,`name`,`option`,1,`form-check-input`,`me-2`,`mt-0`,`ms-0`,3,`value`],[`for`,`option1-id`,1,`flex-grow-1`,`d-flex`,`justify-content-between`],[`ngbAccordionCollapse`,``],[`ngbAccordionBody`,``],[`formControlName`,`option`,`id`,`option2-id`,`type`,`radio`,`name`,`option`,1,`form-check-input`,`me-2`,`mt-0`,`ms-0`,3,`value`],[`for`,`option2-id`,1,`flex-grow-1`,`d-flex`,`justify-content-between`],[3,`disabled`,`ngbAccordionItem`],[`formControlName`,`option`,`id`,`option3-id`,`type`,`radio`,`name`,`option`,1,`form-check-input`,`me-2`,`mt-0`,`ms-0`,3,`value`],[`for`,`option3-id`,1,`flex-grow-1`,`d-flex`,`justify-content-between`]],template:function(n,a){if(n&1){let p=TS();$s(0,`ngb-alert`,6),wN(1,`This demo does not use the accordion `),$s(2,`code`),wN(3,`toggle`),bd(),wN(4,` function but the `),$s(5,`code`),wN(6,`expand`),bd(),wN(7,` function to ensure correct radio button-like behavior. `),Nv(8,`hr`,7),wN(9,` Make sure to adapt it to suit your application's needs.
`),bd(),$s(10,`form`,8)(11,`div`,9),Zv(`show`,function(N){return a.onShow(N)}),$s(12,`div`,10,0)(14,`h3`,11)(15,`div`,12),Zv(`click`,function(){Sp(p);let N=JS(13),F=JS(17);return Np(a.clickPanel(N,F))}),$s(16,`input`,13,1),p_(),bd(),$s(18,`label`,14)(19,`span`),wN(20,`First`),bd()()()(),$s(21,`div`,15)(22,`div`,16),fv(23,et,1,0,`ng-template`),bd()()(),$s(24,`div`,10,2)(26,`h3`,11)(27,`div`,12),Zv(`click`,function(){Sp(p);let N=JS(25),F=JS(29);return Np(a.clickPanel(N,F))}),$s(28,`input`,17,3),p_(),bd(),$s(30,`label`,18)(31,`span`),wN(32,`Second`),bd()()()(),$s(33,`div`,15)(34,`div`,16),fv(35,nt,1,0,`ng-template`),bd()()(),$s(36,`div`,19,4)(38,`h3`,11)(39,`div`,12),Zv(`click`,function(){Sp(p);let N=JS(37),F=JS(41);return Np(a.clickPanel(N,F))}),$s(40,`input`,20,5),p_(),bd(),$s(42,`label`,21)(43,`span`),wN(44,`Disabled`),bd()()()(),$s(45,`div`,15)(46,`div`,16),fv(47,tt,1,0,`ng-template`),bd()()()()()}if(n&2){let p=JS(13),A=JS(25),N=JS(37);Sv(`dismissible`,!1),ib(10),Sv(`formGroup`,a.formGroup),ib(),Sv(`closeOthers`,!0),ib(),Sv(`ngbAccordionItem`,a.items[0].id),ib(3),Sv(`id`,p.toggleId),ib(),Sv(`value`,a.items[0].value),h_(),ib(8),Sv(`ngbAccordionItem`,a.items[1].id),ib(3),Sv(`id`,A.toggleId),ib(),Sv(`value`,a.items[1].value),h_(),ib(8),Sv(`disabled`,a.items[2].disabled)(`ngbAccordionItem`,a.items[2].id),ib(3),cE(`disabled`,a.items[2].disabled),Sv(`id`,N.toggleId),ib(),cE(`disabled`,a.items[2].disabled),Sv(`value`,a.items[2].value),Mv(`disabled`,a.items[2].disabled),h_()}},dependencies:[x,h,q,I,w,ar,nr,et$1,_n$1,Jn$1,er,hn$1,Mn$1,i,J],encapsulation:2})}};function ot(e,r){e&1&&Nv(0,`df-demo-accordion-deprecated-radio`)}function it(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function at(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`title`,n.title())(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var Ne=class e{constructor(){this.title=k$(`Basic selectable`);this.layout=k$(`default`);this.files=[{name:`accordion-radio.html`,code:`<ngb-alert [dismissible]="false" class="mb-7" dfInsertAlertIcon
  >This demo does not use the accordion <code>toggle</code> function but the <code>expand</code> function to ensure
  correct radio button-like behavior.
  <hr class="my-4" />
  Make sure to adapt it to suit your application's needs.
</ngb-alert>
<form [formGroup]="formGroup">
  <div
    (show)="onShow($event)"
    [closeOthers]="true"
    class="df-accordion-radio form-check ps-0"
    ngbAccordion
    role="radiogroup"
  >
    <div #item1="ngbAccordionItem" [ngbAccordionItem]="items[0].id">
      <h3 class="d-flex" ngbAccordionHeader>
        <!-- no need to add keyboarding handling as it is handled by the radio input itself -->
        <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
        <div
          (click)="clickPanel(item1, input1)"
          [id]="item1.toggleId"
          class="flex-grow-1 d-flex accordion-button align-center"
        >
          <input
            #input1
            [value]="items[0].value"
            class="form-check-input me-2 mt-0 ms-0"
            formControlName="option"
            id="option1-id"
            type="radio"
            name="option"
          />
          <label class="flex-grow-1 d-flex justify-content-between" for="option1-id"> <span>First</span></label>
        </div>
      </h3>
      <div ngbAccordionCollapse>
        <div ngbAccordionBody>
          <ng-template>
            Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.
            Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan
            excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt
            you probably haven't heard of them accusamus labore sustainable VHS.
          </ng-template>
        </div>
      </div>
    </div>
    <div #item2="ngbAccordionItem" [ngbAccordionItem]="items[1].id">
      <h3 class="d-flex" ngbAccordionHeader>
        <!-- no need to add keyboarding handling as it is handled by the radio input itself -->
        <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
        <div
          (click)="clickPanel(item2, input2)"
          [id]="item2.toggleId"
          class="flex-grow-1 d-flex accordion-button align-center"
        >
          <input
            #input2
            [value]="items[1].value"
            class="form-check-input me-2 mt-0 ms-0"
            formControlName="option"
            id="option2-id"
            type="radio"
            name="option"
          />
          <label class="flex-grow-1 d-flex justify-content-between" for="option2-id"> <span>Second</span></label>
        </div>
      </h3>
      <div ngbAccordionCollapse>
        <div ngbAccordionBody>
          <ng-template>
            Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.
            Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan
            excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt
            you probably haven't heard of them accusamus labore sustainable VHS.
          </ng-template>
        </div>
      </div>
    </div>
    <div #item3="ngbAccordionItem" [disabled]="items[2].disabled" [ngbAccordionItem]="items[2].id">
      <h3 class="d-flex" ngbAccordionHeader>
        <!-- no need to add keyboarding handling as it is handled by the radio input itself -->
        <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
        <div
          (click)="clickPanel(item3, input3)"
          [class.disabled]="items[2].disabled"
          [id]="item3.toggleId"
          class="flex-grow-1 d-flex accordion-button align-center"
        >
          <input
            #input3
            [attr.disabled]="items[2].disabled"
            [class.disabled]="items[2].disabled"
            [value]="items[2].value"
            class="form-check-input me-2 mt-0 ms-0"
            formControlName="option"
            id="option3-id"
            type="radio"
            name="option"
          />
          <label class="flex-grow-1 d-flex justify-content-between" for="option3-id"> <span>Disabled</span></label>
        </div>
      </h3>
      <div ngbAccordionCollapse>
        <div ngbAccordionBody>
          <ng-template>
            Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
            officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3
            wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.
            Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan
            excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt
            you probably haven't heard of them accusamus labore sustainable VHS.
          </ng-template>
        </div>
      </div>
    </div>
  </div>
</form>
`},{name:`accordion-radio.ts`,code:`import { Component, inject } from '@angular/core';
import {
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';

@Component({
  selector: 'df-demo-accordion-deprecated-radio',
  templateUrl: './accordion-radio.html',
  imports: [
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,

    NgbAccordionBody,
    NgbAccordionCollapse,
    ReactiveFormsModule,
    DfInsertIconDirective,
    NgbAlert
  ]
})
export class DfdAccordionRadio {
  readonly items = [
    { id: 'panel1', value: 'option1', disabled: false },
    { id: 'panel2', value: 'option2', disabled: false },
    { id: 'panel3', value: 'option3', disabled: true }
  ];
  readonly formGroup = inject(NonNullableFormBuilder).group({ option: '' });

  // This method ensures the form value is patched in case the user's click was not perfect on the label or the radio
  onShow(id: string) {
    const openItem = this.items.find((item) => item.id === id)!;
    this.formGroup.patchValue({ option: openItem.value });
  }

  clickPanel(item: NgbAccordionItem, input: HTMLInputElement) {
    if (!item.disabled) {
      item.expand();
      input.focus();
    }
  }
}
`}];this.mainImport={name:`DfdAccordionRadio`,path:`accordion-radio`,tag:`df-demo-accordion-deprecated-radio`};this.componentName=`Accordion`}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-radio-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(n,a){n&1&&(fv(0,ot,1,0,`ng-template`,null,0,JN),lS(2,it,2,4,`df-portal-common-demo-compact`,1)(3,at,2,5,`df-portal-common-demo`,2)),n&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[Ae,j,L,en],encapsulation:2})}};function rt(e,r){if(e&1&&($s(0,`span`,12),wN(1),bd()),e&2){let n=WS().$implicit;ib(),EE(n.badgeValue)}}function ct(e,r){if(e&1&&($s(0,`div`)(1,`span`,16),wN(2),bd(),Nv(3,`br`),$s(4,`span`,16),wN(5),bd()()),e&2){let n=WS().$implicit;ib(2),EE(n.subtitle),ib(3),Od(` `,n.data)}}function dt(e,r){}function st(e,r){if(e&1){let n=TS();$s(0,`div`,6,0)(2,`h3`,7)(3,`div`,8),Zv(`click`,function(){Sp(n);let p=JS(1),A=JS(6);return!p.disabled&&p.expand(),Np(A.focus())}),$s(4,`div`,9)(5,`input`,10,1),p_(),bd(),$s(7,`label`,11)(8,`div`,9)(9,`span`),wN(10),bd(),lS(11,rt,2,1,`span`,12),bd()()(),lS(12,ct,6,2,`div`),bd()(),$s(13,`div`,13)(14,`div`,14),fv(15,dt,0,0,`ng-template`,15),bd()()()}if(e&2){let n=r.$implicit,a=JS(1);Sv(`ngbAccordionItem`,n.id),ib(3),Sv(`id`,a.toggleId),ib(2),Sv(`value`,n.value)(`id`,n.id+`input`),h_(),ib(2),Sv(`for`,n.id+`input`),ib(3),EE(n.name),ib(),dS(n.badgeValue!==void 0?11:-1),ib(),dS(n.data||n.subtitle?12:-1),ib(3),Sv(`ngComponentOutlet`,n.content)}}var Be=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-radio-custom-mastercard`]],decls:1,vars:0,template:function(n,a){n&1&&wN(0,`Components for Mastercard payment`)},encapsulation:2})}};var Ee=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-radio-custom-visa`]],decls:1,vars:0,template:function(n,a){n&1&&wN(0,`Components for Visa payment`)},encapsulation:2})}};var He=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-radio-custom-paypal`]],decls:1,vars:0,template:function(n,a){n&1&&wN(0,`Components for Paypal payment`)},encapsulation:2})}};var xe=class e{constructor(){this.items=[{id:`panel1`,name:`Mastercard`,value:`method1`,badgeValue:`Charging fees`,subtitle:`John Smith 05/28`,data:`XXXX.1234`,content:Be},{id:`panel2`,name:`Visa`,value:`method2`,badgeValue:`Charging fees`,content:Ee},{id:`panel3`,name:`Paypal`,value:`method3`,content:He}];this.formGroup=I$1(or).group({option:``})}onShow(r){let n=this.items.find(a=>a.id===r);this.formGroup.patchValue({option:n.value})}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-radio-custom`]],decls:14,vars:3,consts:[[`accordionItem`,`ngbAccordionItem`],[`input`,``],[`dfInsertAlertIcon`,``,1,`mb-7`,3,`dismissible`],[1,`my-4`],[3,`formGroup`],[`ngbAccordion`,``,`role`,`radiogroup`,`aria-label`,`Accordion radio group`,1,`df-accordion-radio`,`form-check`,`ps-0`,3,`show`,`closeOthers`],[3,`ngbAccordionItem`],[`ngbAccordionHeader`,``,1,`d-flex`],[1,`flex-grow-1`,`accordion-button`,`d-flex`,`flex-column`,`align-items-start`,3,`click`,`id`],[1,`d-flex`,`align-items-center`],[`formControlName`,`option`,`type`,`radio`,`name`,`option`,1,`form-check-input`,`me-2`,`mt-0`,`ms-0`,3,`value`,`id`],[1,`flex-grow-1`,3,`for`],[1,`badge`,`rounded-pill`,`bg-neutral`,`df-badge-sm`,`ms-3`],[`ngbAccordionCollapse`,``],[`ngbAccordionBody`,``],[3,`ngComponentOutlet`],[1,`fw-normal`]],template:function(n,a){n&1&&($s(0,`ngb-alert`,2),wN(1,`This demo does not use the accordion `),$s(2,`code`),wN(3,`toggle`),bd(),wN(4,` function but the `),$s(5,`code`),wN(6,`expand`),bd(),wN(7,` function to ensure correct radio button-like behavior. `),Nv(8,`hr`,3),wN(9,` Make sure to adapt it to suit your application's needs.
`),bd(),$s(10,`form`,4)(11,`div`,5),Zv(`show`,function(A){return a.onShow(A)}),hS(12,st,16,9,`div`,6,pS),bd()()),n&2&&(Sv(`dismissible`,!1),ib(10),Sv(`formGroup`,a.formGroup),ib(),Sv(`closeOthers`,!0),ib(),gS(a.items))},dependencies:[x,h,q,I,w,ar,nr,et$1,_n$1,Jn$1,er,hn$1,Mn$1,qt$1,J,i],encapsulation:2})}};function lt(e,r){e&1&&Nv(0,`df-demo-accordion-deprecated-radio-custom`)}function mt(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function ut(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`title`,n.title())(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var Ce=class e{constructor(){this.title=k$(`Custom selectable`);this.layout=k$(`default`);this.files=[{name:`accordion-radio-custom.html`,code:`<ngb-alert [dismissible]="false" class="mb-7" dfInsertAlertIcon
  >This demo does not use the accordion <code>toggle</code> function but the <code>expand</code> function to ensure
  correct radio button-like behavior.
  <hr class="my-4" />
  Make sure to adapt it to suit your application's needs.
</ngb-alert>
<form [formGroup]="formGroup">
  <div
    (show)="onShow($event)"
    [closeOthers]="true"
    class="df-accordion-radio form-check ps-0"
    ngbAccordion
    role="radiogroup"
    aria-label="Accordion radio group"
  >
    @for (item of items; track item) {
      <div #accordionItem="ngbAccordionItem" [ngbAccordionItem]="item.id">
        <h3 class="d-flex" ngbAccordionHeader>
          <!-- no need to add keyboarding handling as it is handled by the radio input itself -->
          <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
          <div
            (click)="!accordionItem.disabled && accordionItem.expand(); input.focus()"
            [id]="accordionItem.toggleId"
            class="flex-grow-1 accordion-button d-flex flex-column align-items-start"
          >
            <div class="d-flex align-items-center">
              <input
                #input
                [value]="item.value"
                class="form-check-input me-2 mt-0 ms-0"
                formControlName="option"
                [id]="item.id + 'input'"
                type="radio"
                name="option"
              />
              <label class="flex-grow-1" [for]="item.id + 'input'">
                <div class="d-flex align-items-center">
                  <span>{{ item.name }}</span>
                  @if (item.badgeValue !== undefined) {
                    <span class="badge rounded-pill bg-neutral df-badge-sm ms-3">{{ item.badgeValue }}</span>
                  }
                </div>
              </label>
            </div>
            @if (item.data || item.subtitle) {
              <div>
                <span class="fw-normal">{{ item.subtitle }}</span>
                <br />
                <span class="fw-normal"> {{ item.data }}</span>
              </div>
            }
          </div>
        </h3>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody>
            <ng-template [ngComponentOutlet]="item.content" />
          </div>
        </div>
      </div>
    }
  </div>
</form>
`},{name:`accordion-radio-custom.ts`,code:`import { Component, inject, Type } from '@angular/core';
import {
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { NgComponentOutlet } from '@angular/common';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';

@Component({
  selector: 'df-demo-accordion-deprecated-radio-custom-mastercard',
  template: \`Components for Mastercard payment\`
})
class MastercardComponent {}

@Component({
  selector: 'df-demo-accordion-deprecated-radio-custom-visa',
  template: \`Components for Visa payment\`
})
class VisaComponent {}

@Component({
  selector: 'df-demo-accordion-deprecated-radio-custom-paypal',
  template: \`Components for Paypal payment\`
})
class PaypalComponent {}

type CardOption = {
  id: string;
  name: string;
  value: string;
  badgeValue?: string;
  subtitle?: string;
  data?: string;
  content: Type<any>;
};

@Component({
  selector: 'df-demo-accordion-deprecated-radio-custom',
  templateUrl: './accordion-radio-custom.html',
  imports: [
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionBody,
    NgbAccordionCollapse,
    ReactiveFormsModule,
    NgComponentOutlet,
    NgbAlert,
    DfInsertIconDirective
  ]
})
export class DfdAccordionRadioCustom {
  readonly items: CardOption[] = [
    {
      id: 'panel1',
      name: 'Mastercard',
      value: 'method1',
      badgeValue: 'Charging fees',
      subtitle: 'John Smith 05/28',
      data: 'XXXX.1234',
      content: MastercardComponent
    },
    { id: 'panel2', name: 'Visa', value: 'method2', badgeValue: 'Charging fees', content: VisaComponent },
    { id: 'panel3', name: 'Paypal', value: 'method3', content: PaypalComponent }
  ];
  readonly formGroup = inject(NonNullableFormBuilder).group({ option: '' });

  // This method ensures the form value is patched in case the user's click was not perfect on the label or the radio
  onShow(id: string) {
    const openItem = this.items.find((item) => item.id === id)!;
    this.formGroup.patchValue({ option: openItem.value });
  }
}
`}];this.mainImport={name:`DfdAccordionRadioCustom`,path:`accordion-radio-custom`,tag:`df-demo-accordion-deprecated-radio-custom`};this.componentName=`Accordion`}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-radio-custom-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(n,a){n&1&&(fv(0,lt,1,0,`ng-template`,null,0,JN),lS(2,mt,2,4,`df-portal-common-demo-compact`,1)(3,ut,2,5,`df-portal-common-demo`,2)),n&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[xe,j,L,en],encapsulation:2})}};function pt(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function bt(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function ft(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}var we=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-static`]],decls:22,vars:3,consts:[[`ngbAccordion`,``,3,`closeOthers`],[`ngbAccordionItem`,``,3,`collapsed`],[`ngbAccordionHeader`,``],[`ngbAccordionButton`,``],[`ngbAccordionCollapse`,``],[`ngbAccordionBody`,``],[`ngbAccordionItem`,``],[`ngbAccordionItem`,``,3,`disabled`]],template:function(n,a){n&1&&($s(0,`div`,0)(1,`div`,1)(2,`h3`,2)(3,`button`,3),wN(4,`Simple`),bd()(),$s(5,`div`,4)(6,`div`,5),fv(7,pt,1,0,`ng-template`),bd()()(),$s(8,`div`,6)(9,`h3`,2)(10,`button`,3),wN(11,`Hover`),bd()(),$s(12,`div`,4)(13,`div`,5),fv(14,bt,1,0,`ng-template`),bd()()(),$s(15,`div`,7)(16,`h3`,2)(17,`button`,3),wN(18,`Disabled`),bd()(),$s(19,`div`,4)(20,`div`,5),fv(21,ft,1,0,`ng-template`),bd()()()()),n&2&&(Sv(`closeOthers`,!0),ib(),Sv(`collapsed`,!1),ib(14),Sv(`disabled`,!0))},dependencies:[E,x,h,q,I,w],encapsulation:2})}};function gt(e,r){e&1&&Nv(0,`df-demo-accordion-deprecated-static`)}function ht(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function yt(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`title`,n.title())(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var _e=class e{constructor(){this.title=k$(`One open panel at a time`);this.layout=k$(`default`);this.files=[{name:`accordion-static.html`,code:`<div ngbAccordion [closeOthers]="true">
  <div [collapsed]="false" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Simple</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Hover</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div [disabled]="true" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Disabled</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>
`},{name:`accordion-static.ts`,code:`import { Component } from '@angular/core';
import {
  NgbAccordionButton,
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionToggle,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'df-demo-accordion-deprecated-static',
  templateUrl: './accordion-static.html',
  imports: [
    NgbAccordionButton,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionToggle,
    NgbAccordionBody,
    NgbAccordionCollapse
  ]
})
export class NgbdAccordionStatic {}
`}];this.mainImport={name:`NgbdAccordionStatic`,path:`accordion-static`,tag:`df-demo-accordion-deprecated-static`};this.componentName=`Accordion`}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-static-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(n,a){n&1&&(fv(0,gt,1,0,`ng-template`,null,0,JN),lS(2,ht,2,4,`df-portal-common-demo-compact`,1)(3,yt,2,5,`df-portal-common-demo`,2)),n&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[we,j,L,en],encapsulation:2})}};function vt(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function At(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}var De=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-toggle`]],decls:21,vars:0,consts:[[`acc`,`ngbAccordion`],[`ngbAccordion`,``],[`ngbAccordionItem`,`first`],[`ngbAccordionHeader`,``],[`ngbAccordionButton`,``],[`ngbAccordionCollapse`,``],[`ngbAccordionBody`,``],[`ngbAccordionItem`,`second`],[1,`btn`,`btn-sm`,`btn-outline-primary`,`me-2`,3,`click`]],template:function(n,a){if(n&1){let p=TS();$s(0,`div`,1,0)(2,`div`,2)(3,`h3`,3)(4,`button`,4),wN(5,`First`),bd()(),$s(6,`div`,5)(7,`div`,6),fv(8,vt,1,0,`ng-template`),bd()()(),$s(9,`div`,7)(10,`h3`,3)(11,`button`,4),wN(12,`Second`),bd()(),$s(13,`div`,5)(14,`div`,6),fv(15,At,1,0,`ng-template`),bd()()()(),Nv(16,`hr`),$s(17,`button`,8),Zv(`click`,function(){Sp(p);let N=JS(1);return Np(N.toggle(`first`))}),wN(18,`Toggle first`),bd(),$s(19,`button`,8),Zv(`click`,function(){Sp(p);let N=JS(1);return Np(N.toggle(`second`))}),wN(20,`Toggle second`),bd()}},dependencies:[E,x,h,q,I,w],encapsulation:2})}};function Nt(e,r){e&1&&Nv(0,`df-demo-accordion-deprecated-toggle`)}function xt(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Ct(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`title`,n.title())(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var Se=class e{constructor(){this.title=k$(`Custom triggers`);this.layout=k$(`default`);this.files=[{name:`accordion-toggle.html`,code:`<div ngbAccordion #acc="ngbAccordion">
  <div ngbAccordionItem="first">
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>First</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem="second">
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton>Second</button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>

<hr />

<button class="btn btn-sm btn-outline-primary me-2" (click)="acc.toggle('first')">Toggle first</button>
<button class="btn btn-sm btn-outline-primary me-2" (click)="acc.toggle('second')">Toggle second</button>
`},{name:`accordion-toggle.ts`,code:`import { Component } from '@angular/core';
import {
  NgbAccordionButton,
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionToggle,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'df-demo-accordion-deprecated-toggle',
  templateUrl: './accordion-toggle.html',
  imports: [
    NgbAccordionButton,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionToggle,
    NgbAccordionBody,
    NgbAccordionCollapse
  ]
})
export class NgbdAccordionToggle {}
`}];this.mainImport={name:`NgbdAccordionToggle`,path:`accordion-toggle`,tag:`df-demo-accordion-deprecated-toggle`};this.componentName=`Accordion`}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-toggle-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(n,a){n&1&&(fv(0,Nt,1,0,`ng-template`,null,0,JN),lS(2,xt,2,4,`df-portal-common-demo-compact`,1)(3,Ct,2,5,`df-portal-common-demo`,2)),n&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[De,j,L,en],encapsulation:2})}};function wt(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function _t(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function Dt(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function St(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function kt(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}function It(e,r){e&1&&wN(0,` Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS. `)}var ke=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-with-numbers`]],decls:60,vars:4,consts:[[`ngbAccordion`,``],[`ngbAccordionItem`,``,3,`collapsed`],[`ngbAccordionHeader`,``],[`ngbAccordionButton`,``,1,`me-auto`,`d-inline-block`],[1,`me-1`,`df-accordion-number`],[`ngbAccordionCollapse`,``],[`ngbAccordionBody`,``],[`ngbAccordionItem`,``,3,`disabled`],[`ngbAccordionItem`,``],[1,`me-4`,`df-accordion-number`],[1,`me-2`,`df-accordion-number`]],template:function(n,a){n&1&&(wN(0,`For long text formats
`),$s(1,`div`,0)(2,`div`,1)(3,`h3`,2)(4,`button`,3)(5,`span`,4),wN(6,`01.`),bd(),wN(7,`Simple `),bd()(),$s(8,`div`,5)(9,`div`,6),fv(10,wt,1,0,`ng-template`),bd()()(),$s(11,`div`,7)(12,`h3`,2)(13,`button`,3)(14,`span`,4),wN(15,`02.`),bd(),wN(16,`Disabled `),bd()(),$s(17,`div`,5)(18,`div`,6),fv(19,_t,1,0,`ng-template`),bd()()(),$s(20,`div`,8)(21,`h3`,2)(22,`button`,3)(23,`span`,4),wN(24,`10.`),bd(),wN(25,`Focus `),bd()(),$s(26,`div`,5)(27,`div`,6),fv(28,Dt,1,0,`ng-template`),bd()()()(),Nv(29,`br`),wN(30,`
For short text formats
`),Nv(31,`br`),$s(32,`div`,0)(33,`div`,1)(34,`h3`,2)(35,`button`,3)(36,`span`,9),wN(37,`1.`),bd(),wN(38,`Simple `),bd()(),$s(39,`div`,5)(40,`div`,6),fv(41,St,1,0,`ng-template`),bd()()(),$s(42,`div`,7)(43,`h3`,2)(44,`button`,3)(45,`span`,9),wN(46,`2.`),bd(),wN(47,`Disabled `),bd()(),$s(48,`div`,5)(49,`div`,6),fv(50,kt,1,0,`ng-template`),bd()()(),$s(51,`div`,8)(52,`h3`,2)(53,`button`,3)(54,`span`,10),wN(55,`10.`),bd(),wN(56,`Focus `),bd()(),$s(57,`div`,5)(58,`div`,6),fv(59,It,1,0,`ng-template`),bd()()()()),n&2&&(ib(2),Sv(`collapsed`,!1),ib(9),Sv(`disabled`,!0),ib(22),Sv(`collapsed`,!1),ib(9),Sv(`disabled`,!0))},dependencies:[E,x,h,q,I,w],encapsulation:2})}};function qt(e,r){e&1&&Nv(0,`df-demo-accordion-deprecated-with-numbers`)}function Tt(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function Bt(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let n=WS(),a=JS(1);Sv(`title`,n.title())(`files`,n.files)(`mainImport`,n.mainImport)(`componentName`,n.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var Ie=class e{constructor(){this.title=k$(`With numbers`);this.layout=k$(`default`);this.files=[{name:`accordion-withnumbers.html`,code:`For long text formats
<div ngbAccordion>
  <div [collapsed]="false" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton class="me-auto d-inline-block">
        <span class="me-1 df-accordion-number">01.</span>Simple
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div [disabled]="true" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button class="me-auto d-inline-block" ngbAccordionButton>
        <span class="me-1 df-accordion-number">02.</span>Disabled
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button class="me-auto d-inline-block" ngbAccordionButton>
        <span class="me-1 df-accordion-number">10.</span>Focus
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>
<br />
For short text formats
<br />
<div ngbAccordion>
  <div [collapsed]="false" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button ngbAccordionButton class="me-auto d-inline-block">
        <span class="me-4 df-accordion-number">1.</span>Simple
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div [disabled]="true" ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button class="me-auto d-inline-block" ngbAccordionButton>
        <span class="me-4 df-accordion-number">2.</span>Disabled
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
  <div ngbAccordionItem>
    <h3 ngbAccordionHeader>
      <button class="me-auto d-inline-block" ngbAccordionButton>
        <span class="me-2 df-accordion-number">10.</span>Focus
      </button>
    </h3>
    <div ngbAccordionCollapse>
      <div ngbAccordionBody>
        <ng-template>
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon
          officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf
          moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim
          keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur
          butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably
          haven't heard of them accusamus labore sustainable VHS.
        </ng-template>
      </div>
    </div>
  </div>
</div>
`},{name:`accordion-withnumbers.ts`,code:`import { Component } from '@angular/core';
import {
  NgbAccordionButton,
  NgbAccordionDirective,
  NgbAccordionItem,
  NgbAccordionHeader,
  NgbAccordionToggle,
  NgbAccordionBody,
  NgbAccordionCollapse
} from '@ng-bootstrap/ng-bootstrap/accordion';

@Component({
  selector: 'df-demo-accordion-deprecated-with-numbers',
  templateUrl: './accordion-withnumbers.html',
  imports: [
    NgbAccordionButton,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionToggle,
    NgbAccordionBody,
    NgbAccordionCollapse
  ]
})
export class NgbdAccordionWithnumbers {}
`}];this.mainImport={name:`NgbdAccordionWithnumbers`,path:`accordion-withnumbers`,tag:`df-demo-accordion-deprecated-with-numbers`};this.componentName=`Accordion`}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-accordion-deprecated-with-numbers-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(n,a){n&1&&(fv(0,qt,1,0,`ng-template`,null,0,JN),lS(2,Tt,2,4,`df-portal-common-demo-compact`,1)(3,Bt,2,5,`df-portal-common-demo`,2)),n&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[ke,j,L,en],encapsulation:2})}};var Fe=class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`md-route-components-accordion-deprecated-examples`]],decls:218,vars:0,consts:[[`routerLink`,`/components/collapse`],[`routerLink`,`/components/link`],[`routerLink`,`/components/button`],[1,`mb-5`],[`routerLink`,`/components/icon`]],template:function(n,a){n&1&&(Nv(0,`df-demo-accordion-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Use it when people need only a few key pieces of content on a single page. By hiding most of the content, users can spend their time more efficiently focused on the few topics that matter.`),bd(),wN(8,`
`),$s(9,`li`),wN(10,`Have a `),$s(11,`strong`),wN(12,`clear title for each section`),bd(),wN(13,`.`),bd(),wN(14,`
`),$s(15,`li`),wN(16,`Use it for `),$s(17,`strong`),wN(18,`at least 2 sections`),bd(),wN(19,` of content.`),bd(),wN(20,`
`),$s(21,`li`),wN(22,`Only use `),$s(23,`strong`),wN(24,`relevant content`),bd(),wN(25,` in the expanded section to `),$s(26,`strong`),wN(27,`avoid unnecessary scrolling`),bd(),wN(28,`.`),bd(),wN(29,`
`),$s(30,`li`),wN(31,`Use `),$s(32,`a`,0),wN(33,`collapsed`),bd(),wN(34,` as the default state with all content panels closed. Starting in a collapsed state gives the user a high level overview of the available information.`),bd(),wN(35,`
`),$s(36,`li`),wN(37,`Split the section content into paragraphs and include sub-headers if needed.`),bd(),wN(38,`
`),bd(),wN(39,`
`),bd(),wN(40,`
`),$s(41,`df-md-donts`)(42,`ul`),wN(43,`
`),$s(44,`li`),wN(45,`Don't use accordion when it's `),$s(46,`strong`),wN(47,`nested inside another accordion`),bd(),wN(48,`.`),bd(),wN(49,`
`),$s(50,`li`),wN(51,`Don't use accordion if people need to open the majority of sections to have their questions answered, or to get the full story.`),bd(),wN(52,`
`),$s(53,`li`),wN(54,`Don't add an action (for example: a `),$s(55,`a`,1),wN(56,`link`),bd(),wN(57,` or `),$s(58,`a`,2),wN(59,`button`),bd(),wN(60,`) in the accordion header, as it is fully clickable.`),bd(),wN(61,`
`),$s(62,`li`),wN(63,`Avoid adding too many sections. Group them in categories by adding a title.`),bd(),wN(64,`
`),$s(65,`li`),wN(66,`Avoid `),$s(67,`strong`),wN(68,`nested accordions`),bd(),wN(69,` because they increase the cognitive load for users.`),bd(),wN(70,`
`),bd(),wN(71,`
`),bd(),wN(72,`
`),bd(),Nv(73,`df-demo-accordion-deprecated-reverse-wrapped`)(74,`df-demo-accordion-deprecated-with-separator-wrapped`)(75,`df-demo-accordion-deprecated-sizes-wrapped`)(76,`df-demo-accordion-deprecated-subtitles-wrapped`),$s(77,`df-md-col-2`),wN(78,`
`),$s(79,`df-md-dos`)(80,`ul`),wN(81,`
`),$s(82,`li`),wN(83,`Use subtitles that are as short as possible. If it's not possible, display them below the accordion title.`),bd(),wN(84,`
`),bd(),wN(85,`
`),bd(),wN(86,`
`),$s(87,`df-md-donts`)(88,`div`,3),wN(89,`N/A`),bd()(),wN(90,`
`),bd(),Nv(91,`df-demo-accordion-deprecated-icons-wrapped`),$s(92,`df-md-col-2`),wN(93,`
`),$s(94,`df-md-dos`)(95,`ul`),wN(96,`
`),$s(97,`li`),wN(98,`Only display meaningful/standards `),$s(99,`a`,4),wN(100,`icons`),bd(),wN(101,`, that can shorten the understanding time.`),bd(),wN(102,`
`),bd(),wN(103,`
`),bd(),wN(104,`
`),$s(105,`df-md-donts`)(106,`ul`),wN(107,`
`),$s(108,`li`),wN(109,`Avoid changing the `),$s(110,`a`,4),wN(111,`icon`),bd(),wN(112,` position.`),bd(),wN(113,`
`),$s(114,`li`),wN(115,`Don't use `),$s(116,`a`,4),wN(117,`icons`),bd(),wN(118,` alone without a label.`),bd(),wN(119,`
`),bd(),wN(120,`
`),bd(),wN(121,`
`),bd(),Nv(122,`df-demo-accordion-deprecated-radio-wrapped`),$s(123,`df-md-col-2`),wN(124,`
`),$s(125,`df-md-dos`)(126,`ul`),wN(127,`
`),$s(128,`li`),wN(129,`Ensure only one accordion item can be selected at a time, reflecting the behavior of radio buttons.`),bd(),wN(130,`
`),$s(131,`li`),wN(132,`Automatically collapse the previously expanded section when a new one is selected.`),bd(),wN(133,`
`),bd(),wN(134,`
`),bd(),wN(135,`
`),$s(136,`df-md-donts`)(137,`ul`),wN(138,`
`),$s(139,`li`),wN(140,`Avoid adding too many items. Group them into categories by adding titles.`),bd(),wN(141,`
`),bd(),wN(142,`
`),bd(),wN(143,`
`),bd(),Nv(144,`df-demo-accordion-deprecated-radio-custom-wrapped`),$s(145,`df-md-col-2`),wN(146,`
`),$s(147,`df-md-dos`)(148,`ul`),wN(149,`
`),$s(150,`li`),wN(151,`Use this variant only if it aligns with design standards for specific use cases (e.g., payment methods).`),bd(),wN(152,`
`),$s(153,`li`),wN(154,`Use basic badges in the accordion header for informational purposes only.`),bd(),wN(155,`
`),$s(156,`li`)(157,`strong`),wN(158,`Ensure that the elements added to the header contrast with the background`),bd(),wN(159,` colours in the hovered and selected states.`),bd(),wN(160,`
`),bd(),wN(161,`
`),bd(),wN(162,`
`),$s(163,`df-md-donts`)(164,`ul`),wN(165,`
`),$s(166,`li`),wN(167,`Don't add large logos within the accordion header.`),bd(),wN(168,`
`),$s(169,`li`),wN(170,`Don't use interactive element within the accordion header.`),bd(),wN(171,`
`),bd(),wN(172,`
`),bd(),wN(173,`
`),bd(),Nv(174,`df-demo-accordion-deprecated-static-wrapped`),$s(175,`df-md-col-2`),wN(176,`
`),$s(177,`df-md-dos`)(178,`div`,3),wN(179,`N/A`),bd()(),wN(180,`
`),$s(181,`df-md-donts`)(182,`ul`),wN(183,`
`),$s(184,`li`),wN(185,`Avoid using on mobile, as the overall content "movement" that occurs when opening a section and closing another can be disturbing for the user.`),bd(),wN(186,`
`),bd(),wN(187,`
`),bd(),wN(188,`
`),bd(),Nv(189,`df-demo-accordion-deprecated-toggle-wrapped`)(190,`df-demo-accordion-deprecated-with-numbers-wrapped`),$s(191,`df-md-col-2`),wN(192,`
`),$s(193,`df-md-dos`)(194,`ul`),wN(195,`
`),$s(196,`li`)(197,`strong`),wN(198,`From 1 to 9 items`),bd(),wN(199,` (like instructions or How-to’s), use `),$s(200,`strong`),wN(201,`1. / 2. / 3.`),bd(),wN(202,` for each section.`),bd(),wN(203,`
`),$s(204,`li`)(205,`strong`),wN(206,`For more than 10 items`),bd(),wN(207,` (like chapters in a document), use `),$s(208,`strong`),wN(209,`01. / 02. / 03.`),bd(),wN(210,` for each section.`),bd(),wN(211,`
`),bd(),wN(212,`
`),bd(),wN(213,`
`),$s(214,`df-md-donts`)(215,`div`,3),wN(216,`N/A`),bd()(),wN(217,`
`),bd())},dependencies:[se,c,_,Lt,h$1,me,pe,fe,he,ve,Ne,Ce,_e,Se,Ie],encapsulation:2})}};export{Fe as default};