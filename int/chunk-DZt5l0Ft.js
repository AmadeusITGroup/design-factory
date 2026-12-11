import{n as p,t as f}from"./chunk-O9Z6dJ77.js";import"./chunk-DqD6UrTE.js";import"./chunk-D-e29OsN.js";import{n as j,t as L}from"./chunk-CgQpYPvy.js";import{r as h,t as _$1}from"./chunk-D2KhwLYk.js";import{t as c}from"./chunk-CBBob1H3.js";import"./chunk-B_nwdTiF.js";import{t as a}from"./chunk-B1717pHL.js";import{$a as Sv,$s as wN,Aa as Nd,Ba as Pv,Ca as Lo,Co as Yf,Ea as Mv,Go as ce$1,Ho as bd,Ia as Ov,Io as _o,K as rr,Ma as Nv,Ms as pS,No as Zv,Ns as p_,Oa as ND,Oi as en$1,Oo as ZS,Po as _N,Qa as Sp,Qs as wE,Ri as $$,Sa as LN,Ss as le,Uo as cE,Vi as $s,Vs as sM,Wi as AT,Xo as eE,Ya as SD,Yo as dS,Ys as uv,Zn as M,_s as k$,as as gt$1,bo as YS,ca as I,di as Lt$1,ea as Fe,fs as ib,go as Xv,io as Tg,ja as Np,js as pN,ko as ZT,lo as VN,ls as h_,ma as JS,ms as it,n as Te$1,no as TS,ns as gS,oa as Ht$1,pa as JN,po as WS,qo as dM,rs as ga,ss as hS,st as mt$1,ti as U,to as TE,ts as fv,vs as ko,xs as lS}from"./main-ICBTC4J6.js";import{m as ao,u as Ps,v as ir}from"./chunk-BD6xlsd3.js";var me=(()=>{class e{constructor(){this._ngbConfig=I(a),this.destroyOnHide=!0,this.orientation=`horizontal`,this.roles=`tablist`,this.keyboard=!0}get animation(){return this._animation??this._ngbConfig.animation}set animation(t){this._animation=t}static{this.ɵfac=function(o){return new(o||e)}}static{this.ɵprov=ko({token:e,factory:e.ɵfac})}}return e})();var st=e=>Ps(e)&&e!==``;var mt=0;var T=(()=>{class e{constructor(){this.templateRef=I(_o)}static{this.ɵfac=function(o){return new(o||e)}}static{this.ɵdir=dM({type:e,selectors:[[`ng-template`,`ngbNavContent`,``]]})}}return e})();var A=(()=>{class e{constructor(t){this.role=t,this.nav=I(C)}static{this.ɵfac=function(o){return new(o||e)(Tg(`role`))}}static{this.ɵdir=dM({type:e,selectors:[[``,`ngbNavItem`,``,5,`ng-container`]],hostVars:1,hostBindings:function(o,l){o&2&&Mv(`role`,l.role?l.role:l.nav.roles?`presentation`:void 0)}})}}return e})();var _=(()=>{class e{constructor(){this._nav=I(C),this._nativeElement=I(Lo).nativeElement,this.disabled=!1,this.shown=new gt$1,this.hidden=new gt$1}ngOnInit(){Ps(this.domId)||(this.domId=`ngb-nav-${mt++}`)}get active(){return this._nav.activeId===this.id}get id(){return st(this._id)?this._id:this.domId}get panelDomId(){return`${this.domId}-panel`}isPanelInDom(){return(Ps(this.destroyOnHide)?!this.destroyOnHide:!this._nav.destroyOnHide)||this.active}isNgContainer(){return this._nativeElement.nodeType===Node.COMMENT_NODE}static{this.ɵfac=function(o){return new(o||e)}}static{this.ɵdir=dM({type:e,selectors:[[``,`ngbNavItem`,``]],contentQueries:function(o,l,g){if(o&1&&Xv(g,T,4),o&2){let p;YS(p=ZS())&&(l.contentTpl=p.first)}},hostAttrs:[1,`nav-item`],inputs:{destroyOnHide:`destroyOnHide`,disabled:`disabled`,domId:`domId`,_id:[0,`ngbNavItem`,`_id`]},outputs:{shown:`shown`,hidden:`hidden`},exportAs:[`ngbNavItem`]})}}return e})();var C=(()=>{class e{constructor(t){this.role=t,this._config=I(me),this._cd=I($$),this._document=I(Ht$1),this._nativeElement=I(Lo).nativeElement,this.destroyRef=I(le),this._navigatingWithKeyboard=!1,this.activeIdChange=new gt$1,this.animation=this._config.animation,this.destroyOnHide=this._config.destroyOnHide,this.orientation=this._config.orientation,this.roles=this._config.roles,this.keyboard=this._config.keyboard,this.shown=new gt$1,this.hidden=new gt$1,this.navItemChange$=new ce$1,this.navChange=new gt$1}click(t){t.disabled||this._updateActiveId(t.id)}onFocusout({relatedTarget:t}){this._nativeElement.contains(t)||(this._navigatingWithKeyboard=!1)}onKeyDown(t){if(this.roles!==`tablist`||!this.keyboard)return;let o=this.links.filter(p=>!p.navItem.disabled),{length:l}=o,g=-1;if(o.forEach((p,M)=>{p.nativeElement===this._document.activeElement&&(g=M)}),l){switch(t.key){case`ArrowUp`:case`ArrowLeft`:g=(g-1+l)%l;break;case`ArrowRight`:case`ArrowDown`:g=(g+1)%l;break;case`Home`:g=0;break;case`End`:g=l-1}this.keyboard===`changeWithArrows`&&this.select(o[g].navItem.id),o[g].nativeElement.focus(),this._navigatingWithKeyboard=!0,t.preventDefault()}}select(t){this._updateActiveId(t,!1)}ngAfterContentInit(){if(!Ps(this.activeId)){let t=this.items.first?this.items.first.id:null;st(t)&&(this._updateActiveId(t,!1),this._cd.detectChanges())}this.items.changes.pipe(U(this.destroyRef)).subscribe(()=>this._notifyItemChanged(this.activeId))}ngOnChanges({activeId:t}){t&&!t.firstChange&&this._notifyItemChanged(t.currentValue)}_updateActiveId(t,o=!0){if(this.activeId!==t){let l=!1;o&&this.navChange.emit({activeId:this.activeId,nextId:t,preventDefault:()=>{l=!0}}),l||(this.activeId=t,this.activeIdChange.emit(t),this._notifyItemChanged(t))}}_notifyItemChanged(t){this.navItemChange$.next(this._getItemById(t))}_getItemById(t){return this.items&&this.items.find(o=>o.id===t)||null}static{this.ɵfac=function(o){return new(o||e)(Tg(`role`))}}static{this.ɵdir=dM({type:e,selectors:[[``,`ngbNav`,``]],contentQueries:function(o,l,g){if(o&1&&Xv(g,_,4)(g,k,5),o&2){let p;YS(p=ZS())&&(l.items=p),YS(p=ZS())&&(l.links=p)}},hostAttrs:[1,`nav`],hostVars:4,hostBindings:function(o,l){o&1&&Zv(`keydown.arrowLeft`,function(p){return l.onKeyDown(p)})(`keydown.arrowRight`,function(p){return l.onKeyDown(p)})(`keydown.arrowDown`,function(p){return l.onKeyDown(p)})(`keydown.arrowUp`,function(p){return l.onKeyDown(p)})(`keydown.Home`,function(p){return l.onKeyDown(p)})(`keydown.End`,function(p){return l.onKeyDown(p)})(`focusout`,function(p){return l.onFocusout(p)}),o&2&&(Mv(`aria-orientation`,l.orientation===`vertical`&&l.roles===`tablist`?`vertical`:void 0)(`role`,l.role?l.role:l.roles?`tablist`:void 0),cE(`flex-column`,l.orientation===`vertical`))},inputs:{activeId:`activeId`,animation:`animation`,destroyOnHide:`destroyOnHide`,orientation:`orientation`,roles:`roles`,keyboard:`keyboard`},outputs:{activeIdChange:`activeIdChange`,shown:`shown`,hidden:`hidden`,navChange:`navChange`},exportAs:[`ngbNav`],features:[AT]})}}return e})();var k=(()=>{class e{constructor(t){this.role=t,this.navItem=I(_),this.nav=I(C),this.nativeElement=I(Lo).nativeElement}get tabindex(){return this.nav.keyboard===!1?this.navItem.disabled?-1:void 0:this.nav._navigatingWithKeyboard||this.navItem.disabled||!this.navItem.active?-1:void 0}static{this.ɵfac=function(o){return new(o||e)(Tg(`role`))}}static{this.ɵdir=dM({type:e,selectors:[[``,`ngbNavLink`,``]],hostAttrs:[1,`nav-link`],hostVars:12,hostBindings:function(o,l){o&2&&(Pv(`id`,l.navItem.domId),Mv(`role`,l.role?l.role:l.nav.roles?`tab`:void 0)(`tabindex`,l.tabindex)(`aria-controls`,l.navItem.isPanelInDom()?l.navItem.panelDomId:null)(`aria-selected`,l.navItem.active)(`aria-disabled`,l.navItem.disabled),cE(`nav-item`,l.navItem.isNgContainer())(`active`,l.navItem.active)(`disabled`,l.navItem.disabled))}})}}return e})();var E=(()=>{class e extends k{static{this.ɵfac=(()=>{let t;return function(l){return(t||(t=ZT(e)))(l||e)}})()}static{this.ɵdir=dM({type:e,selectors:[[`a`,`ngbNavLink`,``]],hostAttrs:[`href`,``],hostBindings:function(o,l){o&1&&Zv(`click`,function(p){return l.nav.click(l.navItem),p.preventDefault()})},features:[uv]})}}return e})();var ct=({classList:e})=>(e.remove(`show`),()=>e.remove(`active`));var pt=(e,r)=>{r&&ao(e),e.classList.add(`show`)};var lt=(()=>{class e{constructor(){this.nativeElement=I(Lo).nativeElement}static{this.ɵfac=function(o){return new(o||e)}}static{this.ɵdir=dM({type:e,selectors:[[``,`ngbNavPane`,``]],hostAttrs:[1,`tab-pane`],hostVars:5,hostBindings:function(o,l){o&2&&(Pv(`id`,l.item.panelDomId),Mv(`role`,l.role?l.role:l.nav.roles?`tabpanel`:void 0)(`aria-labelledby`,l.item.domId),cE(`fade`,l.nav.animation))},inputs:{item:`item`,nav:`nav`,role:`role`}})}}return e})();var R=(()=>{class e{constructor(){this._cd=I($$),this._ngZone=I(Fe),this._activePane=null}isPanelTransitioning(t){return this._activePane?.item===t}ngAfterViewInit(){this._updateActivePane(),this.nav.navItemChange$.pipe(U(this.nav.destroyRef),ND(this._activePane?.item||null),Yf(),SD(1)).subscribe(t=>{let o={animation:this.nav.animation,runningTransition:`stop`};this._cd.detectChanges(),this._activePane?ir(this._ngZone,this._activePane.nativeElement,ct,o).subscribe(()=>{let l=this._activePane?.item;this._activePane=this._getPaneForItem(t),this._cd.markForCheck(),this._activePane&&(this._activePane.nativeElement.classList.add(`active`),ir(this._ngZone,this._activePane.nativeElement,pt,o).subscribe(()=>{t&&(t.shown.emit(),this.nav.shown.emit(t.id))})),l&&(l.hidden.emit(),this.nav.hidden.emit(l.id))}):this._updateActivePane()})}_updateActivePane(){this._activePane=this._getActivePane(),this._activePane?.nativeElement.classList.add(`show`,`active`)}_getPaneForItem(t){return this._panes&&this._panes.find(o=>o.item===t)||null}_getActivePane(){return this._panes&&this._panes.find(t=>t.item.active)||null}static{this.ɵfac=function(o){return new(o||e)}}static{this.ɵcmp=(function(){let t=p=>({$implicit:p});function o(p,M){}function l(p,M){if(p&1&&($s(0,`div`,0),fv(1,o,0,0,`ng-template`,1),bd()),p&2){let L=WS().$implicit,B=WS();Sv(`item`,L)(`nav`,B.nav)(`role`,B.paneRole),ib(),Sv(`ngTemplateOutlet`,L.contentTpl?.templateRef||null)(`ngTemplateOutletContext`,VN(5,t,L.active||B.isPanelTransitioning(L)))}}function g(p,M){if(p&1&&lS(0,l,2,7,`div`,0),p&2){let L=M.$implicit,B=WS();dS(L.isPanelInDom()||B.isPanelTransitioning(L)?0:-1)}}return sM({type:e,selectors:[[``,`ngbNavOutlet`,``]],viewQuery:function(M,L){if(M&1&&eE(lt,5),M&2){let B;YS(B=ZS())&&(L._panes=B)}},hostAttrs:[1,`tab-content`],inputs:{paneRole:`paneRole`,nav:[0,`ngbNavOutlet`,`nav`]},decls:2,vars:0,consts:[[`ngbNavPane`,``,3,`item`,`nav`,`role`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(M,L){M&1&&hS(0,g,1,1,null,null,pS),M&2&&gS(L.nav.items)},dependencies:[lt,en$1],encapsulation:2})})()}}return e})();function dt(e,r){e&1&&($s(0,`p`),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}function ut(e,r){e&1&&(wN(0,`Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. `),$s(1,`p`),wN(2,` Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park. `),bd())}function bt(e,r){e&1&&($s(0,`p`),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}function gt(e,r){e&1&&wN(0,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `)}function vt(e,r){e&1&&wN(0,`Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park. `)}function ft(e,r){e&1&&wN(0,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `)}var ce=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-basic`]],decls:31,vars:4,consts:[[`nav`,`ngbNav`],[`nav2`,`ngbNav`],[`ngbNav`,``,1,`nav-tabs`],[`ngbNavItem`,``],[`ngbNavLink`,``],[`ngbNavContent`,``],[`ngbNavItem`,``,3,`disabled`],[3,`ngbNavOutlet`],[1,`secondary`]],template:function(t,o){if(t&1&&($s(0,`ul`,2,0)(2,`li`,3)(3,`a`,4),wN(4,`Simple`),bd(),fv(5,dt,2,0,`ng-template`,5),bd(),$s(6,`li`,3)(7,`a`,4),wN(8,`Title`),bd(),fv(9,ut,3,0,`ng-template`,5),bd(),$s(10,`li`,6)(11,`a`,4),wN(12,`Disabled`),bd(),fv(13,bt,2,0,`ng-template`,5),bd()(),Nv(14,`div`,7),$s(15,`div`,8)(16,`ul`,2,1)(18,`li`,3)(19,`a`,4),wN(20,`Simple secondary`),bd(),fv(21,gt,1,0,`ng-template`,5),bd(),$s(22,`li`,3)(23,`a`,4),wN(24,`Title`),bd(),fv(25,vt,1,0,`ng-template`,5),bd(),$s(26,`li`,6)(27,`a`,4),wN(28,`Disabled`),bd(),fv(29,ft,1,0,`ng-template`,5),bd()(),Nv(30,`div`,7),bd()),t&2){let l=JS(1),g=JS(17);ib(10),Sv(`disabled`,!0),ib(4),Sv(`ngbNavOutlet`,l),ib(12),Sv(`disabled`,!0),ib(4),Sv(`ngbNavOutlet`,g)}},dependencies:[T,C,_,A,E,k,R],encapsulation:2})}};function ht(e,r){e&1&&Nv(0,`df-demo-tabset-deprecated-basic`)}function yt(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Nt(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var pe=class e{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`tabset-basic.html`,code:`<ul ngbNav #nav="ngbNav" class="nav-tabs">
  <li ngbNavItem>
    <a ngbNavLink>Simple</a>
    <ng-template ngbNavContent>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </li>
  <li ngbNavItem>
    <a ngbNavLink>Title</a>
    <ng-template ngbNavContent
      >Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
      <p>
        Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko
        farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts
        ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar
        helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson
        8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester
        stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park.
      </p>
    </ng-template>
  </li>
  <li ngbNavItem [disabled]="true">
    <a ngbNavLink>Disabled</a>
    <ng-template ngbNavContent>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </li>
</ul>

<div [ngbNavOutlet]="nav"></div>

<div class="secondary">
  <ul ngbNav #nav2="ngbNav" class="nav-tabs">
    <li ngbNavItem>
      <a ngbNavLink>Simple secondary</a>
      <ng-template ngbNavContent>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </ng-template>
    </li>
    <li ngbNavItem>
      <a ngbNavLink>Title</a>
      <ng-template ngbNavContent
        >Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. Exercitation +1 labore
        velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui
        photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo
        nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna
        velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard
        ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui
        sapiente accusamus tattooed echo park.
      </ng-template>
    </li>
    <li ngbNavItem [disabled]="true">
      <a ngbNavLink>Disabled</a>
      <ng-template ngbNavContent>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </ng-template>
    </li>
  </ul>

  <div [ngbNavOutlet]="nav2"></div>
</div>
`},{name:`tabset-basic.ts`,code:`import { Component } from '@angular/core';
import {
  NgbNavContent,
  NgbNav,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  selector: 'df-demo-tabset-deprecated-basic',
  templateUrl: './tabset-basic.html',
  imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkBase, NgbNavOutlet]
})
export class NgbdTabsetBasic {}
`}];this.mainImport={name:`NgbdTabsetBasic`,path:`tabset-basic`,tag:`df-demo-tabset-deprecated-basic`};this.componentName=`Tabset`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,o){t&1&&(fv(0,ht,1,0,`ng-template`,null,0,JN),lS(2,yt,2,4,`df-portal-common-demo-compact`,1)(3,Nt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[ce,j,L,en$1],encapsulation:2})}};function Ct(e,r){e&1&&($s(0,`p`),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}function wt(e,r){e&1&&(wN(0,`Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. `),$s(1,`p`),wN(2,` Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park. `),bd())}function _t(e,r){e&1&&($s(0,`p`),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}function kt(e,r){e&1&&wN(0,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `)}function xt(e,r){e&1&&wN(0,`Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park. `)}function It(e,r){e&1&&wN(0,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `)}var de=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-alternative`]],decls:36,vars:4,consts:[[`nav`,`ngbNav`],[`nav2`,`ngbNav`],[`ngbNav`,``,1,`nav-tabs`],[`ngbNavItem`,``],[`ngbNavLink`,``],[`ngbNavContent`,``],[`ngbNavItem`,``,3,`disabled`],[3,`ngbNavOutlet`],[1,`secondary`]],template:function(t,o){if(t&1&&($s(0,`p`),wN(1,`You can use alternative markup without `),$s(2,`code`),wN(3,`ul li`),bd(),wN(4,` elements`),bd(),$s(5,`nav`,2,0),Nd(7,3),$s(8,`a`,4),wN(9,`Simple`),bd(),fv(10,Ct,2,0,`ng-template`,5),ga(),Nd(11,3),$s(12,`a`,4),wN(13,`Title`),bd(),fv(14,wt,3,0,`ng-template`,5),ga(),Nd(15,6),$s(16,`a`,4),wN(17,`Disabled`),bd(),fv(18,_t,2,0,`ng-template`,5),ga(),bd(),Nv(19,`div`,7),$s(20,`div`,8)(21,`nav`,2,1),Nd(23,3),$s(24,`a`,4),wN(25,`Simple`),bd(),fv(26,kt,1,0,`ng-template`,5),ga(),Nd(27,3),$s(28,`a`,4),wN(29,`Title`),bd(),fv(30,xt,1,0,`ng-template`,5),ga(),Nd(31,6),$s(32,`a`,4),wN(33,`Disabled`),bd(),fv(34,It,1,0,`ng-template`,5),ga(),bd(),Nv(35,`div`,7),bd()),t&2){let l=JS(6),g=JS(22);ib(15),Sv(`disabled`,!0),ib(4),Sv(`ngbNavOutlet`,l),ib(12),Sv(`disabled`,!0),ib(4),Sv(`ngbNavOutlet`,g)}},dependencies:[T,C,_,E,k,R],encapsulation:2})}};function Tt(e,r){e&1&&Nv(0,`df-demo-tabset-deprecated-alternative`)}function qt(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Dt(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var ue=class e{constructor(){this.title=k$(`Alternative`);this.layout=k$(`default`);this.files=[{name:`tabset-alternative.html`,code:`<p>You can use alternative markup without <code>ul li</code> elements</p>

<nav ngbNav #nav="ngbNav" class="nav-tabs">
  <ng-container ngbNavItem>
    <a ngbNavLink>Simple</a>
    <ng-template ngbNavContent>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </ng-container>
  <ng-container ngbNavItem>
    <a ngbNavLink>Title</a>
    <ng-template ngbNavContent
      >Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
      <p>
        Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko
        farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts
        ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar
        helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson
        8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester
        stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park.
      </p>
    </ng-template>
  </ng-container>
  <ng-container ngbNavItem [disabled]="true">
    <a ngbNavLink>Disabled</a>
    <ng-template ngbNavContent>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </ng-container>
</nav>

<div [ngbNavOutlet]="nav"></div>

<div class="secondary">
  <nav ngbNav #nav2="ngbNav" class="nav-tabs">
    <ng-container ngbNavItem>
      <a ngbNavLink>Simple</a>
      <ng-template ngbNavContent>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </ng-template>
    </ng-container>
    <ng-container ngbNavItem>
      <a ngbNavLink>Title</a>
      <ng-template ngbNavContent
        >Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. Exercitation +1 labore
        velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui
        photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo
        nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna
        velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard
        ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui
        sapiente accusamus tattooed echo park.
      </ng-template>
    </ng-container>
    <ng-container ngbNavItem [disabled]="true">
      <a ngbNavLink>Disabled</a>
      <ng-template ngbNavContent>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </ng-template>
    </ng-container>
  </nav>

  <div [ngbNavOutlet]="nav2"></div>
</div>
`},{name:`tabset-alternative.ts`,code:`import { Component } from '@angular/core';
import {
  NgbNavContent,
  NgbNav,
  NgbNavItem,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  selector: 'df-demo-tabset-deprecated-alternative',
  templateUrl: './tabset-alternative.html',
  imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavLink, NgbNavLinkBase, NgbNavOutlet]
})
export class NgbdTabsetAlternative {}
`}];this.mainImport={name:`NgbdTabsetAlternative`,path:`tabset-alternative`,tag:`df-demo-tabset-deprecated-alternative`};this.componentName=`Tabset`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-alternative-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,o){t&1&&(fv(0,Tt,1,0,`ng-template`,null,0,JN),lS(2,qt,2,4,`df-portal-common-demo-compact`,1)(3,Dt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[de,j,L,en$1],encapsulation:2})}};function St(e,r){e&1&&($s(0,`df-alert`,7),wN(1,` This tab content DOM will de destroyed when not active `),bd(),$s(2,`p`,8),wN(3,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}function Et(e,r){e&1&&($s(0,`df-alert`,7),wN(1,` This tab content DOM will always stay in DOM `),bd(),$s(2,`p`,8),wN(3,` Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park. `),bd())}function Rt(e,r){e&1&&($s(0,`df-alert`,7),wN(1,` While tab content DOM is never destroyed, this alert exists only when current tab is active `),bd())}function Ot(e,r){if(e&1&&(lS(0,Rt,2,0,`df-alert`,7),$s(1,`p`,8),wN(2,` Sed commodo, leo at suscipit dictum, quam est porttitor sapien, eget sodales nibh elit id diam. Nulla facilisi. Donec egestas ligula vitae odio interdum aliquet. Duis lectus turpis, luctus eget tincidunt eu, congue et odio. Duis pharetra et nisl at faucibus. Quisque luctus pulvinar arcu, et molestie lectus ultrices et. Sed diam urna, egestas ut ipsum vel, volutpat volutpat neque. Praesent fringilla tortor arcu. Vivamus faucibus nisl enim, nec tristique ipsum euismod facilisis. Morbi ut bibendum est, eu tincidunt odio. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Mauris aliquet odio ac lorem aliquet ultricies in eget neque. Phasellus nec tortor vel tellus pulvinar feugiat. `),bd()),e&2){let t=r.$implicit;dS(t?0:-1)}}var be=class e{constructor(){this.active=it(1)}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-keep-content`]],decls:15,vars:7,consts:[[`nav`,`ngbNav`],[`ngbNav`,``,1,`nav-tabs`,3,`activeIdChange`,`activeId`,`destroyOnHide`],[3,`ngbNavItem`,`destroyOnHide`],[`ngbNavLink`,``],[`ngbNavContent`,``],[3,`ngbNavItem`],[1,`mt-2`,3,`ngbNavOutlet`],[`type`,`info`,1,`mb-5`],[1,`mb-0`]],template:function(t,o){if(t&1){let l=TS();$s(0,`ul`,1,0),wE(`activeIdChange`,function(p){return Sp(l),_N(o.active,p)||(o.active=p),Np(p)}),$s(2,`li`,2)(3,`a`,3),wN(4,`One`),bd(),fv(5,St,4,0,`ng-template`,4),bd(),$s(6,`li`,5)(7,`a`,3),wN(8,`Two`),bd(),fv(9,Et,4,0,`ng-template`,4),bd(),$s(10,`li`,5)(11,`a`,3),wN(12,`Three`),bd(),fv(13,Ot,3,1,`ng-template`,4),bd()(),Nv(14,`div`,6)}if(t&2){let l=JS(1);TE(`activeId`,o.active),Sv(`destroyOnHide`,!1),ib(2),Sv(`ngbNavItem`,1)(`destroyOnHide`,!0),ib(4),Sv(`ngbNavItem`,2),ib(4),Sv(`ngbNavItem`,3),ib(4),Sv(`ngbNavOutlet`,l)}},dependencies:[T,C,_,A,E,k,R,Te$1],encapsulation:2})}};function At(e,r){e&1&&Nv(0,`df-demo-tabset-deprecated-keep-content`)}function Mt(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Lt(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var ge=class e{constructor(){this.title=k$(`Keep Content`);this.layout=k$(`default`);this.files=[{name:`tabset-keep-content.html`,code:`<ul ngbNav #nav="ngbNav" [(activeId)]="active" [destroyOnHide]="false" class="nav-tabs">
  <li [ngbNavItem]="1" [destroyOnHide]="true">
    <a ngbNavLink>One</a>
    <ng-template ngbNavContent>
      <df-alert class="mb-5" type="info"> This tab content DOM will de destroyed when not active </df-alert>

      <p class="mb-0">
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </li>
  <li [ngbNavItem]="2">
    <a ngbNavLink>Two</a>
    <ng-template ngbNavContent>
      <df-alert class="mb-5" type="info"> This tab content DOM will always stay in DOM </df-alert>

      <p class="mb-0">
        Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko
        farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts
        ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar
        helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson
        8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester
        stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park.
      </p>
    </ng-template>
  </li>
  <li [ngbNavItem]="3">
    <a ngbNavLink>Three</a>
    <ng-template ngbNavContent let-active>
      @if (active) {
        <df-alert class="mb-5" type="info">
          While tab content DOM is never destroyed, this alert exists only when current tab is active
        </df-alert>
      }

      <p class="mb-0">
        Sed commodo, leo at suscipit dictum, quam est porttitor sapien, eget sodales nibh elit id diam. Nulla facilisi.
        Donec egestas ligula vitae odio interdum aliquet. Duis lectus turpis, luctus eget tincidunt eu, congue et odio.
        Duis pharetra et nisl at faucibus. Quisque luctus pulvinar arcu, et molestie lectus ultrices et. Sed diam urna,
        egestas ut ipsum vel, volutpat volutpat neque. Praesent fringilla tortor arcu. Vivamus faucibus nisl enim, nec
        tristique ipsum euismod facilisis. Morbi ut bibendum est, eu tincidunt odio. Orci varius natoque penatibus et
        magnis dis parturient montes, nascetur ridiculus mus. Mauris aliquet odio ac lorem aliquet ultricies in eget
        neque. Phasellus nec tortor vel tellus pulvinar feugiat.
      </p>
    </ng-template>
  </li>
</ul>

<div [ngbNavOutlet]="nav" class="mt-2"></div>
`},{name:`tabset-keep-content.ts`,code:`import { Component, signal } from '@angular/core';
import {
  NgbNavContent,
  NgbNav,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';
import { DfAlert } from '@design-factory/angular/alert';

@Component({
  selector: 'df-demo-tabset-deprecated-keep-content',
  templateUrl: './tabset-keep-content.html',
  imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkBase, NgbNavOutlet, DfAlert]
})
export class NgbdTabsetKeepContent {
  readonly active = signal(1);
}
`}];this.mainImport={name:`NgbdTabsetKeepContent`,path:`tabset-keep-content`,tag:`df-demo-tabset-deprecated-keep-content`};this.componentName=`Tabset`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-keep-content-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,o){t&1&&(fv(0,At,1,0,`ng-template`,null,0,JN),lS(2,Mt,2,4,`df-portal-common-demo-compact`,1)(3,Lt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[be,j,L,en$1],encapsulation:2})}};function Bt(e,r){e&1&&($s(0,`p`,7),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}function jt(e,r){e&1&&(wN(0,`Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. `),$s(1,`p`,7),wN(2,` Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park. `),bd())}function Pt(e,r){e&1&&($s(0,`p`,7),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}var ve=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-pills`]],decls:15,vars:2,consts:[[`nav`,`ngbNav`],[`ngbNav`,``,1,`nav-pills`],[`ngbNavItem`,``],[`ngbNavLink`,``],[`ngbNavContent`,``],[`ngbNavItem`,``,3,`disabled`],[3,`ngbNavOutlet`],[1,`mb-0`]],template:function(t,o){if(t&1&&($s(0,`ul`,1,0)(2,`li`,2)(3,`a`,3),wN(4,`Simple`),bd(),fv(5,Bt,2,0,`ng-template`,4),bd(),$s(6,`li`,2)(7,`a`,3),wN(8,`Title`),bd(),fv(9,jt,3,0,`ng-template`,4),bd(),$s(10,`li`,5)(11,`a`,3),wN(12,`Disabled`),bd(),fv(13,Pt,2,0,`ng-template`,4),bd()(),Nv(14,`div`,6)),t&2){let l=JS(1);ib(10),Sv(`disabled`,!0),ib(4),Sv(`ngbNavOutlet`,l)}},dependencies:[T,C,_,A,E,k,R],encapsulation:2})}};function Ft(e,r){e&1&&Nv(0,`df-demo-tabset-deprecated-pills`)}function Ht(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function Vt(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var fe=class e{constructor(){this.title=k$(`As pills`);this.layout=k$(`default`);this.files=[{name:`tabset-pills.html`,code:`<ul ngbNav #nav="ngbNav" class="nav-pills">
  <li ngbNavItem>
    <a ngbNavLink>Simple</a>
    <ng-template ngbNavContent>
      <p class="mb-0">
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </li>
  <li ngbNavItem>
    <a ngbNavLink>Title</a>
    <ng-template ngbNavContent
      >Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
      <p class="mb-0">
        Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko
        farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts
        ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar
        helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson
        8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester
        stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park.
      </p>
    </ng-template>
  </li>
  <li ngbNavItem [disabled]="true">
    <a ngbNavLink>Disabled</a>
    <ng-template ngbNavContent>
      <p class="mb-0">
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </li>
</ul>

<div [ngbNavOutlet]="nav"></div>
`},{name:`tabset-pills.ts`,code:`import { Component } from '@angular/core';
import {
  NgbNavContent,
  NgbNav,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  selector: 'df-demo-tabset-deprecated-pills',
  templateUrl: './tabset-pills.html',
  imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkBase, NgbNavOutlet]
})
export class NgbdTabsetPills {}
`}];this.mainImport={name:`NgbdTabsetPills`,path:`tabset-pills`,tag:`df-demo-tabset-deprecated-pills`};this.componentName=`Tabset`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-pills-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,o){t&1&&(fv(0,Ft,1,0,`ng-template`,null,0,JN),lS(2,Ht,2,4,`df-portal-common-demo-compact`,1)(3,Vt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[ve,j,L,en$1],encapsulation:2})}};function Kt(e,r){e&1&&($s(0,`p`),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}function Qt(e,r){e&1&&(wN(0,`Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. `),$s(1,`p`),wN(2,` Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park. `),bd())}function Wt(e,r){e&1&&($s(0,`p`),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}var he=class e{constructor(){this.currentJustify=it(`justify-content-start`);this.currentJustifyForm=mt$1(this.currentJustify)}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-justify`]],decls:26,vars:4,consts:[[`nav`,`ngbNav`],[`ngbNav`,``,1,`nav-tabs`],[`ngbNavItem`,``],[`ngbNavLink`,``],[`ngbNavContent`,``],[3,`ngbNavOutlet`],[`appearance`,`outline`,`size`,`sm`,3,`formField`],[`value`,`justify-content-start`],[`value`,`justify-content-center`],[`value`,`justify-content-end`],[`value`,`nav-fill`],[`value`,`nav-justified`]],template:function(t,o){if(t&1&&($s(0,`ul`,1,0)(2,`li`,2)(3,`a`,3),wN(4,`Simple`),bd(),fv(5,Kt,2,0,`ng-template`,4),bd(),$s(6,`li`,2)(7,`a`,3),wN(8,`Title`),bd(),fv(9,Qt,3,0,`ng-template`,4),bd(),$s(10,`li`,2)(11,`a`,3),wN(12,`A very long nav title`),bd(),fv(13,Wt,2,0,`ng-template`,4),bd()(),Nv(14,`div`,5),$s(15,`df-radio-button-group`,6),p_(),$s(16,`df-radio-button`,7),wN(17,`Start`),bd(),$s(18,`df-radio-button`,8),wN(19,`Center`),bd(),$s(20,`df-radio-button`,9),wN(21,`End`),bd(),$s(22,`df-radio-button`,10),wN(23,`Fill`),bd(),$s(24,`df-radio-button`,11),wN(25,`Justified`),bd()()),t&2){let l=JS(1);pN(o.currentJustify()),ib(14),Sv(`ngbNavOutlet`,l),ib(),Sv(`formField`,o.currentJustifyForm),h_()}},dependencies:[T,C,_,A,E,k,R,rr,p,f],encapsulation:2})}};function Jt(e,r){e&1&&Nv(0,`df-demo-tabset-deprecated-justify`)}function Yt(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function $t(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var ye=class e{constructor(){this.title=k$(`Alignement`);this.layout=k$(`default`);this.files=[{name:`tabset-justify.html`,code:`<ul #nav="ngbNav" [class]="currentJustify()" class="nav-tabs" ngbNav>
  <li ngbNavItem>
    <a ngbNavLink>Simple</a>
    <ng-template ngbNavContent>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </li>
  <li ngbNavItem>
    <a ngbNavLink>Title</a>
    <ng-template ngbNavContent
      >Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
      <p>
        Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko
        farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts
        ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar
        helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson
        8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester
        stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park.
      </p>
    </ng-template>
  </li>
  <li ngbNavItem>
    <a ngbNavLink>A very long nav title</a>
    <ng-template ngbNavContent>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </li>
</ul>

<div [ngbNavOutlet]="nav"></div>

<df-radio-button-group appearance="outline" size="sm" [formField]="currentJustifyForm">
  <df-radio-button value="justify-content-start">Start</df-radio-button>
  <df-radio-button value="justify-content-center">Center</df-radio-button>
  <df-radio-button value="justify-content-end">End</df-radio-button>
  <df-radio-button value="nav-fill">Fill</df-radio-button>
  <df-radio-button value="nav-justified">Justified</df-radio-button>
</df-radio-button-group>
`},{name:`tabset-justify.ts`,code:`import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/angular/buttongroup/radiobutton';
import {
  NgbNav,
  NgbNavContent,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  selector: 'df-demo-tabset-deprecated-justify',
  templateUrl: './tabset-justify.html',
  imports: [
    NgbNavContent,
    NgbNav,
    NgbNavItem,
    NgbNavItemRole,
    NgbNavLink,
    NgbNavLinkBase,
    NgbNavOutlet,
    FormField,
    DfRadioButton,
    DfRadioButtonGroup
  ]
})
export class NgbdTabsetJustify {
  readonly currentJustify = signal('justify-content-start');
  readonly currentJustifyForm = form(this.currentJustify);
}
`}];this.mainImport={name:`NgbdTabsetJustify`,path:`tabset-justify`,tag:`df-demo-tabset-deprecated-justify`};this.componentName=`Tabset`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-justify-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,o){t&1&&(fv(0,Jt,1,0,`ng-template`,null,0,JN),lS(2,Yt,2,4,`df-portal-common-demo-compact`,1)(3,$t,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[he,j,L,en$1],encapsulation:2})}};function Ut(e,r){e&1&&($s(0,`p`),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}function zt(e,r){e&1&&(wN(0,`Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. `),$s(1,`p`),wN(2,` Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park. `),bd())}function Gt(e,r){e&1&&($s(0,`p`),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}var Ne=class e{constructor(){this.currentOrientation=it(`horizontal`);this.currentOrientationForm=mt$1(this.currentOrientation)}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-orientation`]],decls:20,vars:4,consts:[[`nav`,`ngbNav`],[`ngbNav`,``,1,`nav-pills`,3,`orientation`],[`ngbNavItem`,``],[`ngbNavLink`,``],[`ngbNavContent`,``],[`ngbNavItem`,``,3,`disabled`],[3,`ngbNavOutlet`],[`appearance`,`outline`,`size`,`sm`,3,`formField`],[`value`,`horizontal`],[`value`,`vertical`]],template:function(t,o){if(t&1&&($s(0,`ul`,1,0)(2,`li`,2)(3,`a`,3),wN(4,`Simple`),bd(),fv(5,Ut,2,0,`ng-template`,4),bd(),$s(6,`li`,2)(7,`a`,3),wN(8,`Title`),bd(),fv(9,zt,3,0,`ng-template`,4),bd(),$s(10,`li`,5)(11,`a`,3),wN(12,`Disabled`),bd(),fv(13,Gt,2,0,`ng-template`,4),bd()(),Nv(14,`div`,6),$s(15,`df-radio-button-group`,7),p_(),$s(16,`df-radio-button`,8),wN(17,`Horizontal`),bd(),$s(18,`df-radio-button`,9),wN(19,`Vertical`),bd()()),t&2){let l=JS(1);Sv(`orientation`,o.currentOrientation()),ib(10),Sv(`disabled`,!0),ib(4),Sv(`ngbNavOutlet`,l),ib(),Sv(`formField`,o.currentOrientationForm),h_()}},dependencies:[T,C,_,A,E,k,R,rr,p,f],encapsulation:2})}};function Zt(e,r){e&1&&Nv(0,`df-demo-tabset-deprecated-orientation`)}function Xt(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function en(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var Ce=class e{constructor(){this.title=k$(`Layout`);this.layout=k$(`default`);this.files=[{name:`tabset-orientation.html`,code:`<ul #nav="ngbNav" [orientation]="currentOrientation()" class="nav-pills" ngbNav>
  <li ngbNavItem>
    <a ngbNavLink>Simple</a>
    <ng-template ngbNavContent>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </li>
  <li ngbNavItem>
    <a ngbNavLink>Title</a>
    <ng-template ngbNavContent
      >Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
      <p>
        Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko
        farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts
        ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar
        helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson
        8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester
        stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park.
      </p>
    </ng-template>
  </li>
  <li [disabled]="true" ngbNavItem>
    <a ngbNavLink>Disabled</a>
    <ng-template ngbNavContent>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </li>
</ul>

<div [ngbNavOutlet]="nav"></div>

<df-radio-button-group appearance="outline" size="sm" [formField]="currentOrientationForm">
  <df-radio-button value="horizontal">Horizontal</df-radio-button>
  <df-radio-button value="vertical">Vertical</df-radio-button>
</df-radio-button-group>
`},{name:`tabset-orientation.ts`,code:`import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/angular/buttongroup/radiobutton';
import {
  NgbNav,
  NgbNavContent,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  selector: 'df-demo-tabset-deprecated-orientation',
  templateUrl: './tabset-orientation.html',
  imports: [
    NgbNavContent,
    NgbNav,
    NgbNavItem,
    NgbNavItemRole,
    NgbNavLink,
    NgbNavLinkBase,
    NgbNavOutlet,
    FormField,
    DfRadioButton,
    DfRadioButtonGroup
  ]
})
export class NgbdTabsetOrientation {
  readonly currentOrientation = signal('horizontal');
  readonly currentOrientationForm = form(this.currentOrientation);
}
`}];this.mainImport={name:`NgbdTabsetOrientation`,path:`tabset-orientation`,tag:`df-demo-tabset-deprecated-orientation`};this.componentName=`Tabset`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-orientation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,o){t&1&&(fv(0,Zt,1,0,`ng-template`,null,0,JN),lS(2,Xt,2,4,`df-portal-common-demo-compact`,1)(3,en,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[Ne,j,L,en$1],encapsulation:2})}};function tn(e,r){e&1&&($s(0,`p`,10),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}function nn(e,r){e&1&&(wN(0,`Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. `),$s(1,`p`,10),wN(2,` Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park. `),bd())}function an(e,r){e&1&&($s(0,`p`,10),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}var we=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-within-card`]],decls:18,vars:2,consts:[[`nav`,`ngbNav`],[1,`card`],[1,`card-body`,`p-0`],[1,`card-text`],[`ngbNav`,``,1,`nav-tabs`],[`ngbNavItem`,``],[`ngbNavLink`,``],[`ngbNavContent`,``],[`ngbNavItem`,``,3,`disabled`],[3,`ngbNavOutlet`],[1,`mb-0`]],template:function(t,o){if(t&1&&($s(0,`div`,1)(1,`div`,2)(2,`div`,3)(3,`ul`,4,0)(5,`li`,5)(6,`a`,6),wN(7,`Simple`),bd(),fv(8,tn,2,0,`ng-template`,7),bd(),$s(9,`li`,5)(10,`a`,6),wN(11,`Title`),bd(),fv(12,nn,3,0,`ng-template`,7),bd(),$s(13,`li`,8)(14,`a`,6),wN(15,`Disabled`),bd(),fv(16,an,2,0,`ng-template`,7),bd()(),Nv(17,`div`,9),bd()()()),t&2){let l=JS(4);ib(13),Sv(`disabled`,!0),ib(4),Sv(`ngbNavOutlet`,l)}},dependencies:[T,C,_,A,E,k,R],encapsulation:2})}};function on(e,r){e&1&&Nv(0,`df-demo-tabset-deprecated-within-card`)}function rn(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function ln(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var _e=class e{constructor(){this.title=k$(`Within a card`);this.layout=k$(`default`);this.files=[{name:`tabset-within-card.html`,code:`<div class="card">
  <div class="card-body p-0">
    <div class="card-text">
      <ul ngbNav #nav="ngbNav" class="nav-tabs">
        <li ngbNavItem>
          <a ngbNavLink>Simple</a>
          <ng-template ngbNavContent>
            <p class="mb-0">
              Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro
              synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher
              retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip
              placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
            </p>
          </ng-template>
        </li>
        <li ngbNavItem>
          <a ngbNavLink>Title</a>
          <ng-template ngbNavContent
            >Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
            <p class="mb-0">
              Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko
              farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean
              shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus
              mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio
              cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel.
              Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park.
            </p>
          </ng-template>
        </li>
        <li ngbNavItem [disabled]="true">
          <a ngbNavLink>Disabled</a>
          <ng-template ngbNavContent>
            <p class="mb-0">
              Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro
              synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher
              retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip
              placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
            </p>
          </ng-template>
        </li>
      </ul>
      <div [ngbNavOutlet]="nav"></div>
    </div>
  </div>
</div>
`},{name:`tabset-within-card.ts`,code:`import { Component } from '@angular/core';
import {
  NgbNavContent,
  NgbNav,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  selector: 'df-demo-tabset-deprecated-within-card',
  templateUrl: './tabset-within-card.html',
  imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkBase, NgbNavOutlet]
})
export class NgbdTabsetWithinCard {}
`}];this.mainImport={name:`NgbdTabsetWithinCard`,path:`tabset-within-card`,tag:`df-demo-tabset-deprecated-within-card`};this.componentName=`Tabset`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-within-card-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,o){t&1&&(fv(0,on,1,0,`ng-template`,null,0,JN),lS(2,rn,2,4,`df-portal-common-demo-compact`,1)(3,ln,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[we,j,L,en$1],encapsulation:2})}};function sn(e,r){e&1&&($s(0,`p`),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}function mn(e,r){e&1&&(wN(0,`Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. `),$s(1,`p`),wN(2,` Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson 8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park. `),bd())}function cn(e,r){e&1&&($s(0,`p`),wN(1,` Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui. `),bd())}var ke=class e{constructor(){this.active=it(1)}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-selectbyid`]],decls:20,vars:5,consts:[[`nav`,`ngbNav`],[`ngbNav`,``,1,`nav-tabs`,3,`activeIdChange`,`activeId`],[3,`ngbNavItem`],[`ngbNavLink`,``],[`ngbNavContent`,``],[3,`ngbNavOutlet`],[`dfButton`,``,`appearance`,`outline`,1,`me-2`,3,`click`],[`dfButton`,``,`appearance`,`outline`,3,`click`]],template:function(t,o){if(t&1){let l=TS();$s(0,`ul`,1,0),wE(`activeIdChange`,function(p){return Sp(l),_N(o.active,p)||(o.active=p),Np(p)}),$s(2,`li`,2)(3,`a`,3),wN(4,`One`),bd(),fv(5,sn,2,0,`ng-template`,4),bd(),$s(6,`li`,2)(7,`a`,3),wN(8,`Two`),bd(),fv(9,mn,3,0,`ng-template`,4),bd(),$s(10,`li`,2)(11,`a`,3),wN(12,`Three`),bd(),fv(13,cn,2,0,`ng-template`,4),bd()(),Nv(14,`div`,5),$s(15,`p`)(16,`button`,6),Zv(`click`,function(){Sp(l);let p=JS(1);return Np(p.select(2))}),wN(17,`Selected tab with 2 ngbNavItem`),bd(),$s(18,`button`,7),Zv(`click`,function(){return o.active.set(3)}),wN(19,`Selected tab with 3 ngbNavItem`),bd()()}if(t&2){let l=JS(1);TE(`activeId`,o.active),ib(2),Sv(`ngbNavItem`,1),ib(4),Sv(`ngbNavItem`,2),ib(4),Sv(`ngbNavItem`,3),ib(4),Sv(`ngbNavOutlet`,l)}},dependencies:[T,C,_,A,E,k,R,M],encapsulation:2})}};function pn(e,r){e&1&&Nv(0,`df-demo-tabset-deprecated-selectbyid`)}function dn(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function un(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var xe=class e{constructor(){this.title=k$(`Custom triggers`);this.layout=k$(`default`);this.files=[{name:`tabset-selectbyid.html`,code:`<ul ngbNav #nav="ngbNav" [(activeId)]="active" class="nav-tabs">
  <li [ngbNavItem]="1">
    <a ngbNavLink>One</a>
    <ng-template ngbNavContent>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </li>
  <li [ngbNavItem]="2">
    <a ngbNavLink>Two</a>
    <ng-template ngbNavContent
      >Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid.
      <p>
        Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko
        farm-to-table craft beer twee. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts
        ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus mollit. Keytar
        helvetica VHS salvia yr, vero magna velit sapiente labore stumptown. Vegan fanny pack odio cillum wes anderson
        8-bit, sustainable jean shorts beard ut DIY ethical culpa terry richardson biodiesel. Art party scenester
        stumptown, tumblr butcher vero sint qui sapiente accusamus tattooed echo park.
      </p>
    </ng-template>
  </li>
  <li [ngbNavItem]="3">
    <a ngbNavLink>Three</a>
    <ng-template ngbNavContent>
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    </ng-template>
  </li>
</ul>

<div [ngbNavOutlet]="nav"></div>

<p>
  <button dfButton appearance="outline" class="me-2" (click)="nav.select(2)">Selected tab with 2 ngbNavItem</button>
  <button dfButton appearance="outline" (click)="active.set(3)">Selected tab with 3 ngbNavItem</button>
</p>
`},{name:`tabset-selectbyid.ts`,code:`import { Component, signal } from '@angular/core';
import {
  NgbNavContent,
  NgbNav,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';
import { DfButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-tabset-deprecated-selectbyid',
  templateUrl: './tabset-selectbyid.html',
  imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkBase, NgbNavOutlet, DfButton]
})
export class NgbdTabsetSelectbyid {
  readonly active = signal(1);
}
`}];this.mainImport={name:`NgbdTabsetSelectbyid`,path:`tabset-selectbyid`,tag:`df-demo-tabset-deprecated-selectbyid`};this.componentName=`Tabset`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-selectbyid-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,o){t&1&&(fv(0,pn,1,0,`ng-template`,null,0,JN),lS(2,dn,2,4,`df-portal-common-demo-compact`,1)(3,un,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[ke,j,L,en$1],encapsulation:2})}};function bn(e,r){e&1&&($s(0,`p`,6),wN(1,`These navs will always stay in DOM and have no roles`),bd())}function gn(e,r){e&1&&($s(0,`p`,6),wN(1,`Because default values have been customized in the config`),bd())}var Ie=class e{constructor(){let r=I(me);r.destroyOnHide=!1,r.roles=!1}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-config`]],features:[LN([me])],decls:11,vars:1,consts:[[`nav`,`ngbNav`],[`ngbNav`,``,`id`,`tabsetConfig`,1,`nav-tabs`],[`ngbNavItem`,``],[`ngbNavLink`,``],[`ngbNavContent`,``],[3,`ngbNavOutlet`],[1,`mb-0`]],template:function(t,o){if(t&1&&($s(0,`ul`,1,0)(2,`li`,2)(3,`a`,3),wN(4,`One`),bd(),fv(5,bn,2,0,`ng-template`,4),bd(),$s(6,`li`,2)(7,`a`,3),wN(8,`Two`),bd(),fv(9,gn,2,0,`ng-template`,4),bd()(),Nv(10,`div`,5)),t&2){let l=JS(1);ib(10),Sv(`ngbNavOutlet`,l)}},dependencies:[T,C,_,A,E,k,R],encapsulation:2})}};function vn(e,r){e&1&&Nv(0,`df-demo-tabset-deprecated-config`)}function fn(e,r){if(e&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}function hn(e,r){if(e&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),e&2){let t=WS(),o=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,o)}}var Te=class e{constructor(){this.title=k$(`Global configuration`);this.layout=k$(`default`);this.files=[{name:`tabset-config.html`,code:`<ul ngbNav #nav="ngbNav" class="nav-tabs" id="tabsetConfig">
  <li ngbNavItem>
    <a ngbNavLink>One</a>
    <ng-template ngbNavContent>
      <p class="mb-0">These navs will always stay in DOM and have no roles</p>
    </ng-template>
  </li>
  <li ngbNavItem>
    <a ngbNavLink>Two</a>
    <ng-template ngbNavContent>
      <p class="mb-0">Because default values have been customized in the config</p>
    </ng-template>
  </li>
</ul>

<div [ngbNavOutlet]="nav"></div>
`},{name:`tabset-config.ts`,code:`import { Component, inject } from '@angular/core';
import {
  NgbNavConfig,
  NgbNavContent,
  NgbNav,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet
} from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  selector: 'df-demo-tabset-deprecated-config',
  templateUrl: './tabset-config.html',
  providers: [NgbNavConfig],
  imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkBase, NgbNavOutlet]
})
export class NgbdTabsetConfig {
  constructor() {
    // customize default values of navs used by this component tree
    const config = inject(NgbNavConfig);
    config.destroyOnHide = false;
    config.roles = false;
  }
}
`}];this.mainImport={name:`NgbdTabsetConfig`,path:`tabset-config`,tag:`df-demo-tabset-deprecated-config`};this.componentName=`Tabset`}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`df-demo-tabset-deprecated-config-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,o){t&1&&(fv(0,vn,1,0,`ng-template`,null,0,JN),lS(2,fn,2,4,`df-portal-common-demo-compact`,1)(3,hn,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(o.layout()===`compact`?2:3))},dependencies:[Ie,j,L,en$1],encapsulation:2})}};var Oe=class e{static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sM({type:e,selectors:[[`md-route-components-tabset-deprecated-examples`]],decls:62,vars:0,consts:[[`routerLink`,`/components/card`]],template:function(t,o){t&1&&(Nv(0,`df-demo-tabset-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`)(7,`strong`),wN(8,`Order with consistency`),bd(),wN(9,`: a tabset with similar content should be ordered the same way across a portfolio`),bd(),wN(10,`
`),$s(11,`li`),wN(12,`Tabset can be nested into components like `),$s(13,`a`,0),wN(14,`cards`),bd()(),wN(15,`
`),$s(16,`li`),wN(17,`Use it like a `),$s(18,`strong`),wN(19,`secondary navigation`),bd(),wN(20,` for the content of a page`),bd(),wN(21,`
`),$s(22,`li`),wN(23,`When a tabset cannot fit on screen, it becomes scrollable. As tabs can scroll horizontally, a UI can have as many tabs as needed. Some tabset will remain off-screen until scrolled`),bd(),wN(24,`
`),bd(),wN(25,`
`),bd(),wN(26,`
`),$s(27,`df-md-donts`)(28,`ul`),wN(29,`
`),$s(30,`li`),wN(31,`Don't display `),$s(32,`strong`),wN(33,`more than 6 tabsets`),bd(),wN(34,`, to maintain an uncluttered UI and reduce cognitive load for users`),bd(),wN(35,`
`),$s(36,`li`),wN(37,`Don't use tabset like a `),$s(38,`strong`),wN(39,`primary navigation`),bd()(),wN(40,`
`),$s(41,`li`),wN(42,`Don't place tabset `),$s(43,`strong`),wN(44,`in the middle of a page horizontally`),bd()(),wN(45,`
`),$s(46,`li`),wN(47,`Don't place tabset on the `),$s(48,`strong`),wN(49,`left`),bd(),wN(50,` if you already have a navigation sidebar`),bd(),wN(51,`
`),bd(),wN(52,`
`),bd(),wN(53,`
`),bd(),Nv(54,`df-demo-tabset-deprecated-alternative-wrapped`)(55,`df-demo-tabset-deprecated-keep-content-wrapped`)(56,`df-demo-tabset-deprecated-pills-wrapped`)(57,`df-demo-tabset-deprecated-justify-wrapped`)(58,`df-demo-tabset-deprecated-orientation-wrapped`)(59,`df-demo-tabset-deprecated-within-card-wrapped`)(60,`df-demo-tabset-deprecated-selectbyid-wrapped`)(61,`df-demo-tabset-deprecated-config-wrapped`))},dependencies:[pe,c,_$1,Lt$1,h,ue,ge,fe,ye,Ce,_e,xe,Te],encapsulation:2})}};export{Oe as default};