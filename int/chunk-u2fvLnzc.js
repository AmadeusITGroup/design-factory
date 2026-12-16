import{g as hS,p as cF}from"./chunk-wO9ByWA2.js";import{t as L}from"./chunk-99ncSIwC.js";import{t as r}from"./chunk-BpFUpAtQ.js";import"./chunk-CtX0248F.js";import{Cs as lS,Ms as oS,Pa as Nv,Qi as EE,Rs as pv,Ui as $s,Us as sM,Wo as bd,Zo as dS,gs as it,ks as nS,ms as ib,n as Te,pi as Lt,r as _$1,t as $,tc as wN,to as Sv,ua as I,ws as le}from"./main-D3HUKU6M.js";import"./chunk-DBeo2uN2.js";var _=()=>[cF];function N(l,a){l&1&&Nv(0,`a2ui-v09-surface`,3)}function F(l,a){l&1&&($s(0,`df-alert`,2)(1,`df-alert-title`),wN(2,`Action received by the application`),bd(),$s(3,`df-alert-details`)(4,`pre`,4),wN(5),bd()()()),l&2&&(Sv(`dismissible`,!1),ib(5),EE(a))}var x=class l{constructor(){this.lastAction=it(null);let a=I(hS),n=[{version:`1.0`,createSurface:{surfaceId:`demo-toggle`,catalogId:`https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json`}},{version:`1.0`,updateDataModel:{surfaceId:`demo-toggle`,path:`/notifications`,value:!0}},{version:`1.0`,updateComponents:{surfaceId:`demo-toggle`,components:[{id:`root`,component:`Column`,children:[`toggle`]},{id:`toggle`,component:`Toggle`,value:{"@path":`/notifications`},label:`Notifications`,onLabel:`On`,offLabel:`Off`,action:{event:{name:`notificationsToggled`}}}]}}];a.processMessages(n),this.files=[{name:`surface.json`,code:JSON.stringify(n,null,2)}];let o=a.surfaceGroup.onAction.subscribe(s=>{s.surfaceId===`demo-toggle`&&this.lastAction.set(JSON.stringify(s,null,2))});I(le).onDestroy(()=>{o.unsubscribe(),a.processMessages([{version:`1.0`,deleteSurface:{surfaceId:`demo-toggle`}}])})}static{this.ɵfac=function(n){return new(n||l)}}static{this.ɵcmp=sM({type:l,selectors:[[`df-demo-a2ui-toggle`]],decls:6,vars:2,consts:[[3,`files`],[1,`df-a2ui-theme`],[`type`,`info`,`role`,`status`,1,`d-block`,`mt-5`,3,`dismissible`],[`surfaceId`,`demo-toggle`],[1,`mb-0`,`small`]],template:function(n,o){if(n&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,1),pv(2,N,1,0),nS(3,2,_),oS(),lS(5,F,6,2,`df-alert`,2),bd()()),n&2){let s;Sv(`files`,o.files),ib(5),dS((s=o.lastAction())?5:-1,s)}},dependencies:[L,Te,$,_$1],encapsulation:2})}};var p=class l{constructor(){this.f1=`Example`;this.f2=`Anatomy`;this.f3=`Prop mapping`;this.f4=`Styling`;this.f5=`Limitations`}static{this.ɵfac=function(n){return new(n||l)}}static{this.ɵcmp=sM({type:l,selectors:[[`md-route-a2ui-toggle`]],decls:305,vars:5,consts:[[1,`mb-5`],[3,`title`],[`routerLink`,`/components/toggle`],[`tabindex`,`0`,1,`table-responsive`],[1,`table`,2,`min-width`,`800px`]],template:function(n,o){n&1&&($s(0,`div`,0)(1,`code`),wN(2,`Toggle`),bd(),wN(3,` extends the A2UI basic catalog with a Design Factory only on/off switch. This component is not portable to generic A2UI renderers. The `),$s(4,`code`),wN(5,`value`),bd(),wN(6,` prop is bound to a data path, so the switch is two-way: user changes are written back to the data model, and any `),$s(7,`code`),wN(8,`action`),bd(),wN(9,` is dispatched with the new `),$s(10,`code`),wN(11,`checked`),bd(),wN(12,` state in its event context.`),bd(),Nv(13,`df-portal-common-title`,1)(14,`df-demo-a2ui-toggle`)(15,`df-portal-common-title`,1),$s(16,`div`,0),wN(17,`The renderer follows the `),$s(18,`a`,2),wN(19,`Toggle guidelines`),bd(),wN(20,`: a required description `),$s(21,`code`),wN(22,`label`),bd(),wN(23,` above the switch, the switch, and a state label after it that shows `),$s(24,`code`),wN(25,`onLabel`),bd(),wN(26,` or `),$s(27,`code`),wN(28,`offLabel`),bd(),wN(29,` (default "On" and "Off") and changes with the value. Clicking the switch or its state text toggles it; the rest of the row does not.`),bd(),Nv(30,`df-portal-common-title`,1),$s(31,`div`,3)(32,`table`,4),wN(33,`
`),$s(34,`thead`),wN(35,`
`),$s(36,`tr`),wN(37,`
`),$s(38,`th`),wN(39,`A2UI prop`),bd(),wN(40,`
`),$s(41,`th`),wN(42,`Type`),bd(),wN(43,`
`),$s(44,`th`),wN(45,`DF binding`),bd(),wN(46,`
`),$s(47,`th`),wN(48,`Notes`),bd(),wN(49,`
`),bd(),wN(50,`
`),bd(),wN(51,`
`),$s(52,`tbody`)(53,`tr`),wN(54,`
`),$s(55,`td`)(56,`code`),wN(57,`value`),bd()(),wN(58,`
`),$s(59,`td`),wN(60,`dynamic boolean`),bd(),wN(61,`
`),$s(62,`td`)(63,`code`),wN(64,`[(checked)]`),bd()(),wN(65,`
`),$s(66,`td`),wN(67,`The on/off state. Two-way: user changes are written back via `),$s(68,`code`),wN(69,`onUpdate`),bd(),wN(70,`. Defaults `),$s(71,`code`),wN(72,`false`),bd(),wN(73,`.`),bd(),wN(74,`
`),bd(),wN(75,`
`),$s(76,`tr`),wN(77,`
`),$s(78,`td`)(79,`code`),wN(80,`label`),bd()(),wN(81,`
`),$s(82,`td`),wN(83,`dynamic string`),bd(),wN(84,`
`),$s(85,`td`)(86,`code`),wN(87,`<df-label [for]>`),bd(),wN(88,` above the switch`),bd(),wN(89,`
`),$s(90,`td`),wN(91,`Required description label naming the setting, such as "Notifications". It names the switch unless `),$s(92,`code`),wN(93,`@accessibility.label`),bd(),wN(94,` is set.`),bd(),wN(95,`
`),bd(),wN(96,`
`),$s(97,`tr`),wN(98,`
`),$s(99,`td`)(100,`code`),wN(101,`onLabel`),bd()(),wN(102,`
`),$s(103,`td`),wN(104,`dynamic string`),bd(),wN(105,`
`),$s(106,`td`)(107,`code`),wN(108,`<df-toggle>`),bd(),wN(109,` projected content`),bd(),wN(110,`
`),$s(111,`td`),wN(112,`Optional state label shown after the switch while it is on. Defaults to a localized "On".`),bd(),wN(113,`
`),bd(),wN(114,`
`),$s(115,`tr`),wN(116,`
`),$s(117,`td`)(118,`code`),wN(119,`offLabel`),bd()(),wN(120,`
`),$s(121,`td`),wN(122,`dynamic string`),bd(),wN(123,`
`),$s(124,`td`)(125,`code`),wN(126,`<df-toggle>`),bd(),wN(127,` projected content`),bd(),wN(128,`
`),$s(129,`td`),wN(130,`Optional state label shown after the switch while it is off. Defaults to a localized "Off".`),bd(),wN(131,`
`),bd(),wN(132,`
`),$s(133,`tr`),wN(134,`
`),$s(135,`td`)(136,`code`),wN(137,`disabled`),bd()(),wN(138,`
`),$s(139,`td`),wN(140,`dynamic boolean`),bd(),wN(141,`
`),$s(142,`td`)(143,`code`),wN(144,`[disabled]`),bd()(),wN(145,`
`),$s(146,`td`),wN(147,`Defaults to `),$s(148,`code`),wN(149,`false`),bd(),wN(150,`.`),bd(),wN(151,`
`),bd(),wN(152,`
`),$s(153,`tr`),wN(154,`
`),$s(155,`td`)(156,`code`),wN(157,`action`),bd()(),wN(158,`
`),$s(159,`td`)(160,`code`),wN(161,`{ event }`),bd(),wN(162,` | `),$s(163,`code`),wN(164,`{ functionCall }`),bd()(),wN(165,`
`),$s(166,`td`)(167,`code`),wN(168,`(checkedChange)`),bd(),wN(169,` handler`),bd(),wN(170,`
`),$s(171,`td`),wN(172,`Optional. Dispatched on change via DataContext; event context carries `),$s(173,`code`),wN(174,`checked`),bd(),wN(175,`.`),bd(),wN(176,`
`),bd(),wN(177,`
`),$s(178,`tr`),wN(179,`
`),$s(180,`td`)(181,`code`),wN(182,`@accessibility.label`),bd()(),wN(183,`
`),$s(184,`td`),wN(185,`string or dynamic value`),bd(),wN(186,`
`),$s(187,`td`)(188,`code`),wN(189,`[aria-label]`),bd(),wN(190,` on `),$s(191,`code`),wN(192,`df-toggle`),bd()(),wN(193,`
`),$s(194,`td`)(195,`code`),wN(196,`df-toggle`),bd(),wN(197,` forwards it to its switch input. Without it, the required `),$s(198,`code`),wN(199,`label`),bd(),wN(200,` names the switch through the associated `),$s(201,`code`),wN(202,`df-label`),bd(),wN(203,`.`),bd(),wN(204,`
`),bd(),wN(205,`
`),$s(206,`tr`),wN(207,`
`),$s(208,`td`)(209,`code`),wN(210,`@accessibility.description`),bd()(),wN(211,`
`),$s(212,`td`),wN(213,`string or dynamic value`),bd(),wN(214,`
`),$s(215,`td`)(216,`code`),wN(217,`aria-describedby`),bd(),wN(218,` on the switch`),bd(),wN(219,`
`),$s(220,`td`),wN(221,`Rendered as hidden text linked through `),$s(222,`code`),wN(223,`df-toggle`),bd(),wN(224,`'s `),$s(225,`code`),wN(226,`[aria-describedby]`),bd(),wN(227,`, so it reaches the `),$s(228,`code`),wN(229,`input[role=switch]`),bd(),wN(230,`.`),bd(),wN(231,`
`),bd(),wN(232,`
`),$s(233,`tr`),wN(234,`
`),$s(235,`td`)(236,`code`),wN(237,`weight`),bd()(),wN(238,`
`),$s(239,`td`),wN(240,`number`),bd(),wN(241,`
`),$s(242,`td`)(243,`code`),wN(244,`[style.flex]`),bd(),wN(245,` on a wrapper `),$s(246,`code`),wN(247,`div`),bd()(),wN(248,`
`),$s(249,`td`),wN(250,`Layout flex weight. It sits on the wrapper, never on `),$s(251,`code`),wN(252,`df-toggle`),bd(),wN(253,`, which forwards clicks on its whole host to the switch.`),bd(),wN(254,`
`),bd(),wN(255,`
`),bd()()(),wN(256,`
`),Nv(257,`df-portal-common-title`,1),$s(258,`div`,0)(259,`code`),wN(260,`Toggle`),bd(),wN(261,` is a Design Factory extension, not an upstream A2UI component, so no `),$s(262,`code`),wN(263,`--a2ui-toggle-*`),bd(),wN(264,` variable exists and the token bridge maps none. The look comes from `),$s(265,`code`),wN(266,`df-toggle`),bd(),wN(267,` and its Design Factory tokens, so style it as described on the Toggle component page. `),$s(268,`code`),wN(269,`weight`),bd(),wN(270,` is applied as an inline `),$s(271,`code`),wN(272,`flex`),bd(),wN(273,` on a wrapper around the label and `),$s(274,`code`),wN(275,`df-toggle`),bd(),wN(276,`, so only the switch and its state text are clickable.`),bd(),Nv(277,`df-portal-common-title`,1),$s(278,`div`,3)(279,`table`,4),wN(280,`
`),$s(281,`thead`),wN(282,`
`),$s(283,`tr`),wN(284,`
`),$s(285,`th`),wN(286,`Limitation`),bd(),wN(287,`
`),$s(288,`th`),wN(289,`Reason`),bd(),wN(290,`
`),bd(),wN(291,`
`),bd(),wN(292,`
`),$s(293,`tbody`)(294,`tr`),wN(295,`
`),$s(296,`td`),wN(297,`Generic A2UI renderers cannot render `),$s(298,`code`),wN(299,`Toggle`),bd()(),wN(300,`
`),$s(301,`td`),wN(302,`This is a Design Factory catalog extension`),bd(),wN(303,`
`),bd(),wN(304,`
`),bd()()()),n&2&&(ib(13),Sv(`title`,o.f1),ib(2),Sv(`title`,o.f2),ib(15),Sv(`title`,o.f3),ib(227),Sv(`title`,o.f4),ib(20),Sv(`title`,o.f5))},dependencies:[r,x,Lt],encapsulation:2})}};export{p as default};