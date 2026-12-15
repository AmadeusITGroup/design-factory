import{t as c$1}from"./chunk-DdU3vX_E.js";import{n as j,t as L$1}from"./chunk-BYjrM6Vd.js";import{r as h$1,t as _}from"./chunk-BbLZUlEj.js";import{t as c$2}from"./chunk-ku50nXHr.js";import"./chunk-D8AHBVe_.js";import"./chunk-DVRlXJ5W.js";import{$a as Sv,$s as wN,Ho as bd,Ls as q$,Ma as Nv,Ro as aE,Vi as $s,Vs as sM,Yo as dS,_s as k$,di as Lt,fs as ib,po as WS,xs as lS}from"./main-QVZUXMDL.js";import"./chunk-CRxrZgbS.js";function L(o,m){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let t=WS();Sv(`files`,t.files)(`url`,t.url())(`mainImport`,t.mainImport)(`componentName`,t.componentName),ib(),aE(`max-width`,t.viewportwidth(),`px`),ib(),Sv(`url`,t.url())(`title`,t.title())(`height`,t.height())}}function N(o,m){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let t=WS();Sv(`title`,t.title())(`files`,t.files)(`mainImport`,t.mainImport)(`componentName`,t.componentName)(`url`,t.url()),ib(),aE(`max-width`,t.viewportwidth(),`px`),ib(),Sv(`url`,t.url())(`title`,t.title())(`height`,t.height())}}var c=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Basic`);this.layout=k$(`default`);this.files=[{name:`skip-links-basic.ts`,code:`import { Component, ElementRef, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SkipLinkDirective, SkipLinksContainerComponent } from '@design-factory/design-factory/accessibility';

@Component({
  selector: 'df-demo-skiplinks-deprecated-basic',
  imports: [RouterLink, SkipLinkDirective, SkipLinksContainerComponent],
  styles: \`
    article {
      margin: 1rem 0 0 250px;
      min-height: 200px;
    }
  \`,
  template: \`
    <df-skip-links-container>
      <a dfSkipLink [class.active]="true" routerLink="." fragment="content">Skip to Main Content</a>
    </df-skip-links-container>

    <article>
      The first element here is focused programmatically just for demonstration. You should put your component right
      after the opening body tag, so it will be the first focusable element.
    </article>

    <h2 id="content">Main Content</h2>

    @for (n of [1, 2, 3, 4, 5]; track n) {
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    }
  \`
})
export class DfdSkipLinksDeprecatedBasic {
  readonly skipLink = viewChild(SkipLinkDirective, { read: ElementRef });
  constructor() {
    setTimeout(() => {
      this.skipLink()?.nativeElement?.focus();
    });
  }
}
`}];this.mainImport={name:`DfdSkipLinksDeprecatedBasic`,path:`skip-links-basic`,tag:`df-demo-skiplinks-deprecated-basic`};this.componentName=`Skip Links`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-skiplinks-deprecated-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(t,s){t&1&&lS(0,L,3,9,`df-portal-common-demo-compact`,0)(1,N,3,10,`df-portal-common-demo`,1),t&2&&dS(s.layout()===`compact`?0:1)},dependencies:[j,L$1,c$1],encapsulation:2})}};var h=class o{constructor(){this.f1=`/demos/skiplinks-basic`;this.f2=`300`}static{this.ɵfac=function(t){return new(t||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`md-route-components-skiplinks-deprecated-examples`]],decls:57,vars:2,consts:[[3,`url`,`height`],[`routerLink`,`/components/link`],[`routerLink`,`/components/icon`]],template:function(t,s){t&1&&(Nv(0,`df-demo-skiplinks-deprecated-basic-wrapped`,0),$s(1,`df-md-col-2`),wN(2,`
`),$s(3,`df-md-dos`)(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Consider using skip to content for any web components that are repeated often`),bd(),wN(8,`
`),$s(9,`li`),wN(10,`Make it the `),$s(11,`strong`),wN(12,`first focusable element`),bd(),wN(13,` in the page`),bd(),wN(14,`
`),$s(15,`li`),wN(16,`Move `),$s(17,`strong`),wN(18,`focus to the main content`),bd(),wN(19,` after clicking on the `),$s(20,`a`,1),wN(21,`link`),bd()(),wN(22,`
`),$s(23,`li`),wN(24,`Differentiate external `),$s(25,`a`,1),wN(26,`links`),bd(),wN(27,` with text information and an `),$s(28,`a`,2),wN(29,`icon`),bd()(),wN(30,`
`),$s(31,`li`),wN(32,`Make it `),$s(33,`strong`),wN(34,`the first element on the page`),bd(),wN(35,`, right below the body element`),bd(),wN(36,`
`),$s(37,`li`),wN(38,`Use `),$s(39,`strong`),wN(40,`single or multiple `),$s(41,`a`,1),wN(42,`links`),bd()()(),wN(43,`
`),bd(),wN(44,`
`),bd(),wN(45,`
`),$s(46,`df-md-donts`)(47,`ul`),wN(48,`
`),$s(49,`li`),wN(50,`Don't use the `),$s(51,`strong`),wN(52,`same style`),bd(),wN(53,` as heading`),bd(),wN(54,`
`),bd(),wN(55,`
`),bd(),wN(56,`
`),bd()),t&2&&Sv(`url`,s.f1)(`height`,s.f2)},dependencies:[c,c$2,_,Lt,h$1],encapsulation:2})}};export{h as default};