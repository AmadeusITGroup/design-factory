import{g as hS,p as cF}from"./chunk-0fS9Hhac.js";import{t as L}from"./chunk-D0g5yAI7.js";import{t as r}from"./chunk-BoBna6kE.js";import"./chunk-BB1m9HrY.js";import{Ms as oS,Pa as Nv,Rs as pv,Ui as $s,Us as sM,Wo as bd,ks as nS,ms as ib,tc as wN,to as Sv,ua as I$1,ws as le}from"./main-K4O4VJOR.js";import"./chunk-B12XqcPU.js";var I=()=>[cF];function C(a,m){a&1&&Nv(0,`a2ui-v09-surface`,2)}var c=class a{constructor(){let m=I$1(hS),n=[{version:`1.0`,createSurface:{surfaceId:`demo-list`,catalogId:`https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json`}},{version:`1.0`,updateComponents:{surfaceId:`demo-list`,components:[{id:`root`,component:`List`,direction:`vertical`,children:{componentId:`list_item`,path:`/items`}},{id:`list_item`,component:`Text`,text:{"@path":`text`},variant:`body`}]}},{version:`1.0`,updateDataModel:{surfaceId:`demo-list`,path:`/items`,value:[{text:`Item 1`},{text:`Item 2`},{text:`Item 3`}]}}];m.processMessages(n),this.files=[{name:`surface.json`,code:JSON.stringify(n,null,2)}],I$1(le).onDestroy(()=>{m.processMessages([{version:`1.0`,deleteSurface:{surfaceId:`demo-list`}}])})}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-a2ui-list`]],decls:5,vars:1,consts:[[3,`files`],[1,`df-a2ui-theme`],[`surfaceId`,`demo-list`]],template:function(n,o){n&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,1),pv(2,C,1,0),nS(3,2,I),oS(),bd()()),n&2&&Sv(`files`,o.files)},dependencies:[L],encapsulation:2})}};var x=class a{constructor(){this.f1=`Example`;this.f2=`Prop mapping`;this.f3=`Styling`}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-a2ui-list`]],decls:183,vars:3,consts:[[1,`mb-5`],[3,`title`],[`tabindex`,`0`,1,`table-responsive`],[1,`table`,2,`min-width`,`800px`]],template:function(n,o){n&1&&($s(0,`div`,0)(1,`code`),wN(2,`List`),bd(),wN(3,` repeats a template component over an array of the data model, vertically or horizontally. It is rendered by the upstream A2UI renderer and themed through the shared token bridge.`),bd(),Nv(4,`df-portal-common-title`,1)(5,`df-demo-a2ui-list`)(6,`df-portal-common-title`,1),$s(7,`div`,2)(8,`table`,3),wN(9,`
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
`),$s(35,`td`),wN(36,`template (`),$s(37,`code`),wN(38,`{ componentId, path }`),bd(),wN(39,`) or `),$s(40,`code`),wN(41,`string[]`),bd()(),wN(42,`
`),$s(43,`td`),wN(44,`Not mapped`),bd(),wN(45,`
`),$s(46,`td`),wN(47,`Repeats the template over the array at `),$s(48,`code`),wN(49,`path`),bd(),wN(50,`.`),bd(),wN(51,`
`),bd(),wN(52,`
`),$s(53,`tr`),wN(54,`
`),$s(55,`td`)(56,`code`),wN(57,`direction`),bd()(),wN(58,`
`),$s(59,`td`)(60,`code`),wN(61,`vertical`),bd(),wN(62,` | `),$s(63,`code`),wN(64,`horizontal`),bd()(),wN(65,`
`),$s(66,`td`),wN(67,`Not mapped`),bd(),wN(68,`
`),$s(69,`td`),wN(70,`Lays the items out along the given axis.`),bd(),wN(71,`
`),bd(),wN(72,`
`),$s(73,`tr`),wN(74,`
`),$s(75,`td`)(76,`code`),wN(77,`align`),bd()(),wN(78,`
`),$s(79,`td`)(80,`code`),wN(81,`start`),bd(),wN(82,` | `),$s(83,`code`),wN(84,`center`),bd(),wN(85,` | `),$s(86,`code`),wN(87,`end`),bd(),wN(88,` | `),$s(89,`code`),wN(90,`stretch`),bd()(),wN(91,`
`),$s(92,`td`)(93,`code`),wN(94,`align-items`),bd()(),wN(95,`
`),$s(96,`td`),wN(97,`Applied by the upstream renderer.`),bd(),wN(98,`
`),bd(),wN(99,`
`),$s(100,`tr`),wN(101,`
`),$s(102,`td`)(103,`code`),wN(104,`@accessibility.label`),bd()(),wN(105,`
`),$s(106,`td`),wN(107,`string or dynamic value`),bd(),wN(108,`
`),$s(109,`td`)(110,`code`),wN(111,`aria-label`),bd(),wN(112,` on the inner list element`),bd(),wN(113,`
`),$s(114,`td`),wN(115,`Set by the upstream renderer.`),bd(),wN(116,`
`),bd(),wN(117,`
`),$s(118,`tr`),wN(119,`
`),$s(120,`td`)(121,`code`),wN(122,`@accessibility.description`),bd()(),wN(123,`
`),$s(124,`td`),wN(125,`string or dynamic value`),bd(),wN(126,`
`),$s(127,`td`)(128,`code`),wN(129,`aria-description`),bd(),wN(130,` on the inner list element`),bd(),wN(131,`
`),$s(132,`td`),wN(133,`Set by the upstream renderer.`),bd(),wN(134,`
`),bd(),wN(135,`
`),$s(136,`tr`),wN(137,`
`),$s(138,`td`)(139,`code`),wN(140,`weight`),bd()(),wN(141,`
`),$s(142,`td`),wN(143,`number`),bd(),wN(144,`
`),$s(145,`td`)(146,`code`),wN(147,`style.flex`),bd(),wN(148,` on `),$s(149,`code`),wN(150,`a2ui-list`),bd()(),wN(151,`
`),$s(152,`td`),wN(153,`Layout flex weight inside a Row or Column.`),bd(),wN(154,`
`),bd(),wN(155,`
`),bd()()(),wN(156,`
`),Nv(157,`df-portal-common-title`,1),$s(158,`div`,0)(159,`code`),wN(160,`--a2ui-list-gap`),bd(),wN(161,` falls back to `),$s(162,`code`),wN(163,`--a2ui-spacing-s`),bd(),wN(164,` (`),$s(165,`code`),wN(166,`--df-spacing-2`),bd(),wN(167,`) for a vertical list and to `),$s(168,`code`),wN(169,`--a2ui-spacing-m`),bd(),wN(170,` (`),$s(171,`code`),wN(172,`--df-spacing-3`),bd(),wN(173,`) for a horizontal one. `),$s(174,`code`),wN(175,`--a2ui-list-padding`),bd(),wN(176,` is the inline-start padding of the list, the left indent: it falls back to `),$s(177,`code`),wN(178,`--a2ui-spacing-l`),bd(),wN(179,`, which the token bridge maps to `),$s(180,`code`),wN(181,`--df-spacing-5`),bd(),wN(182,`. No component-specific variable is remapped.`),bd()),n&2&&(ib(4),Sv(`title`,o.f1),ib(2),Sv(`title`,o.f2),ib(151),Sv(`title`,o.f3))},dependencies:[r,c],encapsulation:2})}};export{x as default};