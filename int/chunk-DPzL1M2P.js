import{g as hS,p as cF}from"./chunk-B_0s4LRD.js";import{t as L}from"./chunk-DQ_bwbke.js";import{t as r}from"./chunk-BKdn3dbU.js";import"./chunk-CdRqmBsF.js";import"./chunk-CcTkcwmP.js";import{Ms as oS,Pa as Nv,Rs as pv,Ui as $s,Us as sM,Wo as bd,ks as nS,ms as ib,tc as wN,to as Sv,ua as I,ws as le}from"./main-X2NEG5BR.js";var D=()=>[cF];function C(o,a){o&1&&Nv(0,`a2ui-v09-surface`,2)}var c=class o{constructor(){let a=I(hS),n=[{version:`1.0`,createSurface:{surfaceId:`demo-row`,catalogId:`https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json`}},{version:`1.0`,updateComponents:{surfaceId:`demo-row`,components:[{id:`root`,component:`Row`,align:`stretch`,children:[`summary`,`details`,`extras`]},{id:`summary`,component:`Card`,title:`Weight 1`,child:`summary_text`,weight:1},{id:`summary_text`,component:`Text`,text:`Takes one part of the row.`,variant:`body`},{id:`details`,component:`Card`,title:`Weight 2`,child:`details_text`,weight:2},{id:`details_text`,component:`Text`,text:`Takes twice as much room as its siblings.`,variant:`body`},{id:`extras`,component:`Card`,title:`Weight 1`,child:`extras_text`,weight:1},{id:`extras_text`,component:`Text`,text:`Also one part of the row.`,variant:`body`}]}}];a.processMessages(n),this.files=[{name:`surface.json`,code:JSON.stringify(n,null,2)}],I(le).onDestroy(()=>{a.processMessages([{version:`1.0`,deleteSurface:{surfaceId:`demo-row`}}])})}static{this.ɵfac=function(n){return new(n||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-a2ui-row`]],decls:5,vars:1,consts:[[3,`files`],[1,`df-a2ui-theme`],[`surfaceId`,`demo-row`]],template:function(n,d){n&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,1),pv(2,C,1,0),nS(3,2,D),oS(),bd()()),n&2&&Sv(`files`,d.files)},dependencies:[L],encapsulation:2})}};var p=class o{constructor(){this.f1=`Example`;this.f2=`Prop mapping`;this.f3=`Styling`}static{this.ɵfac=function(n){return new(n||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`md-route-a2ui-row`]],decls:185,vars:3,consts:[[1,`mb-5`],[3,`title`],[`tabindex`,`0`,1,`table-responsive`],[1,`table`,2,`min-width`,`800px`]],template:function(n,d){n&1&&($s(0,`div`,0)(1,`code`),wN(2,`Row`),bd(),wN(3,` lays its children out horizontally with the upstream A2UI renderer. No Design Factory component is involved: the shared token bridge themes it with Design Factory spacing.`),bd(),Nv(4,`df-portal-common-title`,1)(5,`df-demo-a2ui-row`)(6,`df-portal-common-title`,1),$s(7,`div`,2)(8,`table`,3),wN(9,`
`),$s(10,`thead`),wN(11,`
`),$s(12,`tr`),wN(13,`
`),$s(14,`th`),wN(15,`A2UI prop`),bd(),wN(16,`
`),$s(17,`th`),wN(18,`Type`),bd(),wN(19,`
`),$s(20,`th`),wN(21,`DF binding`),bd(),wN(22,`
`),$s(23,`th`),wN(24,`Notes`),bd(),wN(25,`
`),bd(),wN(26,`
`),bd(),wN(27,`
`),$s(28,`tbody`)(29,`tr`),wN(30,`
`),$s(31,`td`)(32,`code`),wN(33,`children`),bd()(),wN(34,`
`),$s(35,`td`),wN(36,`string[] or `),$s(37,`code`),wN(38,`{ componentId, path }`),bd()(),wN(39,`
`),$s(40,`td`),wN(41,`Not mapped`),bd(),wN(42,`
`),$s(43,`td`),wN(44,`Rendered by the upstream renderer.`),bd(),wN(45,`
`),bd(),wN(46,`
`),$s(47,`tr`),wN(48,`
`),$s(49,`td`)(50,`code`),wN(51,`justify`),bd()(),wN(52,`
`),$s(53,`td`)(54,`code`),wN(55,`start`),bd(),wN(56,` | `),$s(57,`code`),wN(58,`center`),bd(),wN(59,` | `),$s(60,`code`),wN(61,`end`),bd(),wN(62,` | `),$s(63,`code`),wN(64,`spaceBetween`),bd(),wN(65,` | `),$s(66,`code`),wN(67,`spaceAround`),bd(),wN(68,` | `),$s(69,`code`),wN(70,`spaceEvenly`),bd(),wN(71,` | `),$s(72,`code`),wN(73,`stretch`),bd()(),wN(74,`
`),$s(75,`td`)(76,`code`),wN(77,`justify-content`),bd()(),wN(78,`
`),$s(79,`td`),wN(80,`Applied by the upstream renderer.`),bd(),wN(81,`
`),bd(),wN(82,`
`),$s(83,`tr`),wN(84,`
`),$s(85,`td`)(86,`code`),wN(87,`align`),bd()(),wN(88,`
`),$s(89,`td`)(90,`code`),wN(91,`start`),bd(),wN(92,` | `),$s(93,`code`),wN(94,`center`),bd(),wN(95,` | `),$s(96,`code`),wN(97,`end`),bd(),wN(98,` | `),$s(99,`code`),wN(100,`stretch`),bd()(),wN(101,`
`),$s(102,`td`)(103,`code`),wN(104,`align-items`),bd()(),wN(105,`
`),$s(106,`td`),wN(107,`Applied by the upstream renderer.`),bd(),wN(108,`
`),bd(),wN(109,`
`),$s(110,`tr`),wN(111,`
`),$s(112,`td`)(113,`code`),wN(114,`@accessibility.label`),bd()(),wN(115,`
`),$s(116,`td`),wN(117,`string or dynamic value`),bd(),wN(118,`
`),$s(119,`td`)(120,`code`),wN(121,`aria-label`),bd(),wN(122,` + `),$s(123,`code`),wN(124,`role="group"`),bd(),wN(125,` on `),$s(126,`code`),wN(127,`a2ui-basic-row`),bd()(),wN(128,`
`),$s(129,`td`),wN(130,`Set by the upstream renderer when a label is given.`),bd(),wN(131,`
`),bd(),wN(132,`
`),$s(133,`tr`),wN(134,`
`),$s(135,`td`)(136,`code`),wN(137,`@accessibility.description`),bd()(),wN(138,`
`),$s(139,`td`),wN(140,`string or dynamic value`),bd(),wN(141,`
`),$s(142,`td`)(143,`code`),wN(144,`aria-description`),bd(),wN(145,` on `),$s(146,`code`),wN(147,`a2ui-basic-row`),bd()(),wN(148,`
`),$s(149,`td`),wN(150,`Set by the upstream renderer when a description is given.`),bd(),wN(151,`
`),bd(),wN(152,`
`),$s(153,`tr`),wN(154,`
`),$s(155,`td`)(156,`code`),wN(157,`weight`),bd()(),wN(158,`
`),$s(159,`td`),wN(160,`number`),bd(),wN(161,`
`),$s(162,`td`)(163,`code`),wN(164,`style.flex`),bd(),wN(165,` on `),$s(166,`code`),wN(167,`a2ui-basic-row`),bd()(),wN(168,`
`),$s(169,`td`),wN(170,`Layout flex weight inside a Row or Column.`),bd(),wN(171,`
`),bd(),wN(172,`
`),bd()()(),wN(173,`
`),Nv(174,`df-portal-common-title`,1),$s(175,`div`,0)(176,`code`),wN(177,`--a2ui-row-gap`),bd(),wN(178,` falls back to `),$s(179,`code`),wN(180,`--a2ui-spacing-m`),bd(),wN(181,`, which the token bridge maps to `),$s(182,`code`),wN(183,`--df-spacing-3`),bd(),wN(184,`. No component-specific variable is remapped.`),bd()),n&2&&(ib(4),Sv(`title`,d.f1),ib(2),Sv(`title`,d.f2),ib(168),Sv(`title`,d.f3))},dependencies:[r,c],encapsulation:2})}};export{p as default};