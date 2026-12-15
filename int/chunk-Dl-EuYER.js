import{t as c}from"./chunk-NVb1I4Vf.js";import{n as j,t as L$1}from"./chunk-BYjrM6Vd.js";import{r as h,t as _}from"./chunk-BbLZUlEj.js";import{t as c$1}from"./chunk-ku50nXHr.js";import"./chunk-D8AHBVe_.js";import{t as a}from"./chunk-DVRlXJ5W.js";import{$a as Sv,$s as wN,Bi as $S,Ca as Lo,Co as Yf,Cs as mD,Ea as Mv,Fi as qi,Ho as bd,Ia as Ov,Io as _o,Js as un,Ma as Nv,Ms as pS,No as Zv,Oa as ND,Oi as en,Oo as ZS,Qa as Sp,Qo as fD,Ri as $$,Ro as aE,Sa as LN,So as Ye$1,Ss as le,To as Yv,Uo as cE,Vi as $s,Vs as sM,Ws as tD,Yo as dS,Zn as M,_s as k$,as as gt$1,bo as YS,ca as I,cs as hT,di as Lt,do as Vr,ea as Fe,fs as ib,go as Xv,ha as Jf,ja as Np,jo as Zn,ma as JS,ms as it$1,no as TS,ns as gS,pa as JN,po as WS,ps as ie$1,qo as dM,sa as Hu,so as US,ss as hS,ti as U,ts as fv,vn as p,vs as ko,xs as lS}from"./main-QVZUXMDL.js";import{m as ao,p as Ts,v as ir}from"./chunk-CRxrZgbS.js";var O=(()=>{class n{constructor(){this._ngbConfig=I(a),this.interval=5e3,this.wrap=!0,this.keyboard=!0,this.pauseOnHover=!0,this.pauseOnFocus=!0,this.showNavigationArrows=!0,this.showNavigationIndicators=!0}get animation(){return this._animation??this._ngbConfig.animation}set animation(t){this._animation=t}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵprov=ko({token:n,factory:n.ɵfac})}}return n})();var B=(function(n){return n.START=`start`,n.END=`end`,n})(B||{});var Ye=({classList:n})=>n.contains(`carousel-item-start`)||n.contains(`carousel-item-end`);var me=n=>{n.remove(`carousel-item-start`,`carousel-item-end`)};var Q=n=>{me(n),n.remove(`carousel-item-prev`,`carousel-item-next`)};var Je=(n,s,{direction:t})=>{let{classList:a}=n;if(!s){Q(a),a.add(`active`);return}return Ye(n)?me(a):(a.add(`carousel-item-`+(t===B.START?`next`:`prev`)),ao(n),a.add(`carousel-item-`+t)),()=>{Q(a),a.add(`active`)}};var Ke=(n,s,{direction:t})=>{let{classList:a}=n;if(!s){Q(a),a.remove(`active`);return}return Ye(n)?me(a):a.add(`carousel-item-`+t),()=>{Q(a),a.remove(`active`)}};var Ze=0;var qe=0;var R=(()=>{class n{constructor(){this.templateRef=I(_o),this.id=`ngb-slide-${Ze++}`,this.slid=new gt$1}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵdir=dM({type:n,selectors:[[`ng-template`,`ngbSlide`,``]],inputs:{id:`id`},outputs:{slid:`slid`}})}}return n})();var L=(()=>{class n{constructor(){this.NgbSlideEventSource=z,this._config=I(O),this._platformId=I(hT),this._ngZone=I(Fe),this._cd=I($$),this._container=I(Lo),this._destroyRef=I(le),this._injector=I(ie$1),this._interval$=new Vr(this._config.interval),this._mouseHover$=new Vr(!1),this._focused$=new Vr(!1),this._pauseOnHover$=new Vr(this._config.pauseOnHover),this._pauseOnFocus$=new Vr(this._config.pauseOnFocus),this._pause$=new Vr(!1),this._wrap$=new Vr(this._config.wrap),this.id=`ngb-carousel-${qe++}`,this.animation=this._config.animation,this.keyboard=this._config.keyboard,this.showNavigationArrows=this._config.showNavigationArrows,this.showNavigationIndicators=this._config.showNavigationIndicators,this.slide=new gt$1,this.slid=new gt$1,this._transitionIds=null}set interval(t){this._interval$.next(t)}get interval(){return this._interval$.value}set wrap(t){this._wrap$.next(t)}get wrap(){return this._wrap$.value}set pauseOnHover(t){this._pauseOnHover$.next(t)}get pauseOnHover(){return this._pauseOnHover$.value}set pauseOnFocus(t){this._pauseOnFocus$.next(t)}get pauseOnFocus(){return this._pauseOnFocus$.value}set mouseHover(t){this._mouseHover$.next(t)}get mouseHover(){return this._mouseHover$.value}set focused(t){this._focused$.next(t)}get focused(){return this._focused$.value}arrowLeft(){this.focus(),this.prev(z.ARROW_LEFT)}arrowRight(){this.focus(),this.next(z.ARROW_RIGHT)}ngAfterContentInit(){qi(this._platformId)&&this._ngZone.runOutsideAngular(()=>{let t=tD([this.slide.pipe(Ye$1(a=>a.current),ND(this.activeId)),this._wrap$,this.slides.changes.pipe(ND(null))]).pipe(Ye$1(([a,p])=>{let v=this.slides.toArray(),l=this._getSlideIdxById(a);return p?v.length>1:l<v.length-1}),Yf());tD([this._pause$,this._pauseOnHover$,this._mouseHover$,this._pauseOnFocus$,this._focused$,this._interval$,t]).pipe(Ye$1(([a,p,v,l,d,r,c])=>a||p&&v||l&&d||!c?0:r),Yf(),Jf(a=>a>0?un(a,a):fD),U(this._destroyRef)).subscribe(()=>this._ngZone.run(()=>this.next(z.TIMER)))}),this.slides.changes.pipe(U(this._destroyRef)).subscribe(()=>{this._transitionIds?.forEach(t=>Ts(this._getSlideElement(t))),this._transitionIds=null,this._cd.markForCheck(),Hu({mixedReadWrite:()=>{for(let{id:t}of this.slides){let a=this._getSlideElement(t);t===this.activeId?a.classList.add(`active`):a.classList.remove(`active`)}}},{injector:this._injector})})}ngAfterContentChecked(){let t=this._getSlideById(this.activeId);this.activeId=t?t.id:this.slides.length?this.slides.first.id:``}ngAfterViewInit(){if(this.activeId){let t=this._getSlideElement(this.activeId);t&&t.classList.add(`active`)}}select(t,a){this._cycleToSelected(t,this._getSlideEventDirection(this.activeId,t),a)}prev(t){this._cycleToSelected(this._getPrevSlide(this.activeId),B.END,t)}next(t){this._cycleToSelected(this._getNextSlide(this.activeId),B.START,t)}pause(){this._pause$.next(!0)}cycle(){this._pause$.next(!1)}focus(){this._container.nativeElement.focus()}_cycleToSelected(t,a,p){let v=this._transitionIds;if(v&&(v[0]!==t||v[1]!==this.activeId))return;let l=this._getSlideById(t);if(l&&l.id!==this.activeId){this._transitionIds=[this.activeId,t],this.slide.emit({prev:this.activeId,current:l.id,direction:a,paused:this._pause$.value,source:p});let d={animation:this.animation,runningTransition:`stop`,context:{direction:a}},r=[],c=this._getSlideById(this.activeId);if(c){let ge=ir(this._ngZone,this._getSlideElement(c.id),Ke,d);ge.subscribe(()=>{c.slid.emit({isShown:!1,direction:a,source:p})}),r.push(ge)}let y=this.activeId;this.activeId=l.id;let G=this._getSlideById(this.activeId),ue=ir(this._ngZone,this._getSlideElement(l.id),Je,d);ue.subscribe(()=>{G?.slid.emit({isShown:!0,direction:a,source:p})}),r.push(ue),mD(...r).pipe(Zn(1)).subscribe(()=>{this._transitionIds=null,this.slid.emit({prev:y,current:l.id,direction:a,paused:this._pause$.value,source:p})})}this._cd.markForCheck()}_getSlideEventDirection(t,a){return this._getSlideIdxById(t)>this._getSlideIdxById(a)?B.END:B.START}_getSlideById(t){return this.slides.find(a=>a.id===t)||null}_getSlideIdxById(t){let a=this._getSlideById(t);return a!=null?this.slides.toArray().indexOf(a):-1}_getNextSlide(t){let a=this.slides.toArray(),p=this._getSlideIdxById(t);return p===a.length-1?this.wrap?a[0].id:a[a.length-1].id:a[p+1].id}_getPrevSlide(t){let a=this.slides.toArray(),p=this._getSlideIdxById(t);return p===0?this.wrap?a[a.length-1].id:a[0].id:a[p-1].id}_getSlideElement(t){return this._container.nativeElement.querySelector(`#slide-${t}`)}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=(function(){function t(l,d){if(l&1){let r=TS();$s(0,`button`,7),Zv(`click`,function(){let y=Sp(r).$implicit,G=WS();return G.focus(),Np(G.select(y.id,G.NgbSlideEventSource.INDICATOR))}),bd()}if(l&2){let r=d.$implicit,c=WS();cE(`active`,r.id===c.activeId),Mv(`aria-labelledby`,`slide-`+r.id)(`aria-controls`,`slide-`+r.id)(`aria-selected`,r.id===c.activeId)}}function a(l,d){}function p(l,d){if(l&1&&($s(0,`div`,6)(1,`span`,8),US(2,0),bd(),fv(3,a,0,0,`ng-template`,9),bd()),l&2){let r=d.$implicit,c=d.$index,y=d.$count;Sv(`id`,`slide-`+r.id),ib(2),Yv(c+1)(y),$S(2),ib(),Sv(`ngTemplateOutlet`,r.templateRef)}}function v(l,d){if(l&1){let r=TS();$s(0,`button`,10),Zv(`click`,function(){Sp(r);let y=WS();return Np(y.arrowLeft())}),Nv(1,`span`,11),$s(2,`span`,12),US(3,1),bd()(),$s(4,`button`,13),Zv(`click`,function(){Sp(r);let y=WS();return Np(y.arrowRight())}),Nv(5,`span`,14),$s(6,`span`,12),US(7,2),bd()()}if(l&2){let r=WS();Mv(`aria-labelledby`,r.id+`-previous`),ib(2),Sv(`id`,r.id+`-previous`),ib(2),Mv(`aria-labelledby`,r.id+`-next`),ib(2),Sv(`id`,r.id+`-next`)}}return sM({type:n,selectors:[[`ngb-carousel`]],contentQueries:function(d,r,c){if(d&1&&Xv(c,R,4),d&2){let y;YS(y=ZS())&&(r.slides=y)}},hostAttrs:[`tabIndex`,`0`,1,`carousel`,`slide`],hostVars:2,hostBindings:function(d,r){d&1&&Zv(`keydown.arrowLeft`,function(){return r.keyboard&&r.arrowLeft()})(`keydown.arrowRight`,function(){return r.keyboard&&r.arrowRight()})(`mouseenter`,function(){return r.mouseHover=!0})(`mouseleave`,function(){return r.mouseHover=!1})(`focusin`,function(){return r.focused=!0})(`focusout`,function(){return r.focused=!1}),d&2&&aE(`display`,`block`)},inputs:{animation:`animation`,activeId:`activeId`,interval:`interval`,wrap:`wrap`,keyboard:`keyboard`,pauseOnHover:`pauseOnHover`,pauseOnFocus:`pauseOnFocus`,showNavigationArrows:`showNavigationArrows`,showNavigationIndicators:`showNavigationIndicators`},outputs:{slide:`slide`,slid:`slid`},exportAs:[`ngbCarousel`],decls:7,vars:3,consts:()=>{let l;l=$localize`:Currently selected slide number read by screen reader@@ngb.carousel.slide-number: Slide ${`�0�`}:INTERPOLATION: of ${`�1�`}:INTERPOLATION_1: `;let d;d=$localize`:@@ngb.carousel.previous:Previous`;let r;return r=$localize`:@@ngb.carousel.next:Next`,[l,d,r,[`role`,`tablist`,1,`carousel-indicators`],[`type`,`button`,`data-bs-target`,``,`role`,`tab`,3,`active`],[1,`carousel-inner`],[`role`,`tabpanel`,1,`carousel-item`,3,`id`],[`type`,`button`,`data-bs-target`,``,`role`,`tab`,3,`click`],[1,`visually-hidden`],[3,`ngTemplateOutlet`],[`type`,`button`,1,`carousel-control-prev`,3,`click`],[`aria-hidden`,`true`,1,`carousel-control-prev-icon`],[1,`visually-hidden`,3,`id`],[`type`,`button`,1,`carousel-control-next`,3,`click`],[`aria-hidden`,`true`,1,`carousel-control-next-icon`]]},template:function(d,r){d&1&&($s(0,`div`,3),hS(1,t,1,5,`button`,4,pS),bd(),$s(3,`div`,5),hS(4,p,4,4,`div`,6,pS),bd(),lS(6,v,8,4)),d&2&&(cE(`visually-hidden`,!r.showNavigationIndicators),ib(),gS(r.slides),ib(3),gS(r.slides),ib(2),dS(r.showNavigationArrows?6:-1))},dependencies:[en],encapsulation:2})})()}}return n})();var z=(function(n){return n.TIMER=`timer`,n.ARROW_LEFT=`arrowLeft`,n.ARROW_RIGHT=`arrowRight`,n.INDICATOR=`indicator`,n})(z||{});function Qe(n,s){n&1&&(Nv(0,`img`,1),$s(1,`div`,2)(2,`h3`,3),wN(3,`First slide label`),bd(),$s(4,`p`,4),wN(5,`Nulla vitae elit libero, a pharetra augue mollis interdum.`),bd()())}function Xe(n,s){n&1&&(Nv(0,`img`,5),$s(1,`div`,2)(2,`h3`,3),wN(3,`Second slide label`),bd()())}function et(n,s){n&1&&(Nv(0,`img`,6),$s(1,`div`,2)(2,`h3`,3),wN(3,`Third slide label`),bd(),$s(4,`p`,4),wN(5,`Praesent commodo cursus magna, vel scelerisque nisl consectetur.`),bd()())}var X=class n{static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-carousel-deprecated-basic`]],decls:4,vars:0,consts:[[`ngbSlide`,``],[`src`,`assets/img/components/carousel-1.webp`,`alt`,`Random first slide`,1,`w-100`],[1,`carousel-caption`],[1,`mb-0`,`mb-md-3`],[1,`d-none`,`d-sm-block`],[`src`,`assets/img/components/carousel-2.webp`,`alt`,`Random second slide`,1,`w-100`],[`src`,`assets/img/components/carousel-3.webp`,`alt`,`Random third slide`,1,`w-100`]],template:function(t,a){t&1&&($s(0,`ngb-carousel`),fv(1,Qe,6,0,`ng-template`,0)(2,Xe,4,0,`ng-template`,0)(3,et,6,0,`ng-template`,0),bd())},dependencies:[L,R],encapsulation:2})}};function tt(n,s){n&1&&Nv(0,`df-demo-carousel-deprecated-basic`)}function nt(n,s){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function it(n,s){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var ee=class n{constructor(){this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`carousel-basic.html`,code:`<ngb-carousel>
  <ng-template ngbSlide>
    <img class="w-100" src="assets/img/components/carousel-1.webp" alt="Random first slide" />
    <div class="carousel-caption">
      <h3 class="mb-0 mb-md-3">First slide label</h3>
      <p class="d-none d-sm-block">Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
    </div>
  </ng-template>
  <ng-template ngbSlide>
    <img class="w-100" src="assets/img/components/carousel-2.webp" alt="Random second slide" />
    <div class="carousel-caption">
      <h3 class="mb-0 mb-md-3">Second slide label</h3>
    </div>
  </ng-template>
  <ng-template ngbSlide>
    <img class="w-100" src="assets/img/components/carousel-3.webp" alt="Random third slide" />
    <div class="carousel-caption">
      <h3 class="mb-0 mb-md-3">Third slide label</h3>
      <p class="d-none d-sm-block">Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
    </div>
  </ng-template>
</ngb-carousel>
`},{name:`carousel-basic.ts`,code:`import { Component } from '@angular/core';
import { NgbCarousel, NgbSlide } from '@ng-bootstrap/ng-bootstrap/carousel';

@Component({
  selector: 'df-demo-carousel-deprecated-basic',
  templateUrl: './carousel-basic.html',
  imports: [NgbCarousel, NgbSlide]
})
export class DfdCarouselDeprecatedBasic {}
`}];this.mainImport={name:`DfdCarouselDeprecatedBasic`,path:`carousel-basic`,tag:`df-demo-carousel-deprecated-basic`};this.componentName=`Carousel`}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-carousel-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,tt,1,0,`ng-template`,null,0,JN),lS(2,nt,2,4,`df-portal-common-demo-compact`,1)(3,it,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[X,j,L$1,en],encapsulation:2})}};function ot(n,s){if(n&1&&(Nv(0,`img`,5),$s(1,`div`,6)(2,`h3`,7),wN(3,`No mouse navigation`),bd(),$s(4,`p`,8),wN(5,`This carousel hides navigation arrows and indicators.`),bd()()),n&2){let t=WS().$implicit;Sv(`src`,t)}}function at(n,s){n&1&&fv(0,ot,6,1,`ng-template`,4)}function st(n,s){if(n&1&&($s(0,`ngb-carousel`,0),hS(1,at,1,0,null,4,pS),bd()),n&2){let t=WS();Sv(`showNavigationArrows`,t.showNavigationArrows())(`showNavigationIndicators`,t.showNavigationIndicators()),ib(),gS(t.images)}}var te=class n{constructor(){this.showNavigationArrows=it$1(!1);this.showNavigationIndicators=it$1(!1);this.images=[1,2,3].map(s=>`assets/img/components/carousel-${s}.webp`);let s=I(O);s.showNavigationArrows=!0,s.showNavigationIndicators=!0}toggleNavigationArrows(){this.showNavigationArrows.update(s=>!s)}toggleNavigationIndicators(){this.showNavigationIndicators.update(s=>!s)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-carousel-deprecated-navigation`]],features:[LN([O])],decls:7,vars:1,consts:[[3,`showNavigationArrows`,`showNavigationIndicators`],[1,`my-6`],[`size`,`sm`,`aria-label`,`Carousel toggle controls`],[`dfButton`,``,3,`click`],[`ngbSlide`,``],[`alt`,`Random slide`,1,`w-100`,3,`src`],[1,`carousel-caption`],[1,`mb-0`,`mb-md-3`],[1,`d-none`,`d-sm-block`]],template:function(t,a){t&1&&(lS(0,st,3,2,`ngb-carousel`,0),Nv(1,`df-separator`,1),$s(2,`df-button-group`,2)(3,`button`,3),Zv(`click`,function(){return a.toggleNavigationArrows()}),wN(4,`Toggle navigation arrows`),bd(),$s(5,`button`,3),Zv(`click`,function(){return a.toggleNavigationIndicators()}),wN(6,`Toggle navigation indicators`),bd()()),t&2&&dS(a.images?0:-1)},dependencies:[L,R,M,c,p],encapsulation:2})}};function rt(n,s){n&1&&Nv(0,`df-demo-carousel-deprecated-navigation`)}function lt(n,s){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function dt(n,s){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var ne=class n{constructor(){this.title=k$(`Toggle navigation arrows and indicators`);this.layout=k$(`default`);this.files=[{name:`carousel-navigation.html`,code:`@if (images) {
  <ngb-carousel [showNavigationArrows]="showNavigationArrows()" [showNavigationIndicators]="showNavigationIndicators()">
    @for (image of images; track image) {
      <ng-template ngbSlide>
        <img class="w-100" [src]="image" alt="Random slide" />
        <div class="carousel-caption">
          <h3 class="mb-0 mb-md-3">No mouse navigation</h3>
          <p class="d-none d-sm-block">This carousel hides navigation arrows and indicators.</p>
        </div>
      </ng-template>
    }
  </ngb-carousel>
}

<df-separator class="my-6" />

<df-button-group size="sm" aria-label="Carousel toggle controls">
  <button dfButton (click)="toggleNavigationArrows()">Toggle navigation arrows</button>
  <button dfButton (click)="toggleNavigationIndicators()">Toggle navigation indicators</button>
</df-button-group>
`},{name:`carousel-navigation.ts`,code:`import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { Component, inject, signal } from '@angular/core';
import { NgbCarouselConfig, NgbCarousel, NgbSlide } from '@ng-bootstrap/ng-bootstrap/carousel';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-carousel-deprecated-navigation',
  templateUrl: './carousel-navigation.html',
  providers: [NgbCarouselConfig],
  imports: [NgbCarousel, NgbSlide, DfButton, DfButtonGroup, DfSeparator]
})
export class DfdCarouselDeprecatedNavigation {
  readonly showNavigationArrows = signal(false);
  readonly showNavigationIndicators = signal(false);
  readonly images = [1, 2, 3].map((it) => \`assets/img/components/carousel-\${it}.webp\`);

  constructor() {
    // customize default values of carousels used by this component tree
    const config = inject(NgbCarouselConfig);
    config.showNavigationArrows = true;
    config.showNavigationIndicators = true;
  }

  toggleNavigationArrows() {
    this.showNavigationArrows.update((v) => !v);
  }
  toggleNavigationIndicators() {
    this.showNavigationIndicators.update((v) => !v);
  }
}
`}];this.mainImport={name:`DfdCarouselDeprecatedNavigation`,path:`carousel-navigation`,tag:`df-demo-carousel-deprecated-navigation`};this.componentName=`Carousel`}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-carousel-deprecated-navigation-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,rt,1,0,`ng-template`,null,0,JN),lS(2,lt,2,4,`df-portal-common-demo-compact`,1)(3,dt,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[te,j,L$1,en],encapsulation:2})}};function ct(n,s){n&1&&(Nv(0,`img`,1),$s(1,`div`,2)(2,`h3`,3),wN(3,`10 seconds between slides...`),bd(),$s(4,`p`,4),wN(5,`This carousel uses customized default values.`),bd()())}function mt(n,s){n&1&&(Nv(0,`img`,5),$s(1,`div`,2)(2,`h3`,3),wN(3,`With keyboard still needed...`),bd(),$s(4,`p`,4),wN(5,`This carousel uses customized default values.`),bd()())}function pt(n,s){n&1&&(Nv(0,`img`,6),$s(1,`div`,2)(2,`h3`,3),wN(3,`And no wrap after last slide.`),bd(),$s(4,`p`,4),wN(5,`This carousel uses customized default values.`),bd()())}var ie=class n{constructor(){this.isFirst=it$1(!0);this.isLast=it$1(!1);let s=I(O);s.interval=1e4,s.wrap=!1}setIsFirst(){this.isFirst.set(!0)}setIsMiddle(){this.isFirst.set(!1),this.isLast.set(!1)}setIsLast(){this.isLast.set(!0)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-carousel-deprecated-config`]],features:[LN([O])],decls:4,vars:4,consts:[[`ngbSlide`,``,3,`slid`],[`src`,`assets/img/components/carousel-4.webp`,`alt`,`Random first slide`,1,`w-100`],[1,`carousel-caption`],[1,`mb-0`,`mb-md-3`],[1,`d-none`,`d-sm-block`],[`src`,`assets/img/components/carousel-5.webp`,`alt`,`Random second slide`,1,`w-100`],[`src`,`assets/img/components/carousel-6.webp`,`alt`,`Random third slide`,1,`w-100`]],template:function(t,a){t&1&&($s(0,`ngb-carousel`),fv(1,ct,6,0,`ng-template`,0),Zv(`slid`,function(){return a.setIsFirst()}),fv(2,mt,6,0,`ng-template`,0),Zv(`slid`,function(){return a.setIsMiddle()}),fv(3,pt,6,0,`ng-template`,0),Zv(`slid`,function(){return a.setIsLast()}),bd()),t&2&&cE(`df-carousel-isFirst`,a.isFirst())(`df-carousel-isLast`,a.isLast())},dependencies:[L,R],encapsulation:2})}};function ut(n,s){n&1&&Nv(0,`df-demo-carousel-deprecated-config`)}function gt(n,s){if(n&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),n&2){let t=WS(),a=JS(1);Sv(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}function ft(n,s){if(n&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),n&2){let t=WS(),a=JS(1);Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),Sv(`ngTemplateOutlet`,a)}}var oe=class n{constructor(){this.title=k$(`Global configuration`);this.layout=k$(`default`);this.files=[{name:`carousel-config.html`,code:`<!-- You need to put the class according to the setup-->
<ngb-carousel [class.df-carousel-isFirst]="isFirst()" [class.df-carousel-isLast]="isLast()">
  <ng-template ngbSlide (slid)="setIsFirst()">
    <img class="w-100" src="assets/img/components/carousel-4.webp" alt="Random first slide" />
    <div class="carousel-caption">
      <h3 class="mb-0 mb-md-3">10 seconds between slides...</h3>
      <p class="d-none d-sm-block">This carousel uses customized default values.</p>
    </div>
  </ng-template>
  <ng-template ngbSlide (slid)="setIsMiddle()">
    <img class="w-100" src="assets/img/components/carousel-5.webp" alt="Random second slide" />
    <div class="carousel-caption">
      <h3 class="mb-0 mb-md-3">With keyboard still needed...</h3>
      <p class="d-none d-sm-block">This carousel uses customized default values.</p>
    </div>
  </ng-template>
  <ng-template ngbSlide (slid)="setIsLast()">
    <img class="w-100" src="assets/img/components/carousel-6.webp" alt="Random third slide" />
    <div class="carousel-caption">
      <h3 class="mb-0 mb-md-3">And no wrap after last slide.</h3>
      <p class="d-none d-sm-block">This carousel uses customized default values.</p>
    </div>
  </ng-template>
</ngb-carousel>
`},{name:`carousel-config.ts`,code:`import { Component, inject, signal } from '@angular/core';
import { NgbCarouselConfig, NgbCarousel, NgbSlide } from '@ng-bootstrap/ng-bootstrap/carousel';

@Component({
  selector: 'df-demo-carousel-deprecated-config',
  templateUrl: './carousel-config.html',
  providers: [NgbCarouselConfig],
  imports: [NgbCarousel, NgbSlide]
})
export class DfdCarouselDeprecatedConfig {
  readonly isFirst = signal(true);
  readonly isLast = signal(false);

  constructor() {
    // customize default values of carousels used by this component tree
    const config = inject(NgbCarouselConfig);
    config.interval = 10000;
    config.wrap = false;
  }

  setIsFirst() {
    this.isFirst.set(true);
  }

  setIsMiddle() {
    this.isFirst.set(false);
    this.isLast.set(false);
  }

  setIsLast() {
    this.isLast.set(true);
  }
}
`}];this.mainImport={name:`DfdCarouselDeprecatedConfig`,path:`carousel-config`,tag:`df-demo-carousel-deprecated-config`};this.componentName=`Carousel`}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-carousel-deprecated-config-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(t,a){t&1&&(fv(0,ut,1,0,`ng-template`,null,0,JN),lS(2,gt,2,4,`df-portal-common-demo-compact`,1)(3,ft,2,5,`df-portal-common-demo`,2)),t&2&&(ib(2),dS(a.layout()===`compact`?2:3))},dependencies:[ie,j,L$1,en],encapsulation:2})}};var pe=class n{static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`md-route-components-carousel-deprecated-examples`]],decls:169,vars:0,consts:[[`routerLink`,`/components/image-deprecated`],[`routerLink`,`/components/icon`],[`routerLink`,`/components/link`],[`routerLink`,`/components/button`],[`routerLink`,`/components/toggle`]],template:function(t,a){t&1&&(Nv(0,`df-demo-carousel-deprecated-basic-wrapped`),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Include `),$s(8,`strong`),wN(9,`5 or less frames`),bd(),wN(10,` within the carousel, as it’s unlikely users will engage with more than that.`),bd(),wN(11,`
`),$s(12,`li`),wN(13,`Aim to `),$s(14,`strong`),wN(15,`prioritize carousel items`),bd(),wN(16,`, so that the ones of most interest to users are shown first.`),bd(),wN(17,`
`),$s(18,`li`),wN(19,`Use `),$s(20,`strong`),wN(21,`crisp-looking text and `),$s(22,`a`,0),wN(23,`images`),bd()(),wN(24,` that coincide with the organization charter.`),bd(),wN(25,`
`),$s(26,`li`),wN(27,`Indicate `),$s(28,`strong`),wN(29,`how many frames are present`),bd(),wN(30,` and where the user is within the progression, to help people feel in control.`),bd(),wN(31,`
`),$s(32,`li`),wN(33,`Use `),$s(34,`strong`)(35,`a`,1),wN(36,`icons`),bd(),wN(37,` and `),$s(38,`a`,2),wN(39,`links`),bd()(),wN(40,` that are understandable and recognizable.`),bd(),wN(41,`
`),$s(42,`li`),wN(43,`Ensure that `),$s(44,`strong`),wN(45,`navigation controls`),bd(),wN(46,` appear inside the carousel, not below it or separated by a fold.`),bd(),wN(47,`
`),$s(48,`li`),wN(49,`Make `),$s(50,`strong`)(51,`a`,2),wN(52,`links`),bd(),wN(53,` and `),$s(54,`a`,3),wN(55,`buttons`),bd(),wN(56,` large enough`),bd(),wN(57,` to decipher and click.`),bd(),wN(58,`
`),$s(59,`li`),wN(60,`Use carousel when the content is `),$s(61,`strong`),wN(62,`visual and simple`),bd(),wN(63,`.`),bd(),wN(64,`
`),$s(65,`li`),wN(66,`Use it when you don't have enough space to show all items at once.`),bd(),wN(67,`
`),$s(68,`li`),wN(69,`Make sure your carousel `),$s(70,`strong`),wN(71,`supports swipe`),bd(),wN(72,`.`),bd(),wN(73,`
`),$s(74,`li`),wN(75,`Leave a “`),$s(76,`strong`),wN(77,`page gutter`),bd(),wN(78,`” around the carousel: some white space that tells users that the carousel borders do not reach the screen edges.`),bd(),wN(79,`
`),$s(80,`li`),wN(81,`For small carousel format, `),$s(82,`strong`),wN(83,`keep only title`),bd(),wN(84,` and remove the description.`),bd(),wN(85,`
`),bd(),wN(86,`
`),bd(),wN(87,`
`),$s(88,`df-md-donts`)(89,`ul`),wN(90,`
`),$s(91,`li`),wN(92,`Avoid carousel `),$s(93,`strong`),wN(94,`on top of website homepage`),bd(),wN(95,`.`),bd(),wN(96,`
`),$s(97,`li`),wN(98,`Avoid carousel when the `),$s(99,`strong`),wN(100,`items are non-visual`),bd(),wN(101,` (for example: `),$s(102,`a`,2),wN(103,`links`),bd(),wN(104,`, text articles or documents).`),bd(),wN(105,`
`),$s(106,`li`)(107,`strong`),wN(108,`Do not overload slides`),bd(),wN(109,` with too much content: focus on its main takeaways instead.`),bd(),wN(110,`
`),$s(111,`li`),wN(112,`Do not use for information of `),$s(113,`strong`),wN(114,`different levels`),bd(),wN(115,`.`),bd(),wN(116,`
`),$s(117,`li`),wN(118,`Avoid to use `),$s(119,`strong`),wN(120,`auto start carousel`),bd(),wN(121,`, as it is problematic for users with cognitive issues.`),bd(),wN(122,`
`),$s(123,`li`),wN(124,`Avoid `),$s(125,`strong`),wN(126,`swipe ambiguity`),bd(),wN(127,`: the same swipe gesture can be interpreted to mean different things depending on the precise location where it is executed (`),$s(128,`strong`),wN(129,`iOS`),bd(),wN(130,`).`),bd(),wN(131,`
`),bd(),wN(132,`
`),bd(),wN(133,`
`),bd(),Nv(134,`df-demo-carousel-deprecated-navigation-wrapped`),$s(135,`df-md-col-2`),wN(136,`
`),$s(137,`df-md-dos`)(138,`ul`),wN(139,`
`),$s(140,`li`),wN(141,`Use `),$s(142,`a`,4),wN(143,`toggle`),bd(),wN(144,` navigation without arrows and/or indicators only if the `),$s(145,`a`,0),wN(146,`images`),bd(),wN(147,` are `),$s(148,`strong`),wN(149,`decorative`),bd(),wN(150,`.`),bd(),wN(151,`
`),bd(),wN(152,`
`),bd(),wN(153,`
`),$s(154,`df-md-donts`)(155,`ul`),wN(156,`
`),$s(157,`li`),wN(158,`Don't use `),$s(159,`a`,4),wN(160,`toggle`),bd(),wN(161,` navigation `),$s(162,`strong`),wN(163,`without arrows and/or indicators`),bd(),wN(164,`, if it contains informative elements for users.`),bd(),wN(165,`
`),bd(),wN(166,`
`),bd(),wN(167,`
`),bd(),Nv(168,`df-demo-carousel-deprecated-config-wrapped`))},dependencies:[ee,c$1,_,Lt,h,ne,oe],encapsulation:2})}};export{pe as default};