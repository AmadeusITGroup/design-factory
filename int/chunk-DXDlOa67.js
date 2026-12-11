import{n as j,t as L}from"./chunk-CgQpYPvy.js";import{r as h,t as _}from"./chunk-D2KhwLYk.js";import{t as c}from"./chunk-CBBob1H3.js";import"./chunk-B_nwdTiF.js";import{t as a}from"./chunk-B1717pHL.js";import{$a as Sv,$s as wN,Ca as Lo,Cs as mD,Ea as Mv,Fa as Od,Fo as _d,Go as ce$1,Ha as Qa,Hi as AD,Ho as bd,Ia as Ov,Io as _o,Ma as Nv,Mo as Zt,No as Zv,Oi as en,Oo as ZS,Qa as Sp,Ri as $$,Ro as aE,Rs as qS,Ta as Md,Uo as cE,Va as Q$,Vi as $s,Vs as sM,Xi as EE,Xo as eE,Yo as dS,Zn as M,_s as k$,as as gt$1,bo as YS,ca as I,di as Lt$1,ea as Fe,ec as xD,fc as r,fs as ib,ha as Jf,ja as Np,jo as Zn,js as pN,ma as JS,ms as it$1,no as TS,oa as Ht,pa as JN,pc as s,po as WS,ps as ie$1,ro as Te,sa as Hu,ts as fv,uc as zS,vn as p,vs as ko,wo as Yn,xo as Ya,xs as lS}from"./main-ICBTC4J6.js";import{_ as ho,a as Es,b as jt,h as bs,m as ao,n as Bs,s as Ms,u as Ps,v as ir}from"./chunk-BD6xlsd3.js";var ot=(()=>{class a$1{constructor(){this._ngbConfig=I(a),this.backdrop=!0,this.fullscreen=!1,this.keyboard=!0,this.role=`dialog`}get animation(){return this._animation??this._ngbConfig.animation}set animation(e){this._animation=e}static{this.ɵfac=function(i){return new(i||a$1)}}static{this.ɵprov=ko({token:a$1,factory:a$1.ɵfac})}}return a$1})();var it=[`animation`,`backdropClass`];var at=(()=>{class a{constructor(){this._nativeElement=I(Lo).nativeElement,this._zone=I(Fe),this._injector=I(ie$1),this._cdRef=I($$)}ngOnInit(){Hu({mixedReadWrite:()=>ir(this._zone,this._nativeElement,(e,i)=>{i&&ao(e),e.classList.add(`show`)},{animation:this.animation,runningTransition:`continue`})},{injector:this._injector})}hide(){return ir(this._zone,this._nativeElement,({classList:e})=>e.remove(`show`),{animation:this.animation,runningTransition:`stop`})}updateOptions(e){it.forEach(i=>{Ps(e[i])&&(this[i]=e[i])}),this._cdRef.markForCheck()}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`ngb-modal-backdrop`]],hostVars:8,hostBindings:function(i,l){i&2&&(pN(`modal-backdrop`+(l.backdropClass?` `+l.backdropClass:``)),aE(`z-index`,1055),cE(`show`,!l.animation)(`fade`,l.animation))},inputs:{animation:`animation`,backdropClass:`backdropClass`},decls:0,vars:0,template:function(i,l){},encapsulation:2,changeDetection:1})}}return a})();var q=class{update(s){}close(s){}dismiss(s){}};var Me=class{update(s){this._windowCmptRef.instance.updateOptions(s),this._backdropCmptRef&&this._backdropCmptRef.instance&&this._backdropCmptRef.instance.updateOptions(s)}get componentInstance(){if(this._contentRef&&this._contentRef.componentRef)return this._contentRef.componentRef.instance}get closed(){return this._closed.asObservable().pipe(xD(this._hidden))}get dismissed(){return this._dismissed.asObservable().pipe(xD(this._hidden))}get hidden(){return this._hidden.asObservable()}get shown(){return this._windowCmptRef.instance.shown.asObservable()}constructor(s,e,i,l){this._windowCmptRef=s,this._contentRef=e,this._backdropCmptRef=i,this._beforeDismiss=l,this._closed=new ce$1,this._dismissed=new ce$1,this._hidden=new ce$1,s.instance.dismissEvent.subscribe(m=>{this.dismiss(m)}),this.result=new Promise((m,r)=>{this._resolve=m,this._reject=r}),this.result.then(null,()=>{})}close(s){this._windowCmptRef&&(this._closed.next(s),this._resolve(s),this._removeModalElements())}_dismiss(s){this._dismissed.next(s),this._reject(s),this._removeModalElements()}dismiss(s){if(this._windowCmptRef)if(!this._beforeDismiss)this._dismiss(s);else{let e=this._beforeDismiss();Es(e)?e.then(i=>{i!==!1&&this._dismiss(s)},()=>{}):e!==!1&&this._dismiss(s)}}_removeModalElements(){let s=this._windowCmptRef.instance.hide(),e=this._backdropCmptRef?this._backdropCmptRef.instance.hide():Qa(void 0);s.subscribe(()=>{let{nativeElement:i}=this._windowCmptRef.location;i.parentNode.removeChild(i),this._windowCmptRef.destroy(),this._contentRef?.viewRef?.destroy(),this._windowCmptRef=null,this._contentRef=null}),e.subscribe(()=>{if(this._backdropCmptRef){let{nativeElement:i}=this._backdropCmptRef.location;i.parentNode.removeChild(i),this._backdropCmptRef.destroy(),this._backdropCmptRef=null}}),mD(s,e).subscribe(()=>{this._hidden.next(),this._hidden.complete()})}};var E=(function(a){return a[a.BACKDROP_CLICK=0]=`BACKDROP_CLICK`,a[a.ESC=1]=`ESC`,a})(E||{});var lt=[`animation`,`ariaLabelledBy`,`ariaDescribedBy`,`backdrop`,`centered`,`fullscreen`,`keyboard`,`role`,`scrollable`,`size`,`windowClass`,`modalDialogClass`];var st=(()=>{class a{constructor(){this._document=I(Ht),this._elRef=I(Lo),this._zone=I(Fe),this._injector=I(ie$1),this._cdRef=I($$),this._closed$=new ce$1,this._elWithFocus=null,this.backdrop=!0,this.keyboard=!0,this.role=`dialog`,this.dismissEvent=new gt$1,this.shown=new ce$1,this.hidden=new ce$1}get fullscreenClass(){return this.fullscreen===!0?` modal-fullscreen`:bs(this.fullscreen)?` modal-fullscreen-${this.fullscreen}-down`:``}dismiss(e){this.dismissEvent.emit(e)}ngOnInit(){this._elWithFocus=this._document.activeElement,Hu({mixedReadWrite:()=>this._show()},{injector:this._injector})}ngOnDestroy(){this._disableEventHandling()}hide(){let{nativeElement:e}=this._elRef,i={animation:this.animation,runningTransition:`stop`},l=ir(this._zone,e,()=>e.classList.remove(`show`),i),m=ir(this._zone,this._dialogEl.nativeElement,()=>{},i),r=mD(l,m);return r.subscribe(()=>{this.hidden.next(),this.hidden.complete()}),this._disableEventHandling(),this._restoreFocus(),r}updateOptions(e){lt.forEach(i=>{Ps(e[i])&&(this[i]=e[i])}),this._cdRef.markForCheck()}_show(){let e={animation:this.animation,runningTransition:`continue`},i=ir(this._zone,this._elRef.nativeElement,(m,r)=>{r&&ao(m),m.classList.add(`show`)},e),l=ir(this._zone,this._dialogEl.nativeElement,()=>{},e);mD(i,l).subscribe(()=>{this.shown.next(),this.shown.complete()}),this._enableEventHandling(),this._setFocus()}_enableEventHandling(){let{nativeElement:e}=this._elRef;this._zone.runOutsideAngular(()=>{Ya(e,`keydown`).pipe(xD(this._closed$),Yn(l=>l.key===`Escape`)).subscribe(l=>{this.keyboard?requestAnimationFrame(()=>{l.defaultPrevented||this._zone.run(()=>this.dismiss(E.ESC))}):this.backdrop===`static`&&this._bumpBackdrop()});let i=!1;Ya(this._dialogEl.nativeElement,`mousedown`).pipe(xD(this._closed$),AD(()=>i=!1),Jf(()=>Ya(e,`mouseup`).pipe(xD(this._closed$),Zn(1))),Yn(({target:l})=>e===l)).subscribe(()=>{i=!0}),Ya(e,`click`).pipe(xD(this._closed$)).subscribe(({target:l})=>{e===l&&(this.backdrop===`static`?this._bumpBackdrop():this.backdrop===!0&&!i&&this._zone.run(()=>this.dismiss(E.BACKDROP_CLICK))),i=!1})})}_disableEventHandling(){this._closed$.next()}_setFocus(){let{nativeElement:e}=this._elRef;if(!e.contains(document.activeElement)){let i=e.querySelector(`[ngbAutofocus]`),l=ho(e)[0];(i||l||e).focus()}}_restoreFocus(){let e=this._document.body,i=this._elWithFocus,l;i&&i.focus&&e.contains(i)?l=i:l=e,this._zone.runOutsideAngular(()=>{setTimeout(()=>l.focus()),this._elWithFocus=null})}_bumpBackdrop(){this.backdrop===`static`&&ir(this._zone,this._elRef.nativeElement,({classList:e})=>(e.add(`modal-static`),()=>e.remove(`modal-static`)),{animation:this.animation,runningTransition:`continue`})}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵcmp=(function(){let e=[`dialog`];return sM({type:a,selectors:[[`ngb-modal-window`]],viewQuery:function(m,r){if(m&1&&eE(e,7),m&2){let z;YS(z=ZS())&&(r._dialogEl=z.first)}},hostAttrs:[`tabindex`,`-1`],hostVars:8,hostBindings:function(m,r){m&2&&(Mv(`aria-modal`,!0)(`aria-labelledby`,r.ariaLabelledBy)(`aria-describedby`,r.ariaDescribedBy)(`role`,r.role),pN(`modal d-block`+(r.windowClass?` `+r.windowClass:``)),cE(`fade`,r.animation))},inputs:{animation:`animation`,ariaLabelledBy:`ariaLabelledBy`,ariaDescribedBy:`ariaDescribedBy`,backdrop:`backdrop`,centered:`centered`,fullscreen:`fullscreen`,keyboard:`keyboard`,role:`role`,scrollable:`scrollable`,size:`size`,windowClass:`windowClass`,modalDialogClass:`modalDialogClass`},outputs:{dismissEvent:`dismiss`},ngContentSelectors:[`*`],decls:4,vars:2,consts:[[`dialog`,``],[`role`,`document`],[1,`modal-content`]],template:function(m,r){m&1&&(qS(),_d(0,`div`,1,0)(2,`div`,2),zS(3),Md()()),m&2&&pN(`modal-dialog`+(r.size?` modal-`+r.size:``)+(r.centered?` modal-dialog-centered`:``)+r.fullscreenClass+(r.scrollable?` modal-dialog-scrollable`:``)+(r.modalDialogClass?` `+r.modalDialogClass:``))},styles:[`ngb-modal-window .component-host-scrollable{display:flex;flex-direction:column;overflow:hidden}
`],encapsulation:2,changeDetection:1})})()}}return a})();var rt=(()=>{class a{constructor(){this._applicationRef=I(Zt),this._injector=I(ie$1),this._environmentInjector=I(Te),this._document=I(Ht),this._scrollBar=I(Bs),this._activeWindowCmptHasChanged=new ce$1,this._ariaHiddenValues=/* @__PURE__ */ new Map,this._scrollBarRestoreFn=null,this._modalRefs=[],this._windowCmpts=[],this._activeInstances=new gt$1;let e=I(Fe);this._activeWindowCmptHasChanged.subscribe(()=>{if(this._windowCmpts.length){let i=this._windowCmpts[this._windowCmpts.length-1];Ms(e,i.location.nativeElement,this._activeWindowCmptHasChanged),this._revertAriaHidden(),this._setAriaHidden(i.location.nativeElement)}})}_restoreScrollBar(){let e=this._scrollBarRestoreFn;e&&(this._scrollBarRestoreFn=null,e())}_hideScrollBar(){this._scrollBarRestoreFn||(this._scrollBarRestoreFn=this._scrollBar.hide())}open(e,i,l){let m=l.container instanceof HTMLElement?l.container:Ps(l.container)?this._document.querySelector(l.container):this._document.body;if(!m)throw new Error(`The specified modal container "${l.container||`body`}" was not found in the DOM.`);this._hideScrollBar();let r=new q;e=l.injector||e;let z=e.get(Te,null)||this._environmentInjector,P=this._getContentRef(e,z,i,r,l),$=l.backdrop!==!1?this._attachBackdrop(m):void 0,ye=this._attachWindowComponent(m,P.nodes),W=new Me(ye,P,$,l.beforeDismiss);return this._registerModalRef(W),this._registerWindowCmpt(ye),W.hidden.pipe(Zn(1)).subscribe(()=>Promise.resolve(!0).then(()=>{this._modalRefs.length||(this._document.body.classList.remove(`modal-open`),this._restoreScrollBar(),this._revertAriaHidden())})),r.close=Q=>{W.close(Q)},r.dismiss=Q=>{W.dismiss(Q)},r.update=Q=>{W.update(Q)},W.update(l),this._modalRefs.length===1&&this._document.body.classList.add(`modal-open`),$&&$.instance&&$.changeDetectorRef.detectChanges(),ye.changeDetectorRef.detectChanges(),W}get activeInstances(){return this._activeInstances}dismissAll(e){this._modalRefs.forEach(i=>i.dismiss(e))}hasOpenModals(){return this._modalRefs.length>0}_attachBackdrop(e){let i=Q$(at,{environmentInjector:this._applicationRef.injector,elementInjector:this._injector});return this._applicationRef.attachView(i.hostView),e.appendChild(i.location.nativeElement),i}_attachWindowComponent(e,i){let l=Q$(st,{environmentInjector:this._applicationRef.injector,elementInjector:this._injector,projectableNodes:i});return this._applicationRef.attachView(l.hostView),e.appendChild(l.location.nativeElement),l}_getContentRef(e,i,l,m,r){return l?l instanceof _o?this._createFromTemplateRef(l,m):bs(l)?this._createFromString(l):this._createFromComponent(e,i,l,m,r):new jt([])}_createFromTemplateRef(e,i){let l={$implicit:i,close(r){i.close(r)},dismiss(r){i.dismiss(r)}},m=e.createEmbeddedView(l);return this._applicationRef.attachView(m),new jt([m.rootNodes],m)}_createFromString(e){let i=this._document.createTextNode(`${e}`);return new jt([[i]])}_createFromComponent(e,i,l,m,r){let z=ie$1.create({providers:[{provide:q,useValue:m}],parent:e}),P=Q$(l,{environmentInjector:i,elementInjector:z}),$=P.location.nativeElement;return r.scrollable&&$.classList.add(`component-host-scrollable`),this._applicationRef.attachView(P.hostView),new jt([[$]],P.hostView,P)}_setAriaHidden(e){let i=e.parentElement;i&&e!==this._document.body&&(Array.from(i.children).forEach(l=>{l!==e&&l.nodeName!==`SCRIPT`&&(this._ariaHiddenValues.set(l,l.getAttribute(`aria-hidden`)),l.setAttribute(`aria-hidden`,`true`))}),this._setAriaHidden(i))}_revertAriaHidden(){this._ariaHiddenValues.forEach((e,i)=>{e?i.setAttribute(`aria-hidden`,e):i.removeAttribute(`aria-hidden`)}),this._ariaHiddenValues.clear()}_registerModalRef(e){let i=()=>{let l=this._modalRefs.indexOf(e);l>-1&&(this._modalRefs.splice(l,1),this._activeInstances.emit(this._modalRefs))};this._modalRefs.push(e),this._activeInstances.emit(this._modalRefs),e.result.then(i,i)}_registerWindowCmpt(e){this._windowCmpts.push(e),this._activeWindowCmptHasChanged.next(),e.onDestroy(()=>{let i=this._windowCmpts.indexOf(e);i>-1&&(this._windowCmpts.splice(i,1),this._activeWindowCmptHasChanged.next())})}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵprov=ko({token:a,factory:a.ɵfac})}}return a})();var B=(()=>{class a{constructor(){this._injector=I(ie$1),this._modalStack=I(rt),this._config=I(ot)}open(e,i={}){let l=r(s(r({},this._config),{animation:this._config.animation}),i);return this._modalStack.open(this._injector,e,l)}get activeInstances(){return this._modalStack.activeInstances}dismissAll(e){this._modalStack.dismissAll(e)}hasOpenModals(){return this._modalStack.hasOpenModals()}static{this.ɵfac=function(i){return new(i||a)}}static{this.ɵprov=ko({token:a,factory:a.ɵfac})}}return a})();function mt(a,s){if(a&1){let e=TS();$s(0,`div`,3)(1,`h2`,4),wN(2,`Modal title`),bd(),$s(3,`button`,5),Zv(`click`,function(){let l=Sp(e).dismiss;return Np(l(`Cross click`))}),bd()(),$s(4,`div`,6)(5,`p`),wN(6,` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Excepteur sint. `),bd(),$s(7,`p`),wN(8,`One line paragraph.`),bd()(),$s(9,`div`,7)(10,`button`,8),Zv(`click`,function(){let l=Sp(e).close;return Np(l(`Cancel click`))}),wN(11,`Cancel`),bd(),$s(12,`button`,1),Zv(`click`,function(){let l=Sp(e).close,m=WS();return l(`Save Changes`),Np(m.saveChanges())}),wN(13,`Save Changes`),bd()()}if(a&2){let e=WS();ib(),Sv(`id`,e.headingId)}}var oe=class a{constructor(){this.closeResult=it$1(``);this.headingId=`modal-title-id`;this.modalService=I(B)}open(s){this.modalService.open(s,{ariaLabelledBy:this.headingId}).result.then(e=>{this.closeResult.set(`Closed with: ${e}`)},e=>{this.closeResult.set(`Dismissed ${this.getDismissReason(e)}`)})}saveChanges(){}getDismissReason(s){return s===E.ESC?`by pressing ESC`:s===E.BACKDROP_CLICK?`by clicking on a backdrop`:`with: ${s}`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-basic`]],decls:7,vars:1,consts:[[`content`,``],[`dfButton`,``,3,`click`],[1,`my-6`],[1,`modal-header`],[1,`modal-title`,3,`id`],[`type`,`button`,`aria-label`,`Close Modal title`,1,`btn-close`,3,`click`],[1,`modal-body`],[1,`modal-footer`],[`dfButton`,``,`appearance`,`outline`,1,`me-5`,3,`click`]],template:function(e,i){if(e&1){let l=TS();fv(0,mt,14,1,`ng-template`,null,0,JN),$s(2,`button`,1),Zv(`click`,function(){Sp(l);let r=JS(1);return Np(i.open(r))}),wN(3,`Launch demo modal`),bd(),Nv(4,`df-separator`,2),$s(5,`pre`),wN(6),bd()}e&2&&(ib(6),EE(i.closeResult()))},dependencies:[M,p],encapsulation:2})}};function dt(a,s){a&1&&Nv(0,`df-demo-modal-deprecated-basic`)}function ct(a,s){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function pt(a,s){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var ie=class a{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`modal-basic.html`,code:`<ng-template #content let-c="close" let-d="dismiss">
  <div class="modal-header">
    <h2 [id]="headingId" class="modal-title">Modal title</h2>
    <button type="button" class="btn-close" aria-label="Close Modal title" (click)="d('Cross click')"></button>
  </div>
  <div class="modal-body">
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua. Excepteur sint.
    </p>
    <p>One line paragraph.</p>
  </div>
  <div class="modal-footer">
    <button dfButton appearance="outline" class="me-5" (click)="c('Cancel click')">Cancel</button>
    <button dfButton (click)="c('Save Changes'); saveChanges()">Save Changes</button>
  </div>
</ng-template>

<button dfButton (click)="open(content)">Launch demo modal</button>

<df-separator class="my-6" />

<pre>{{ closeResult() }}</pre>
`},{name:`modal-basic.ts`,code:`import { Component, inject, signal, TemplateRef } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'df-demo-modal-deprecated-basic',
  templateUrl: './modal-basic.html',
  imports: [DfButton, DfSeparator]
})
export class NgbdModalBasic {
  readonly closeResult = signal('');
  readonly headingId = 'modal-title-id';

