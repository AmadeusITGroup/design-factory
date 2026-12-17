import{g as hS,p as cF}from"./chunk-C_TZ8ZEf.js";import{t as L}from"./chunk-BVfWo4YN.js";import{t as r}from"./chunk-DvQj-_Wq.js";import"./chunk-DABDvMUz.js";import{Ms as oS,Pa as Nv,Rs as pv,Ui as $s,Us as sM,Wo as bd,ks as nS,ms as ib,tc as wN,to as Sv,ua as I,ws as le}from"./main-U4EOALLE.js";import"./chunk-i_4BCuha.js";var C=()=>[cF];function w(a,r){a&1&&Nv(0,`a2ui-v09-surface`,2)}var c=class a{constructor(){let r=I(hS),n=[{version:`1.0`,createSurface:{surfaceId:`demo-divider`,catalogId:`https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json`}},{version:`1.0`,updateComponents:{surfaceId:`demo-divider`,components:[{id:`root`,component:`Column`,children:[`before`,`divider`,`after`]},{id:`before`,component:`Text`,text:`Outbound flight`,variant:`body`},{id:`divider`,component:`Divider`,axis:`horizontal`},{id:`after`,component:`Text`,text:`Return flight`,variant:`body`}]}}];r.processMessages(n),this.files=[{name:`surface.json`,code:JSON.stringify(n,null,2)}],I(le).onDestroy(()=>{r.processMessages([{version:`1.0`,deleteSurface:{surfaceId:`demo-divider`}}])})}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-a2ui-divider`]],decls:5,vars:1,consts:[[3,`files`],[1,`df-a2ui-theme`],[`surfaceId`,`demo-divider`]],template:function(n,d){n&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,1),pv(2,w,1,0),nS(3,2,C),oS(),bd()()),n&2&&Sv(`files`,d.files)},dependencies:[L],encapsulation:2})}};var x=class a{constructor(){this.f1=`Example`;this.f2=`Prop mapping`;this.f3=`Styling`}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-a2ui-divider`]],decls:162,vars:3,consts:[[1,`mb-5`],[3,`title`],[`tabindex`,`0`,1,`table-responsive`],[1,`table`,2,`min-width`,`800px`]],template:function(n,d){n&1&&($s(0,`div`,0),wN(1,`Renders as `),$s(2,`code`),wN(3,`df-separator`),bd(),wN(4,` from `),$s(5,`code`),wN(6,`@design-factory/angular/separator`),bd(),wN(7,`.`),bd(),Nv(8,`df-portal-common-title`,1)(9,`df-demo-a2ui-divider`)(10,`df-portal-common-title`,1),$s(11,`div`,2)(12,`table`,3),wN(13,`
`),$s(14,`thead`),wN(15,`
`),$s(16,`tr`),wN(17,`
`),$s(18,`th`),wN(19,`A2UI prop`),bd(),wN(20,`
`),$s(21,`th`),wN(22,`Type`),bd(),wN(23,`
`),$s(24,`th`),wN(25,`DF binding`),bd(),wN(26,`
`),$s(27,`th`),wN(28,`Notes`),bd(),wN(29,`
`),bd(),wN(30,`
`),bd(),wN(31,`
`),$s(32,`tbody`)(33,`tr`),wN(34,`
`),$s(35,`td`)(36,`code`),wN(37,`axis`),bd()(),wN(38,`
`),$s(39,`td`)(40,`code`),wN(41,`horizontal`),bd(),wN(42,` | `),$s(43,`code`),wN(44,`vertical`),bd()(),wN(45,`
`),$s(46,`td`)(47,`code`),wN(48,`[orientation]`),bd()(),wN(49,`
`),$s(50,`td`),wN(51,`Defaults to `),$s(52,`code`),wN(53,`horizontal`),bd(),wN(54,`.`),bd(),wN(55,`
`),bd(),wN(56,`
`),$s(57,`tr`),wN(58,`
`),$s(59,`td`)(60,`code`),wN(61,`@accessibility.label`),bd()(),wN(62,`
`),$s(63,`td`),wN(64,`dynamic string`),bd(),wN(65,`
`),$s(66,`td`)(67,`code`),wN(68,`aria-label`),bd(),wN(69,` on `),$s(70,`code`),wN(71,`df-separator`),bd()(),wN(72,`
`),$s(73,`td`),wN(74,`On `),$s(75,`code`),wN(76,`df-separator`),bd(),wN(77,` (`),$s(78,`code`),wN(79,`role="separator"`),bd(),wN(80,`).`),bd(),wN(81,`
`),bd(),wN(82,`
`),$s(83,`tr`),wN(84,`
`),$s(85,`td`)(86,`code`),wN(87,`@accessibility.description`),bd()(),wN(88,`
`),$s(89,`td`),wN(90,`dynamic string`),bd(),wN(91,`
`),$s(92,`td`)(93,`code`),wN(94,`aria-description`),bd(),wN(95,` on `),$s(96,`code`),wN(97,`df-separator`),bd()(),wN(98,`
`),$s(99,`td`),wN(100,`On `),$s(101,`code`),wN(102,`df-separator`),bd(),wN(103,` (`),$s(104,`code`),wN(105,`role="separator"`),bd(),wN(106,`).`),bd(),wN(107,`
`),bd(),wN(108,`
`),$s(109,`tr`),wN(110,`
`),$s(111,`td`)(112,`code`),wN(113,`weight`),bd()(),wN(114,`
`),$s(115,`td`),wN(116,`number`),bd(),wN(117,`
`),$s(118,`td`)(119,`code`),wN(120,`[style.flex]`),bd(),wN(121,` on `),$s(122,`code`),wN(123,`df-separator`),bd()(),wN(124,`
`),$s(125,`td`),wN(126,`Layout flex weight.`),bd(),wN(127,`
`),bd(),wN(128,`
`),bd()()(),wN(129,`
`),Nv(130,`df-portal-common-title`,1),$s(131,`div`,0)(132,`code`),wN(133,`--a2ui-divider-spacing`),bd(),wN(134,` is mapped: `),$s(135,`code`),wN(136,`DfDividerComponent`),bd(),wN(137,` applies it on the
`),$s(138,`code`),wN(139,`df-separator`),bd(),wN(140,` element as a `),$s(141,`strong`),wN(142,`cross-axis`),bd(),wN(143,` margin (`),$s(144,`code`),wN(145,`margin-block`),bd(),wN(146,` when horizontal, `),$s(147,`code`),wN(148,`margin-inline`),bd(),wN(149,` when
vertical, with a `),$s(150,`code`),wN(151,`--df-spacing-3`),bd(),wN(152,` fallback) so the separator keeps its full length, so a theme can tune divider spacing through the
token bridge. This follows the Design Factory recommendation to apply spacing on the separator element
itself (e.g. `),$s(153,`code`),wN(154,`<df-separator class="my-4" />`),bd(),wN(155,`). The upstream `),$s(156,`code`),wN(157,`--a2ui-divider-border`),bd(),wN(158,` variable is
intentionally not mapped \u2014 `),$s(159,`code`),wN(160,`df-separator`),bd(),wN(161,` applies its own Design Factory border styles directly.`),bd()),n&2&&(ib(8),Sv(`title`,d.f1),ib(2),Sv(`title`,d.f2),ib(120),Sv(`title`,d.f3))},dependencies:[r,c],encapsulation:2})}};export{x as default};