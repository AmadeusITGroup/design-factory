import{t as p}from"./chunk-ChHR6cH4.js";import{t as r}from"./chunk-DBsWy7e3.js";import{Pa as Nv,Ui as $s,Us as sM,Wo as bd,ms as ib,pi as Lt,tc as wN,to as Sv}from"./main-UKKWR5MP.js";var l=class m{constructor(){this.f1=`Install the package`;this.f2=`npm install @design-factory/a2ui`;this.f3=`bash`;this.f4=`Provide the renderer`;this.f5=`import { ApplicationConfig } from '@angular/core';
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
</div>`}static{this.ɵfac=function(d){return new(d||m)}}static{this.ɵcmp=sM({type:m,selectors:[[`md-route-a2ui-overview`]],decls:125,vars:20,consts:[[1,`d-flex`,`flex-column-reverse`,`flex-lg-row`,`gap-5`,`mb-9`],[1,`introduction`,`mb-5`],[1,`mb-5`],[`href`,`https://a2ui.org`,`target`,`_blank`],[`routerLink`,`/a2ui/catalog-json`],[`routerLink`,`/a2ui/catalog`],[3,`title`],[3,`code`,`language`]],template:function(d,i){d&1&&($s(0,`div`,0),wN(1,`
`),$s(2,`div`,1),wN(3,`
`),$s(4,`h2`),wN(5,`A2UI`),bd(),$s(6,`div`,2)(7,`strong`),wN(8,`A2UI`),bd(),wN(9,` (Agent-to-User Interface) is a server-driven UI protocol that enables AI agents to generate dynamic user interfaces. The agent emits declarative JSON validated against a catalog of components and functions, and the client renders it using Design Factory components.`),bd(),$s(10,`div`,2),wN(11,`This gives agent-driven UI the same look, feel, accessibility, and dark mode support as any other Design Factory surface.`),bd(),$s(12,`div`,2)(13,`strong`),wN(14,`A2UI specification:`),bd(),wN(15,` 1.0`),bd(),$s(16,`div`,2)(17,`strong`),wN(18,`Design Factory catalog:`),bd(),wN(19,` 1.0`),bd(),$s(20,`div`,2),wN(21,`This implementation targets the `),$s(22,`a`,3),wN(23,`A2UI 1.0`),bd(),wN(24,` specification.`),bd(),$s(25,`div`,2),wN(26,`Design Factory also publishes the versioned catalog `),$s(27,`code`),wN(28,`https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json`),bd(),wN(29,` for DF proprietary extensions. Backend services can read the `),$s(30,`a`,4),wN(31,`catalog JSON`),bd(),wN(32,` to validate these extension schemas. The extensions are the Design Factory only components listed in the `),$s(33,`a`,5),wN(34,`catalog overview`),bd(),wN(35,`, and optional `),$s(36,`code`),wN(37,`title`),bd(),wN(38,`, `),$s(39,`code`),wN(40,`subtitle`),bd(),wN(41,`, `),$s(42,`code`),wN(43,`media`),bd(),wN(44,`, `),$s(45,`code`),wN(46,`caption`),bd(),wN(47,` and `),$s(48,`code`),wN(49,`actions`),bd(),wN(50,` props on `),$s(51,`code`),wN(52,`Card`),bd(),wN(53,`.`),bd(),$s(54,`div`,2),wN(55,`For detailed information about the protocol, component catalog, and rendering model, refer to the `),$s(56,`a`,3),wN(57,`official A2UI specification`),bd(),wN(58,`.`),bd()(),wN(59,`
`),bd(),Nv(60,`df-portal-common-title`,6)(61,`df-portal-common-code`,7)(62,`df-portal-common-title`,6),$s(63,`div`,2),wN(64,`Register the A2UI provider once at the application or feature level.`),bd(),$s(65,`div`,2),wN(66,`In your `),$s(67,`code`),wN(68,`app.config.ts`),bd(),wN(69,` or feature providers:`),bd(),$s(70,`div`,2)(71,`strong`),wN(72,`app.config.ts`),bd()(),Nv(73,`df-portal-common-code`,7)(74,`df-portal-common-title`,6),$s(75,`div`,2),wN(76,`Use the `),$s(77,`code`),wN(78,`SurfaceComponent`),bd(),wN(79,` in any template:`),bd(),Nv(80,`df-portal-common-code`,7)(81,`df-portal-common-title`,6),$s(82,`div`,2),wN(83,`A surface renders what the agent sends. Pass the A2UI messages to the `),$s(84,`code`),wN(85,`A2uiRendererService`),bd(),wN(86,`, starting with
`),$s(87,`code`),wN(88,`createSurface`),bd(),wN(89,` and the Design Factory `),$s(90,`code`),wN(91,`catalogId`),bd(),wN(92,`, then the components with `),$s(93,`code`),wN(94,`updateComponents`),bd(),wN(95,`:`),bd(),Nv(96,`df-portal-common-code`,7),$s(97,`div`,2),wN(98,`Delete the surface with a `),$s(99,`code`),wN(100,`deleteSurface`),bd(),wN(101,` message when the view is destroyed.`),bd(),Nv(102,`df-portal-common-title`,6),$s(103,`div`,2),wN(104,`You can pass an action handler or a custom catalog when needed:`),bd(),Nv(105,`df-portal-common-code`,7)(106,`df-portal-common-title`,6),$s(107,`div`,2),wN(108,`The token bridge maps A2UI CSS variables to Design Factory design tokens. It only
aliases `),$s(109,`code`),wN(110,`--a2ui-*`),bd(),wN(111,` variables to `),$s(112,`code`),wN(113,`--df-*`),bd(),wN(114,` tokens, so your app must already import the
Design Factory styles bundle. Import both in a global stylesheet:`),bd(),$s(115,`div`,2)(116,`strong`),wN(117,`styles.scss`),bd()(),Nv(118,`df-portal-common-code`,7),$s(119,`div`,2),wN(120,`Then wrap the surface with the `),$s(121,`code`),wN(122,`.df-a2ui-theme`),bd(),wN(123,` class:`),bd(),Nv(124,`df-portal-common-code`,7)),d&2&&(ib(60),Sv(`title`,i.f1),ib(),Sv(`code`,i.f2)(`language`,i.f3),ib(),Sv(`title`,i.f4),ib(11),Sv(`code`,i.f5)(`language`,i.f6),ib(),Sv(`title`,i.f7),ib(6),Sv(`code`,i.f8)(`language`,i.f9),ib(),Sv(`title`,i.f10),ib(15),Sv(`code`,i.f11)(`language`,i.f6),ib(6),Sv(`title`,i.f12),ib(3),Sv(`code`,i.f13)(`language`,i.f6),ib(),Sv(`title`,i.f14),ib(12),Sv(`code`,i.f15)(`language`,i.f16),ib(6),Sv(`code`,i.f17)(`language`,i.f9))},dependencies:[r,p,Lt],encapsulation:2})}};export{l as default};