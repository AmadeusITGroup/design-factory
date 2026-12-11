import{t as p}from"./chunk-5nc1j5XD.js";import{t as r}from"./chunk-B_nwdTiF.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,di as Lt,fs as ib}from"./main-ICBTC4J6.js";var l=class m{constructor(){this.f1=`Install the package`;this.f2=`npm install @design-factory/a2ui`;this.f3=`bash`;this.f4=`Provide the renderer`;this.f5=`import { ApplicationConfig } from '@angular/core';
import { provideDfA2UI } from '@design-factory/a2ui';

export const appConfig: ApplicationConfig = {
  providers: [
    provideDfA2UI()
    // ...
  ]
};`;this.f6=`typescript`;this.f7=`Embed a surface`;this.f8=`<a2ui-v09-surface [surfaceId]="surfaceId" />`;this.f9=`html`;this.f10=`Send messages to the surface`;this.f11=`import { inject } from '@angular/core';
import { A2uiRendererService } from '@a2ui/angular';
import { DF_A2UI_CATALOG_ID } from '@design-factory/a2ui';

const renderer = inject(A2uiRendererService);

renderer.processMessages([
  { version: '1.0', createSurface: { surfaceId: 'my-surface', catalogId: DF_A2UI_CATALOG_ID } },
  {
    version: '1.0',
    updateComponents: {
      surfaceId: 'my-surface',
      components: [{ id: 'root', component: 'Text', text: 'Hello from an agent', variant: 'body' }]
    }
  }
]);`;this.f12=`Pass options`;this.f13=`provideDfA2UI({
  actionHandler: (action) => console.log('A2UI action:', action),
  catalog: myCustomCatalog
});`;this.f14=`Apply the theme`;this.f15=`@use '@design-factory/styles/bundle';
@use '@design-factory/a2ui/token-bridge';`;this.f16=`scss`;this.f17=`<div class="df-a2ui-theme">
  <a2ui-v09-surface [surfaceId]="surfaceId" />
