import{g as hS}from"./chunk-BcP4bk3_.js";import{t as L}from"./chunk-D0B-WZGl.js";import{t as r}from"./chunk-BOx_ioIp.js";import"./chunk-BlxqUgW7.js";import{$a as Sv,$s as wN,As as oS,Ds as nS,Ho as bd,Is as pv,Ma as Nv,Ss as le,Vi as $s,Vs as sM,Xi as EE,Yo as dS,ca as I,di as Lt,fs as ib,ms as it,n as Te,r as _,t as $,xs as lS}from"./main-MGELUJF5.js";import"./chunk-CFxr_YuU.js";var k=()=>[import(`./chunk-Dmj9e_5V.js`).then(n=>n.SurfaceComponent)];function N(n,a){n&1&&Nv(0,`a2ui-v09-surface`,4)}function R(n,a){n&1&&($s(0,`df-alert`,3)(1,`df-alert-title`),wN(2,`Action received by the application`),bd(),$s(3,`df-alert-details`)(4,`pre`,5),wN(5),bd()()()),n&2&&(Sv(`dismissible`,!1),ib(5),EE(a))}var x=class n{constructor(){this.lastAction=it(null);let a=I(hS),d=[{version:`1.0`,createSurface:{surfaceId:`demo-card`,catalogId:`https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json`}},{version:`1.0`,updateComponents:{surfaceId:`demo-card`,components:[{component:`Card`,id:`root`,media:`card_media`,title:`Santorini`,subtitle:`Cyclades, Greece`,child:`card_body`,caption:`card_caption`,actions:`card_actions`},{component:`Image`,id:`card_media`,url:`assets/img/components/card.webp`,description:`Whitewashed villages above the Santorini caldera`,fit:`cover`},{component:`Text`,id:`card_body`,text:`This card is rendered through the A2UI Card override using Design Factory styling. Media, header, body, caption and actions each map to a df-card section.`,variant:`body`},{component:`Text`,id:`card_caption`,text:`Best visited from April to October.`,variant:`caption`},{component:`Button`,id:`card_actions`,child:`card_actions_label`,variant:`default`,action:{event:{name:`book-trip`}}},{component:`Text`,id:`card_actions_label`,text:`Book a trip`}]}}];a.processMessages(d),this.files=[{name:`surface.json`,code:JSON.stringify(d,null,2)}];let r=a.surfaceGroup.onAction.subscribe(m=>{m.surfaceId===`demo-card`&&this.lastAction.set(JSON.stringify(m,null,2))});I(le).onDestroy(()=>{r.unsubscribe(),a.processMessages([{version:`1.0`,deleteSurface:{surfaceId:`demo-card`}}])})}static{this.ɵfac=function(d){return new(d||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`df-demo-a2ui-card`]],decls:7,vars:2,consts:[[3,`files`],[1,`df-a2ui-theme`],[1,`mx-auto`,2,`max-width`,`24rem`],[`type`,`info`,`role`,`status`,1,`d-block`,`mt-5`,3,`dismissible`],[`surfaceId`,`demo-card`],[1,`mb-0`,`small`]],template:function(d,r){if(d&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,1)(2,`div`,2),pv(3,N,1,0),nS(4,3,k),oS(),bd(),lS(6,R,6,2,`df-alert`,3),bd()()),d&2){let m;Sv(`files`,r.files),ib(6),dS((m=r.lastAction())?6:-1,m)}},dependencies:[L,Te,$,_],encapsulation:2})}};var f=class n{constructor(){this.f1=`Example`;this.f2=`Prop mapping`;this.f3=`Styling`}static{this.ɵfac=function(d){return new(d||n)}}static{this.ɵcmp=sM({type:n,selectors:[[`md-route-a2ui-card`]],decls:275,vars:3,consts:[[1,`mb-5`],[`routerLink`,`/components/card`],[3,`title`],[`tabindex`,`0`,1,`table-responsive`],[1,`table`,2,`min-width`,`800px`]],template:function(d,r){d&1&&($s(0,`div`,0),wN(1,`Renders the Design Factory `),$s(2,`a`,1)(3,`code`),wN(4,`df-card`),bd()(),wN(5,` component. The A2UI Card props map onto the DF card anatomy: `),$s(6,`code`),wN(7,`media`),bd(),wN(8,` fills `),$s(9,`code`),wN(10,`dfCardMedia`),bd(),wN(11,`, `),$s(12,`code`),wN(13,`title`),bd(),wN(14,` / `),$s(15,`code`),wN(16,`subtitle`),bd(),wN(17,` fill the `),$s(18,`code`),wN(19,`df-card-header`),bd(),wN(20,`, `),$s(21,`code`),wN(22,`child`),bd(),wN(23,` fills `),$s(24,`code`),wN(25,`df-card-body`),bd(),wN(26,`, `),$s(27,`code`),wN(28,`caption`),bd(),wN(29,` fills `),$s(30,`code`),wN(31,`df-card-caption`),bd(),wN(32,`, and `),$s(33,`code`),wN(34,`actions`),bd(),wN(35,` fills `),$s(36,`code`),wN(37,`df-card-actions`),bd(),wN(38,`. Each section renders only when its prop is set. `),$s(39,`code`),wN(40,`title`),bd(),wN(41,` and `),$s(42,`code`),wN(43,`subtitle`),bd(),wN(44,` take plain text; `),$s(45,`code`),wN(46,`media`),bd(),wN(47,`, `),$s(48,`code`),wN(49,`caption`),bd(),wN(50,` and `),$s(51,`code`),wN(52,`actions`),bd(),wN(53,` take A2UI child component ids. All of these are optional Design Factory additions to the upstream Card schema (which exposes only `),$s(54,`code`),wN(55,`child`),bd(),wN(56,`), so a Card authored with just `),$s(57,`code`),wN(58,`child`),bd(),wN(59,` renders unchanged.`),bd(),Nv(60,`df-portal-common-title`,2)(61,`df-demo-a2ui-card`)(62,`df-portal-common-title`,2),$s(63,`div`,3)(64,`table`,4),wN(65,`
`),$s(66,`thead`),wN(67,`
`),$s(68,`tr`),wN(69,`
`),$s(70,`th`),wN(71,`A2UI prop`),bd(),wN(72,`
`),$s(73,`th`),wN(74,`Type`),bd(),wN(75,`
`),$s(76,`th`),wN(77,`DF binding`),bd(),wN(78,`
`),$s(79,`th`),wN(80,`Notes`),bd(),wN(81,`
`),bd(),wN(82,`
`),bd(),wN(83,`
`),$s(84,`tbody`)(85,`tr`),wN(86,`
`),$s(87,`td`)(88,`code`),wN(89,`media`),bd()(),wN(90,`
`),$s(91,`td`),wN(92,`string (component id)`),bd(),wN(93,`
`),$s(94,`td`)(95,`code`),wN(96,`dfCardMedia`),bd()(),wN(97,`
`),$s(98,`td`),wN(99,`DF extension; rendered above the header, edge to edge.`),bd(),wN(100,`
`),bd(),wN(101,`
`),$s(102,`tr`),wN(103,`
`),$s(104,`td`)(105,`code`),wN(106,`title`),bd()(),wN(107,`
`),$s(108,`td`),wN(109,`dynamic string`),bd(),wN(110,`
`),$s(111,`td`)(112,`code`),wN(113,`df-card-header`),bd()(),wN(114,`
`),$s(115,`td`),wN(116,`DF extension; header is omitted when unset.`),bd(),wN(117,`
`),bd(),wN(118,`
`),$s(119,`tr`),wN(120,`
`),$s(121,`td`)(122,`code`),wN(123,`subtitle`),bd()(),wN(124,`
`),$s(125,`td`),wN(126,`dynamic string`),bd(),wN(127,`
`),$s(128,`td`)(129,`code`),wN(130,`df-card-subtitle`),bd()(),wN(131,`
`),$s(132,`td`),wN(133,`DF extension; rendered inside the header after `),$s(134,`code`),wN(135,`title`),bd(),wN(136,`.`),bd(),wN(137,`
`),bd(),wN(138,`
`),$s(139,`tr`),wN(140,`
`),$s(141,`td`)(142,`code`),wN(143,`child`),bd()(),wN(144,`
`),$s(145,`td`),wN(146,`string (component id)`),bd(),wN(147,`
`),$s(148,`td`)(149,`code`),wN(150,`df-card-body`),bd()(),wN(151,`
`),$s(152,`td`),wN(153,`Rendered as the main body content.`),bd(),wN(154,`
`),bd(),wN(155,`
`),$s(156,`tr`),wN(157,`
`),$s(158,`td`)(159,`code`),wN(160,`caption`),bd()(),wN(161,`
`),$s(162,`td`),wN(163,`string (component id)`),bd(),wN(164,`
`),$s(165,`td`)(166,`code`),wN(167,`df-card-caption`),bd()(),wN(168,`
`),$s(169,`td`),wN(170,`DF extension; rendered inside the body after `),$s(171,`code`),wN(172,`child`),bd(),wN(173,`.`),bd(),wN(174,`
`),bd(),wN(175,`
`),$s(176,`tr`),wN(177,`
`),$s(178,`td`)(179,`code`),wN(180,`actions`),bd()(),wN(181,`
`),$s(182,`td`),wN(183,`string (component id)`),bd(),wN(184,`
`),$s(185,`td`)(186,`code`),wN(187,`df-card-actions`),bd()(),wN(188,`
`),$s(189,`td`),wN(190,`DF extension; rendered below the body.`),bd(),wN(191,`
`),bd(),wN(192,`
`),$s(193,`tr`),wN(194,`
`),$s(195,`td`)(196,`code`),wN(197,`@accessibility.label`),bd()(),wN(198,`
`),$s(199,`td`),wN(200,`dynamic string`),bd(),wN(201,`
`),$s(202,`td`)(203,`code`),wN(204,`aria-label`),bd(),wN(205,` on `),$s(206,`code`),wN(207,`df-card`),bd()(),wN(208,`
`),$s(209,`td`),wN(210,`On `),$s(211,`code`),wN(212,`df-card`),bd(),wN(213,`; adds `),$s(214,`code`),wN(215,`role="group"`),bd(),wN(216,` when set.`),bd(),wN(217,`
`),bd(),wN(218,`
`),$s(219,`tr`),wN(220,`
`),$s(221,`td`)(222,`code`),wN(223,`@accessibility.description`),bd()(),wN(224,`
`),$s(225,`td`),wN(226,`dynamic string`),bd(),wN(227,`
`),$s(228,`td`)(229,`code`),wN(230,`aria-description`),bd(),wN(231,` on `),$s(232,`code`),wN(233,`df-card`),bd()(),wN(234,`
`),$s(235,`td`),wN(236,`On `),$s(237,`code`),wN(238,`df-card`),bd(),wN(239,`; adds `),$s(240,`code`),wN(241,`role="group"`),bd(),wN(242,` when set.`),bd(),wN(243,`
`),bd(),wN(244,`
`),$s(245,`tr`),wN(246,`
`),$s(247,`td`)(248,`code`),wN(249,`weight`),bd()(),wN(250,`
`),$s(251,`td`),wN(252,`number`),bd(),wN(253,`
`),$s(254,`td`)(255,`code`),wN(256,`[style.flex]`),bd(),wN(257,` on `),$s(258,`code`),wN(259,`df-card`),bd()(),wN(260,`
`),$s(261,`td`),wN(262,`Layout flex weight.`),bd(),wN(263,`
`),bd(),wN(264,`
`),bd()()(),wN(265,`
`),Nv(266,`df-portal-common-title`,2),$s(267,`div`,0),wN(268,`The `),$s(269,`code`),wN(270,`df-card`),bd(),wN(271,` component carries the card's visual styling and Design Factory tokens (padding, border, radius, surface color) through its own styles, so the override ships no component-scoped styles and maps none of the upstream `),$s(272,`code`),wN(273,`--a2ui-card-*`),bd(),wN(274,` variables.`),bd()),d&2&&(ib(60),Sv(`title`,r.f1),ib(2),Sv(`title`,r.f2),ib(204),Sv(`title`,r.f3))},dependencies:[r,Lt,x],encapsulation:2})}};export{f as default};