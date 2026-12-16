import{n as j,t as L}from"./chunk-D7YEBBI1.js";import{r as h,t as _}from"./chunk-DVXQ7t6R.js";import{t as c}from"./chunk-CQMxuEOz.js";import"./chunk-D5Brjm7t.js";import"./chunk-q6wHPBlI.js";import{$a as Sv,$s as wN,Ea as Mv,Fa as Od,Ho as bd,Ia as Ov,Io as _o,Ki as BN,Ma as Nv,No as Zv,Oi as en,Oo as ZS,Po as _N,Qa as Sp,Qs as wE,Uo as cE,Vi as $s,Vs as sM,Wi as AT,Xi as EE,Yo as dS,Zn as M,_s as k$,as as gt$1,bo as YS,ca as I,di as Lt,es as fS,fs as ib,go as Xv,ia as HN,ja as Np,js as pN,lo as VN,ma as JS,ms as it$1,no as TS,ns as gS,pa as JN,po as WS,qo as dM,so as US,ss as hS,to as TE,ts as fv,vn as p,vs as ko,xs as lS}from"./main-EINKCQUO.js";import{D as ys,x as no}from"./chunk-DXppf9HB.js";var $e=(()=>{class n{constructor(){this.disabled=!1,this.boundaryLinks=!1,this.directionLinks=!0,this.ellipses=!0,this.maxSize=0,this.pageSize=10,this.rotate=!1}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac})}}return n})();var Xe=(()=>{class n{constructor(){this.templateRef=I(_o)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵdir=dM({type:n,selectors:[[`ng-template`,`ngbPaginationEllipsis`,``]]})}}return n})();var Ze=(()=>{class n{constructor(){this.templateRef=I(_o)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵdir=dM({type:n,selectors:[[`ng-template`,`ngbPaginationFirst`,``]]})}}return n})();var et=(()=>{class n{constructor(){this.templateRef=I(_o)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵdir=dM({type:n,selectors:[[`ng-template`,`ngbPaginationLast`,``]]})}}return n})();var tt=(()=>{class n{constructor(){this.templateRef=I(_o)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵdir=dM({type:n,selectors:[[`ng-template`,`ngbPaginationNext`,``]]})}}return n})();var nt=(()=>{class n{constructor(){this.templateRef=I(_o)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵdir=dM({type:n,selectors:[[`ng-template`,`ngbPaginationNumber`,``]]})}}return n})();var at=(()=>{class n{constructor(){this.templateRef=I(_o)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵdir=dM({type:n,selectors:[[`ng-template`,`ngbPaginationPrevious`,``]]})}}return n})();var Z=(()=>{class n{constructor(){this.templateRef=I(_o)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵdir=dM({type:n,selectors:[[`ng-template`,`ngbPaginationPages`,``]]})}}return n})();var K=(()=>{class n{constructor(){this._config=I($e),this.pageCount=0,this.pages=[],this.disabled=this._config.disabled,this.boundaryLinks=this._config.boundaryLinks,this.directionLinks=this._config.directionLinks,this.ellipses=this._config.ellipses,this.rotate=this._config.rotate,this.maxSize=this._config.maxSize,this.page=1,this.pageSize=this._config.pageSize,this.pageChange=new gt$1(!0),this.size=this._config.size}hasPrevious(){return this.page>1}hasNext(){return this.page<this.pageCount}nextDisabled(){return!this.hasNext()||this.disabled}previousDisabled(){return!this.hasPrevious()||this.disabled}selectPage(e){this._updatePages(e)}ngOnChanges(e){this._updatePages(this.page)}isEllipsis(e){return e===-1}_applyEllipses(e,t){this.ellipses&&(e>0&&(e>2?this.pages.unshift(-1):e===2&&this.pages.unshift(2),this.pages.unshift(1)),t<this.pageCount&&(t<this.pageCount-2?this.pages.push(-1):t===this.pageCount-2&&this.pages.push(this.pageCount-1),this.pages.push(this.pageCount)))}_applyRotation(){let e=0,t=this.pageCount,s=Math.floor(this.maxSize/2),o=this.maxSize%2===0?s-1:s;return this.page<=s?t=this.maxSize:this.pageCount-this.page<s?e=this.pageCount-this.maxSize:(e=this.page-s-1,t=this.page+o),[e,t]}_applyPagination(){let t=(Math.ceil(this.page/this.maxSize)-1)*this.maxSize;return[t,t+this.maxSize]}_setPageInRange(e){let t=this.page;this.page=ys(e,this.pageCount,1),this.page!==t&&no(this.collectionSize)&&this.pageChange.emit(this.page)}_updatePages(e){this.pageCount=Math.ceil(this.collectionSize/this.pageSize),no(this.pageCount)||(this.pageCount=0),this.pages.length=0;for(let t=1;t<=this.pageCount;t++)this.pages.push(t);if(this._setPageInRange(e),this.maxSize>0&&this.pageCount>this.maxSize){let t=0,s=this.pageCount;this.rotate?[t,s]=this._applyRotation():[t,s]=this._applyPagination(),this.pages=this.pages.slice(t,s),this._applyEllipses(t,s)}}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=(function(){let e=(m,u,r)=>({$implicit:m,pages:u,disabled:r}),t=m=>({disabled:!0,currentPage:m}),s=(m,u,r)=>({disabled:m,$implicit:u,currentPage:r}),o=(m,u)=>({disabled:m,currentPage:u}),Ee=m=>({disabled:m});function Re(m,u){m&1&&($s(0,`span`,13),US(1,7),bd())}function Ie(m,u){m&1&&($s(0,`span`,13),US(1,8),bd())}function Me(m,u){m&1&&($s(0,`span`,13),US(1,9),bd())}function ke(m,u){m&1&&($s(0,`span`,13),US(1,10),bd())}function ze(m,u){m&1&&wN(0,`...`)}function we(m,u){if(m&1&&wN(0),m&2){let r=u.$implicit;EE(r)}}function Ae(m,u){}function Ge(m,u){if(m&1&&($s(0,`a`,16),fv(1,Ae,0,0,`ng-template`,12),bd()),m&2){let r=WS(2).$implicit,f=WS(),_=JS(9);ib(),Sv(`ngTemplateOutlet`,f.tplEllipsis?.templateRef||_)(`ngTemplateOutletContext`,VN(2,t,r))}}function Le(m,u){}function Be(m,u){if(m&1){let r=TS();$s(0,`a`,18),Zv(`click`,function(_){Sp(r);let N=WS().$implicit;return WS(2).selectPage(N),Np(_.preventDefault())}),fv(1,Le,0,0,`ng-template`,12),bd()}if(m&2){let r=WS().$implicit,f=WS(),_=f.$implicit,N=f.disabled,F=WS(),ee=JS(11);Mv(`tabindex`,N?`-1`:null)(`aria-disabled`,N?`true`:null)(`aria-current`,r===_?`page`:null),ib(),Sv(`ngTemplateOutlet`,F.tplNumber?.templateRef||ee)(`ngTemplateOutletContext`,BN(5,s,N,r,_))}}function Fe(m,u){if(m&1&&($s(0,`li`,15),lS(1,Ge,2,4,`a`,16)(2,Be,2,9,`a`,17),bd()),m&2){let r=u.$implicit,f=WS(),_=f.$implicit,N=f.disabled,F=WS();cE(`active`,r===_)(`disabled`,F.isEllipsis(r)||N),ib(),dS(F.isEllipsis(r)?1:2)}}function We(m,u){if(m&1&&hS(0,Fe,3,5,`li`,14,fS),m&2){let r=u.pages;gS(r)}}function Ve(m,u){}function Ue(m,u){if(m&1){let r=TS();$s(0,`li`,15)(1,`a`,19),Zv(`click`,function(_){return Sp(r),WS().selectPage(1),Np(_.preventDefault())}),fv(2,Ve,0,0,`ng-template`,12),bd()()}if(m&2){let r=WS(),f=JS(1);cE(`disabled`,r.previousDisabled()),ib(),Mv(`tabindex`,r.previousDisabled()?`-1`:null)(`aria-disabled`,r.previousDisabled()?`true`:null),ib(),Sv(`ngTemplateOutlet`,r.tplFirst?.templateRef||f)(`ngTemplateOutletContext`,HN(6,o,r.previousDisabled(),r.page))}}function Ye(m,u){}function He(m,u){if(m&1){let r=TS();$s(0,`li`,15)(1,`a`,20),Zv(`click`,function(_){Sp(r);let N=WS();return N.selectPage(N.page-1),Np(_.preventDefault())}),fv(2,Ye,0,0,`ng-template`,12),bd()()}if(m&2){let r=WS(),f=JS(3);cE(`disabled`,r.previousDisabled()),ib(),Mv(`tabindex`,r.previousDisabled()?`-1`:null)(`aria-disabled`,r.previousDisabled()?`true`:null),ib(),Sv(`ngTemplateOutlet`,r.tplPrevious?.templateRef||f)(`ngTemplateOutletContext`,VN(6,Ee,r.previousDisabled()))}}function qe(m,u){}function Je(m,u){}function Ke(m,u){if(m&1){let r=TS();$s(0,`li`,15)(1,`a`,21),Zv(`click`,function(_){Sp(r);let N=WS();return N.selectPage(N.page+1),Np(_.preventDefault())}),fv(2,Je,0,0,`ng-template`,12),bd()()}if(m&2){let r=WS(),f=JS(5);cE(`disabled`,r.nextDisabled()),ib(),Mv(`tabindex`,r.nextDisabled()?`-1`:null)(`aria-disabled`,r.nextDisabled()?`true`:null),ib(),Sv(`ngTemplateOutlet`,r.tplNext?.templateRef||f)(`ngTemplateOutletContext`,HN(6,o,r.nextDisabled(),r.page))}}function je(m,u){}function Qe(m,u){if(m&1){let r=TS();$s(0,`li`,15)(1,`a`,22),Zv(`click`,function(_){Sp(r);let N=WS();return N.selectPage(N.pageCount),Np(_.preventDefault())}),fv(2,je,0,0,`ng-template`,12),bd()()}if(m&2){let r=WS(),f=JS(7);cE(`disabled`,r.nextDisabled()),ib(),Mv(`tabindex`,r.nextDisabled()?`-1`:null)(`aria-disabled`,r.nextDisabled()?`true`:null),ib(),Sv(`ngTemplateOutlet`,r.tplLast?.templateRef||f)(`ngTemplateOutletContext`,HN(6,o,r.nextDisabled(),r.page))}}return sM({type:n,selectors:[[`ngb-pagination`]],contentQueries:function(u,r,f){if(u&1&&Xv(f,Xe,5)(f,Ze,5)(f,et,5)(f,tt,5)(f,nt,5)(f,at,5)(f,Z,5),u&2){let _;YS(_=ZS())&&(r.tplEllipsis=_.first),YS(_=ZS())&&(r.tplFirst=_.first),YS(_=ZS())&&(r.tplLast=_.first),YS(_=ZS())&&(r.tplNext=_.first),YS(_=ZS())&&(r.tplNumber=_.first),YS(_=ZS())&&(r.tplPrevious=_.first),YS(_=ZS())&&(r.tplPages=_.first)}},hostAttrs:[`role`,`navigation`],inputs:{disabled:`disabled`,boundaryLinks:`boundaryLinks`,directionLinks:`directionLinks`,ellipses:`ellipses`,rotate:`rotate`,collectionSize:`collectionSize`,maxSize:`maxSize`,page:`page`,pageSize:`pageSize`,size:`size`},outputs:{pageChange:`pageChange`},features:[AT],decls:20,vars:12,consts:()=>{let m;m=$localize`:@@ngb.pagination.first:««`;let u;u=$localize`:@@ngb.pagination.previous:«`;let r;r=$localize`:@@ngb.pagination.next:»`;let f;f=$localize`:@@ngb.pagination.last:»»`;let _;_=$localize`:@@ngb.pagination.first-aria:First`;let N;N=$localize`:@@ngb.pagination.previous-aria:Previous`;let F;F=$localize`:@@ngb.pagination.next-aria:Next`;let ee;return ee=$localize`:@@ngb.pagination.last-aria:Last`,[[`first`,``],[`previous`,``],[`next`,``],[`last`,``],[`ellipsis`,``],[`defaultNumber`,``],[`defaultPages`,``],m,u,r,f,[1,`page-item`,3,`disabled`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`aria-hidden`,`true`],[1,`page-item`,3,`active`,`disabled`],[1,`page-item`],[`tabindex`,`-1`,`aria-disabled`,`true`,1,`page-link`],[`href`,``,1,`page-link`],[`href`,``,1,`page-link`,3,`click`],[`aria-label`,_,`href`,``,1,`page-link`,3,`click`],[`aria-label`,N,`href`,``,1,`page-link`,3,`click`],[`aria-label`,F,`href`,``,1,`page-link`,3,`click`],[`aria-label`,ee,`href`,``,1,`page-link`,3,`click`]]},template:function(u,r){if(u&1&&(fv(0,Re,2,0,`ng-template`,null,0,JN)(2,Ie,2,0,`ng-template`,null,1,JN)(4,Me,2,0,`ng-template`,null,2,JN)(6,ke,2,0,`ng-template`,null,3,JN)(8,ze,1,0,`ng-template`,null,4,JN)(10,we,1,1,`ng-template`,null,5,JN)(12,We,2,0,`ng-template`,null,6,JN),$s(14,`ul`),lS(15,Ue,3,9,`li`,11),lS(16,He,3,8,`li`,11),fv(17,qe,0,0,`ng-template`,12),lS(18,Ke,3,9,`li`,11),lS(19,Qe,3,9,`li`,11),bd()),u&2){let f=JS(13);ib(14),pN(`pagination`+(r.size?` pagination-`+r.size:``)),ib(),dS(r.boundaryLinks?15:-1),ib(),dS(r.directionLinks?16:-1),ib(),Sv(`ngTemplateOutlet`,r.tplPages?.templateRef||f)(`ngTemplateOutletContext`,BN(8,e,r.page,r.pages,r.disabled)),ib(),dS(r.directionLinks?18:-1),ib(),dS(r.boundaryLinks?19:-1)}},dependencies:[en],encapsulation:2})})()}}return n})();function it(n,d){if(n&1){let e=TS();$s(0,`li`)(1,`div`,8)(2,`span`,9),wN(3,`Page`),bd(),$s(4,`input`,10,0),Zv(`keyup.enter`,function(){Sp(e);let s=JS(5),o=WS(2);return Np(o.selectPage(s.value))})(`blur`,function(){Sp(e);let s=JS(5),o=WS(2);return Np(o.selectPage(s.value))})(`input`,function(s){Sp(e);let o=WS(2);return Np(o.formatInput(s.target))}),bd(),$s(6,`span`,11),wN(7),bd()()()}if(n&2){let e=WS(),t=e.$implicit,s=e.pages;ib(4),Sv(`value`,t),ib(3),Od(` of `,s.length)}}function ot(n,d){if(n&1&&lS(0,it,8,2,`li`),n&2){let e=d.pages;dS(e.length>0?0:-1)}}var lt=/[^0-9]/g;var ne=class n{constructor(){this.page=it$1(2)}selectPage(d){this.page.set(isNaN(parseInt(d,10))?1:parseInt(d,10))}formatInput(d){d.value=d.value.replace(lt,``)}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-pagination-deprecated-basic`]],decls:16,vars:12,consts:[[`i`,``],[`aria-label`,`Default pagination`,1,`d-block`,3,`pageChange`,`collectionSize`,`page`],[1,`mt-5`],[1,`d-block`,3,`pageChange`,`collectionSize`,`page`,`directionLinks`],[1,`d-block`,`with-boundary-links`,3,`pageChange`,`collectionSize`,`page`,`boundaryLinks`],[`ngbPaginationPages`,``],[1,`my-6`],[`aria-live`,`polite`],[1,`d-flex`,`flex-nowrap`,`gap-2`,`px-2`],[`aria-hidden`,`true`,1,`col-form-label`,`px-2`],[`type`,`text`,`inputmode`,`numeric`,`pattern`,`[0-9]*`,`id`,`paginationBasicInput`,`aria-label`,`Enter a number to navigate to a specific page`,`size`,`1`,1,`form-control`,`text-center`,`px-2`,3,`keyup.enter`,`blur`,`input`,`value`],[`aria-hidden`,`true`,1,`col-form-label`,`text-nowrap`,`px-2`]],template:function(e,t){e&1&&($s(0,`p`),wN(1,`Default pagination`),bd(),$s(2,`ngb-pagination`,1),wE(`pageChange`,function(o){return _N(t.page,o)||(t.page=o),o}),bd(),$s(3,`p`,2),wN(4,`No direction links`),bd(),$s(5,`ngb-pagination`,3),wE(`pageChange`,function(o){return _N(t.page,o)||(t.page=o),o}),bd(),$s(6,`p`,2),wN(7,`With boundary links`),bd(),$s(8,`ngb-pagination`,4),wE(`pageChange`,function(o){return _N(t.page,o)||(t.page=o),o}),bd(),$s(9,`p`,2),wN(10,`With input`),bd(),$s(11,`ngb-pagination`,4),wE(`pageChange`,function(o){return _N(t.page,o)||(t.page=o),o}),fv(12,ot,1,1,`ng-template`,5),bd(),Nv(13,`df-separator`,6),$s(14,`pre`,7),wN(15),bd()),e&2&&(ib(2),Sv(`collectionSize`,50),TE(`page`,t.page),ib(3),Sv(`collectionSize`,50),TE(`page`,t.page),Sv(`directionLinks`,!1),ib(3),Sv(`collectionSize`,50),TE(`page`,t.page),Sv(`boundaryLinks`,!0),ib(3),Sv(`collectionSize`,50),TE(`page`,t.page),Sv(`boundaryLinks`,!0),ib(4),Od(`Current page: `,t.page()))},dependencies:[K,Z,p],encapsulation:2})}};function rt(n,d){n&1&&Nv(0,`df-demo-pagination-deprecated-basic`)}function pt(n,d){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function st(n,d){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var ae=class n{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`pagination-basic.html`,code:`<p>Default pagination</p>
<ngb-pagination class="d-block" [collectionSize]="50" [(page)]="page" aria-label="Default pagination" />

<p class="mt-5">No direction links</p>
<ngb-pagination class="d-block" [collectionSize]="50" [(page)]="page" [directionLinks]="false" />

<p class="mt-5">With boundary links</p>
<!-- TODO: Migrate with usage of the ng-template to custom (When icons customization feature will be added to ngbootstrap, use it and remove '[ngClass]="{'with-boundary-links': true}"'')
Link to ngbootsrap issue : https://github.com/ng-bootstrap/ng-bootstrap/issues/899 -->
<ngb-pagination class="d-block with-boundary-links" [collectionSize]="50" [(page)]="page" [boundaryLinks]="true" />

<p class="mt-5">With input</p>

<ngb-pagination class="d-block with-boundary-links" [collectionSize]="50" [(page)]="page" [boundaryLinks]="true">
  <ng-template ngbPaginationPages let-page let-pages="pages">
    @if (pages.length > 0) {
      <li>
        <div class="d-flex flex-nowrap gap-2 px-2">
          <span class="col-form-label px-2" aria-hidden="true">Page</span>
          <input
            #i
            type="text"
            inputmode="numeric"
            pattern="[0-9]*"
            class="form-control text-center px-2"
            id="paginationBasicInput"
            [value]="page"
            (keyup.enter)="selectPage(i.value)"
            (blur)="selectPage(i.value)"
            (input)="formatInput($any($event).target)"
            aria-label="Enter a number to navigate to a specific page"
            size="1"
          />
          <span class="col-form-label text-nowrap px-2" aria-hidden="true"> of {{ pages.length }}</span>
        </div>
      </li>
    }
  </ng-template>
</ngb-pagination>

<df-separator class="my-6" />

<pre aria-live="polite">Current page: {{ page() }}</pre>
`},{name:`pagination-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { DfSeparator } from '@design-factory/angular/separator';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap/pagination';

const FILTER_PAG_REGEX = /[^0-9]/g;

@Component({
  selector: 'df-demo-pagination-deprecated-basic',
  templateUrl: './pagination-basic.html',
  imports: [NgbPagination, NgbPaginationPages, DfSeparator]
})
export class NgbdPaginationDeprecatedBasic {
  readonly page = signal(2);

  selectPage(page: string) {
    this.page.set(isNaN(parseInt(page, 10)) ? 1 : parseInt(page, 10));
  }

  formatInput(input: HTMLInputElement) {
    input.value = input.value.replace(FILTER_PAG_REGEX, '');
  }
}
`}];this.mainImport={name:`NgbdPaginationDeprecatedBasic`,path:`pagination-basic`,tag:`df-demo-pagination-deprecated-basic`};this.componentName=`Pagination`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-pagination-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,rt,1,0,`ng-template`,null,0,JN),lS(2,pt,2,4,`df-portal-common-demo-compact`,1)(3,st,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[ne,j,L,en],encapsulation:2})}};var ie=class n{constructor(){this.page=it$1(1)}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-pagination-deprecated-advanced`]],decls:12,vars:22,consts:[[1,`d-block`,3,`pageChange`,`collectionSize`,`page`,`maxSize`,`boundaryLinks`],[1,`mt-5`],[1,`d-block`,3,`pageChange`,`collectionSize`,`page`,`maxSize`,`rotate`,`ellipses`,`boundaryLinks`],[1,`d-block`,3,`pageChange`,`collectionSize`,`page`,`maxSize`,`rotate`,`boundaryLinks`],[1,`my-6`],[`aria-live`,`polite`]],template:function(e,t){e&1&&($s(0,`p`),wN(1,`With ellipses`),bd(),$s(2,`ngb-pagination`,0),wE(`pageChange`,function(o){return _N(t.page,o)||(t.page=o),o}),bd(),$s(3,`p`,1),wN(4,`With rotation`),bd(),$s(5,`ngb-pagination`,2),wE(`pageChange`,function(o){return _N(t.page,o)||(t.page=o),o}),bd(),$s(6,`p`,1),wN(7,`With ellipses and rotation`),bd(),$s(8,`ngb-pagination`,3),wE(`pageChange`,function(o){return _N(t.page,o)||(t.page=o),o}),bd(),Nv(9,`df-separator`,4),$s(10,`pre`,5),wN(11),bd()),e&2&&(ib(2),cE(`with-boundary-links`,!0),Sv(`collectionSize`,50),TE(`page`,t.page),Sv(`maxSize`,3)(`boundaryLinks`,!0),ib(3),cE(`with-boundary-links`,!0),Sv(`collectionSize`,50),TE(`page`,t.page),Sv(`maxSize`,3)(`rotate`,!0)(`ellipses`,!1)(`boundaryLinks`,!0),ib(3),cE(`with-boundary-links`,!0),Sv(`collectionSize`,50),TE(`page`,t.page),Sv(`maxSize`,3)(`rotate`,!0)(`boundaryLinks`,!0),ib(3),Od(`Current page: `,t.page()))},dependencies:[K,p],encapsulation:2})}};function gt(n,d){n&1&&Nv(0,`df-demo-pagination-deprecated-advanced`)}function mt(n,d){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function dt(n,d){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var oe=class n{constructor(){this.title=k$(`Restricted size`);this.layout=k$(`default`);this.files=[{name:`pagination-advanced.html`,code:`<p>With ellipses</p>
<ngb-pagination
  class="d-block"
  [collectionSize]="50"
  [(page)]="page"
  [maxSize]="3"
  [boundaryLinks]="true"
  [class.with-boundary-links]="true"
/>

<p class="mt-5">With rotation</p>
<!-- TODO: Migrate with usage of the ng-template to custom (When icons customization feature will be added to ngbootstrap, use it and remove '[ngClass]="{'with-boundary-links': true}"'')
Link to ngbootsrap issue : https://github.com/ng-bootstrap/ng-bootstrap/issues/899 -->
<ngb-pagination
  class="d-block"
  [collectionSize]="50"
  [(page)]="page"
  [maxSize]="3"
  [rotate]="true"
  [ellipses]="false"
  [boundaryLinks]="true"
  [class.with-boundary-links]="true"
/>

<p class="mt-5">With ellipses and rotation</p>
<ngb-pagination
  class="d-block"
  [collectionSize]="50"
  [(page)]="page"
  [maxSize]="3"
  [rotate]="true"
  [boundaryLinks]="true"
  [class.with-boundary-links]="true"
/>

<df-separator class="my-6" />

<pre aria-live="polite">Current page: {{ page() }}</pre>
`},{name:`pagination-advanced.ts`,code:`import { Component, signal } from '@angular/core';
import { DfSeparator } from '@design-factory/angular/separator';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap/pagination';

@Component({
  selector: 'df-demo-pagination-deprecated-advanced',
  templateUrl: './pagination-advanced.html',
  imports: [NgbPagination, DfSeparator]
})
export class NgbdPaginationDeprecatedAdvanced {
  readonly page = signal(1);
}
`}];this.mainImport={name:`NgbdPaginationDeprecatedAdvanced`,path:`pagination-advanced`,tag:`df-demo-pagination-deprecated-advanced`};this.componentName=`Pagination`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-pagination-deprecated-advanced-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,gt,1,0,`ng-template`,null,0,JN),lS(2,mt,2,4,`df-portal-common-demo-compact`,1)(3,dt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[ie,j,L,en],encapsulation:2})}};var le=class n{constructor(){this.page=it$1(3);this.isDisabled=it$1(!0)}toggleDisabled(){this.isDisabled.update(d=>!d)}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-pagination-deprecated-disabled`]],decls:6,vars:3,consts:[[1,`d-block`,3,`pageChange`,`collectionSize`,`page`,`disabled`],[1,`my-6`],[`dfButton`,``,`appearance`,`outline`,`size`,`sm`,3,`click`]],template:function(e,t){e&1&&($s(0,`p`),wN(1,`Pagination control can be disabled:`),bd(),$s(2,`ngb-pagination`,0),wE(`pageChange`,function(o){return _N(t.page,o)||(t.page=o),o}),bd(),Nv(3,`df-separator`,1),$s(4,`button`,2),Zv(`click`,function(){return t.toggleDisabled()}),wN(5,`Toggle disabled`),bd()),e&2&&(ib(2),Sv(`collectionSize`,70),TE(`page`,t.page),Sv(`disabled`,t.isDisabled()))},dependencies:[K,M,p],encapsulation:2})}};function ct(n,d){n&1&&Nv(0,`df-demo-pagination-deprecated-disabled`)}function ut(n,d){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function _t(n,d){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var re=class n{constructor(){this.title=k$(`Disabled`);this.layout=k$(`default`);this.files=[{name:`pagination-disabled.html`,code:`<p>Pagination control can be disabled:</p>
<ngb-pagination class="d-block" [collectionSize]="70" [(page)]="page" [disabled]="isDisabled()" />
<df-separator class="my-6" />
<button dfButton appearance="outline" size="sm" (click)="toggleDisabled()">Toggle disabled</button>
`},{name:`pagination-disabled.ts`,code:`import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap/pagination';

@Component({
  selector: 'df-demo-pagination-deprecated-disabled',
  templateUrl: './pagination-disabled.html',
  imports: [NgbPagination, DfButton, DfSeparator]
})
export class NgbdPaginationDeprecatedDisabled {
  readonly page = signal(3);
  readonly isDisabled = signal(true);

  toggleDisabled() {
    this.isDisabled.update((v) => !v);
  }
}
`}];this.mainImport={name:`NgbdPaginationDeprecatedDisabled`,path:`pagination-disabled`,tag:`df-demo-pagination-deprecated-disabled`};this.componentName=`Pagination`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-pagination-deprecated-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,ct,1,0,`ng-template`,null,0,JN),lS(2,ut,2,4,`df-portal-common-demo-compact`,1)(3,_t,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[le,j,L,en],encapsulation:2})}};function ft(n,d){if(n&1){let e=TS();$s(0,`li`)(1,`div`,12)(2,`span`,13),wN(3,`Page`),bd(),$s(4,`input`,14,0),Zv(`keyup.enter`,function(){Sp(e);let s=JS(5),o=WS(2);return Np(o.selectPage(s.value))})(`blur`,function(){Sp(e);let s=JS(5),o=WS(2);return Np(o.selectPage(s.value))})(`input`,function(s){Sp(e);let o=WS(2);return Np(o.formatInput(s.target))}),bd(),$s(6,`span`,15),wN(7),bd()()()}if(n&2){let e=WS(),t=e.$implicit,s=e.pages;ib(4),Sv(`value`,t),ib(3),Od(`of `,s.length)}}function bt(n,d){if(n&1&&lS(0,ft,8,2,`li`),n&2){let e=d.pages;dS(e.length>0?0:-1)}}function yt(n,d){if(n&1){let e=TS();$s(0,`li`)(1,`div`,12)(2,`span`,16),wN(3,`Page`),bd(),$s(4,`input`,17,0),Zv(`keyup.enter`,function(){Sp(e);let s=JS(5),o=WS(2);return Np(o.selectPage(s.value))})(`blur`,function(){Sp(e);let s=JS(5),o=WS(2);return Np(o.selectPage(s.value))})(`input`,function(s){Sp(e);let o=WS(2);return Np(o.formatInput(s.target))}),bd(),$s(6,`span`,18),wN(7),bd()()()}if(n&2){let e=WS(),t=e.$implicit,s=e.pages;ib(4),Sv(`value`,t),ib(3),Od(`of `,s.length)}}function Nt(n,d){if(n&1&&lS(0,yt,8,2,`li`),n&2){let e=d.pages;dS(e.length>0?0:-1)}}function Pt(n,d){if(n&1){let e=TS();$s(0,`li`)(1,`div`,12)(2,`span`,19),wN(3,`Page`),bd(),$s(4,`input`,20,0),Zv(`keyup.enter`,function(){Sp(e);let s=JS(5),o=WS(2);return Np(o.selectPage(s.value))})(`blur`,function(){Sp(e);let s=JS(5),o=WS(2);return Np(o.selectPage(s.value))})(`input`,function(s){Sp(e);let o=WS(2);return Np(o.formatInput(s.target))}),bd(),$s(6,`span`,21),wN(7),bd()()()}if(n&2){let e=WS(),t=e.$implicit,s=e.pages;ib(4),Sv(`value`,t),ib(3),Od(`of `,s.length)}}function Ct(n,d){if(n&1&&lS(0,Pt,8,2,`li`),n&2){let e=d.pages;dS(e.length>0?0:-1)}}var St=/[^0-9]/g;var pe=class n{constructor(){this.currentPage=it$1(2)}selectPage(d){this.currentPage.set(isNaN(parseInt(d,10))?1:parseInt(d,10))}formatInput(d){d.value=d.value.replace(St,``)}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-pagination-deprecated-sizes`]],decls:18,vars:20,consts:[[`i`,``],[1,`d-flex`,`flex-column`,`gap-5`],[`size`,`sm`,1,`d-block`,3,`pageChange`,`collectionSize`,`page`],[1,`d-block`,3,`pageChange`,`collectionSize`,`page`],[`size`,`lg`,1,`d-block`,3,`pageChange`,`collectionSize`,`page`],[1,`mt-6`],[`size`,`sm`,1,`d-block`,`with-boundary-links`,3,`pageChange`,`collectionSize`,`page`,`boundaryLinks`],[`ngbPaginationPages`,``],[1,`d-block`,3,`pageChange`,`collectionSize`,`page`,`boundaryLinks`],[`size`,`lg`,1,`d-block`,3,`pageChange`,`collectionSize`,`page`,`boundaryLinks`],[1,`my-6`],[`aria-live`,`polite`],[1,`d-flex`,`flex-nowrap`,`gap-2`,`px-2`],[`aria-hidden`,`true`,1,`col-form-label-sm`,`px-1`],[`type`,`text`,`inputmode`,`numeric`,`pattern`,`[0-9]*`,`id`,`table-size-sm-paginationInput`,`aria-label`,`Enter a number to navigate to a specific page`,`size`,`1`,1,`form-control`,`form-control-sm`,`text-center`,`px-1`,3,`keyup.enter`,`blur`,`input`,`value`],[`aria-hidden`,`true`,1,`col-form-label-sm`,`text-nowrap`,`px-1`],[`aria-hidden`,`true`,1,`col-form-label`,`px-2`],[`type`,`text`,`inputmode`,`numeric`,`pattern`,`[0-9]*`,`id`,`table-size-paginationInput`,`aria-label`,`Enter a number to navigate to a specific page`,`size`,`1`,1,`form-control`,`text-center`,`px-2`,3,`keyup.enter`,`blur`,`input`,`value`],[`aria-hidden`,`true`,1,`col-form-label`,`text-nowrap`,`px-2`],[`aria-hidden`,`true`,1,`col-form-label-lg`,`px-3`],[`type`,`text`,`inputmode`,`numeric`,`pattern`,`[0-9]*`,`id`,`table-size-lg-paginationInput`,`aria-label`,`Enter a number to navigate to a specific page`,`size`,`1`,1,`form-control`,`form-control-lg`,`text-center`,`px-3`,3,`keyup.enter`,`blur`,`input`,`value`],[`aria-hidden`,`true`,1,`col-form-label-lg`,`text-nowrap`,`px-3`]],template:function(e,t){e&1&&($s(0,`p`),wN(1,`Default pagination`),bd(),$s(2,`div`,1)(3,`ngb-pagination`,2),wE(`pageChange`,function(o){return _N(t.currentPage,o)||(t.currentPage=o),o}),bd(),$s(4,`ngb-pagination`,3),wE(`pageChange`,function(o){return _N(t.currentPage,o)||(t.currentPage=o),o}),bd(),$s(5,`ngb-pagination`,4),wE(`pageChange`,function(o){return _N(t.currentPage,o)||(t.currentPage=o),o}),bd()(),$s(6,`p`,5),wN(7,`With input`),bd(),$s(8,`div`,1)(9,`ngb-pagination`,6),wE(`pageChange`,function(o){return _N(t.currentPage,o)||(t.currentPage=o),o}),fv(10,bt,1,1,`ng-template`,7),bd(),$s(11,`ngb-pagination`,8),wE(`pageChange`,function(o){return _N(t.currentPage,o)||(t.currentPage=o),o}),fv(12,Nt,1,1,`ng-template`,7),bd(),$s(13,`ngb-pagination`,9),wE(`pageChange`,function(o){return _N(t.currentPage,o)||(t.currentPage=o),o}),fv(14,Ct,1,1,`ng-template`,7),bd()(),Nv(15,`df-separator`,10),$s(16,`pre`,11),wN(17),bd()),e&2&&(ib(3),Sv(`collectionSize`,30),TE(`page`,t.currentPage),ib(),Sv(`collectionSize`,30),TE(`page`,t.currentPage),ib(),Sv(`collectionSize`,30),TE(`page`,t.currentPage),ib(4),Sv(`collectionSize`,30),TE(`page`,t.currentPage),Sv(`boundaryLinks`,!0),ib(2),cE(`with-boundary-links`,!0),Sv(`collectionSize`,30),TE(`page`,t.currentPage),Sv(`boundaryLinks`,!0),ib(2),cE(`with-boundary-links`,!0),Sv(`collectionSize`,30),TE(`page`,t.currentPage),Sv(`boundaryLinks`,!0),ib(4),Od(`Current page: `,t.currentPage()))},dependencies:[K,Z,p],encapsulation:2})}};function xt(n,d){n&1&&Nv(0,`df-demo-pagination-deprecated-sizes`)}function ht(n,d){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}function Tt(n,d){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let e=WS(),t=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,t)}}var se=class n{constructor(){this.title=k$(`Sizes`);this.layout=k$(`default`);this.files=[{name:`pagination-sizes.html`,code:`<p>Default pagination</p>
<div class="d-flex flex-column gap-5">
  <ngb-pagination class="d-block" [collectionSize]="30" [(page)]="currentPage" size="sm" />
  <ngb-pagination class="d-block" [collectionSize]="30" [(page)]="currentPage" />
  <ngb-pagination class="d-block" [collectionSize]="30" [(page)]="currentPage" size="lg" />
</div>

<p class="mt-6">With input</p>
<div class="d-flex flex-column gap-5">
  <ngb-pagination
    class="d-block with-boundary-links"
    [collectionSize]="30"
    [(page)]="currentPage"
    [boundaryLinks]="true"
    size="sm"
  >
    <ng-template ngbPaginationPages let-page let-pages="pages">
      @if (pages.length > 0) {
        <li>
          <div class="d-flex flex-nowrap gap-2 px-2">
            <span class="col-form-label-sm px-1" aria-hidden="true">Page</span>
            <input
              #i
              type="text"
              inputmode="numeric"
              pattern="[0-9]*"
              class="form-control form-control-sm text-center px-1"
              id="table-size-sm-paginationInput"
              [value]="page"
              (keyup.enter)="selectPage(i.value)"
              (blur)="selectPage(i.value)"
              (input)="formatInput($any($event).target)"
              aria-label="Enter a number to navigate to a specific page"
              size="1"
            />
            <span class="col-form-label-sm text-nowrap px-1" aria-hidden="true">of {{ pages.length }}</span>
          </div>
        </li>
      }
    </ng-template>
  </ngb-pagination>
  <ngb-pagination
    class="d-block"
    [collectionSize]="30"
    [(page)]="currentPage"
    [boundaryLinks]="true"
    [class.with-boundary-links]="true"
  >
    <ng-template ngbPaginationPages let-page let-pages="pages">
      @if (pages.length > 0) {
        <li>
          <div class="d-flex flex-nowrap gap-2 px-2">
            <span class="col-form-label px-2" aria-hidden="true">Page</span>
            <input
              #i
              type="text"
              inputmode="numeric"
              pattern="[0-9]*"
              class="form-control text-center px-2"
              id="table-size-paginationInput"
              [value]="page"
              (keyup.enter)="selectPage(i.value)"
              (blur)="selectPage(i.value)"
              (input)="formatInput($any($event).target)"
              aria-label="Enter a number to navigate to a specific page"
              size="1"
            />
            <span class="col-form-label text-nowrap px-2" aria-hidden="true">of {{ pages.length }}</span>
          </div>
        </li>
      }
    </ng-template>
  </ngb-pagination>
  <ngb-pagination
    class="d-block"
    [collectionSize]="30"
    [(page)]="currentPage"
    [boundaryLinks]="true"
    [class.with-boundary-links]="true"
    size="lg"
  >
    <ng-template ngbPaginationPages let-page let-pages="pages">
      @if (pages.length > 0) {
        <li>
          <div class="d-flex flex-nowrap gap-2 px-2">
            <span class="col-form-label-lg px-3" aria-hidden="true">Page</span>
            <input
              #i
              type="text"
              inputmode="numeric"
              pattern="[0-9]*"
              class="form-control form-control-lg text-center px-3"
              id="table-size-lg-paginationInput"
              [value]="page"
              (keyup.enter)="selectPage(i.value)"
              (blur)="selectPage(i.value)"
              (input)="formatInput($any($event).target)"
              aria-label="Enter a number to navigate to a specific page"
              size="1"
            />
            <span class="col-form-label-lg text-nowrap px-3" aria-hidden="true">of {{ pages.length }}</span>
          </div>
        </li>
      }
    </ng-template>
  </ngb-pagination>
</div>

<df-separator class="my-6" />

<pre aria-live="polite">Current page: {{ currentPage() }}</pre>
`},{name:`pagination-sizes.ts`,code:`import { Component, signal } from '@angular/core';
import { DfSeparator } from '@design-factory/angular/separator';
import { NgbPagination, NgbPaginationPages } from '@ng-bootstrap/ng-bootstrap/pagination';

const FILTER_PAG_REGEX = /[^0-9]/g;
@Component({
  selector: 'df-demo-pagination-deprecated-sizes',
  templateUrl: './pagination-sizes.html',
  imports: [NgbPagination, NgbPaginationPages, DfSeparator]
})
export class NgbdPaginationDeprecatedSizes {
  readonly currentPage = signal(2);

  selectPage(page: string) {
    this.currentPage.set(isNaN(parseInt(page, 10)) ? 1 : parseInt(page, 10));
  }

  formatInput(input: HTMLInputElement) {
    input.value = input.value.replace(FILTER_PAG_REGEX, '');
  }
}
`}];this.mainImport={name:`NgbdPaginationDeprecatedSizes`,path:`pagination-sizes`,tag:`df-demo-pagination-deprecated-sizes`};this.componentName=`Pagination`}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-pagination-deprecated-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,t){e&1&&(fv(0,xt,1,0,`ng-template`,null,0,JN),lS(2,ht,2,4,`df-portal-common-demo-compact`,1)(3,Tt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(t.layout()===`compact`?2:3))},dependencies:[pe,j,L,en],encapsulation:2})}};var ce=class n{static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`md-route-components-pagination-deprecated-examples`]],decls:87,vars:0,consts:[[`routerLink`,`/components/link`]],template:function(e,t){e&1&&(Nv(0,`df-demo-pagination-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Pagination `),$s(8,`a`,0),wN(9,`links`),bd(),wN(10,` indicate a `),$s(11,`strong`),wN(12,`series of related content`),bd(),wN(13,` that exists across multiple pages`),bd(),wN(14,`
`),$s(15,`li`),wN(16,`Use pagination to `),$s(17,`strong`),wN(18,`avoid too much scrolling`),bd(),wN(19,` and/or browsing`),bd(),wN(20,`
`),$s(21,`li`),wN(22,`Display pagination `),$s(23,`strong`),wN(24,`at least at the bottom`),bd(),wN(25,` of the list (or display navigation pagination at the top of the list)`),bd(),wN(26,`
`),$s(27,`li`)(28,`strong`),wN(29,`User should only be able to type in numbers in the text field`),bd(),wN(30,` (applies to text field variant). If a user types letters or symbols in the text field, do not display anything`),bd(),wN(31,`
`),$s(32,`li`)(33,`strong`),wN(34,`If user types in a value greater than the last page`),bd(),wN(35,`, the system should navigate to last page and change the text to that page number, and also highlight the updated text (applies to text field variant)`),bd(),wN(36,`
`),$s(37,`li`),wN(38,`If the requirement involves `),$s(39,`strong`),wN(40,`more than 10 pages`),bd(),wN(41,`, the pagination component with a `),$s(42,`strong`),wN(43,`text field should be used`),bd()(),wN(44,`
`),$s(45,`li`),wN(46,`If the requirement has `),$s(47,`strong`),wN(48,`10 pages or less`),bd(),wN(49,`, the `),$s(50,`strong`),wN(51,`standard pagination`),bd(),wN(52,` should be used`),bd(),wN(53,`
`),$s(54,`li`),wN(55,`Use the text field variant on `),$s(56,`strong`),wN(57,`mobile devices`),bd()(),wN(58,`
`),bd(),wN(59,`
`),bd(),wN(60,`
`),$s(61,`df-md-donts`)(62,`ul`),wN(63,`
`),$s(64,`li`),wN(65,`Avoid `),$s(66,`strong`),wN(67,`numerous pages`),bd(),wN(68,` of content when possible (it doesn't encourage users to browse)`),bd(),wN(69,`
`),$s(70,`li`),wN(71,`Do not display pagination when `),$s(72,`strong`),wN(73,`only one page`),bd(),wN(74,` is available`),bd(),wN(75,`
`),$s(76,`li`),wN(77,`Do not `),$s(78,`strong`),wN(79,`mix sizes`),bd(),wN(80,` in the same page`),bd(),wN(81,`
`),bd(),wN(82,`
`),bd(),wN(83,`
`),bd(),Nv(84,`df-demo-pagination-deprecated-advanced-wrapped`)(85,`df-demo-pagination-deprecated-disabled-wrapped`)(86,`df-demo-pagination-deprecated-sizes-wrapped`))},dependencies:[ae,c,_,Lt,h,oe,re,se],encapsulation:2})}};export{ce as default};