  private readonly modalService = inject(NgbModal);

  open(content: TemplateRef<any>) {
    this.modalService.open(content, { ariaLabelledBy: this.headingId }).result.then(
      (result) => {
        this.closeResult.set(\`Closed with: \${result}\`);
      },
      (reason) => {
        this.closeResult.set(\`Dismissed \${this.getDismissReason(reason)}\`);
      }
    );
  }

  saveChanges() {
    // implement your code here
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return \`with: \${reason}\`;
    }
  }
}
`}];this.mainImport={name:`NgbdModalBasic`,path:`modal-basic`,tag:`df-demo-modal-deprecated-basic`};this.componentName=`Modal`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,dt,1,0,`ng-template`,null,0,JN),lS(2,ct,2,4,`df-portal-common-demo-compact`,1)(3,pt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[oe,j,L,en],encapsulation:2})}};function ut(a,s){if(a&1){let e=TS();$s(0,`div`,3)(1,`h2`,4),wN(2,`Vertically centered modal`),bd(),$s(3,`button`,5),Zv(`click`,function(){let l=Sp(e).dismiss;return Np(l(`Cross click`))}),bd()(),$s(4,`div`,6)(5,`p`),wN(6,` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Excepteur sint. `),bd()(),$s(7,`div`,7)(8,`button`,8),Zv(`click`,function(){let l=Sp(e).close,m=WS();return l(`Cancel click`),Np(m.saveChanges())}),wN(9,`Cancel`),bd(),$s(10,`button`,1),Zv(`click`,function(){let l=Sp(e).close;return Np(l(`Save Changes`))}),wN(11,`Save Changes`),bd()()}if(a&2){let e=WS();ib(),Sv(`id`,e.headingId)}}var ae=class a{constructor(){this.closeResult=it$1(``);this.headingId=`modal-title-id`;this.modalService=I(B)}open(s){this.modalService.open(s,{centered:!0,ariaLabelledBy:this.headingId}).result.then(e=>{this.closeResult.set(`Closed with: ${e}`)},e=>{this.closeResult.set(`Dismissed ${this.getDismissReason(e)}`)})}saveChanges(){}getDismissReason(s){return s===E.ESC?`by pressing ESC`:s===E.BACKDROP_CLICK?`by clicking on a backdrop`:`with: ${s}`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-centered`]],decls:7,vars:1,consts:[[`content`,``],[`dfButton`,``,3,`click`],[1,`my-6`],[1,`modal-header`],[1,`modal-title`,3,`id`],[`type`,`button`,`aria-label`,`Close Vertically centered modal`,1,`btn-close`,3,`click`],[1,`modal-body`],[1,`modal-footer`],[`dfButton`,``,`appearance`,`outline`,1,`me-5`,3,`click`]],template:function(e,i){if(e&1){let l=TS();fv(0,ut,12,1,`ng-template`,null,0,JN),$s(2,`button`,1),Zv(`click`,function(){Sp(l);let r=JS(1);return Np(i.open(r))}),wN(3,`Launch demo modal`),bd(),Nv(4,`df-separator`,2),$s(5,`pre`),wN(6),bd()}e&2&&(ib(6),EE(i.closeResult()))},dependencies:[M,p],encapsulation:2})}};function ht(a,s){a&1&&Nv(0,`df-demo-modal-deprecated-centered`)}function gt(a,s){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function ft(a,s){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var le=class a{constructor(){this.title=k$(`Centered`);this.layout=k$(`default`);this.files=[{name:`modal-centered.html`,code:`<ng-template #content let-c="close" let-d="dismiss">
  <div class="modal-header">
    <h2 [id]="headingId" class="modal-title">Vertically centered modal</h2>
    <button
      type="button"
      class="btn-close"
      aria-label="Close Vertically centered modal"
      (click)="d('Cross click')"
    ></button>
  </div>
  <div class="modal-body">
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua. Excepteur sint.
    </p>
  </div>
  <div class="modal-footer">
    <button dfButton appearance="outline" class="me-5" (click)="c('Cancel click'); saveChanges()">Cancel</button>
    <button dfButton (click)="c('Save Changes')">Save Changes</button>
  </div>
</ng-template>

<button dfButton (click)="open(content)">Launch demo modal</button>

<df-separator class="my-6" />

<pre>{{ closeResult() }}</pre>
`},{name:`modal-centered.ts`,code:`import { Component, inject, signal, TemplateRef } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'df-demo-modal-deprecated-centered',
  templateUrl: './modal-centered.html',
  imports: [DfButton, DfSeparator]
})
export class NgbdModalCentered {
  readonly closeResult = signal('');
  readonly headingId = 'modal-title-id';

