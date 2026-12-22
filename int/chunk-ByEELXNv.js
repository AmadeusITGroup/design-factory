import{g as hS,p as cF}from"./chunk-B30enjsJ.js";import{t as L}from"./chunk-C4-Qq48X.js";import{t as r}from"./chunk-Dx5PD2W5.js";import"./chunk-B2nW6WAT.js";import"./chunk-D90IFDkX.js";import{Ms as oS,Pa as Nv,Rs as pv,Ui as $s,Us as sM,Wo as bd,ks as nS,ms as ib,tc as wN,to as Sv,ua as I,ws as le}from"./main-B5FTZ3LU.js";var v=()=>[cF];function w(l,a){l&1&&Nv(0,`a2ui-v09-surface`,2)}var s=class l{constructor(){let a=I(hS),i=[{version:`1.0`,createSurface:{surfaceId:`demo-alert`,catalogId:`https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json`}},{version:`1.0`,updateComponents:{surfaceId:`demo-alert`,components:[{component:`Column`,id:`root`,children:[`alert`]},{component:`Alert`,id:`alert`,title:`Flight status changed`,details:`Gate A12 is now boarding. Please proceed to the gate.`,type:`info`,appearance:`default`,size:`md`,"@accessibility":{label:`Flight status changed alert`}}]}}];a.processMessages(i),this.files=[{name:`surface.json`,code:JSON.stringify(i,null,2)}],I(le).onDestroy(()=>{a.processMessages([{version:`1.0`,deleteSurface:{surfaceId:`demo-alert`}}])})}static{this.ɵfac=function(i){return new(i||l)}}static{this.ɵcmp=sM({type:l,selectors:[[`df-demo-a2ui-alert`]],decls:5,vars:1,consts:[[3,`files`],[1,`df-a2ui-theme`],[`surfaceId`,`demo-alert`]],template:function(i,m){i&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,1),pv(2,w,1,0),nS(3,2,v),oS(),bd()()),i&2&&Sv(`files`,m.files)},dependencies:[L],encapsulation:2})}};var p=class l{constructor(){this.f1=`Example`;this.f2=`Prop mapping`;this.f3=`Limitations`}static{this.ɵfac=function(i){return new(i||l)}}static{this.ɵcmp=sM({type:l,selectors:[[`md-route-a2ui-alert`]],decls:313,vars:3,consts:[[1,`mb-5`],[3,`title`],[`tabindex`,`0`,1,`table-responsive`],[1,`table`,2,`min-width`,`800px`]],template:function(i,m){i&1&&($s(0,`div`,0)(1,`code`),wN(2,`Alert`),bd(),wN(3,` extends the A2UI basic catalog with a Design Factory only feedback message component. This component is not portable to generic A2UI renderers.`),bd(),Nv(4,`df-portal-common-title`,1)(5,`df-demo-a2ui-alert`)(6,`df-portal-common-title`,1),$s(7,`div`,2)(8,`table`,3),wN(9,`
`),$s(10,`thead`),wN(11,`
`),$s(12,`tr`),wN(13,`
`),$s(14,`th`),wN(15,`A2UI prop`),bd(),wN(16,`
`),$s(17,`th`),wN(18,`Type`),bd(),wN(19,`
`),$s(20,`th`),wN(21,`DF binding`),bd(),wN(22,`
`),$s(23,`th`),wN(24,`Notes`),bd(),wN(25,`
`),bd(),wN(26,`
`),bd(),wN(27,`
`),$s(28,`tbody`)(29,`tr`),wN(30,`
`),$s(31,`td`)(32,`code`),wN(33,`title`),bd()(),wN(34,`
`),$s(35,`td`),wN(36,`dynamic string`),bd(),wN(37,`
`),$s(38,`td`)(39,`code`),wN(40,`<df-alert-title>`),bd(),wN(41,` content`),bd(),wN(42,`
`),$s(43,`td`),wN(44,`Required.`),bd(),wN(45,`
`),bd(),wN(46,`
`),$s(47,`tr`),wN(48,`
`),$s(49,`td`)(50,`code`),wN(51,`details`),bd()(),wN(52,`
`),$s(53,`td`),wN(54,`dynamic string`),bd(),wN(55,`
`),$s(56,`td`)(57,`code`),wN(58,`<df-alert-details>`),bd(),wN(59,` content`),bd(),wN(60,`
`),$s(61,`td`),wN(62,`Optional.`),bd(),wN(63,`
`),bd(),wN(64,`
`),$s(65,`tr`),wN(66,`
`),$s(67,`td`)(68,`code`),wN(69,`type`),bd()(),wN(70,`
`),$s(71,`td`)(72,`code`),wN(73,`success`),bd(),wN(74,` | `),$s(75,`code`),wN(76,`info`),bd(),wN(77,` | `),$s(78,`code`),wN(79,`warning`),bd(),wN(80,` | `),$s(81,`code`),wN(82,`danger`),bd(),wN(83,` | `),$s(84,`code`),wN(85,`tip`),bd()(),wN(86,`
`),$s(87,`td`)(88,`code`),wN(89,`[type]`),bd()(),wN(90,`
`),$s(91,`td`),wN(92,`Defaults to `),$s(93,`code`),wN(94,`warning`),bd(),wN(95,`.`),bd(),wN(96,`
`),bd(),wN(97,`
`),$s(98,`tr`),wN(99,`
`),$s(100,`td`)(101,`code`),wN(102,`appearance`),bd()(),wN(103,`
`),$s(104,`td`)(105,`code`),wN(106,`default`),bd(),wN(107,` | `),$s(108,`code`),wN(109,`banner`),bd()(),wN(110,`
`),$s(111,`td`)(112,`code`),wN(113,`[appearance]`),bd()(),wN(114,`
`),$s(115,`td`),wN(116,`Optional.`),bd(),wN(117,`
`),bd(),wN(118,`
`),$s(119,`tr`),wN(120,`
`),$s(121,`td`)(122,`code`),wN(123,`size`),bd()(),wN(124,`
`),$s(125,`td`)(126,`code`),wN(127,`sm`),bd(),wN(128,` | `),$s(129,`code`),wN(130,`md`),bd(),wN(131,` | `),$s(132,`code`),wN(133,`lg`),bd()(),wN(134,`
`),$s(135,`td`)(136,`code`),wN(137,`[size]`),bd()(),wN(138,`
`),$s(139,`td`),wN(140,`Optional.`),bd(),wN(141,`
`),bd(),wN(142,`
`),$s(143,`tr`),wN(144,`
`),$s(145,`td`)(146,`code`),wN(147,`expandable`),bd()(),wN(148,`
`),$s(149,`td`),wN(150,`dynamic boolean`),bd(),wN(151,`
`),$s(152,`td`)(153,`code`),wN(154,`[expandable]`),bd()(),wN(155,`
`),$s(156,`td`),wN(157,`Defaults to `),$s(158,`code`),wN(159,`false`),bd(),wN(160,`.`),bd(),wN(161,`
`),bd(),wN(162,`
`),$s(163,`tr`),wN(164,`
`),$s(165,`td`)(166,`code`),wN(167,`expanded`),bd()(),wN(168,`
`),$s(169,`td`),wN(170,`dynamic boolean`),bd(),wN(171,`
`),$s(172,`td`)(173,`code`),wN(174,`[expanded]`),bd()(),wN(175,`
`),$s(176,`td`),wN(177,`Defaults to `),$s(178,`code`),wN(179,`false`),bd(),wN(180,`.`),bd(),wN(181,`
`),bd(),wN(182,`
`),$s(183,`tr`),wN(184,`
`),$s(185,`td`)(186,`code`),wN(187,`@accessibility.label`),bd()(),wN(188,`
`),$s(189,`td`),wN(190,`dynamic string`),bd(),wN(191,`
`),$s(192,`td`)(193,`code`),wN(194,`aria-label`),bd(),wN(195,` on `),$s(196,`code`),wN(197,`df-alert`),bd()(),wN(198,`
`),$s(199,`td`),wN(200,`On `),$s(201,`code`),wN(202,`df-alert`),bd(),wN(203,`; adds `),$s(204,`code`),wN(205,`role="group"`),bd(),wN(206,` when set.`),bd(),wN(207,`
`),bd(),wN(208,`
`),$s(209,`tr`),wN(210,`
`),$s(211,`td`)(212,`code`),wN(213,`@accessibility.description`),bd()(),wN(214,`
`),$s(215,`td`),wN(216,`dynamic string`),bd(),wN(217,`
`),$s(218,`td`)(219,`code`),wN(220,`aria-description`),bd(),wN(221,` on `),$s(222,`code`),wN(223,`df-alert`),bd()(),wN(224,`
`),$s(225,`td`),wN(226,`On `),$s(227,`code`),wN(228,`df-alert`),bd(),wN(229,`; adds `),$s(230,`code`),wN(231,`role="group"`),bd(),wN(232,` when set.`),bd(),wN(233,`
`),bd(),wN(234,`
`),$s(235,`tr`),wN(236,`
`),$s(237,`td`)(238,`code`),wN(239,`weight`),bd()(),wN(240,`
`),$s(241,`td`),wN(242,`number`),bd(),wN(243,`
`),$s(244,`td`)(245,`code`),wN(246,`[style.flex]`),bd(),wN(247,` on `),$s(248,`code`),wN(249,`df-alert`),bd()(),wN(250,`
`),$s(251,`td`),wN(252,`Layout flex weight.`),bd(),wN(253,`
`),bd(),wN(254,`
`),$s(255,`tr`),wN(256,`
`),$s(257,`td`)(258,`code`),wN(259,`dismissible`),bd()(),wN(260,`
`),$s(261,`td`),wN(262,`not in the schema`),bd(),wN(263,`
`),$s(264,`td`)(265,`code`),wN(266,`[dismissible]`),bd()(),wN(267,`
`),$s(268,`td`),wN(269,`Always `),$s(270,`code`),wN(271,`false`),bd(),wN(272,`.`),bd(),wN(273,`
`),bd(),wN(274,`
`),bd()()(),wN(275,`
`),Nv(276,`df-portal-common-title`,1),$s(277,`div`,2)(278,`table`,3),wN(279,`
`),$s(280,`thead`),wN(281,`
`),$s(282,`tr`),wN(283,`
`),$s(284,`th`),wN(285,`Limitation`),bd(),wN(286,`
`),$s(287,`th`),wN(288,`Reason`),bd(),wN(289,`
`),bd(),wN(290,`
`),bd(),wN(291,`
`),$s(292,`tbody`)(293,`tr`),wN(294,`
`),$s(295,`td`),wN(296,`Generic A2UI renderers cannot render `),$s(297,`code`),wN(298,`Alert`),bd()(),wN(299,`
`),$s(300,`td`),wN(301,`This is a Design Factory catalog extension`),bd(),wN(302,`
`),bd(),wN(303,`
`),$s(304,`tr`),wN(305,`
`),$s(306,`td`),wN(307,`Details content is plain text`),bd(),wN(308,`
`),$s(309,`td`),wN(310,`The first extension schema uses bindable strings instead of child content`),bd(),wN(311,`
`),bd(),wN(312,`
`),bd()()()),i&2&&(ib(4),Sv(`title`,m.f1),ib(2),Sv(`title`,m.f2),ib(270),Sv(`title`,m.f3))},dependencies:[r,s],encapsulation:2})}};export{p as default};