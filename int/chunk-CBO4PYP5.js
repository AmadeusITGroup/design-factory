import{t as i}from"./chunk-BiiOqxaG.js";import{t as c$1}from"./chunk-DdU3vX_E.js";import{n as j,t as L}from"./chunk-BYjrM6Vd.js";import{t as p}from"./chunk-C7fLrJap.js";import{t as r}from"./chunk-D8AHBVe_.js";import"./chunk-DVRlXJ5W.js";import{$a as Sv,$s as wN,Ho as bd,Ls as q$,Ma as Nv,Ro as aE,Vi as $s,Vs as sM,Yo as dS,_s as k$,di as Lt,fs as ib,po as WS,xs as lS}from"./main-QVZUXMDL.js";import"./chunk-CRxrZgbS.js";function T(a,s){if(a&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),a&2){let o=WS();Sv(`files`,o.files)(`url`,o.url())(`mainImport`,o.mainImport)(`componentName`,o.componentName),ib(),aE(`max-width`,o.viewportwidth(),`px`),ib(),Sv(`url`,o.url())(`title`,o.title())(`height`,o.height())}}function F(a,s){if(a&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),a&2){let o=WS();Sv(`title`,o.title())(`files`,o.files)(`mainImport`,o.mainImport)(`componentName`,o.componentName)(`url`,o.url()),ib(),aE(`max-width`,o.viewportwidth(),`px`),ib(),Sv(`url`,o.url())(`title`,o.title())(`height`,o.height())}}var c=class a{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Showcase`);this.layout=k$(`default`);this.files=[{name:`myapp-hello.ts`,code:`import { Component, input } from '@angular/core';

@Component({
  selector: 'my-app-hello',
  template: \`
    <div class="my-app-hello">
      {{ message() }}
    </div>
  \`,
  styles: \`
    .my-app-hello {
      width: 100%;
      text-align: center;
      font-size: var(--df-font-size-large);
      font-weight: var(--df-font-weight-bold);
      background-color: var(--df-color-tip-soft-default-background);
      color: var(--df-color-tip-soft-default-foreground);
    }
  \`
})
export class MyAppHelloComponent {
  readonly message = input.required();
}
`},{name:`showcase.html`,code:`<div class="p-3">
  <df-toggle [(checked)]="darkMode" aria-label="Theme">
    {{ darkMode() ? 'Dark Mode' : 'Light Mode' }}
  </df-toggle>

  <df-separator class="my-6" />

  <h3>Body</h3>
  <p>Body background and text colors will adapt to the dark mode setting.</p>

  <df-separator class="my-6" />

  <h3>Design Factory Components</h3>
  <p>Design Factory Components will also adapt to the dark mode setting.</p>
  <button dfButton>Primary action</button>

  <df-separator class="my-6" />

  <h3>Custom Components</h3>
  <p>Custom components need to explicitly support dark mode by using the Design Factory Tier 2 CSS variables.</p>
  <my-app-hello message="Hello from my custom component!" />
</div>
`},{name:`showcase.ts`,code:`import { Component, DOCUMENT, effect, inject, signal } from '@angular/core';
import { MyAppHelloComponent } from './myapp-hello';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-dark-mode-showcase',
  templateUrl: './showcase.html',
  imports: [MyAppHelloComponent, DfButton, DfSeparator, DfToggle]
})
export class DfDemoDarkModeShowcase {
  readonly darkMode = signal(false);

  constructor() {
    const document = inject(DOCUMENT);
    effect(() => {
      document.documentElement.setAttribute('data-df-theme', this.darkMode() ? 'dark' : 'light');
    });
  }
}
`}];this.mainImport={name:`DfDemoDarkModeShowcase`,path:`showcase`,tag:`df-demo-dark-mode-showcase`};this.componentName=`Dark Mode`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-dark-mode-showcase-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(o,d){o&1&&lS(0,T,3,9,`df-portal-common-demo-compact`,0)(1,F,3,10,`df-portal-common-demo`,1),o&2&&dS(d.layout()===`compact`?0:1)},dependencies:[j,L,c$1],encapsulation:2})}};var h=class a{constructor(){this.f1=`The Inner Workings of Dark Mode`;this.f2=`Enabling Dark Mode in an application`;this.f3=`@Service()
export class ThemeService {
  readonly darkMode = signal(window.matchMedia('(prefers-color-scheme: dark)').matches);

  constructor() {
    effect(() => document.documentElement.setAttribute('data-df-theme', this.darkMode() ? 'dark' : 'light'));
  }
}`;this.f4=`ts`;this.f5=`Supporting Dark Mode in an application`;this.f6=`/demos/dark-mode-showcase`;this.f7=`550`}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-foundations-design-tokens-dark-mode`]],decls:110,vars:7,consts:[[3,`title`],[1,`mb-5`],[1,`mt-8`,`mb-6`],[`src`,`/assets/img/foundation/design-tokens/dark-mode-mirror.webp`,`alt`,`Dark mode mirror`],[1,`mt-7`,`mb-5`],[`src`,`assets/img/foundation/design-tokens/dark-mode-component-appearance.webp`,`alt`,`Figma component appearance`,1,`mb-5`,2,`width`,`100%`,`max-width`,`700px`,`aspect-ratio`,`892/198`],[`src`,`assets/img/foundation/design-tokens/dark-mode-component-mode.webp`,`alt`,`Figma component mode`,1,`mb-5`,2,`width`,`100%`,`max-width`,`700px`,`aspect-ratio`,`890/370`],[`src`,`assets/img/foundation/design-tokens/dark-mode-page-mode.webp`,`alt`,`Figma page mode`,1,`mb-5`,2,`width`,`100%`,`max-width`,`700px`,`aspect-ratio`,`896/348`],[3,`code`,`language`],[`target`,`_blank`,`href`,`https://teams.microsoft.com/l/channel/19%3A4df92c241eac4d6eabd884830eabdb46%40thread.skype/Design%20Tokens?groupId=1ff908fc-ef5f-4666-8c63-b564173731d0&tenantId=b3f4f7c2-72ce-4192-aba4-d6c7719b5766`],[`routerLink`,`mailto:DesignFactory@amadeus.com`,`target`,`_blank`],[3,`url`,`height`]],template:function(o,d){o&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Design Factory provides a color architecture that makes it easy to build consistent experiences across Light Mode and Dark Mode. When using our design tokens, most of the color conversion logic happens automatically, no manual remapping needed in most cases.`),bd(),$s(3,`h3`,2),wN(4,`The mapping`),bd(),$s(5,`div`,1),wN(6,`We used the same color palette as light mode to remain Brand compliant and worked on it to ensure the right contrast between the elements.`),bd(),$s(7,`div`,1),wN(8,`Our extended color palette was intentionally made `),$s(9,`strong`),wN(10,`symmetric`),bd(),wN(11,`, meaning each color can be `),$s(12,`strong`),wN(13,`“mirrored”`),bd(),wN(14,` for Dark Mode.`),bd(),$s(15,`div`,1),wN(16,`When using for example `),$s(17,`strong`),wN(18,`df/color/primary/main/default/background`),bd(),wN(19,` in light mode, the color was set as `),$s(20,`strong`),wN(21,`primary-60`),bd(),wN(22,` (`),$s(23,`code`),wN(24,`#0C66E1`),bd(),wN(25,`). But for the Dark Mode we need to use a lighter primary, so using the mirror method we need to use `),$s(26,`strong`),wN(27,`primary-50`),bd(),wN(28,` (`),$s(29,`code`),wN(30,`#3A8BFF`),bd(),wN(31,`) for the variable `),$s(32,`strong`),wN(33,`df/color/primary/main/default/background`),bd(),wN(34,` (see red line in the following image).`),bd(),$s(35,`div`,1),Nv(36,`img`,3),wN(37,`
`),$s(38,`df-md-caption`),wN(39,`Here we can see the colors switch`),bd()(),$s(40,`h3`,2),wN(41,`How to use it in Figma`),bd(),$s(42,`h4`,4),wN(43,`For a component`),bd(),$s(44,`div`,1),wN(45,`Click the DF component instance you want to inspect (example: Button, Alert, SideNav, etc.).`),Nv(46,`br`),wN(47,`Components built for v21 include a `),$s(48,`strong`),wN(49,`“Mode”`),bd(),wN(50,` property in the right sidebar.`),bd(),Nv(51,`img`,5),$s(52,`div`,1),wN(53,`Simply set: Mode → Dark`),Nv(54,`br`),wN(55,`The component updates automatically using DF v21 alias tokens, not hardcoded values. This ensures:`),bd(),$s(56,`ul`),wN(57,`
`),$s(58,`li`),wN(59,`correct background contrasts`),bd(),wN(60,`
`),$s(61,`li`),wN(62,`proper text inversion`),bd(),wN(63,`
`),$s(64,`li`),wN(65,`consistent borders and elevation`),bd(),wN(66,`
`),$s(67,`li`),wN(68,`accurate state representations`),bd(),wN(69,`
`),bd(),wN(70,`
`),Nv(71,`img`,6),$s(72,`h4`,4),wN(73,`For the whole page`),bd(),$s(74,`div`,1),wN(75,`Unselect everything, then you should see on the right panel “Page”, then click on apply variable mode and “Dark mode”.`),Nv(76,`br`),wN(77,`This will apply Dark mode to the whole design page instead of component by component.`),bd(),Nv(78,`img`,7)(79,`df-portal-common-title`,0),$s(80,`div`,1),wN(81,`Design Factory styles allow to enable dark mode by simply adding the attribute `),$s(82,`code`),wN(83,`data-df-theme="dark"`),bd(),wN(84,` on the html node.`),Nv(85,`br`),wN(86,`This has the effect of updating the Tier 2 tokens to their dark mode values.`),bd(),$s(87,`div`,1),wN(88,`Please note that this attribute only supports `),$s(89,`code`),wN(90,`dark`),bd(),wN(91,` as a value. If you want to detect the system preference, you can add some javascript to query `),$s(92,`code`),wN(93,`prefers-color-scheme: dark`),bd(),wN(94,` and add the attribute accordingly. Here is a simple example:`),bd(),Nv(95,`df-portal-common-code`,8)(96,`df-portal-common-title`,0),$s(97,`div`,1),wN(98,`Introduced in Design Factory 20, Design tokens allow to provide consistency across Amadeus applications through meaningful taxonomy and cohesive token values.`),Nv(99,`br`),wN(100,`Applications creating custom components should use Tier 2 or Tier 3 tokens to style them.`),bd(),$s(101,`div`,1),wN(102,`If you cannot find the right variable, ask in the `),$s(103,`a`,9),wN(104,`Design Tokens Teams channel (Amadeus only)`),bd(),wN(105,` or `),$s(106,`a`,10),wN(107,`email the Design Factory team`),bd(),wN(108,`.`),bd(),Nv(109,`df-demo-dark-mode-showcase-wrapped`,11)),o&2&&(Sv(`title`,d.f1),ib(79),Sv(`title`,d.f2),ib(16),Sv(`code`,d.f3)(`language`,d.f4),ib(),Sv(`title`,d.f5),ib(13),Sv(`url`,d.f6)(`height`,d.f7))},dependencies:[r,p,i,Lt,c],encapsulation:2})}};export{h as default};