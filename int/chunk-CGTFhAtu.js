import{t as o}from"./chunk-strx1iub.js";import{r as h,t as _}from"./chunk-D2KhwLYk.js";import{t as c}from"./chunk-CBBob1H3.js";import{t as P}from"./chunk-Cb9lZhYu.js";import{t as r}from"./chunk-B_nwdTiF.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,fs as ib,ri as h$1}from"./main-ICBTC4J6.js";var d=class m{constructor(){this.f1=`Anatomy`;this.f2=`Main variants: Do's and Don'ts`;this.f3=`Interactions`;this.f4=`Responsive behaviour`;this.f5=`Content/UX writing guidelines`;this.f6=``;this.f7=`/assets/img/components/toggle/guidelines/anatomy_light.webp`;this.f8=`/assets/img/components/toggle/guidelines/anatomy_dark.webp`;this.f9=`Toggle anatomy`;this.f10=`1422`;this.f11=`502`;this.f12=`100`;this.f13=`/assets/img/components/toggle/guidelines/variants_light.webp`;this.f14=`/assets/img/components/toggle/guidelines/variants_dark.webp`;this.f15=`Toggle main variant`;this.f16=`800`;this.f17=`416`;this.f18=`info`;this.f19=`Green variant is deprecated.`}static{this.ɵfac=function(r){return new(r||m)}}static{this.ɵcmp=sM({type:m,selectors:[[`md-route-components-toggle-guidelines`]],decls:136,vars:21,consts:[[3,`title`],[3,`containmode`,`url`,`darkurl`,`alt`,`widthpx`,`heightpx`,`widthpct`],[1,`mb-5`],[3,`type`,`title`]],template:function(r,i){r&1&&(Nv(0,`df-portal-common-title`,0)(1,`df-md-img`,1),$s(2,`ul`),wN(3,`
`),$s(4,`li`)(5,`strong`),wN(6,`Control (1):`),bd(),wN(7,` Is the interactive element that changes between on and off states.`),bd(),wN(8,`
`),$s(9,`li`)(10,`strong`),wN(11,`State label (2):`),bd(),wN(12,` Is the text placed after the control element, indicating the current state (e.g. "On", "Off").`),bd(),wN(13,`
`),$s(14,`li`)(15,`strong`),wN(16,`Description label (3):`),bd(),wN(17,` Is the text placed above, describing what the setting controls (e.g. "Wi-Fi").`),bd(),wN(18,`
`),bd(),wN(19,`
`),$s(20,`div`,2),wN(21,`The description label explains what is being modified, while the state label communicates its current value.`),bd(),Nv(22,`df-portal-common-title`,0),$s(23,`div`,2),wN(24,`The Toggle has a single functional variant: `),$s(25,`strong`),wN(26,`on / off`),bd(),wN(27,`.`),bd(),Nv(28,`df-md-img`,1),$s(29,`df-md-col-2`),wN(30,`
`),$s(31,`df-md-dos`)(32,`ul`),wN(33,`
`),$s(34,`li`),wN(35,`Always place the state label after the Toggle.`),bd(),wN(36,`
`),$s(37,`li`),wN(38,`Keep state labels short and explicit ("On", "Off").`),bd(),wN(39,`
`),$s(40,`li`),wN(41,`Ensure the description label clearly describes the setting.`),bd(),wN(42,`
`),$s(43,`li`),wN(44,`Use Toggles in lists or settings pages where multiple options can be scanned quickly.`),bd(),wN(45,`
`),bd(),wN(46,`
`),bd(),wN(47,`
`),$s(48,`df-md-donts`)(49,`ul`),wN(50,`
`),$s(51,`li`),wN(52,`Don't change the meaning of the Toggle depending on context.`),bd(),wN(53,`
`),$s(54,`li`),wN(55,`Don't replace the state label with icons or color only.`),bd(),wN(56,`
`),$s(57,`li`),wN(58,`Don't use ambiguous labels such as "Active" without context.`),bd(),wN(59,`
`),bd(),wN(60,`
`),bd(),wN(61,`
`),bd(),$s(62,`df-md-alert`,3)(63,`div`,2),wN(64,`Previous variant with green color has been deprecated. Use the regular blue variant.`),bd()(),Nv(65,`df-portal-common-title`,0),$s(66,`ul`),wN(67,`
`),$s(68,`li`),wN(69,`Clicking or tapping the Toggle `),$s(70,`strong`),wN(71,`immediately switches`),bd(),wN(72,` its state.`),bd(),wN(73,`
`),$s(74,`li`),wN(75,`The state label updates instantly to reflect the new value.`),bd(),wN(76,`
`),$s(77,`li`),wN(78,`No confirmation or secondary action is required.`),bd(),wN(79,`
`),$s(80,`li`),wN(81,`The Toggle supports interaction via:`),$s(82,`ul`),wN(83,`
`),$s(84,`li`),wN(85,`Mouse`),bd(),wN(86,`
`),$s(87,`li`),wN(88,`Keyboard`),bd(),wN(89,`
`),$s(90,`li`),wN(91,`Touch input`),bd(),wN(92,`
`),bd(),wN(93,`
`),bd(),wN(94,`
`),bd(),wN(95,`
`),$s(96,`div`,2)(97,`strong`),wN(98,`States supported:`),bd()(),$s(99,`ul`),wN(100,`
`),$s(101,`li`),wN(102,`Default (On / Off)`),bd(),wN(103,`
`),$s(104,`li`),wN(105,`Focus (On / Off)`),bd(),wN(106,`
`),$s(107,`li`),wN(108,`Disabled (On / Off)`),bd(),wN(109,`
`),bd(),wN(110,`
`),$s(111,`div`,2),wN(112,`When disabled, the Toggle remains visible but cannot be interacted with.`),bd(),Nv(113,`df-portal-common-title`,0),$s(114,`div`,2),wN(115,`The Toggle works consistently across `),$s(116,`strong`),wN(117,`desktop, tablet, and mobile`),bd(),wN(118,` devices. Touch targets remain accessible on touch screens, and layout adapts without altering the component's meaning or interaction.`),bd(),Nv(119,`df-portal-common-title`,0),$s(120,`ul`),wN(121,`
`),$s(122,`li`),wN(123,`Use clear, concrete nouns for the description label (e.g. "Wi-Fi", "Dark mode").`),bd(),wN(124,`
`),$s(125,`li`),wN(126,`Avoid technical jargon when possible.`),bd(),wN(127,`
`),$s(128,`li`),wN(129,`Keep state labels consistent across the product ("On / Off").`),bd(),wN(130,`
`),$s(131,`li`),wN(132,`Do not include verbs in state labels.`),bd(),wN(133,`
`),bd(),wN(134,`
`),Nv(135,`df-demo-alert-ux-guidelines`)),r&2&&(Sv(`title`,i.f1),ib(),Sv(`containmode`,i.f6)(`url`,i.f7)(`darkurl`,i.f8)(`alt`,i.f9)(`widthpx`,i.f10)(`heightpx`,i.f11)(`widthpct`,i.f12),ib(21),Sv(`title`,i.f2),ib(6),Sv(`containmode`,i.f6)(`url`,i.f13)(`darkurl`,i.f14)(`alt`,i.f15)(`widthpx`,i.f16)(`heightpx`,i.f17)(`widthpct`,i.f12),ib(34),Sv(`type`,i.f18)(`title`,i.f19),ib(3),Sv(`title`,i.f3),ib(48),Sv(`title`,i.f4),ib(6),Sv(`title`,i.f5))},dependencies:[r,h$1,c,_,h,P,o],encapsulation:2})}};export{d as default};