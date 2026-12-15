import{t as o}from"./chunk-BB1sYLur.js";import{r as h,t as _}from"./chunk-BbLZUlEj.js";import{t as c}from"./chunk-ku50nXHr.js";import{t as r}from"./chunk-D8AHBVe_.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,fs as ib,ri as h$1}from"./main-QVZUXMDL.js";var s=class d{constructor(){this.f1=`Anatomy`;this.f2=`Main variants: Do/Don't`;this.f3=`Interactions`;this.f4=`Responsive behaviour`;this.f5=`Content/UX writing guidelines`;this.f6=``;this.f7=`/assets/img/components/alert/guidelines/anatomy_light.webp`;this.f8=`/assets/img/components/alert/guidelines/anatomy_dark.webp`;this.f9=`Anatomy of the alert`;this.f10=`1690`;this.f11=`554`;this.f12=`100`;this.f13=`/assets/img/components/alert/guidelines/basic_alert_light.webp`;this.f14=`/assets/img/components/alert/guidelines/basic_alert_dark.webp`;this.f15=`Basic alert`;this.f16=`368`;this.f17=`/assets/img/components/alert/guidelines/collapsible_alert_light.webp`;this.f18=`/assets/img/components/alert/guidelines/collapsible_alert_dark.webp`;this.f19=`Collapsible alert`;this.f20=`432`;this.f21=`/assets/img/components/alert/guidelines/container_alert_light.webp`;this.f22=`/assets/img/components/alert/guidelines/container_alert_dark.webp`;this.f23=`Container alert`;this.f24=`228`;this.f25=`/assets/img/components/alert/guidelines/seemore_seeless_alert_light.webp`;this.f26=`/assets/img/components/alert/guidelines/seemore_seeless_alert_dark.webp`;this.f27=`See more / See less option`;this.f28=`460`}static{this.ɵfac=function(r){return new(r||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`md-route-components-alert-guidelines`]],decls:202,vars:40,consts:[[3,`title`],[3,`containmode`,`url`,`darkurl`,`alt`,`widthpx`,`heightpx`,`widthpct`],[1,`mb-5`],[1,`mt-8`,`mb-6`]],template:function(r,i){r&1&&(Nv(0,`df-portal-common-title`,0)(1,`df-md-img`,1),$s(2,`div`,2),wN(3,`Icon `),$s(4,`strong`),wN(5,`(1)`),bd(),wN(6,` indicates status through shape and color. Title `),$s(7,`strong`),wN(8,`(2)`),bd(),wN(9,` summarises the message in one short sentence. Dismiss `),$s(10,`strong`),wN(11,`(3)`),bd(),wN(12,` is optional, it allows the user to close the Alert when appropriate. It can be set as self closing and disappears after 5 seconds. You don't need to have the dismiss button to have the self closing. Description `),$s(13,`strong`),wN(14,`(4)`),bd(),wN(15,` is here to complete the message alert if it needs a bit more details, but keep it short.`),bd(),$s(16,`div`,2),wN(17,`Alerts come in five severity levels:`),bd(),$s(18,`ul`),wN(19,`
`),$s(20,`li`)(21,`strong`),wN(22,`Information:`),bd(),wN(23,` Neutral contextual message.`),bd(),wN(24,`
`),$s(25,`li`)(26,`strong`),wN(27,`Success:`),bd(),wN(28,` Positive result or confirmation.`),bd(),wN(29,`
`),$s(30,`li`)(31,`strong`),wN(32,`Warning:`),bd(),wN(33,` A potential issue requiring attention.`),bd(),wN(34,`
`),$s(35,`li`)(36,`strong`),wN(37,`Error:`),bd(),wN(38,` A serious problem that may block user progress.`),bd(),wN(39,`
`),$s(40,`li`)(41,`strong`),wN(42,`Tip:`),bd(),wN(43,` Used to give a tip to the user.`),bd(),wN(44,`
`),bd(),wN(45,`
`),Nv(46,`df-portal-common-title`,0),$s(47,`div`,2),wN(48,`The Alert has 3 main variants depending on the placement and the informations provided. Dismiss button is optional in any case. Alert should be placed near the related content or action, however it may be place in a different pre-defined place if needed for concrete use cases.`),bd(),$s(49,`h3`,3),wN(50,`Basic`),bd(),$s(51,`div`,2),wN(52,`In this case the Alert can be placed in a lot of places but should be placed near the related content or action.`),bd(),Nv(53,`df-md-img`,1),$s(54,`df-md-col-2`),wN(55,`
`),$s(56,`df-md-dos`)(57,`ul`),wN(58,`
`),$s(59,`li`),wN(60,`Keep text aligned to the left.`),bd(),wN(61,`
`),$s(62,`li`),wN(63,`Use this variant close to the related content.`),bd(),wN(64,`
`),$s(65,`li`),wN(66,`Group same-type alerts when possible.`),bd(),wN(67,`
`),bd(),wN(68,`
`),bd(),wN(69,`
`),$s(70,`df-md-donts`)(71,`ul`),wN(72,`
`),$s(73,`li`),wN(74,`Do not overuse alerts on a page.`),bd(),wN(75,`
`),$s(76,`li`),wN(77,`Do not use an alert for destructive confirmations. Use a modal instead.`),bd(),wN(78,`
`),$s(79,`li`),wN(80,`Do not display alerts unrelated to the current user goal.`),bd(),wN(81,`
`),bd(),wN(82,`
`),bd(),wN(83,`
`),bd(),$s(84,`h3`,3),wN(85,`Collapsible`),bd(),$s(86,`div`,2),wN(87,`Working like the basic alert but has the option to have a show more/show less button on the top right. It allows to display more informations in the alert.`),bd(),Nv(88,`df-md-img`,1),$s(89,`df-md-col-2`),wN(90,`
`),$s(91,`df-md-dos`)(92,`ul`),wN(93,`
`),$s(94,`li`),wN(95,`Use this variant for short summaries with optional details.`),bd(),wN(96,`
`),$s(97,`li`),wN(98,`Use it to group multiple alerts from the same category.`),bd(),wN(99,`
`),bd(),wN(100,`
`),bd(),wN(101,`
`),$s(102,`df-md-donts`)(103,`ul`),wN(104,`
`),$s(105,`li`),wN(106,`Do not include complex content inside the collapse.`),bd(),wN(107,`
`),$s(108,`li`),wN(109,`Do not exceed three lines per grouped alert message.`),bd(),wN(110,`
`),$s(111,`li`),wN(112,`Do not use timed behavior with collapsible alerts.`),bd(),wN(113,`
`),bd(),wN(114,`
`),bd(),wN(115,`
`),bd(),$s(116,`h3`,3),wN(117,`Container`),bd(),$s(118,`div`,2),wN(119,`Should be used when it is in a global context, and impacts the whole screen. It spans the entire width of the screen, and is placed on the top of the page beneath the TopNav. The container Alert sticks to the top of the page even when scrolling. In this case the alert is attached to its header.`),bd(),Nv(120,`df-md-img`,1),$s(121,`df-md-col-2`),wN(122,`
`),$s(123,`df-md-dos`)(124,`ul`),wN(125,`
`),$s(126,`li`),wN(127,`Use this variant when the message impacts the full page context.`),bd(),wN(128,`
`),$s(129,`li`),wN(130,`Place it under the TopNav.`),bd(),wN(131,`
`),$s(132,`li`),wN(133,`Keep it attached to the related page header when applicable.`),bd(),wN(134,`
`),bd(),wN(135,`
`),bd(),wN(136,`
`),$s(137,`df-md-donts`)(138,`ul`),wN(139,`
`),$s(140,`li`),wN(141,`Do not use this variant for content-local feedback.`),bd(),wN(142,`
`),bd(),wN(143,`
`),bd(),wN(144,`
`),bd(),Nv(145,`df-portal-common-title`,0),$s(146,`h3`,3),wN(147,`Dismissible Alerts`),bd(),$s(148,`div`,2),wN(149,`Use a dismiss button when:`),bd(),$s(150,`ul`),wN(151,`
`),$s(152,`li`),wN(153,`The message is optional or informational.`),bd(),wN(154,`
`),$s(155,`li`),wN(156,`The user may want to hide it after reading.`),bd(),wN(157,`
`),bd(),wN(158,`
`),$s(159,`div`,2),wN(160,`Try to not make Error Alerts dismissible unless the error is fully resolved.`),bd(),$s(161,`h3`,3),wN(162,`See more / See less option`),bd(),$s(163,`div`,2),wN(164,`When clicking on "See more" the Alert expand to show the rest of the content. When clicking on "See less" the Alert shows only the chosen title.`),bd(),Nv(165,`df-md-img`,1)(166,`df-portal-common-title`,0),$s(167,`div`,2),wN(168,`There is no special responsive behaviour for this component beside the "Container" variant. It should still take take the entire width of the screen, and is placed on the top of the page beneath the TopNav.`),bd(),Nv(169,`df-portal-common-title`,0),$s(170,`div`,2),wN(171,`Be clear, concise, and actionable as Alert messages must convey essential information quickly and tell the user what happened and what they can do next (if anything). Always start with the key point.`),bd(),$s(172,`div`,2),wN(173,`Match the message to the severity level as each severity level should express an appropriate tone:`),bd(),$s(174,`ul`),wN(175,`
`),$s(176,`li`)(177,`strong`),wN(178,`Information and Tip:`),bd(),wN(179,` neutral, factual.`),bd(),wN(180,`
`),$s(181,`li`)(182,`strong`),wN(183,`Success:`),bd(),wN(184,` positive, reassuring.`),bd(),wN(185,`
`),$s(186,`li`)(187,`strong`),wN(188,`Warning:`),bd(),wN(189,` cautious but calm.`),bd(),wN(190,`
`),$s(191,`li`)(192,`strong`),wN(193,`Error:`),bd(),wN(194,` direct and urgent, without creating panic.`),bd(),wN(195,`
`),bd(),wN(196,`
`),$s(197,`div`,2),wN(198,`Avoid exaggeration. Let the component's color and icon do part of the work. Keep in mind that the component already expresses the severity visually. Don't write "Error:" or "Warning:" in the message.`),bd(),$s(199,`div`,2),wN(200,`Use one or two sentences maximum. Alerts are not documentation or long explanations.`),bd(),Nv(201,`df-demo-alert-ux-guidelines`)),r&2&&(Sv(`title`,i.f1),ib(),Sv(`containmode`,i.f6)(`url`,i.f7)(`darkurl`,i.f8)(`alt`,i.f9)(`widthpx`,i.f10)(`heightpx`,i.f11)(`widthpct`,i.f12),ib(45),Sv(`title`,i.f2),ib(7),Sv(`containmode`,i.f6)(`url`,i.f13)(`darkurl`,i.f14)(`alt`,i.f15)(`widthpx`,i.f10)(`heightpx`,i.f16)(`widthpct`,i.f12),ib(35),Sv(`containmode`,i.f6)(`url`,i.f17)(`darkurl`,i.f18)(`alt`,i.f19)(`widthpx`,i.f10)(`heightpx`,i.f20)(`widthpct`,i.f12),ib(32),Sv(`containmode`,i.f6)(`url`,i.f21)(`darkurl`,i.f22)(`alt`,i.f23)(`widthpx`,i.f10)(`heightpx`,i.f24)(`widthpct`,i.f12),ib(25),Sv(`title`,i.f3),ib(20),Sv(`containmode`,i.f6)(`url`,i.f25)(`darkurl`,i.f26)(`alt`,i.f27)(`widthpx`,i.f10)(`heightpx`,i.f28)(`widthpct`,i.f12),ib(),Sv(`title`,i.f4),ib(3),Sv(`title`,i.f5))},dependencies:[r,h$1,c,_,h,o],encapsulation:2})}};export{s as default};