</div>`}static{this.ɵfac=function(d){return new(d||m)}}static{this.ɵcmp=sM({type:m,selectors:[[`md-route-a2ui-overview`]],decls:128,vars:20,consts:[[1,`d-flex`,`flex-column-reverse`,`flex-lg-row`,`gap-5`,`mb-9`],[1,`introduction`,`mb-5`],[1,`mb-5`],[`href`,`https://a2ui.org`,`target`,`_blank`],[`routerLink`,`/a2ui/catalog-json`],[3,`title`],[3,`code`,`language`]],template:function(d,i){d&1&&($s(0,`div`,0),wN(1,`
`),$s(2,`div`,1),wN(3,`
`),$s(4,`h2`),wN(5,`A2UI`),bd(),$s(6,`div`,2)(7,`strong`),wN(8,`A2UI`),bd(),wN(9,` (Agent-to-User Interface) is a server-driven UI protocol that enables AI agents to generate dynamic user interfaces. The agent emits declarative JSON validated against a catalog of components and functions, and the client renders it using Design Factory components.`),bd(),$s(10,`div`,2),wN(11,`This gives agent-driven UI the same look, feel, accessibility, and dark mode support as any other Design Factory surface.`),bd(),$s(12,`div`,2)(13,`strong`),wN(14,`A2UI specification:`),bd(),wN(15,` 1.0`),bd(),$s(16,`div`,2)(17,`strong`),wN(18,`Design Factory catalog:`),bd(),wN(19,` 1.0`),bd(),$s(20,`div`,2),wN(21,`This implementation targets the `),$s(22,`a`,3),wN(23,`A2UI 1.0`),bd(),wN(24,` specification.`),bd(),$s(25,`div`,2),wN(26,`Design Factory also publishes the versioned catalog `),$s(27,`code`),wN(28,`https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json`),bd(),wN(29,` for DF proprietary extensions. Backend services can read the `),$s(30,`a`,4),wN(31,`catalog JSON`),bd(),wN(32,` to validate these extension schemas. The current extensions are the `),$s(33,`code`),wN(34,`Accordion`),bd(),wN(35,` and `),$s(36,`code`),wN(37,`Alert`),bd(),wN(38,` components, and optional `),$s(39,`code`),wN(40,`title`),bd(),wN(41,`, `),$s(42,`code`),wN(43,`subtitle`),bd(),wN(44,`, `),$s(45,`code`),wN(46,`media`),bd(),wN(47,`, `),$s(48,`code`),wN(49,`caption`),bd(),wN(50,` and `),$s(51,`code`),wN(52,`actions`),bd(),wN(53,` props on `),$s(54,`code`),wN(55,`Card`),bd(),wN(56,`.`),bd(),$s(57,`div`,2),wN(58,`For detailed information about the protocol, component catalog, and rendering model, refer to the `),$s(59,`a`,3),wN(60,`official A2UI specification`),bd(),wN(61,`.`),bd()(),wN(62,`
`),bd(),Nv(63,`df-portal-common-title`,5)(64,`df-portal-common-code`,6)(65,`df-portal-common-title`,5),$s(66,`div`,2),wN(67,`Register the A2UI provider once at the application or feature level.`),bd(),$s(68,`div`,2),wN(69,`In your `),$s(70,`code`),wN(71,`app.config.ts`),bd(),wN(72,` or feature providers:`),bd(),$s(73,`div`,2)(74,`strong`),wN(75,`app.config.ts`),bd()(),Nv(76,`df-portal-common-code`,6)(77,`df-portal-common-title`,5),$s(78,`div`,2),wN(79,`Use the `),$s(80,`code`),wN(81,`SurfaceComponent`),bd(),wN(82,` in any template:`),bd(),Nv(83,`df-portal-common-code`,6)(84,`df-portal-common-title`,5),$s(85,`div`,2),wN(86,`A surface renders what the agent sends. Pass the A2UI messages to the `),$s(87,`code`),wN(88,`A2uiRendererService`),bd(),wN(89,`, starting with
`),$s(90,`code`),wN(91,`createSurface`),bd(),wN(92,` and the Design Factory `),$s(93,`code`),wN(94,`catalogId`),bd(),wN(95,`, then the components with `),$s(96,`code`),wN(97,`updateComponents`),bd(),wN(98,`:`),bd(),Nv(99,`df-portal-common-code`,6),$s(100,`div`,2),wN(101,`Delete the surface with a `),$s(102,`code`),wN(103,`deleteSurface`),bd(),wN(104,` message when the view is destroyed.`),bd(),Nv(105,`df-portal-common-title`,5),$s(106,`div`,2),wN(107,`You can pass an action handler or a custom catalog when needed:`),bd(),Nv(108,`df-portal-common-code`,6)(109,`df-portal-common-title`,5),$s(110,`div`,2),wN(111,`The token bridge maps A2UI CSS variables to Design Factory design tokens. It only
aliases `),$s(112,`code`),wN(113,`--a2ui-*`),bd(),wN(114,` variables to `),$s(115,`code`),wN(116,`--df-*`),bd(),wN(117,` tokens, so your app must already import the
Design Factory styles bundle. Import both in a global stylesheet:`),bd(),$s(118,`div`,2)(119,`strong`),wN(120,`styles.scss`),bd()(),Nv(121,`df-portal-common-code`,6),$s(122,`div`,2),wN(123,`Then wrap the surface with the `),$s(124,`code`),wN(125,`.df-a2ui-theme`),bd(),wN(126,` class:`),bd(),Nv(127,`df-portal-common-code`,6)),d&2&&(ib(63),Sv(`title`,i.f1),ib(),Sv(`code`,i.f2)(`language`,i.f3),ib(),Sv(`title`,i.f4),ib(11),Sv(`code`,i.f5)(`language`,i.f6),ib(),Sv(`title`,i.f7),ib(6),Sv(`code`,i.f8)(`language`,i.f9),ib(),Sv(`title`,i.f10),ib(15),Sv(`code`,i.f11)(`language`,i.f6),ib(6),Sv(`title`,i.f12),ib(3),Sv(`code`,i.f13)(`language`,i.f6),ib(),Sv(`title`,i.f14),ib(12),Sv(`code`,i.f15)(`language`,i.f16),ib(6),Sv(`code`,i.f17)(`language`,i.f9))},dependencies:[r,p,Lt],encapsulation:2})}};export{l as default};