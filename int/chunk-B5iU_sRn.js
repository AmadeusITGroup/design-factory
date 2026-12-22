import{t as o}from"./chunk-v8uLUJDT.js";import{r as h,t as _}from"./chunk-CcpUnz7b.js";import{t as c}from"./chunk-CnZ3urIL.js";import{t as P}from"./chunk-BwJ247_I.js";import{t as r$1}from"./chunk-CQHrLq16.js";import{Pa as Nv,Ui as $s,Us as sM,Wo as bd,ai as h$1,ms as ib,tc as wN,to as Sv}from"./main-WIK64QJT.js";var r=class d{constructor(){this.f1=`Anatomy`;this.f2=`Status`;this.f3=`Actions`;this.f4=`Dismissal and timing`;this.f5=`Placement and size`;this.f6=`Content/UX writing guidelines`;this.f7=``;this.f8=`assets/img/components/toast/guidelines/anatomy_light.webp`;this.f9=`assets/img/components/toast/guidelines/anatomy_dark.webp`;this.f10=`Anatomy of the toast`;this.f11=`1020`;this.f12=`574`;this.f13=`100`;this.f14=`assets/img/components/toast/guidelines/status_light.webp`;this.f15=`assets/img/components/toast/guidelines/status_dark.webp`;this.f16=`Toast status`;this.f17=`570`;this.f18=`656`;this.f19=`assets/img/components/toast/guidelines/actions_light.webp`;this.f20=`assets/img/components/toast/guidelines/actions_dark.webp`;this.f21=`Toast actions`;this.f22=`830`;this.f23=`512`;this.f24=`assets/img/components/toast/guidelines/close_control_light.webp`;this.f25=`assets/img/components/toast/guidelines/close_control_dark.webp`;this.f26=`Toast close control`;this.f27=`1070`;this.f28=`info`;this.f29=`Responsive toast widths`}static{this.ɵfac=function(s){return new(s||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`md-route-components-toast-guidelines`]],decls:175,vars:36,consts:[[3,`title`],[3,`containmode`,`url`,`darkurl`,`alt`,`widthpx`,`heightpx`,`widthpct`],[1,`mb-5`],[1,`mt-8`,`mb-6`],[3,`type`,`title`]],template:function(s,i){s&1&&(Nv(0,`df-portal-common-title`,0)(1,`df-md-img`,1),$s(2,`ul`),wN(3,`
`),$s(4,`li`)(5,`strong`),wN(6,`Icon (1):`),bd(),wN(7,` indicates status through shape and color.`),bd(),wN(8,`
`),$s(9,`li`)(10,`strong`),wN(11,`Message (2):`),bd(),wN(12,` States what happened in clear, concise language. The message should be understandable without additional context.`),bd(),wN(13,`
`),$s(14,`li`)(15,`strong`),wN(16,`Action (3):`),bd(),wN(17,` Optional. A directly related, lightweight action that can be completed in one step (e.g. Undo, Retry, View details). Present only when relevant.`),bd(),wN(18,`
`),$s(19,`li`)(20,`strong`),wN(21,`Close control (4):`),bd(),wN(22,` Optional. Lets people dismiss the Toast when the message contains an action, requires more reading time, or should remain visible until actively dismissed.`),bd(),wN(23,`
`),bd(),wN(24,`
`),Nv(25,`df-portal-common-title`,0),$s(26,`div`,2),wN(27,`There are four Toast status types: `),$s(28,`strong`),wN(29,`Success, Information, Warning, and Danger`),bd(),wN(30,`. Each status communicates a specific meaning and helps users quickly understand the nature of the notification.`),bd(),Nv(31,`df-md-img`,1)(32,`df-portal-common-title`,0),$s(33,`div`,2),wN(34,`The action is entirely optional. Add one only when it helps the user immediately respond to the event that triggered the Toast. It must be directly related to that event. Good examples are Undo, Retry, and View details.`),bd(),Nv(35,`df-md-img`,1),$s(36,`df-md-col-2`),wN(37,`
`),$s(38,`df-md-dos`)(39,`ul`),wN(40,`
`),$s(41,`li`),wN(42,`Keep actions `),$s(43,`strong`),wN(44,`simple and lightweight`),bd(),wN(45,`, such as Undo, Retry, Refresh, Open, or View details.`),bd(),wN(46,`
`),$s(47,`li`),wN(48,`Use a `),$s(49,`strong`),wN(50,`closable Toast`),bd(),wN(51,` (close button) when actions are provided.`),bd(),wN(52,`
`),$s(53,`li`),wN(54,`Ensure actions are recoverable and non-destructive.`),bd(),wN(55,`
`),bd(),wN(56,`
`),bd(),wN(57,`
`),$s(58,`df-md-donts`)(59,`ul`),wN(60,`
`),$s(61,`li`),wN(62,`Don't provide `),$s(63,`strong`),wN(64,`more than one action`),bd(),wN(65,` (besides the option to close/dismiss) in a Toast.`),bd(),wN(66,`
`),$s(67,`li`),wN(68,`Don't place actions in a self-closing Toast if users cannot access them again after the notification disappears.`),bd(),wN(69,`
`),bd(),wN(70,`
`),bd(),wN(71,`
`),bd(),Nv(72,`df-portal-common-title`,0),$s(73,`h3`,3),wN(74,`Self closing`),bd(),$s(75,`div`,2),wN(76,`Self closing is intended for brief notifications that users can read and understand without further interaction, allowing feedback to remain lightweight and unobtrusive.`),bd(),$s(77,`df-md-col-2`),wN(78,`
`),$s(79,`df-md-dos`)(80,`ul`),wN(81,`
`),$s(82,`li`),wN(83,`Use self-closing toasts only when the `),$s(84,`strong`),wN(85,`content can be accessed`),bd(),wN(86,` in another way.`),bd(),wN(87,`
`),$s(88,`li`),wN(89,`Use self-closing for short, informational messages.`),bd(),wN(90,`
`),$s(91,`li`),wN(92,`Ensure users have `),$s(93,`strong`),wN(94,`enough time`),bd(),wN(95,` to read the message before it disappears.`),bd(),wN(96,`
`),bd(),wN(97,`
`),bd(),wN(98,`
`),$s(99,`df-md-donts`)(100,`ul`),wN(101,`
`),$s(102,`li`),wN(103,`Don't auto-close a Toast that contains an action.`),bd(),wN(104,`
`),bd(),wN(105,`
`),bd(),wN(106,`
`),bd(),$s(107,`h3`,3),wN(108,`Close control`),bd(),$s(109,`div`,2),wN(110,`A close button gives users the ability to dismiss a notification when it is `),$s(111,`strong`),wN(112,`no longer relevant`),bd(),wN(113,`. By putting dismissal in the user's hands, it supports flexibility and helps ensure the notification remains available for as long as needed without interrupting the current task.`),bd(),Nv(114,`df-md-img`,1),$s(115,`df-md-col-2`),wN(116,`
`),$s(117,`df-md-dos`)(118,`ul`),wN(119,`
`),$s(120,`li`),wN(121,`Provide a close button when users may need additional time to read or review the notification.`),bd(),wN(122,`
`),$s(123,`li`),wN(124,`Use a close button when a Toast contains an action.`),bd(),wN(125,`
`),bd(),wN(126,`
`),bd(),wN(127,`
`),$s(128,`df-md-donts`)(129,`ul`),wN(130,`
`),$s(131,`li`),wN(132,`Don't place critical information in a Toast that users can accidentally dismiss. Use an Alert or Modal instead.`),bd(),wN(133,`
`),bd(),wN(134,`
`),bd(),wN(135,`
`),bd(),Nv(136,`df-portal-common-title`,0),$s(137,`div`,2),wN(138,`Place Toasts consistently where they remain noticeable without covering the task, navigation, or important controls. Keep them visually separate from page content and close to the context when practical.`),bd(),$s(139,`df-md-col-2`),wN(140,`
`),$s(141,`df-md-dos`)(142,`ul`),wN(143,`
`),$s(144,`li`),wN(145,`Use a predictable, consistent location throughout the product.`),bd(),wN(146,`
`),$s(147,`li`),wN(148,`Ensure the Toast remains visible above surrounding content without blocking essential controls.`),bd(),wN(149,`
`),bd(),wN(150,`
`),bd(),wN(151,`
`),$s(152,`df-md-donts`)(153,`ul`),wN(154,`
`),$s(155,`li`),wN(156,`Don't use Toasts as persistent status indicators. Use an Alert instead.`),bd(),wN(157,`
`),bd(),wN(158,`
`),bd(),wN(159,`
`),bd(),$s(160,`div`,2),wN(161,`By default, `),$s(162,`strong`),wN(163,`Toast should adapt their width to their content`),bd(),wN(164,`. This keeps notifications compact, readable, and proportional to the information being displayed. However, `),$s(165,`strong`),wN(166,`when multiple Toasts are grouped within a Toast container (Toaster), the container should apply responsive width constraints`),bd(),wN(167,` to preserve readability and visual consistency across devices.`),bd(),$s(168,`df-md-alert`,4)(169,`div`,2),wN(170,`Design Factory recommendation: Individual Toasts should adapt to their content. When displayed inside a Toaster, apply a maximum width of 25% of the viewport on desktop, 50% on tablet, and 100% on mobile to ensure a consistent and responsive experience.`),bd()(),Nv(171,`df-portal-common-title`,0),$s(172,`div`,2),wN(173,`Keep toast messages short and specific: one sentence that tells the user what happened, such as "Changes saved" or "Message could not be sent". Use plain language and avoid technical jargon. For actions, use a clear verb label like "Undo" or "Retry", and never rely on a toast alone for critical information that the user must act on.`),bd(),Nv(174,`df-demo-alert-ux-guidelines`)),s&2&&(Sv(`title`,i.f1),ib(),Sv(`containmode`,i.f7)(`url`,i.f8)(`darkurl`,i.f9)(`alt`,i.f10)(`widthpx`,i.f11)(`heightpx`,i.f12)(`widthpct`,i.f13),ib(24),Sv(`title`,i.f2),ib(6),Sv(`containmode`,i.f7)(`url`,i.f14)(`darkurl`,i.f15)(`alt`,i.f16)(`widthpx`,i.f17)(`heightpx`,i.f18)(`widthpct`,i.f13),ib(),Sv(`title`,i.f3),ib(3),Sv(`containmode`,i.f7)(`url`,i.f19)(`darkurl`,i.f20)(`alt`,i.f21)(`widthpx`,i.f22)(`heightpx`,i.f23)(`widthpct`,i.f13),ib(37),Sv(`title`,i.f4),ib(42),Sv(`containmode`,i.f7)(`url`,i.f24)(`darkurl`,i.f25)(`alt`,i.f26)(`widthpx`,i.f27)(`heightpx`,i.f18)(`widthpct`,i.f13),ib(22),Sv(`title`,i.f5),ib(32),Sv(`type`,i.f28)(`title`,i.f29),ib(3),Sv(`title`,i.f6))},dependencies:[r$1,h$1,c,_,h,P,o],encapsulation:2})}};export{r as default};