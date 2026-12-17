import{g as hS,p as cF}from"./chunk-C_TZ8ZEf.js";import{t as L}from"./chunk-BVfWo4YN.js";import{t as r}from"./chunk-DvQj-_Wq.js";import"./chunk-DABDvMUz.js";import{Cs as lS,Ms as oS,Pa as Nv,Qi as EE,Rs as pv,Ui as $s,Us as sM,Wo as bd,Zo as dS,gs as it,ks as nS,ms as ib,n as Te,r as _,t as $,tc as wN,to as Sv,ua as I,ws as le}from"./main-U4EOALLE.js";import"./chunk-i_4BCuha.js";var O=()=>[cF];function N(d,l){d&1&&Nv(0,`a2ui-v09-surface`,3)}function R(d,l){d&1&&($s(0,`df-alert`,2)(1,`df-alert-title`),wN(2,`Action received by the application`),bd(),$s(3,`df-alert-details`)(4,`pre`,4),wN(5),bd()()()),d&2&&(Sv(`dismissible`,!1),ib(5),EE(l))}var s=class d{constructor(){this.lastAction=it(null);let l=I(hS),i=[{version:`1.0`,createSurface:{surfaceId:`demo-accordion`,catalogId:`https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json`}},{version:`1.0`,updateComponents:{surfaceId:`demo-accordion`,components:[{component:`Column`,id:`root`,children:[`accordion`]},{component:`Accordion`,id:`accordion`,closeOthers:!0,subtitleType:`block`,action:{event:{name:`accordionItemChanged`}},"@accessibility":{label:`Travel preparation sections`},items:[{id:`documents`,title:`Travel documents`,subtitle:`Passport, visa, and boarding pass reminders`,child:`documents_body`,expanded:!0},{id:`baggage`,title:`Baggage allowance`,subtitle:`Checked and cabin baggage information`,child:`baggage_body`},{id:`boarding`,title:`Boarding timeline`,subtitle:`When to arrive at the gate`,child:`boarding_body`}]},{component:`Text`,id:`documents_body`,text:`Bring a valid passport and check visa requirements before departure.`,variant:`body`},{component:`Text`,id:`baggage_body`,text:`Your fare includes one cabin bag. Add checked baggage before arriving at the airport.`,variant:`body`},{component:`Text`,id:`boarding_body`,text:`Boarding starts 45 minutes before departure and closes 15 minutes before departure.`,variant:`body`}]}}];l.processMessages(i),this.files=[{name:`surface.json`,code:JSON.stringify(i,null,2)}];let a=l.surfaceGroup.onAction.subscribe(r=>{r.surfaceId===`demo-accordion`&&this.lastAction.set(JSON.stringify(r,null,2))});I(le).onDestroy(()=>{a.unsubscribe(),l.processMessages([{version:`1.0`,deleteSurface:{surfaceId:`demo-accordion`}}])})}static{this.ɵfac=function(i){return new(i||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`df-demo-a2ui-accordion`]],decls:6,vars:2,consts:[[3,`files`],[1,`df-a2ui-theme`],[`type`,`info`,`role`,`status`,1,`d-block`,`mt-5`,3,`dismissible`],[`surfaceId`,`demo-accordion`],[1,`mb-0`,`small`]],template:function(i,a){if(i&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,1),pv(2,N,1,0),nS(3,2,O),oS(),lS(5,R,6,2,`df-alert`,2),bd()()),i&2){let r;Sv(`files`,a.files),ib(5),dS((r=a.lastAction())?5:-1,r)}},dependencies:[L,Te,$,_],encapsulation:2})}};var E=class d{constructor(){this.f1=`Example`;this.f2=`Prop mapping`;this.f3=`Limitations`}static{this.ɵfac=function(i){return new(i||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`md-route-a2ui-accordion`]],decls:496,vars:3,consts:[[1,`mb-5`],[3,`title`],[`tabindex`,`0`,1,`table-responsive`],[1,`table`,2,`min-width`,`800px`]],template:function(i,a){i&1&&($s(0,`div`,0)(1,`code`),wN(2,`Accordion`),bd(),wN(3,` extends the A2UI basic catalog with a Design Factory only disclosure component. Use it to organize related content into expandable sections. This component is not portable to generic A2UI renderers.`),bd(),Nv(4,`df-portal-common-title`,1)(5,`df-demo-a2ui-accordion`)(6,`df-portal-common-title`,1),$s(7,`div`,2)(8,`table`,3),wN(9,`
`),$s(10,`thead`),wN(11,`
`),$s(12,`tr`),wN(13,`
`),$s(14,`th`),wN(15,`A2UI prop`),bd(),wN(16,`
`),$s(17,`th`),wN(18,`Type`),bd(),wN(19,`
`),$s(20,`th`),wN(21,`DF binding`),bd(),wN(22,`
`),$s(23,`th`),wN(24,`Notes`),bd(),wN(25,`
`),bd(),wN(26,`
`),bd(),wN(27,`
`),$s(28,`tbody`)(29,`tr`),wN(30,`
`),$s(31,`td`)(32,`code`),wN(33,`items`),bd()(),wN(34,`
`),$s(35,`td`),wN(36,`accordion item array`),bd(),wN(37,`
`),$s(38,`td`)(39,`code`),wN(40,`<df-accordion-item>`),bd(),wN(41,` list`),bd(),wN(42,`
`),$s(43,`td`),wN(44,`Required. Each item renders a panel.`),bd(),wN(45,`
`),bd(),wN(46,`
`),$s(47,`tr`),wN(48,`
`),$s(49,`td`)(50,`code`),wN(51,`items[].id`),bd()(),wN(52,`
`),$s(53,`td`),wN(54,`string`),bd(),wN(55,`
`),$s(56,`td`),wN(57,`Not mapped`),bd(),wN(58,`
`),$s(59,`td`),wN(60,`Tracking and action context only.`),bd(),wN(61,`
`),bd(),wN(62,`
`),$s(63,`tr`),wN(64,`
`),$s(65,`td`)(66,`code`),wN(67,`items[].title`),bd()(),wN(68,`
`),$s(69,`td`),wN(70,`string`),bd(),wN(71,`
`),$s(72,`td`)(73,`code`),wN(74,`dfAccordionItemTitle`),bd()(),wN(75,`
`),$s(76,`td`),wN(77,`Required. Text only.`),bd(),wN(78,`
`),bd(),wN(79,`
`),$s(80,`tr`),wN(81,`
`),$s(82,`td`)(83,`code`),wN(84,`items[].child`),bd()(),wN(85,`
`),$s(86,`td`),wN(87,`child component id`),bd(),wN(88,`
`),$s(89,`td`)(90,`code`),wN(91,`<a2ui-v09-component-host>`),bd()(),wN(92,`
`),$s(93,`td`),wN(94,`Required body component id.`),bd(),wN(95,`
`),bd(),wN(96,`
`),$s(97,`tr`),wN(98,`
`),$s(99,`td`)(100,`code`),wN(101,`items[].subtitle`),bd()(),wN(102,`
`),$s(103,`td`),wN(104,`string`),bd(),wN(105,`
`),$s(106,`td`)(107,`code`),wN(108,`[subtitle]`),bd()(),wN(109,`
`),$s(110,`td`),wN(111,`Requires `),$s(112,`code`),wN(113,`subtitleType`),bd(),wN(114,`.`),bd(),wN(115,`
`),bd(),wN(116,`
`),$s(117,`tr`),wN(118,`
`),$s(119,`td`)(120,`code`),wN(121,`items[].expanded`),bd()(),wN(122,`
`),$s(123,`td`),wN(124,`boolean`),bd(),wN(125,`
`),$s(126,`td`)(127,`code`),wN(128,`[expanded]`),bd()(),wN(129,`
`),$s(130,`td`),wN(131,`Defaults to `),$s(132,`code`),wN(133,`false`),bd(),wN(134,`.`),bd(),wN(135,`
`),bd(),wN(136,`
`),$s(137,`tr`),wN(138,`
`),$s(139,`td`)(140,`code`),wN(141,`items[].disabled`),bd()(),wN(142,`
`),$s(143,`td`),wN(144,`boolean`),bd(),wN(145,`
`),$s(146,`td`)(147,`code`),wN(148,`[disabled]`),bd()(),wN(149,`
`),$s(150,`td`),wN(151,`Defaults to `),$s(152,`code`),wN(153,`false`),bd(),wN(154,`.`),bd(),wN(155,`
`),bd(),wN(156,`
`),$s(157,`tr`),wN(158,`
`),$s(159,`td`)(160,`code`),wN(161,`items[].iconClass`),bd()(),wN(162,`
`),$s(163,`td`),wN(164,`string`),bd(),wN(165,`
`),$s(166,`td`)(167,`code`),wN(168,`[iconClass]`),bd()(),wN(169,`
`),$s(170,`td`),wN(171,`Used when `),$s(172,`code`),wN(173,`addon`),bd(),wN(174,` is `),$s(175,`code`),wN(176,`icon`),bd(),wN(177,`.`),bd(),wN(178,`
`),bd(),wN(179,`
`),$s(180,`tr`),wN(181,`
`),$s(182,`td`)(183,`code`),wN(184,`items[].number`),bd()(),wN(185,`
`),$s(186,`td`),wN(187,`string`),bd(),wN(188,`
`),$s(189,`td`)(190,`code`),wN(191,`[number]`),bd()(),wN(192,`
`),$s(193,`td`),wN(194,`Used when `),$s(195,`code`),wN(196,`addon`),bd(),wN(197,` is `),$s(198,`code`),wN(199,`number`),bd(),wN(200,`.`),bd(),wN(201,`
`),bd(),wN(202,`
`),$s(203,`tr`),wN(204,`
`),$s(205,`td`)(206,`code`),wN(207,`closeOthers`),bd()(),wN(208,`
`),$s(209,`td`),wN(210,`dynamic boolean`),bd(),wN(211,`
`),$s(212,`td`)(213,`code`),wN(214,`[closeOthers]`),bd()(),wN(215,`
`),$s(216,`td`),wN(217,`Defaults to `),$s(218,`code`),wN(219,`false`),bd(),wN(220,`.`),bd(),wN(221,`
`),bd(),wN(222,`
`),$s(223,`tr`),wN(224,`
`),$s(225,`td`)(226,`code`),wN(227,`size`),bd()(),wN(228,`
`),$s(229,`td`)(230,`code`),wN(231,`sm`),bd(),wN(232,` | `),$s(233,`code`),wN(234,`md`),bd(),wN(235,` | `),$s(236,`code`),wN(237,`lg`),bd()(),wN(238,`
`),$s(239,`td`)(240,`code`),wN(241,`[size]`),bd()(),wN(242,`
`),$s(243,`td`),wN(244,`Optional.`),bd(),wN(245,`
`),bd(),wN(246,`
`),$s(247,`tr`),wN(248,`
`),$s(249,`td`)(250,`code`),wN(251,`arrowPosition`),bd()(),wN(252,`
`),$s(253,`td`)(254,`code`),wN(255,`start`),bd(),wN(256,` | `),$s(257,`code`),wN(258,`end`),bd()(),wN(259,`
`),$s(260,`td`)(261,`code`),wN(262,`[arrowPosition]`),bd()(),wN(263,`
`),$s(264,`td`),wN(265,`Optional.`),bd(),wN(266,`
`),bd(),wN(267,`
`),$s(268,`tr`),wN(269,`
`),$s(270,`td`)(271,`code`),wN(272,`addon`),bd()(),wN(273,`
`),$s(274,`td`)(275,`code`),wN(276,`none`),bd(),wN(277,` | `),$s(278,`code`),wN(279,`icon`),bd(),wN(280,` | `),$s(281,`code`),wN(282,`number`),bd()(),wN(283,`
`),$s(284,`td`)(285,`code`),wN(286,`[addon]`),bd()(),wN(287,`
`),$s(288,`td`),wN(289,`Optional.`),bd(),wN(290,`
`),bd(),wN(291,`
`),$s(292,`tr`),wN(293,`
`),$s(294,`td`)(295,`code`),wN(296,`subtitleType`),bd()(),wN(297,`
`),$s(298,`td`)(299,`code`),wN(300,`none`),bd(),wN(301,` | `),$s(302,`code`),wN(303,`inline`),bd(),wN(304,` | `),$s(305,`code`),wN(306,`block`),bd()(),wN(307,`
`),$s(308,`td`)(309,`code`),wN(310,`[subtitleType]`),bd()(),wN(311,`
`),$s(312,`td`),wN(313,`Optional.`),bd(),wN(314,`
`),bd(),wN(315,`
`),$s(316,`tr`),wN(317,`
`),$s(318,`td`)(319,`code`),wN(320,`separator`),bd()(),wN(321,`
`),$s(322,`td`),wN(323,`dynamic boolean`),bd(),wN(324,`
`),$s(325,`td`)(326,`code`),wN(327,`[separator]`),bd()(),wN(328,`
`),$s(329,`td`),wN(330,`Defaults to `),$s(331,`code`),wN(332,`false`),bd(),wN(333,`.`),bd(),wN(334,`
`),bd(),wN(335,`
`),$s(336,`tr`),wN(337,`
`),$s(338,`td`)(339,`code`),wN(340,`itemHeadingLevel`),bd()(),wN(341,`
`),$s(342,`td`)(343,`code`),wN(344,`1`),bd(),wN(345,` through `),$s(346,`code`),wN(347,`6`),bd()(),wN(348,`
`),$s(349,`td`)(350,`code`),wN(351,`[itemHeadingLevel]`),bd()(),wN(352,`
`),$s(353,`td`),wN(354,`Defaults to `),$s(355,`code`),wN(356,`2`),bd(),wN(357,`.`),bd(),wN(358,`
`),bd(),wN(359,`
`),$s(360,`tr`),wN(361,`
`),$s(362,`td`)(363,`code`),wN(364,`action`),bd()(),wN(365,`
`),$s(366,`td`)(367,`code`),wN(368,`{ event }`),bd(),wN(369,` | `),$s(370,`code`),wN(371,`{ functionCall }`),bd()(),wN(372,`
`),$s(373,`td`)(374,`code`),wN(375,`(expandedChange)`),bd(),wN(376,` handler`),bd(),wN(377,`
`),$s(378,`td`),wN(379,`Adds `),$s(380,`code`),wN(381,`itemId`),bd(),wN(382,` and `),$s(383,`code`),wN(384,`expanded`),bd(),wN(385,` context.`),bd(),wN(386,`
`),bd(),wN(387,`
`),$s(388,`tr`),wN(389,`
`),$s(390,`td`)(391,`code`),wN(392,`@accessibility.label`),bd()(),wN(393,`
`),$s(394,`td`),wN(395,`dynamic string`),bd(),wN(396,`
`),$s(397,`td`)(398,`code`),wN(399,`aria-label`),bd(),wN(400,` on `),$s(401,`code`),wN(402,`df-accordion`),bd()(),wN(403,`
`),$s(404,`td`),wN(405,`On `),$s(406,`code`),wN(407,`df-accordion`),bd(),wN(408,`; adds `),$s(409,`code`),wN(410,`role="group"`),bd(),wN(411,` when set.`),bd(),wN(412,`
`),bd(),wN(413,`
`),$s(414,`tr`),wN(415,`
`),$s(416,`td`)(417,`code`),wN(418,`@accessibility.description`),bd()(),wN(419,`
`),$s(420,`td`),wN(421,`dynamic string`),bd(),wN(422,`
`),$s(423,`td`)(424,`code`),wN(425,`aria-description`),bd(),wN(426,` on `),$s(427,`code`),wN(428,`df-accordion`),bd()(),wN(429,`
`),$s(430,`td`),wN(431,`On `),$s(432,`code`),wN(433,`df-accordion`),bd(),wN(434,`; adds `),$s(435,`code`),wN(436,`role="group"`),bd(),wN(437,` when set.`),bd(),wN(438,`
`),bd(),wN(439,`
`),$s(440,`tr`),wN(441,`
`),$s(442,`td`)(443,`code`),wN(444,`weight`),bd()(),wN(445,`
`),$s(446,`td`),wN(447,`number`),bd(),wN(448,`
`),$s(449,`td`)(450,`code`),wN(451,`[style.flex]`),bd(),wN(452,` on `),$s(453,`code`),wN(454,`df-accordion`),bd()(),wN(455,`
`),$s(456,`td`),wN(457,`Layout flex weight.`),bd(),wN(458,`
`),bd(),wN(459,`
`),bd()()(),wN(460,`
`),Nv(461,`df-portal-common-title`,1),$s(462,`div`,2)(463,`table`,3),wN(464,`
`),$s(465,`thead`),wN(466,`
`),$s(467,`tr`),wN(468,`
`),$s(469,`th`),wN(470,`Limitation`),bd(),wN(471,`
`),$s(472,`th`),wN(473,`Reason`),bd(),wN(474,`
`),bd(),wN(475,`
`),bd(),wN(476,`
`),$s(477,`tbody`)(478,`tr`),wN(479,`
`),$s(480,`td`),wN(481,`Titles and subtitles are text`),bd(),wN(482,`
`),$s(483,`td`),wN(484,`The first extension keeps item headers simple for generated UIs.`),bd(),wN(485,`
`),bd(),wN(486,`
`),$s(487,`tr`),wN(488,`
`),$s(489,`td`),wN(490,`Body content requires a child id`),bd(),wN(491,`
`),$s(492,`td`),wN(493,`Nested arbitrary rich content should be expressed as A2UI nodes.`),bd(),wN(494,`
`),bd(),wN(495,`
`),bd()()()),i&2&&(ib(4),Sv(`title`,a.f1),ib(2),Sv(`title`,a.f2),ib(455),Sv(`title`,a.f3))},dependencies:[r,s],encapsulation:2})}};export{E as default};