  private readonly modalService = inject(NgbModal);

  open(content: TemplateRef<any>) {
    this.modalService.open(content, { centered: true, ariaLabelledBy: this.headingId }).result.then(
      (result) => {
        this.closeResult.set(\`Closed with: \${result}\`);
      },
      (reason) => {
        this.closeResult.set(\`Dismissed \${this.getDismissReason(reason)}\`);
      }
    );
  }

  saveChanges() {
    // implement your code here
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return \`with: \${reason}\`;
    }
  }
}
`}];this.mainImport={name:`NgbdModalCentered`,path:`modal-centered`,tag:`df-demo-modal-deprecated-centered`};this.componentName=`Modal`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-centered-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,ht,1,0,`ng-template`,null,0,JN),lS(2,gt,2,4,`df-portal-common-demo-compact`,1)(3,ft,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[ae,j,L,en],encapsulation:2})}};function yt(a,s){if(a&1){let e=TS();$s(0,`div`,3)(1,`h2`,4),wN(2,`Information modal`),bd(),$s(3,`button`,5),Zv(`click`,function(){let l=Sp(e).dismiss;return Np(l(`Cross click`))}),bd()(),$s(4,`div`,6)(5,`p`,7),wN(6,`This is the best Information modal, that you've ever seen.`),bd()()}if(a&2){let e=WS();ib(),Sv(`id`,e.headingId)}}var se=class a{constructor(){this.closeResult=it$1(``);this.headingId=`modal-title-id`;this.modalService=I(B)}open(s){this.modalService.open(s,{ariaLabelledBy:this.headingId}).result.then(()=>{},e=>{this.closeResult.set(`Dismissed ${this.getDismissReason(e)}`)})}getDismissReason(s){return s===E.ESC?`with: pressing ESC`:s===E.BACKDROP_CLICK?`with: clicking on a backdrop`:`with: ${s}`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-information`]],decls:7,vars:1,consts:[[`content`,``],[`dfButton`,``,3,`click`],[1,`my-6`],[1,`modal-header`],[1,`modal-title`,3,`id`],[`type`,`button`,`aria-label`,`Close Information modal`,1,`btn-close`,3,`click`],[1,`modal-body`],[1,`text-center`]],template:function(e,i){if(e&1){let l=TS();fv(0,yt,7,1,`ng-template`,null,0,JN),$s(2,`button`,1),Zv(`click`,function(){Sp(l);let r=JS(1);return Np(i.open(r))}),wN(3,`Launch Information modal`),bd(),Nv(4,`df-separator`,2),$s(5,`pre`),wN(6),bd()}e&2&&(ib(6),EE(i.closeResult()))},dependencies:[M,p],encapsulation:2})}};function bt(a,s){a&1&&Nv(0,`df-demo-modal-deprecated-information`)}function vt(a,s){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function _t(a,s){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var re=class a{constructor(){this.title=k$(`Informative`);this.layout=k$(`default`);this.files=[{name:`modal-information.html`,code:`<ng-template #content let-d="dismiss">
  <div class="modal-header">
    <h2 [id]="headingId" class="modal-title">Information modal</h2>
    <button type="button" class="btn-close" aria-label="Close Information modal" (click)="d('Cross click')"></button>
  </div>
  <div class="modal-body">
    <p class="text-center">This is the best Information modal, that you've ever seen.</p>
  </div>
</ng-template>

<button dfButton (click)="open(content)">Launch Information modal</button>

<df-separator class="my-6" />

<pre>{{ closeResult() }}</pre>
`},{name:`modal-information.ts`,code:`import { Component, inject, signal, TemplateRef } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'df-demo-modal-deprecated-information',
  templateUrl: './modal-information.html',
  imports: [DfButton, DfSeparator]
})
export class NgbdModalInformation {
  readonly closeResult = signal('');
  readonly headingId = 'modal-title-id';

