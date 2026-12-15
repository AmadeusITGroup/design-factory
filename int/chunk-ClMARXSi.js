import{t as V}from"./chunk-Dslrk3r7.js";import"./chunk--1lTN1FF.js";import"./chunk-DW3Jm5f5.js";import{r as h,t as _}from"./chunk-BbLZUlEj.js";import{t as c}from"./chunk-ku50nXHr.js";import{t as r}from"./chunk-D8AHBVe_.js";import"./chunk-CDy5Ow4Y.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,fs as ib,ri as h$1}from"./main-QVZUXMDL.js";var m=class s{constructor(){this.f1=`General usage`;this.f2=`Related components and patterns: when to use which?`;this.f3=``;this.f4=`/assets/img/components/toggle/overview/generalusage_light.webp`;this.f5=`/assets/img/components/toggle/overview/generalusage_dark.webp`;this.f6=`Toggle general usage`;this.f7=`538`;this.f8=`240`;this.f9=`100`;this.f10=`/components/checkbox`;this.f11=`/components/radio`;this.f12=`/components/button/overview`}static{this.ɵfac=function(a){return new(a||s)}}static{this.ɵcmp=sM({type:s,selectors:[[`md-route-components-toggle-overview`]],decls:129,vars:12,consts:[[3,`title`],[3,`containmode`,`url`,`darkurl`,`alt`,`widthpx`,`heightpx`,`widthpct`],[1,`mb-5`],[1,`mt-8`,`mb-6`],[1,`row`,`row-cols-1`,`row-cols-sm-2`,`row-cols-xxl-3`,`g-6`,`mb-6`],[3,`link`]],template:function(a,i){a&1&&(Nv(0,`df-portal-common-title`,0)(1,`df-md-img`,1),$s(2,`div`,2),wN(3,`A `),$s(4,`strong`),wN(5,`Toggle`),bd(),wN(6,` is a control used to turn a `),$s(7,`strong`),wN(8,`single binary option on or off`),bd(),wN(9,`. It represents a setting that takes effect `),$s(10,`strong`),wN(11,`immediately`),bd(),wN(12,` when the user interacts with it.`),bd(),$s(13,`div`,2),wN(14,`Toggles are best suited for `),$s(15,`strong`),wN(16,`system or feature states`),bd(),wN(17,` such as enabling or disabling functionality (for example, Wi-Fi, notifications, or location access). Because changes are applied instantly, users should clearly understand `),$s(18,`strong`),wN(19,`what is being modified`),bd(),wN(20,` and the `),$s(21,`strong`),wN(22,`current state`),bd(),wN(23,` at all times.`),bd(),$s(24,`df-md-col-2`),wN(25,`
`),$s(26,`df-md-dos`)(27,`ul`),wN(28,`
`),$s(29,`li`),wN(30,`Use a Toggle only for `),$s(31,`strong`),wN(32,`binary on/off states`),bd(),wN(33,`.`),bd(),wN(34,`
`),$s(35,`li`),wN(36,`Apply changes `),$s(37,`strong`),wN(38,`immediately`),bd(),wN(39,` when the Toggle is activated.`),bd(),wN(40,`
`),$s(41,`li`),wN(42,`Always provide a `),$s(43,`strong`),wN(44,`clear label describing what the Toggle controls`),bd(),wN(45,`.`),bd(),wN(46,`
`),$s(47,`li`),wN(48,`Display the `),$s(49,`strong`),wN(50,`current state`),bd(),wN(51,` (such as On / Off) next to the Toggle.`),bd(),wN(52,`
`),$s(53,`li`),wN(54,`Use Toggles consistently for similar settings across the product.`),bd(),wN(55,`
`),bd(),wN(56,`
`),bd(),wN(57,`
`),$s(58,`df-md-donts`)(59,`ul`),wN(60,`
`),$s(61,`li`),wN(62,`Don't use a Toggle when user action requires `),$s(63,`strong`),wN(64,`confirmation`),bd(),wN(65,` (use a button instead).`),bd(),wN(66,`
`),$s(67,`li`),wN(68,`Don't use a Toggle for `),$s(69,`strong`),wN(70,`multiple or mutually exclusive choices`),bd(),wN(71,`.`),bd(),wN(72,`
`),$s(73,`li`),wN(74,`Don't hide the current state or rely on color alone to convey it.`),bd(),wN(75,`
`),$s(76,`li`),wN(77,`Don't use Toggles for actions that behave like commands (e.g. "Submit", "Delete").`),bd(),wN(78,`
`),bd(),wN(79,`
`),bd(),wN(80,`
`),bd(),Nv(81,`df-portal-common-title`,0),$s(82,`h3`,3),wN(83,`Components`),bd(),$s(84,`div`,2),wN(85,`The Toggle belongs to the family of `),$s(86,`strong`),wN(87,`controls`),bd(),wN(88,` and is closely related to other selection and action components.`),bd(),$s(89,`ul`),wN(90,`
`),$s(91,`li`)(92,`strong`),wN(93,`Checkbox:`),bd(),wN(94,` Use when users can select `),$s(95,`strong`),wN(96,`one or more options`),bd(),wN(97,` from a list, or when changes are applied after a form submission.`),bd(),wN(98,`
`),$s(99,`li`)(100,`strong`),wN(101,`Radio button:`),bd(),wN(102,` Use when users must choose `),$s(103,`strong`),wN(104,`one option among several mutually exclusive options`),bd(),wN(105,`.`),bd(),wN(106,`
`),$s(107,`li`)(108,`strong`),wN(109,`Button:`),bd(),wN(110,` Use when triggering an `),$s(111,`strong`),wN(112,`explicit action`),bd(),wN(113,` rather than representing a persistent state.`),bd(),wN(114,`
`),bd(),wN(115,`
`),$s(116,`div`,2),wN(117,`When the choice represents a `),$s(118,`strong`),wN(119,`persistent state that can be switched on and off instantly`),bd(),wN(120,`, the Toggle is the preferred component.`),bd(),$s(121,`div`,4),wN(122,`
`),Nv(123,`df-md-card`,5),wN(124,`
`),Nv(125,`df-md-card`,5),wN(126,`
`),Nv(127,`df-md-card`,5),wN(128,`
`),bd()),a&2&&(Sv(`title`,i.f1),ib(),Sv(`containmode`,i.f3)(`url`,i.f4)(`darkurl`,i.f5)(`alt`,i.f6)(`widthpx`,i.f7)(`heightpx`,i.f8)(`widthpct`,i.f9),ib(80),Sv(`title`,i.f2),ib(42),Sv(`link`,i.f10),ib(2),Sv(`link`,i.f11),ib(2),Sv(`link`,i.f12))},dependencies:[r,h$1,c,_,h,V],encapsulation:2})}};export{m as default};