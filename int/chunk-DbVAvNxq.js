import{n as j$1,t as L}from"./chunk-C4-Qq48X.js";import{t as p}from"./chunk-CxLf9Boa.js";import{t as r}from"./chunk-Dx5PD2W5.js";import{n as w,t as T}from"./chunk-BJahUBH4.js";import"./chunk-B2nW6WAT.js";import"./chunk-D90IFDkX.js";import{Ai as en,Cs as lS,Fo as Zv,La as Od,Na as Np,Os as nE,Pa as Nv,Ps as pS,Qi as EE,Ra as Ov,Ui as $s,Us as sM,Wo as bd,Zn as M,Zo as dS,ba as KS,ea as F$,eo as Sp,ga as JS,gs as it,ha as JN,ho as WS,io as TS,is as gS,ls as hS,ms as ib,rs as fv,tc as wN,to as Sv,ys as k$,za as P$,zo as _v}from"./main-B5FTZ3LU.js";var A=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-tag-basic`]],decls:5,vars:0,consts:[[1,`d-flex`,`gap-3`],[`appearance`,`soft`,`aria-label`,`Paris. Press Delete to remove`],[`appearance`,`soft`,`aria-label`,`Berlin. Press Enter to select`]],template:function(e,n){e&1&&($s(0,`div`,0)(1,`df-tag`,1),wN(2,`Paris`),bd(),$s(3,`df-tag-button`,2),wN(4,`Berlin`),bd()())},dependencies:[w,T],encapsulation:2})}};function ie(t,m){t&1&&Nv(0,`df-demo-tag-basic`)}function me(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function re(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var V=class t{constructor(){this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`tag-basic.html`,code:`<div class="d-flex gap-3">
  <df-tag appearance="soft" aria-label="Paris. Press Delete to remove">Paris</df-tag>
  <df-tag-button appearance="soft" aria-label="Berlin. Press Enter to select">Berlin</df-tag-button>
</div>
`},{name:`tag-basic.ts`,code:`import { Component } from '@angular/core';
import { DfTag, DfTagButton } from '@design-factory/angular/tag';