  private readonly modalService = inject(NgbModal);

  open(content: TemplateRef<any>) {
    this.modalService.open(content, { ariaLabelledBy: this.headingId }).result.then(
      () => {},
      (reason) => {
        this.closeResult.set(\`Dismissed \${this.getDismissReason(reason)}\`);
      }
    );
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'with: pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'with: clicking on a backdrop';
    } else {
      return \`with: \${reason}\`;
    }
  }
}
`}];this.mainImport={name:`NgbdModalInformation`,path:`modal-information`,tag:`df-demo-modal-deprecated-information`};this.componentName=`Modal`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-information-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,bt,1,0,`ng-template`,null,0,JN),lS(2,vt,2,4,`df-portal-common-demo-compact`,1)(3,_t,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[se,j,L,en],encapsulation:2})}};function Ct(a,s){if(a&1){let e=TS();$s(0,`div`,2),Nv(1,`span`,3),$s(2,`h2`,4),wN(3,`Force sign in`),bd(),$s(4,`button`,5),Zv(`click`,function(){let l=Sp(e).dismiss;return Np(l(`Cross click`))}),bd()(),$s(5,`div`,6)(6,`p`)(7,`strong`),wN(8,`The username entered is being used in another session:`),bd()(),$s(9,`p`),wN(10,` To go back to the 'Sign In' page and log in with another username, click on 'Close'.`),Nv(11,`br`),wN(12,` To disconnect the opened session and continue with the log in, click on 'Force Sign In'. `),bd()(),$s(13,`div`,7)(14,`button`,8),Zv(`click`,function(){let l=Sp(e).close;return Np(l(`Close click`))}),wN(15,`Close`),bd(),$s(16,`button`,9),Zv(`click`,function(){let l=Sp(e).close;return Np(l(`Force Sign In click`))}),wN(17,`Force Sign In`),bd()()}if(a&2){let e=WS();cE(`df-warning-modal`,e.type()===`warning`)(`df-info-modal`,e.type()===`info`)(`df-danger-modal`,e.type()===`error`),ib(),cE(`fa-exclamation-triangle`,e.type()===`warning`)(`fa-info-circle`,e.type()===`info`)(`fa-minus-circle`,e.type()===`error`),ib(),Sv(`id`,e.headingId)}}var me=class a{constructor(){this.type=it$1(``);this.headingId=`modal-title-id`;this.modalService=I(B)}open(s,e){this.type.set(e),this.modalService.open(s,{ariaLabelledBy:this.headingId})}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-alert`]],decls:8,vars:0,consts:[[`content`,``],[`dfButton`,``,1,`m-2`,3,`click`],[1,`modal-header`,`border-bottom-0`,`pt-6`],[`aria-hidden`,`true`,1,`alert-modal-icon`,`me-4`],[1,`modal-title`,3,`id`],[`type`,`button`,`aria-label`,`Close Force sign in`,1,`btn-close`,3,`click`],[1,`modal-body`],[1,`modal-footer`,`border-top-0`,`pb-6`],[`dfButton`,``,`appearance`,`outline`,1,`me-5`,3,`click`],[`dfButton`,``,3,`click`]],template:function(e,i){if(e&1){let l=TS();fv(0,Ct,18,13,`ng-template`,null,0,JN),$s(2,`button`,1),Zv(`click`,function(){Sp(l);let r=JS(1);return Np(i.open(r,`warning`))}),wN(3,`Launch warning modal`),bd(),$s(4,`button`,1),Zv(`click`,function(){Sp(l);let r=JS(1);return Np(i.open(r,`info`))}),wN(5,`Launch info modal`),bd(),$s(6,`button`,1),Zv(`click`,function(){Sp(l);let r=JS(1);return Np(i.open(r,`error`))}),wN(7,`Launch error modal`),bd()}},dependencies:[M],encapsulation:2})}};function xt(a,s){a&1&&Nv(0,`df-demo-modal-deprecated-alert`)}function St(a,s){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function wt(a,s){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var de=class a{constructor(){this.title=k$(`As an alert`);this.layout=k$(`default`);this.files=[{name:`modal-alert.html`,code:`<ng-template #content let-c="close" let-d="dismiss">
  <div
    class="modal-header border-bottom-0 pt-6"
    [class.df-warning-modal]="type() === 'warning'"
    [class.df-info-modal]="type() === 'info'"
    [class.df-danger-modal]="type() === 'error'"
  >
    <span
      aria-hidden="true"
      class="alert-modal-icon me-4"
      [class.fa-exclamation-triangle]="type() === 'warning'"
      [class.fa-info-circle]="type() === 'info'"
      [class.fa-minus-circle]="type() === 'error'"
    >
    </span>
    <h2 [id]="headingId" class="modal-title">Force sign in</h2>
    <button type="button" class="btn-close" aria-label="Close Force sign in" (click)="d('Cross click')"></button>
  </div>
  <div class="modal-body">
    <p>
      <strong>The username entered is being used in another session:</strong>
    </p>
    <p>
      To go back to the 'Sign In' page and log in with another username, click on 'Close'.<br />
      To disconnect the opened session and continue with the log in, click on 'Force Sign In'.
    </p>
  </div>
  <div class="modal-footer border-top-0 pb-6">
    <button dfButton appearance="outline" class="me-5" (click)="c('Close click')">Close</button>
    <button dfButton (click)="c('Force Sign In click')">Force Sign In</button>
  </div>
</ng-template>

<button dfButton class="m-2" (click)="open(content, 'warning')">Launch warning modal</button>
<button dfButton class="m-2" (click)="open(content, 'info')">Launch info modal</button>
<button dfButton class="m-2" (click)="open(content, 'error')">Launch error modal</button>
`},{name:`modal-alert.ts`,code:`import { Component, inject, signal, TemplateRef } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'df-demo-modal-deprecated-alert',
  templateUrl: './modal-alert.html',
  imports: [DfButton]
})
export class NgbdModalAlert {
  readonly type = signal('');
  readonly headingId = 'modal-title-id';

