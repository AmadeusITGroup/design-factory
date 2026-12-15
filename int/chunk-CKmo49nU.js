import{t as o}from"./chunk-BB1sYLur.js";import{r as h,t as _}from"./chunk-BbLZUlEj.js";import{t as c}from"./chunk-ku50nXHr.js";import{t as r}from"./chunk-D8AHBVe_.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,fs as ib,ri as h$1}from"./main-QVZUXMDL.js";var d=class s{constructor(){this.f1=`Anatomy`;this.f2=`Main variants: Do/Don’t`;this.f3=`Interactions`;this.f4=`Responsive behaviour`;this.f5=`Content/UX writing guidelines`;this.f6=`/assets/img/components/modal/guidelines/anatomy_light.webp`;this.f7=`/assets/img/components/modal/guidelines/anatomy_dark.webp`;this.f8=`Modal anatomy`;this.f9=`845`;this.f10=`536`;this.f11=`100`;this.f12=`/assets/img/components/modal/guidelines/basic_light.webp`;this.f13=`/assets/img/components/modal/guidelines/basic_dark.webp`;this.f14=`Modal basic variant`;this.f15=`420`;this.f16=`/assets/img/components/modal/guidelines/scroll_light.webp`;this.f17=`/assets/img/components/modal/guidelines/scroll_dark.webp`;this.f18=`Modal scroll in body variant`;this.f19=`743`;this.f20=`/assets/img/components/modal/guidelines/informative_light.webp`;this.f21=`/assets/img/components/modal/guidelines/informative_dark.webp`;this.f22=`Modal informative variant`;this.f23=`/assets/img/components/modal/guidelines/warning_light.webp`;this.f24=`/assets/img/components/modal/guidelines/warning_dark.webp`;this.f25=`Modal warning variant`;this.f26=`/assets/img/components/modal/guidelines/error_light.webp`;this.f27=`/assets/img/components/modal/guidelines/error_dark.webp`;this.f28=`Modal error variant`;this.f29=`/assets/img/components/modal/guidelines/responsive_light.webp`;this.f30=`/assets/img/components/modal/guidelines/responsive_dark.webp`;this.f31=`Modal responsive behaviour`;this.f32=`982`}static{this.ɵfac=function(r){return new(r||s)}}static{this.ɵcmp=sM({type:s,selectors:[[`md-route-components-modal-guidelines`]],decls:253,vars:47,consts:[[3,`title`],[3,`url`,`darkurl`,`alt`,`widthpx`,`heightpx`,`widthpct`],[1,`mb-5`],[1,`mt-8`,`mb-6`],[1,`mt-7`,`mb-5`]],template:function(r,n){r&1&&(Nv(0,`df-portal-common-title`,0)(1,`df-md-img`,1),wN(2,`
\xA0`),$s(3,`div`,2)(4,`strong`),wN(5,`Title (1)`),bd(),wN(6,`: Summarises the purpose of the Modal. Should be clear and action-oriented.`),bd(),$s(7,`div`,2)(8,`strong`),wN(9,`Close button (2)`),bd(),wN(10,`: Allows the user to dismiss the Modal without completing the intended action.`),bd(),$s(11,`div`,2)(12,`strong`),wN(13,`Body (3)`),bd(),wN(14,`: Contains the main content — text, form fields, media, or other components.`),bd(),$s(15,`div`,2)(16,`strong`),wN(17,`Primary action(s) (4)`),bd(),wN(18,`: The main call to action that confirms or submits the Modal’s intent.`),bd(),$s(19,`div`,2)(20,`strong`),wN(21,`Secondary action (5)`),bd(),wN(22,`: A less prominent action, typically to cancel or dismiss without consequence.`),bd(),$s(23,`div`,2)(24,`strong`),wN(25,`Backdrop (6)`),bd(),wN(26,`: A semi-transparent overlay that dims the background, reinforces focus on the Modal, and prevents interaction with the page behind it.`),bd(),Nv(27,`df-portal-common-title`,0),$s(28,`div`,2),wN(29,`The Modal has 4 main configurations depending on the context and severity of the interaction.`),bd(),$s(30,`h3`,3),wN(31,`Basic`),bd(),$s(32,`div`,2),wN(33,`The Basic Modal is the default configuration. It displays a title, body content, and an action footer. Use it for confirmations, simple decisions, or informational prompts that require an explicit acknowledgement.`),bd(),Nv(34,`df-md-img`,1),$s(35,`df-md-col-2`),wN(36,`
`),$s(37,`df-md-dos`)(38,`ul`),wN(39,`
`),$s(40,`li`),wN(41,`Use the Basic Modal for `),$s(42,`strong`),wN(43,`single-step interactions`),bd(),wN(44,` that require a clear user decision.`),bd(),wN(45,`
`),$s(46,`li`),wN(47,`Keep body content concise `),$s(48,`strong`),wN(49,`one idea per Modal`),bd(),wN(50,`.`),bd(),wN(51,`
`),$s(52,`li`),wN(53,`Always include a cancel or dismiss option alongside the primary action.`),bd(),wN(54,`
`),bd(),wN(55,`
`),bd(),wN(56,`
`),$s(57,`df-md-donts`)(58,`ul`),wN(59,`
`),$s(60,`li`),wN(61,`Don’t use the Basic Modal for complex multi-step forms; use a dedicated page instead.`),bd(),wN(62,`
`),$s(63,`li`),wN(64,`Don’t leave out the footer actions unless the intent is purely informational and dismissal via close button alone is sufficient.`),bd(),wN(65,`
`),bd(),wN(66,`
`),bd(),wN(67,`
`),bd(),$s(68,`h3`,3),wN(69,`Scrolling body`),bd(),$s(70,`div`,2),wN(71,`The Modal body is scrollable by default when its content exceeds the available space. The header and footer remain fixed while only the body scrolls. Always ensure the scrollable area has sufficient visible content to signal scrollability to the user.`),bd(),Nv(72,`df-md-img`,1),$s(73,`df-md-col-2`),wN(74,`
`),$s(75,`df-md-dos`)(76,`ul`),wN(77,`
`),$s(78,`li`),wN(79,`Allow the Modal body to scroll when its content exceeds the available space.`),bd(),wN(80,`
`),$s(81,`li`)(82,`strong`),wN(83,`Keep the header and footer visible`),bd(),wN(84,` at all times so users retain access to actions.`),bd(),wN(85,`
`),bd(),wN(86,`
`),bd(),wN(87,`
`),$s(88,`df-md-donts`)(89,`ul`),wN(90,`
`),$s(91,`li`),wN(92,`Don’t force users to scroll through excessive content; `),$s(93,`strong`),wN(94,`stay concise`),bd(),wN(95,`.`),bd(),wN(96,`
`),$s(97,`li`),wN(98,`Don’t hide critical information below the fold without a visual scroll indicator.`),bd(),wN(99,`
`),$s(100,`li`)(101,`strong`),wN(102,`Don’t add nested scrolling regions`),bd(),wN(103,` inside the Modal body; they create competing scroll contexts.`),bd(),wN(104,`
`),bd(),wN(105,`
`),bd(),wN(106,`
`),bd(),$s(107,`h3`,3),wN(108,`Other variants: when to use which`),bd(),$s(109,`h4`,4),wN(110,`Informative`),bd(),$s(111,`div`,2),wN(112,`The Informative Modal communicates neutral contextual information that the user must acknowledge before continuing. It does not imply a critical situation. This configuration is typically triggered by system events or informational onboarding steps, not by direct user action.`),bd(),Nv(113,`df-md-img`,1),$s(114,`df-md-col-2`),wN(115,`
`),$s(116,`df-md-dos`)(117,`ul`),wN(118,`
`),$s(119,`li`),wN(120,`Use for `),$s(121,`strong`),wN(122,`tips, guidance, or feature introductions`),bd(),wN(123,` that require explicit acknowledgement.`),bd(),wN(124,`
`),$s(125,`li`),wN(126,`Pair with a single clear acknowledgement action such as "Got it" or "OK".`),bd(),wN(127,`
`),bd(),wN(128,`
`),bd(),wN(129,`
`),$s(130,`df-md-donts`)(131,`ul`),wN(132,`
`),$s(133,`li`),wN(134,`Don’t use for errors or urgent warnings (use the Warning or Error configuration instead).`),bd(),wN(135,`
`),$s(136,`li`)(137,`strong`),wN(138,`Don’t include multiple competing actions`),bd(),wN(139,`; the user should only need to acknowledge.`),bd(),wN(140,`
`),bd(),wN(141,`
`),bd(),wN(142,`
`),bd(),$s(143,`h4`,4),wN(144,`Warning`),bd(),$s(145,`div`,2),wN(146,`The Warning Modal alerts the user to a potentially harmful or irreversible action before they proceed. The visual draws immediate attention to the severity of the situation.`),bd(),Nv(147,`df-md-img`,1),$s(148,`df-md-col-2`),wN(149,`
`),$s(150,`df-md-dos`)(151,`ul`),wN(152,`
`),$s(153,`li`),wN(154,`Use when an action could lead to `),$s(155,`strong`),wN(156,`data loss, irreversible changes, or significant consequences.`),bd()(),wN(157,`
`),$s(158,`li`),wN(159,`Always offer a clear way to cancel and return safely.`),bd(),wN(160,`
`),$s(161,`li`)(162,`strong`),wN(163,`Keep the warning message concise and direct.`),bd()(),wN(164,`
`),bd(),wN(165,`
`),bd(),wN(166,`
`),$s(167,`df-md-donts`)(168,`ul`),wN(169,`
`),$s(170,`li`),wN(171,`Don't overuse the Warning variant for minor or routine confirmations, it `),$s(172,`strong`),wN(173,`loses urgency through repetition`),bd(),wN(174,`.`),bd(),wN(175,`
`),$s(176,`li`),wN(177,`Don't use Warning for informational content that carries no risk.`),bd(),wN(178,`
`),bd(),wN(179,`
`),bd(),wN(180,`
`),bd(),$s(181,`h4`,4),wN(182,`Error`),bd(),$s(183,`div`,2),wN(184,`The Error Modal signals that something has gone wrong and requires user attention before proceeding. It should communicate what failed and, where possible, provide a recovery path.`),bd(),Nv(185,`df-md-img`,1),$s(186,`df-md-col-2`),wN(187,`
`),$s(188,`df-md-dos`)(189,`ul`),wN(190,`
`),$s(191,`li`)(192,`strong`),wN(193,`Clearly describe the error`),bd(),wN(194,` in plain language.`),bd(),wN(195,`
`),$s(196,`li`),wN(197,`Provide an actionable next step: retry, contact support, or dismiss.`),bd(),wN(198,`
`),$s(199,`li`)(200,`strong`),wN(201,`Always allow the user to exit`),bd(),wN(202,` the Modal safely.`),bd(),wN(203,`
`),bd(),wN(204,`
`),bd(),wN(205,`
`),$s(206,`df-md-donts`)(207,`ul`),wN(208,`
`),$s(209,`li`),wN(210,`Don't use technical error codes without an `),$s(211,`strong`),wN(212,`easily understandable explanation`),bd(),wN(213,`.`),bd(),wN(214,`
`),$s(215,`li`),wN(216,`Don't block the user permanently, always allow a way out.`),bd(),wN(217,`
`),bd(),wN(218,`
`),bd(),wN(219,`
`),bd(),Nv(220,`df-portal-common-title`,0),$s(221,`h3`,3),wN(222,`Opening and dismissal`),bd(),$s(223,`div`,2),wN(224,`Opening: The Modal opens in response to a deliberate user action (button click, system trigger). It should not open automatically without a clear cause.`),bd(),$s(225,`div`,2),wN(226,`Positioning: The Modal is not vertically centered by default. It can be centered when necessary. The backdrop dims the background.`),bd(),$s(227,`div`,2),wN(228,`Dismissal: By default, the Modal can be dismissed via the close button in the header, the secondary action in the footer, the backdrop, or the Escape key. These dismissal paths can be disabled or guarded when the interaction requires an explicit completion action.`),bd(),$s(229,`div`,2),wN(230,`Scroll behaviour: When body content overflows, the body scrolls by default while the header and footer remain fixed.`),bd(),Nv(231,`df-portal-common-title`,0),$s(232,`div`,2),wN(233,`On mobile devices the Modal adapts to a bottom sheet anchored to the bottom of the viewport. This reduces the visual footprint of the backdrop and improves touch accessibility.`),bd(),Nv(234,`df-md-img`,1)(235,`df-portal-common-title`,0),$s(236,`div`,2),wN(237,`Write Modal titles that clearly state the intent of the interaction. Avoid vague or generic labels. Keep body content focused: one idea, one decision, one outcome.`),bd(),$s(238,`div`,2),wN(239,`For action labels:`),bd(),$s(240,`ul`),wN(241,`
`),$s(242,`li`),wN(243,`Primary action → use a verb that reflects the exact outcome ("Delete", "Confirm booking", "Save changes")`),bd(),wN(244,`
`),$s(245,`li`),wN(246,`Secondary action → use "Cancel" or "Go back" — never just "No"`),bd(),wN(247,`
`),$s(248,`li`),wN(249,`Informative close → use "Got it" or "OK" — not "Close"`),bd(),wN(250,`
`),bd(),wN(251,`
`),Nv(252,`df-demo-alert-ux-guidelines`)),r&2&&(Sv(`title`,n.f1),ib(),Sv(`url`,n.f6)(`darkurl`,n.f7)(`alt`,n.f8)(`widthpx`,n.f9)(`heightpx`,n.f10)(`widthpct`,n.f11),ib(26),Sv(`title`,n.f2),ib(7),Sv(`url`,n.f12)(`darkurl`,n.f13)(`alt`,n.f14)(`widthpx`,n.f9)(`heightpx`,n.f15)(`widthpct`,n.f11),ib(38),Sv(`url`,n.f16)(`darkurl`,n.f17)(`alt`,n.f18)(`widthpx`,n.f9)(`heightpx`,n.f19)(`widthpct`,n.f11),ib(41),Sv(`url`,n.f20)(`darkurl`,n.f21)(`alt`,n.f22)(`widthpx`,n.f9)(`heightpx`,n.f15)(`widthpct`,n.f11),ib(34),Sv(`url`,n.f23)(`darkurl`,n.f24)(`alt`,n.f25)(`widthpx`,n.f9)(`heightpx`,n.f15)(`widthpct`,n.f11),ib(38),Sv(`url`,n.f26)(`darkurl`,n.f27)(`alt`,n.f28)(`widthpx`,n.f9)(`heightpx`,n.f15)(`widthpct`,n.f11),ib(35),Sv(`title`,n.f3),ib(11),Sv(`title`,n.f4),ib(3),Sv(`url`,n.f29)(`darkurl`,n.f30)(`alt`,n.f31)(`widthpx`,n.f9)(`heightpx`,n.f32)(`widthpct`,n.f11),ib(),Sv(`title`,n.f5))},dependencies:[r,h$1,c,_,h,o],encapsulation:2})}};export{d as default};