@Component({
  selector: 'df-demo-tag-basic',
  templateUrl: './tag-basic.html',
  imports: [DfTag, DfTagButton]
})
export class DfDemoTagBasic {}
`}];this.mainImport={name:`DfDemoTagBasic`,path:`tag-basic`,tag:`df-demo-tag-basic`};this.componentName=`Tag`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-tag-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,ie,1,0,`ng-template`,null,0,JN),lS(2,me,2,4,`df-portal-common-demo-compact`,1)(3,re,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[A,j$1,L,en],encapsulation:2})}};var le=[`resetButton`];function pe(t,m){if(t&1){let e=TS();$s(0,`df-tag`,4),Zv(`closeRequested`,function(){let S=Sp(e).$index,k=WS();return Np(k.remove(S))}),wN(1),bd()}if(t&2){let e=m.$implicit;_v(`aria-label`,e+`. Press Delete to remove`),ib(),EE(e)}}var ae=[`Paris`,`Berlin`,`Madrid`,`Rome`];var j=class t{constructor(){this.cities=it([...ae]);this.tags=F$(w);this.resetButton=P$.required(`resetButton`)}remove(m){let e=this.tags();(e[m+1]??e[m-1]??this.resetButton().nativeElement).focus(),this.cities.update(S=>S.filter((k,oe)=>oe!==m))}reset(){this.cities.set([...ae])}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-tag-removable`]],viewQuery:function(e,n){e&1&&nE(n.tags,w,5)(n.resetButton,le,5),e&2&&KS(2)},decls:6,vars:0,consts:[[`resetButton`,``],[1,`d-flex`,`flex-wrap`,`gap-3`,`mb-4`],[`type`,`info`,`appearance`,`soft`,3,`aria-label`],[`dfButton`,``,`appearance`,`outline`,3,`click`],[`type`,`info`,`appearance`,`soft`,3,`closeRequested`,`aria-label`]],template:function(e,n){e&1&&($s(0,`div`,1),hS(1,pe,2,2,`df-tag`,2,pS),bd(),$s(3,`button`,3,0),Zv(`click`,function(){return n.reset()}),wN(5,`Reset`),bd()),e&2&&(ib(),gS(n.cities()))},dependencies:[w,M],encapsulation:2})}};function se(t,m){t&1&&Nv(0,`df-demo-tag-removable`)}function de(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function ce(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var q=class t{constructor(){this.title=k$(`Removable Tags`);this.layout=k$(`default`);this.files=[{name:`tag-removable.html`,code:`<div class="d-flex flex-wrap gap-3 mb-4">
  @for (city of cities(); track city) {
    <df-tag
      type="info"
      appearance="soft"
      [aria-label]="city + '. Press Delete to remove'"
      (closeRequested)="remove($index)"
      >{{ city }}</df-tag
    >
  }
</div>

<button #resetButton dfButton appearance="outline" (click)="reset()">Reset</button>
`},{name:`tag-removable.ts`,code:`import { Component, ElementRef, signal, viewChild, viewChildren } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfTag } from '@design-factory/angular/tag';

const CITIES = ['Paris', 'Berlin', 'Madrid', 'Rome'];

@Component({
  selector: 'df-demo-tag-removable',
  templateUrl: './tag-removable.html',
  imports: [DfTag, DfButton]
})
export class DfDemoTagRemovable {
  readonly cities = signal([...CITIES]);
  private readonly tags = viewChildren(DfTag);
  private readonly resetButton = viewChild.required<ElementRef<HTMLButtonElement>>('resetButton');

  remove(index: number) {
    // The removed tag had the focus: move it to the next tag, the previous one, or the reset button.
    const tags = this.tags();
    const nextFocus = tags[index + 1] ?? tags[index - 1] ?? this.resetButton().nativeElement;
    nextFocus.focus();
    this.cities.update((cities) => cities.filter((_, i) => i !== index));
  }

  reset() {
    this.cities.set([...CITIES]);
  }
}
`}];this.mainImport={name:`DfDemoTagRemovable`,path:`tag-removable`,tag:`df-demo-tag-removable`};this.componentName=`Tag`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-tag-removable-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,se,1,0,`ng-template`,null,0,JN),lS(2,de,2,4,`df-portal-common-demo-compact`,1)(3,ce,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[j,j$1,L,en],encapsulation:2})}};function fe(t,m){if(t&1){let e=TS();$s(0,`df-tag-button`,3),Zv(`click`,function(){let S=Sp(e).$implicit,k=WS();return Np(k.selected.set(S))}),wN(1),bd()}if(t&2){let e=m.$implicit,n=WS();Sv(`appearance`,n.selected()===e?`soft`:`outline`),_v(`aria-label`,e+`. Press Enter to select`),ib(),Od(` `,e,` `)}}var ge=[`All`,`Flights`,`Hotels`,`Cars`];var $=class t{constructor(){this.filters=ge;this.selected=it(`All`)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-tag-interactive`]],decls:5,vars:1,consts:[[1,`d-flex`,`flex-wrap`,`gap-3`,`mb-4`],[`type`,`info`,3,`appearance`,`aria-label`],[1,`mb-0`],[`type`,`info`,3,`click`,`appearance`,`aria-label`]],template:function(e,n){e&1&&($s(0,`div`,0),hS(1,fe,2,3,`df-tag-button`,1,pS),bd(),$s(3,`p`,2),wN(4),bd()),e&2&&(ib(),gS(n.filters),ib(3),Od(`Selected: `,n.selected()))},dependencies:[T],encapsulation:2})}};function ue(t,m){t&1&&Nv(0,`df-demo-tag-interactive`)}function ye(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function De(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var U=class t{constructor(){this.title=k$(`Interactive Tags`);this.layout=k$(`default`);this.files=[{name:`tag-interactive.html`,code:`<div class="d-flex flex-wrap gap-3 mb-4">
  @for (filter of filters; track filter) {
    <df-tag-button
      [appearance]="selected() === filter ? 'soft' : 'outline'"
      type="info"
      [aria-label]="filter + '. Press Enter to select'"
      (click)="selected.set(filter)"
    >
      {{ filter }}
    </df-tag-button>
  }
</div>

<p class="mb-0">Selected: {{ selected() }}</p>
`},{name:`tag-interactive.ts`,code:`import { Component, signal } from '@angular/core';
import { DfTagButton } from '@design-factory/angular/tag';

const FILTERS = ['All', 'Flights', 'Hotels', 'Cars'];

@Component({
  selector: 'df-demo-tag-interactive',
  templateUrl: './tag-interactive.html',
  imports: [DfTagButton]
})
export class DfDemoTagInteractive {
  readonly filters = FILTERS;
  readonly selected = signal('All');
}
`}];this.mainImport={name:`DfDemoTagInteractive`,path:`tag-interactive`,tag:`df-demo-tag-interactive`};this.componentName=`Tag`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-tag-interactive-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,ue,1,0,`ng-template`,null,0,JN),lS(2,ye,2,4,`df-portal-common-demo-compact`,1)(3,De,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[$,j$1,L,en],encapsulation:2})}};function be(t,m){if(t&1&&($s(0,`df-tag`,5),wN(1),bd()),t&2){let e=m.$implicit,n=WS().$implicit;Sv(`type`,e)(`appearance`,n),_v(`aria-label`,e+` `+n),ib(),EE(e)}}function ve(t,m){if(t&1&&($s(0,`div`,1),hS(1,be,2,4,`df-tag`,5,pS),bd()),t&2){let e=WS();ib(),gS(e.types)}}var z=class t{constructor(){this.types=[`neutral`,`success`,`info`,`warning`,`danger`,`tip`,`chromatic1`,`chromatic2`];this.appearances=[`soft`,`outline`]}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-tag-variants`]],decls:8,vars:0,consts:[[1,`d-grid`,`gap-4`],[1,`d-flex`,`flex-wrap`,`gap-3`],[1,`d-flex`,`align-items-center`,`gap-3`],[`appearance`,`soft`,`aria-label`,`Medium`],[`appearance`,`soft`,`size`,`lg`,`aria-label`,`Large`],[3,`type`,`appearance`,`aria-label`]],template:function(e,n){e&1&&($s(0,`div`,0),hS(1,ve,3,0,`div`,1,pS),$s(3,`div`,2)(4,`df-tag`,3),wN(5,`Medium`),bd(),$s(6,`df-tag`,4),wN(7,`Large`),bd()()()),e&2&&(ib(),gS(n.appearances))},dependencies:[w],encapsulation:2})}};function Te(t,m){t&1&&Nv(0,`df-demo-tag-variants`)}function Ce(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function xe(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var H=class t{constructor(){this.title=k$(`Types, Appearances and Sizes`);this.layout=k$(`default`);this.files=[{name:`tag-variants.html`,code:`<div class="d-grid gap-4">
  @for (appearance of appearances; track appearance) {
    <div class="d-flex flex-wrap gap-3">
      @for (type of types; track type) {
        <df-tag [type]="type" [appearance]="appearance" [aria-label]="type + ' ' + appearance">{{ type }}</df-tag>
      }
    </div>
  }

  <div class="d-flex align-items-center gap-3">
    <df-tag appearance="soft" aria-label="Medium">Medium</df-tag>
    <df-tag appearance="soft" size="lg" aria-label="Large">Large</df-tag>
  </div>
</div>
`},{name:`tag-variants.ts`,code:`import { Component } from '@angular/core';
import type { DfTagAppearance, DfTagType } from '@design-factory/angular/tag';
import { DfTag } from '@design-factory/angular/tag';

@Component({
  selector: 'df-demo-tag-variants',
  templateUrl: './tag-variants.html',
  imports: [DfTag]
})
export class DfDemoTagVariants {
  readonly types: DfTagType[] = ['neutral', 'success', 'info', 'warning', 'danger', 'tip', 'chromatic1', 'chromatic2'];
  readonly appearances: DfTagAppearance[] = ['soft', 'outline'];
}
`}];this.mainImport={name:`DfDemoTagVariants`,path:`tag-variants`,tag:`df-demo-tag-variants`};this.componentName=`Tag`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-tag-variants-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,Te,1,0,`ng-template`,null,0,JN),lS(2,Ce,2,4,`df-portal-common-demo-compact`,1)(3,xe,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[z,j$1,L,en],encapsulation:2})}};var Q=class t{static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-tag-disabled`]],decls:5,vars:0,consts:[[1,`d-flex`,`gap-3`],[`disabled`,``,`appearance`,`soft`,`aria-label`,`Paris`],[`disabled`,``,`appearance`,`soft`,`aria-label`,`Berlin`]],template:function(e,n){e&1&&($s(0,`div`,0)(1,`df-tag`,1),wN(2,`Paris`),bd(),$s(3,`df-tag-button`,2),wN(4,`Berlin`),bd()())},dependencies:[w,T],encapsulation:2})}};function _e(t,m){t&1&&Nv(0,`df-demo-tag-disabled`)}function he(t,m){if(t&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}function Ie(t,m){if(t&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),t&2){let e=WS(),n=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,n)}}var G=class t{constructor(){this.title=k$(`Disabled State`);this.layout=k$(`default`);this.files=[{name:`tag-disabled.html`,code:`<div class="d-flex gap-3">
  <df-tag disabled appearance="soft" aria-label="Paris">Paris</df-tag>
  <df-tag-button disabled appearance="soft" aria-label="Berlin">Berlin</df-tag-button>
</div>
`},{name:`tag-disabled.ts`,code:`import { Component } from '@angular/core';
import { DfTag, DfTagButton } from '@design-factory/angular/tag';

@Component({
  selector: 'df-demo-tag-disabled',
  templateUrl: './tag-disabled.html',
  imports: [DfTag, DfTagButton]
})
export class DfDemoTagDisabled {}
`}];this.mainImport={name:`DfDemoTagDisabled`,path:`tag-disabled`,tag:`df-demo-tag-disabled`};this.componentName=`Tag`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`df-demo-tag-disabled-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,n){e&1&&(fv(0,_e,1,0,`ng-template`,null,0,JN),lS(2,he,2,4,`df-portal-common-demo-compact`,1)(3,Ie,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(n.layout()===`compact`?2:3))},dependencies:[Q,j$1,L,en],encapsulation:2})}};var K=class t{constructor(){this.f1=`Basic Usage`;this.f2=`<df-tag aria-label="Paris. Press Delete to remove">Paris</df-tag>
<df-tag-button aria-label="Berlin. Press Enter to select">Berlin</df-tag-button>`;this.f3=`angular-html`;this.f4=`Removable Tags`;this.f5=`@for (city of cities(); track city) {
  <df-tag [aria-label]="city + '. Press Delete to remove'" (closeRequested)="remove($index)">{{ city }}</df-tag>
}
<button #resetButton dfButton (click)="reset()">Reset</button>`;this.f6=`private readonly tags = viewChildren(DfTag);
private readonly resetButton = viewChild.required<ElementRef<HTMLButtonElement>>('resetButton');

remove(index: number) {
  const tags = this.tags();
  const nextFocus = tags[index + 1] ?? tags[index - 1] ?? this.resetButton().nativeElement;
  nextFocus.focus();
  this.cities.update((cities) => cities.filter((_, i) => i !== index));
}`;this.f7=`ts`;this.f8=`Interactive Tags`;this.f9=`<df-tag-button aria-label="Flights. Press Enter to select" (click)="select('Flights')">Flights</df-tag-button>`;this.f10=`Types, Appearances and Sizes`;this.f11=`<df-tag type="success" size="lg" aria-label="Success">Success</df-tag>
<df-tag type="success" appearance="outline" aria-label="Success">Success</df-tag>`;this.f12=`Disabled State`;this.f13=`<df-tag disabled aria-label="Paris">Paris</df-tag>
<df-tag-button disabled aria-label="Madrid">Madrid</df-tag-button>`;this.f14=`compact`}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=sM({type:t,selectors:[[`md-route-components-tag-developer`]],decls:75,vars:22,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`],[3,`layout`]],template:function(e,n){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use `),$s(3,`code`),wN(4,`<df-tag>`),bd(),wN(5,` for a label that can be removed, and `),$s(6,`code`),wN(7,`<df-tag-button>`),bd(),wN(8,` for a label that can be clicked. Both need an
`),$s(9,`code`),wN(10,`aria-label`),bd(),wN(11,`: the message read by screen readers when the tag gets the focus. It should name the tag and say which keys
to press.`),bd(),Nv(12,`df-portal-common-code`,2)(13,`df-demo-tag-basic-wrapped`,3)(14,`df-portal-common-title`,0),$s(15,`div`,1)(16,`code`),wN(17,`df-tag`),bd(),wN(18,` always has a close button. Listen to `),$s(19,`code`),wN(20,`closeRequested`),bd(),wN(21,` to know when the user clicks it, or presses `),$s(22,`code`),wN(23,`Delete`),bd(),wN(24,` or
`),$s(25,`code`),wN(26,`Backspace`),bd(),wN(27,` on the tag. The tag does not remove itself: remove it from your own data in the handler.`),bd(),$s(28,`div`,1),wN(29,`The removed tag had the focus, so it is also up to you to move the focus somewhere else. Otherwise, it goes back to
the page body and keyboard users lose their place. In the demo below, the focus moves to the next tag, the previous one,
or the "Reset" button when no tag is left.`),bd(),Nv(30,`df-portal-common-code`,2)(31,`df-portal-common-code`,2)(32,`df-demo-tag-removable-wrapped`,3)(33,`df-portal-common-title`,0),$s(34,`div`,1)(35,`code`),wN(36,`df-tag-button`),bd(),wN(37,` is a tag that does something when clicked. Listen to the usual `),$s(38,`code`),wN(39,`(click)`),bd(),wN(40,` event: it also fires when the
user presses `),$s(41,`code`),wN(42,`Enter`),bd(),wN(43,` or `),$s(44,`code`),wN(45,`Space`),bd(),wN(46,`. Don't put links, buttons or form fields inside it.`),bd(),Nv(47,`df-portal-common-code`,2)(48,`df-demo-tag-interactive-wrapped`,3)(49,`df-portal-common-title`,0),$s(50,`div`,1),wN(51,`Tags use the same `),$s(52,`code`),wN(53,`type`),bd(),wN(54,` values as badges (default `),$s(55,`code`),wN(56,`info`),bd(),wN(57,`), and the `),$s(58,`code`),wN(59,`soft`),bd(),wN(60,` (default) and `),$s(61,`code`),wN(62,`outline`),bd(),wN(63,` appearances. They can
be medium (default) or large; the small size is not available.`),bd(),Nv(64,`df-portal-common-code`,2)(65,`df-demo-tag-variants-wrapped`,3)(66,`df-portal-common-title`,0),$s(67,`div`,1),wN(68,`Add `),$s(69,`code`),wN(70,`disabled`),bd(),wN(71,` to make a tag unusable. It can no longer be focused or clicked, and its close button is disabled too.`),bd(),wN(72,`
`),Nv(73,`df-portal-common-code`,2)(74,`df-demo-tag-disabled-wrapped`,3)),e&2&&(Sv(`title`,n.f1),ib(12),Sv(`code`,n.f2)(`language`,n.f3),ib(),Sv(`layout`,n.f14),ib(),Sv(`title`,n.f4),ib(16),Sv(`code`,n.f5)(`language`,n.f3),ib(),Sv(`code`,n.f6)(`language`,n.f7),ib(),Sv(`layout`,n.f14),ib(),Sv(`title`,n.f8),ib(14),Sv(`code`,n.f9)(`language`,n.f3),ib(),Sv(`layout`,n.f14),ib(),Sv(`title`,n.f10),ib(15),Sv(`code`,n.f11)(`language`,n.f3),ib(),Sv(`layout`,n.f14),ib(),Sv(`title`,n.f12),ib(7),Sv(`code`,n.f13)(`language`,n.f3),ib(),Sv(`layout`,n.f14))},dependencies:[r,p,V,q,U,H,G],encapsulation:2})}};export{K as default};