  private readonly modalService = inject(NgbModal);

  open(content: TemplateRef<any>, type: string) {
    this.type.set(type);
    this.modalService.open(content, { ariaLabelledBy: this.headingId });
  }
}
`}];this.mainImport={name:`NgbdModalAlert`,path:`modal-alert`,tag:`df-demo-modal-deprecated-alert`};this.componentName=`Modal`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-alert-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,xt,1,0,`ng-template`,null,0,JN),lS(2,St,2,4,`df-portal-common-demo-compact`,1)(3,wt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[me,j,L,en],encapsulation:2})}};function Et(a,s){if(a&1){let e=TS();$s(0,`div`,3)(1,`h2`,4),wN(2,`Scrolling long content`),bd(),$s(3,`button`,5),Zv(`click`,function(){let l=Sp(e).dismiss;return Np(l(`Cross click`))}),bd()(),$s(4,`div`,6)(5,`p`),wN(6,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(7,`p`),wN(8,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(9,`p`),wN(10,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(11,`p`),wN(12,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(13,`p`),wN(14,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(15,`p`),wN(16,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(17,`p`),wN(18,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(19,`p`),wN(20,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(21,`p`),wN(22,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(23,`p`),wN(24,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(25,`p`),wN(26,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(27,`p`),wN(28,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(29,`p`),wN(30,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(31,`p`),wN(32,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(33,`p`),wN(34,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(35,`p`),wN(36,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(37,`p`),wN(38,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(39,`p`),wN(40,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(41,`p`),wN(42,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(43,`p`),wN(44,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(45,`p`),wN(46,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(47,`p`),wN(48,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(49,`p`),wN(50,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(51,`p`),wN(52,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(53,`p`),wN(54,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(55,`p`),wN(56,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(57,`p`),wN(58,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(59,`p`),wN(60,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(61,`p`),wN(62,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(63,`p`),wN(64,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(65,`p`),wN(66,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(67,`p`),wN(68,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(69,`p`),wN(70,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(71,`p`),wN(72,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(73,`p`),wN(74,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(75,`p`),wN(76,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(77,`p`),wN(78,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(79,`p`),wN(80,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(81,`p`),wN(82,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(83,`p`),wN(84,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(85,`p`),wN(86,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(87,`p`),wN(88,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(89,`p`),wN(90,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(91,`p`),wN(92,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(93,`p`),wN(94,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(95,`p`),wN(96,`This is the best Scrolling long content modal, that you've ever seen.`),bd(),$s(97,`p`),wN(98,`This is the best Scrolling long content modal, that you've ever seen.`),bd()(),$s(99,`div`,7)(100,`button`,8),Zv(`click`,function(){let l=Sp(e).close;return Np(l(`Close click`))}),wN(101,`Close`),bd(),$s(102,`button`,9),Zv(`click`,function(){let l=Sp(e).close,m=WS();return l(`Save Changes`),Np(m.saveChanges())}),wN(103,`Save Changes`),bd()()}if(a&2){let e=WS();ib(),Sv(`id`,e.headingId)}}var ce=class a{constructor(){this.closeResult=it$1(``);this.headingId=`modal-title-id`;this.modalService=I(B)}open(s,e=!1){this.modalService.open(s,{ariaLabelledBy:this.headingId,scrollable:e}).result.then(i=>{this.closeResult.set(`Closed with: ${i}`)},i=>{this.closeResult.set(`Dismissed ${this.getDismissReason(i)}`)})}saveChanges(){}getDismissReason(s){return s===E.ESC?`with: pressing ESC`:s===E.BACKDROP_CLICK?`with: clicking on a backdrop`:`with: ${s}`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-long`]],decls:9,vars:1,consts:[[`content`,``],[`dfButton`,``,1,`m-2`,3,`click`],[1,`my-6`],[1,`modal-header`],[1,`modal-title`,3,`id`],[`type`,`button`,`aria-label`,`Close Scrolling long content`,1,`btn-close`,3,`click`],[1,`modal-body`],[1,`modal-footer`],[`dfButton`,``,`appearance`,`outline`,1,`me-5`,3,`click`],[`dfButton`,``,3,`click`]],template:function(e,i){if(e&1){let l=TS();fv(0,Et,104,1,`ng-template`,null,0,JN),$s(2,`button`,1),Zv(`click`,function(){Sp(l);let r=JS(1);return Np(i.open(r))}),wN(3,`Launch scrolling modal`),bd(),$s(4,`button`,1),Zv(`click`,function(){Sp(l);let r=JS(1);return Np(i.open(r,!0))}),wN(5,`Launch scrolling in modal body`),bd(),Nv(6,`df-separator`,2),$s(7,`pre`),wN(8),bd()}e&2&&(ib(8),EE(i.closeResult()))},dependencies:[M,p],encapsulation:2})}};function Tt(a,s){a&1&&Nv(0,`df-demo-modal-deprecated-long`)}function Dt(a,s){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function kt(a,s){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var pe=class a{constructor(){this.title=k$(`Long content scrolling`);this.layout=k$(`default`);this.files=[{name:`modal-long.html`,code:`<ng-template #content let-c="close" let-d="dismiss">
  <div class="modal-header">
    <h2 [id]="headingId" class="modal-title">Scrolling long content</h2>
    <button
      type="button"
      class="btn-close"
      aria-label="Close Scrolling long content"
      (click)="d('Cross click')"
    ></button>
  </div>
  <div class="modal-body">
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
    <p>This is the best Scrolling long content modal, that you've ever seen.</p>
  </div>
  <div class="modal-footer">
    <button dfButton appearance="outline" class="me-5" (click)="c('Close click')">Close</button>
    <button dfButton (click)="c('Save Changes'); saveChanges()">Save Changes</button>
  </div>
</ng-template>

<button dfButton class="m-2" (click)="open(content)">Launch scrolling modal</button>
<button dfButton class="m-2" (click)="open(content, true)">Launch scrolling in modal body</button>

<df-separator class="my-6" />

<pre>{{ closeResult() }}</pre>
`},{name:`modal-long.ts`,code:`import { Component, inject, signal, TemplateRef } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'df-demo-modal-deprecated-long',
  templateUrl: './modal-long.html',
  imports: [DfButton, DfSeparator]
})
export class NgbdModalLong {
  readonly closeResult = signal('');
  readonly headingId = 'modal-title-id';

  private readonly modalService = inject(NgbModal);

  open(content: TemplateRef<any>, scrollableInBody = false) {
    this.modalService.open(content, { ariaLabelledBy: this.headingId, scrollable: scrollableInBody }).result.then(
      (result) => {
        this.closeResult.set(\`Closed with: \${result}\`);
      },
      (reason) => {
        this.closeResult.set(\`Dismissed \${this.getDismissReason(reason)}\`);
      }
    );
  }

  saveChanges() {
    // implement your code here
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'with: pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'with: clicking on a backdrop';
    } else {
      return \`with: \${reason}\`;
    }
  }
}
`}];this.mainImport={name:`NgbdModalLong`,path:`modal-long`,tag:`df-demo-modal-deprecated-long`};this.componentName=`Modal`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-long-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Tt,1,0,`ng-template`,null,0,JN),lS(2,Dt,2,4,`df-portal-common-demo-compact`,1)(3,kt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[ce,j,L,en],encapsulation:2})}};var Ne=class a{constructor(){this.name=``;this.headingId=``;this.activeModal=I(q)}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-content`]],decls:12,vars:2,consts:[[1,`modal-header`],[1,`modal-title`,3,`id`],[`type`,`button`,`aria-label`,`Close Modal with components as content`,1,`btn-close`,3,`click`],[1,`modal-body`],[1,`text-center`],[1,`modal-footer`],[`dfButton`,``,`appearance`,`outline`,1,`me-5`,3,`click`],[`dfButton`,``,3,`click`]],template:function(e,i){e&1&&($s(0,`div`,0)(1,`h2`,1),wN(2,`Modal with components as content`),bd(),$s(3,`button`,2),Zv(`click`,function(){return i.activeModal.dismiss(`Cross click`)}),bd()(),$s(4,`div`,3)(5,`p`,4),wN(6),bd()(),$s(7,`div`,5)(8,`button`,6),Zv(`click`,function(){return i.activeModal.close(`Close click`)}),wN(9,`Close`),bd(),$s(10,`button`,7),Zv(`click`,function(){return i.activeModal.close(`Close click`)}),wN(11,`Ok`),bd()()),e&2&&(ib(),Sv(`id`,i.headingId),ib(5),Od(`Hello, `,i.name,`!`))},dependencies:[M],encapsulation:2})}};var ue=class a{constructor(){this.headingId=`modal-title-id`;this.modalService=I(B)}open(){let s=this.modalService.open(Ne,{ariaLabelledBy:this.headingId}).componentInstance;s.name=`World`,s.headingId=this.headingId}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-component`]],decls:2,vars:0,consts:[[`dfButton`,``,3,`click`]],template:function(e,i){e&1&&($s(0,`button`,0),Zv(`click`,function(){return i.open()}),wN(1,`Launch demo modal`),bd())},dependencies:[M],encapsulation:2})}};function Mt(a,s){a&1&&Nv(0,`df-demo-modal-deprecated-component`)}function Nt(a,s){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Rt(a,s){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var he=class a{constructor(){this.title=k$(`With component as content`);this.layout=k$(`default`);this.files=[{name:`modal-component.html`,code:`<button dfButton (click)="open()">Launch demo modal</button>
`},{name:`modal-component.ts`,code:`import { Component, inject } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'df-demo-modal-deprecated-content',
  imports: [DfButton],
  template: \`
    <div class="modal-header">
      <h2 [id]="headingId" class="modal-title">Modal with components as content</h2>
      <button
        type="button"
        class="btn-close"
        aria-label="Close Modal with components as content"
        (click)="activeModal.dismiss('Cross click')"
      ></button>
    </div>
    <div class="modal-body">
      <p class="text-center">Hello, {{ name }}!</p>
    </div>
    <div class="modal-footer">
      <button dfButton appearance="outline" class="me-5" (click)="activeModal.close('Close click')">Close</button>
      <button dfButton (click)="activeModal.close('Close click')">Ok</button>
    </div>
  \`
})
export class NgbdModalContent {
  name = '';
  headingId = '';
  readonly activeModal = inject(NgbActiveModal);
}

@Component({
  selector: 'df-demo-modal-deprecated-component',
  templateUrl: './modal-component.html',
  imports: [DfButton]
})
export class NgbdModalComponent {
  readonly headingId = 'modal-title-id';
  private readonly modalService = inject(NgbModal);

  open() {
    const componentInstance = this.modalService.open(NgbdModalContent, { ariaLabelledBy: this.headingId })
      .componentInstance as NgbdModalContent;
    componentInstance.name = 'World';
    componentInstance.headingId = this.headingId;
  }
}
`}];this.mainImport={name:`NgbdModalComponent`,path:`modal-component`,tag:`df-demo-modal-deprecated-component`};this.componentName=`Modal`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-component-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Mt,1,0,`ng-template`,null,0,JN),lS(2,Nt,2,4,`df-portal-common-demo-compact`,1)(3,Rt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[ue,j,L,en],encapsulation:2})}};function It(a,s){if(a&1){let e=TS();$s(0,`div`,3)(1,`p`),wN(2,` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Excepteur sint. `),bd(),$s(3,`p`),wN(4,`One line paragraph.`),bd()(),$s(5,`div`,4)(6,`button`,5),Zv(`click`,function(){let l=Sp(e).close;return Np(l(`Cancel click`))}),wN(7,`Cancel`),bd(),$s(8,`button`,6),Zv(`click`,function(){let l=Sp(e).close,m=WS();return l(`Secondary Action`),Np(m.secondaryAction())}),wN(9,` Secondary Action `),bd(),$s(10,`button`,7),Zv(`click`,function(){let l=Sp(e).close,m=WS();return l(`Primary Action`),Np(m.primaryAction())}),wN(11,`Primary Action`),bd()()}}var ge=class a{constructor(){this.closeResult=it$1(``);this.modalService=I(B)}open(s){this.modalService.open(s).result.then(e=>{this.closeResult.set(`Closed with: ${e}`)},e=>{this.closeResult.set(`Dismissed ${this.getDismissReason(e)}`)})}primaryAction(){}secondaryAction(){}getDismissReason(s){return s===E.ESC?`by pressing ESC`:s===E.BACKDROP_CLICK?`by clicking on a backdrop`:`with: ${s}`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-withoutheader`]],decls:7,vars:1,consts:[[`content`,``],[`dfButton`,``,3,`click`],[1,`my-6`],[1,`modal-body`],[1,`modal-footer`],[`dfButton`,``,`appearance`,`outline`,3,`click`],[`dfButton`,``,`appearance`,`outline`,1,`ms-auto`,`me-5`,3,`click`],[`dfButton`,``,`ngbAutofocus`,``,3,`click`]],template:function(e,i){if(e&1){let l=TS();fv(0,It,12,0,`ng-template`,null,0,JN),$s(2,`button`,1),Zv(`click`,function(){Sp(l);let r=JS(1);return Np(i.open(r))}),wN(3,`Launch demo modal`),bd(),Nv(4,`df-separator`,2),$s(5,`pre`),wN(6),bd()}e&2&&(ib(6),EE(i.closeResult()))},dependencies:[M,p],encapsulation:2})}};function Bt(a,s){a&1&&Nv(0,`df-demo-modal-deprecated-withoutheader`)}function Lt(a,s){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Vt(a,s){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var fe=class a{constructor(){this.title=k$(`Without header`);this.layout=k$(`default`);this.files=[{name:`modal-withoutheader.html`,code:`<ng-template #content let-c="close" let-d="dismiss">
  <div class="modal-body">
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua. Excepteur sint.
    </p>
    <p>One line paragraph.</p>
  </div>
  <div class="modal-footer">
    <button dfButton appearance="outline" (click)="c('Cancel click')">Cancel</button>
    <button dfButton appearance="outline" class="ms-auto me-5" (click)="c('Secondary Action'); secondaryAction()">
      Secondary Action
    </button>
    <button dfButton ngbAutofocus (click)="c('Primary Action'); primaryAction()">Primary Action</button>
  </div>
</ng-template>

<button dfButton (click)="open(content)">Launch demo modal</button>

<df-separator class="my-6" />

<pre>{{ closeResult() }}</pre>
`},{name:`modal-withoutheader.ts`,code:`import { Component, inject, signal, TemplateRef } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'df-demo-modal-deprecated-withoutheader',
  templateUrl: './modal-withoutheader.html',
  imports: [DfButton, DfSeparator]
})
export class NgbdModalWithoutheader {
  readonly closeResult = signal('');

  private readonly modalService = inject(NgbModal);

  open(content: TemplateRef<any>) {
    this.modalService.open(content).result.then(
      (result) => {
        this.closeResult.set(\`Closed with: \${result}\`);
      },
      (reason) => {
        this.closeResult.set(\`Dismissed \${this.getDismissReason(reason)}\`);
      }
    );
  }

  primaryAction() {
    // implement your code here
  }

  secondaryAction() {
    // implement your code here
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return \`with: \${reason}\`;
    }
  }
}
`}];this.mainImport={name:`NgbdModalWithoutheader`,path:`modal-withoutheader`,tag:`df-demo-modal-deprecated-withoutheader`};this.componentName=`Modal`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-modal-deprecated-withoutheader-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Bt,1,0,`ng-template`,null,0,JN),lS(2,Lt,2,4,`df-portal-common-demo-compact`,1)(3,Vt,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[ge,j,L,en],encapsulation:2})}};var Re=class a{static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-modal-deprecated-examples`]],decls:278,vars:0,consts:[[`routerLink`,`/components/tooltip`],[`routerLink`,`/components/popover`],[`routerLink`,`/components/input`],[`routerLink`,`/components/icon`],[`routerLink`,`/components/button`],[1,`mb-5`]],template:function(e,i){e&1&&(Nv(0,`df-demo-modal-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`)(7,`strong`),wN(8,`Content:`),bd(),wN(9,` Include a short description or supplementary information.`),bd(),wN(10,`
`),$s(11,`li`)(12,`strong`),wN(13,`Title:`),bd(),wN(14,` Include a short message explaining to the user what has happened.`),bd(),wN(15,`
`),$s(16,`li`)(17,`strong`),wN(18,`Use modals sparingly`),bd(),wN(19,`, because they interrupt user workflow.`),bd(),wN(20,`
`),$s(21,`li`)(22,`strong`),wN(23,`Simplify modals`),bd(),wN(24,` by removing unnecessary elements, or content that does not support user tasks.`),bd(),wN(25,`
`),$s(26,`li`)(27,`a`,0),wN(28,`Tooltips`),bd(),wN(29,` and `),$s(30,`a`,1),wN(31,`popovers`),bd(),wN(32,` can be placed within modals as needed. When modals are closed, any tooltips and popovers within are also automatically dismissed.`),bd(),wN(33,`
`),$s(34,`li`)(35,`strong`),wN(36,`Large modals`),bd(),wN(37,` are best suited to complex tasks, or require an `),$s(38,`a`,2),wN(39,`input`),bd(),wN(40,` method editor, as they group a series of tasks together before they can be saved.`),bd(),wN(41,`
`),$s(42,`li`)(43,`strong`),wN(44,`Cross `),$s(45,`a`,3),wN(46,`icon`),bd()(),wN(47,` must always be used, because it visually reassures the user that the modal can be closed.`),bd(),wN(48,`
`),$s(49,`li`)(50,`strong`),wN(51,`Use basic modal`),bd(),wN(52,` when you require the user to interact with it, and produce a basic response or action (which is not a warning or an error). It should have a cross `),$s(53,`a`,3),wN(54,`icon`),bd(),wN(55,` to close, and `),$s(56,`a`,4),wN(57,`buttons`),bd(),wN(58,` for the basic actions.`),bd(),wN(59,`
`),$s(60,`li`)(61,`strong`),wN(62,`Mobile:`),bd(),wN(63,` Full width with `),$s(64,`strong`),wN(65,`8px`),bd(),wN(66,` margin.`),bd(),wN(67,`
`),$s(68,`li`),wN(69,`When displaying a `),$s(70,`strong`),wN(71,`large amount of data`),bd(),wN(72,`, scrollbar appears on the browser side.`),bd(),wN(73,`
`),$s(74,`li`),wN(75,`The `),$s(76,`strong`),wN(77,`overlay`),bd(),wN(78,` blocks scrolling on the page underneath.`),bd(),wN(79,`
`),$s(80,`li`),wN(81,`Provide a label for the `),$s(82,`strong`),wN(83,`modal dialog`),bd(),wN(84,`.`),bd(),wN(85,`
`),$s(86,`li`)(87,`strong`),wN(88,`Dismiss:`),bd(),wN(89,` Modals may be dismissed in 4 ways:`),$s(90,`ul`),wN(91,`
`),$s(92,`li`),wN(93,`Using the `),$s(94,`strong`),wN(95,`“X”`),bd(),wN(96,` (when available) in the upper right-hand corner of the modal.`),bd(),wN(97,`
`),$s(98,`li`),wN(99,`Pressing `),$s(100,`strong`),wN(101,`Esc`),bd(),wN(102,` key, always available.`),bd(),wN(103,`
`),$s(104,`li`)(105,`strong`),wN(106,`Clicking/touching`),bd(),wN(107,` outside of the modal area, always available.`),bd(),wN(108,`
`),$s(109,`li`)(110,`strong`),wN(111,`Clicking a button`),bd(),wN(112,` with a `),$s(113,`strong`),wN(114,`dismiss`),bd(),wN(115,` action attached.`),bd(),wN(116,`
`),bd(),wN(117,`
`),bd(),wN(118,`
`),bd(),wN(119,`
`),bd(),wN(120,`
`),$s(121,`df-md-donts`)(122,`ul`),wN(123,`
`),$s(124,`li`),wN(125,`Don't open a modal `),$s(126,`strong`),wN(127,`from within a modal`),bd(),wN(128,`.`),bd(),wN(129,`
`),$s(130,`li`),wN(131,`Avoid including `),$s(132,`strong`),wN(133,`scrolling content`),bd(),wN(134,` within a modal.`),bd(),wN(135,`
`),$s(136,`li`),wN(137,`Don't use `),$s(138,`strong`),wN(139,`Yes/No`),bd(),wN(140,` as labels. `),$s(141,`a`,4),wN(142,`Button`),bd(),wN(143,` labels must indicate the outcome of the decision, such as `),$s(144,`strong`),wN(145,`Agree/Disagree, Save/Cancel, Accept/Cancel`),bd(),wN(146,`, etc. Use an action verb.`),bd(),wN(147,`
`),$s(148,`li`),wN(149,`Modal `),$s(150,`strong`),wN(151,`should never be obscured`),bd(),wN(152,` by other elements or appear partially on screen, to keep focus on the modal.`),bd(),wN(153,`
`),$s(154,`li`),wN(155,`Avoid modals with `),$s(156,`strong`),wN(157,`multiple steps`),bd(),wN(158,`.`),bd(),wN(159,`
`),$s(160,`li`),wN(161,`Modal `),$s(162,`strong`),wN(163,`always retains focus`),bd(),wN(164,` until dismissed or a required action has been taken, such as choosing a setting.`),bd(),wN(165,`
`),$s(166,`li`),wN(167,`Don't open many different modals from the same screen.`),bd(),wN(168,`
`),$s(169,`li`),wN(170,`Don't use `),$s(171,`strong`),wN(172,`full-screen`),bd(),wN(173,` modal on desktop.`),bd(),wN(174,`
`),$s(175,`li`),wN(176,`For desktop and tablet, do not exceed a minimum size of 35% and maximum of 80%.`),bd(),wN(177,`
`),bd(),wN(178,`
`),bd(),wN(179,`
`),bd(),Nv(180,`df-demo-modal-deprecated-centered-wrapped`)(181,`df-demo-modal-deprecated-information-wrapped`),$s(182,`df-md-col-2`),wN(183,`
`),$s(184,`df-md-dos`)(185,`ul`),wN(186,`
`),$s(187,`li`),wN(188,`Use when `),$s(189,`strong`),wN(190,`no action`),bd(),wN(191,` is required of the user.`),bd(),wN(192,`
`),bd(),wN(193,`
`),bd(),wN(194,`
`),$s(195,`df-md-donts`)(196,`div`,5),wN(197,`N/A`),bd()(),wN(198,`
`),bd(),Nv(199,`df-demo-modal-deprecated-alert-wrapped`),$s(200,`df-md-col-2`),wN(201,`
`),$s(202,`df-md-dos`)(203,`ul`),wN(204,`
`),$s(205,`li`)(206,`strong`),wN(207,`Use warning modal`),bd(),wN(208,` to `),$s(209,`strong`),wN(210,`warn`),bd(),wN(211,` users of the consequence of their action before they confirm, and accept the risk. It should have a cross `),$s(212,`a`,3),wN(213,`icon`),bd(),wN(214,` to close, and `),$s(215,`a`,4),wN(216,`buttons`),bd(),wN(217,` for the actions.`),bd(),wN(218,`
`),$s(219,`li`)(220,`strong`),wN(221,`Use information modal`),bd(),wN(222,` to provide only information, and no response or action is needed from the user. It should have only a cross `),$s(223,`a`,3),wN(224,`icon`),bd(),wN(225,` to close, and no other actions.`),bd(),wN(226,`
`),$s(227,`li`)(228,`strong`),wN(229,`Use error modal to notify`),bd(),wN(230,` users that an error has occurred. It should have a cross `),$s(231,`a`,3),wN(232,`icon`),bd(),wN(233,` to close, and other action `),$s(234,`a`,4),wN(235,`buttons`),bd(),wN(236,` when needed.`),bd(),wN(237,`
`),bd(),wN(238,`
`),bd(),wN(239,`
`),$s(240,`df-md-donts`)(241,`div`,5),wN(242,`N/A`),bd()(),wN(243,`
`),bd(),Nv(244,`df-demo-modal-deprecated-long-wrapped`),$s(245,`df-md-col-2`),wN(246,`
`),$s(247,`df-md-dos`)(248,`ul`),wN(249,`
`),$s(250,`li`),wN(251,`Use when you have a long content to display (limit as much as possible the scrolling).`),bd(),wN(252,`
`),$s(253,`li`),wN(254,`Use the scroll bar in the modal body when you want to ensure that the action buttons are always accessible to the user. A good example is a modal with “Terms and Conditions”.`),bd(),wN(255,`
`),bd(),wN(256,`
`),bd(),wN(257,`
`),$s(258,`df-md-donts`)(259,`div`,5),wN(260,`N/A`),bd()(),wN(261,`
`),bd(),Nv(262,`df-demo-modal-deprecated-component-wrapped`)(263,`df-demo-modal-deprecated-withoutheader-wrapped`),$s(264,`df-md-col-2`),wN(265,`
`),$s(266,`df-md-dos`)(267,`ul`),wN(268,`
`),$s(269,`li`),wN(270,`Use a modal carefully and for very specific situations, like when an action is expected from it (for example: for a wizard).`),bd(),wN(271,`
`),bd(),wN(272,`
`),bd(),wN(273,`
`),$s(274,`df-md-donts`)(275,`div`,5),wN(276,`N/A`),bd()(),wN(277,`
`),bd())},dependencies:[ie,c,_,Lt$1,h,le,re,de,pe,he,fe],encapsulation:2})}};export{Re as default};