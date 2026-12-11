import{t as r}from"./chunk-B_nwdTiF.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,fs as ib,ri as h}from"./main-ICBTC4J6.js";var o=class m{constructor(){this.f1=`Label association`;this.f2=`Required field indication`;this.f3=`Error and help text announcement`;this.f4=`Reading order`;this.f5=`Orientation considerations`;this.f6=``;this.f7=`/assets/img/components/form-field/accessibility/label_association_example1_light.webp`;this.f8=`/assets/img/components/form-field/accessibility/label_association_example1_dark.webp`;this.f9=`Label association example 1`;this.f10=`784`;this.f11=`264`;this.f12=`100`;this.f13=`/assets/img/components/form-field/accessibility/label_association_example2_light.webp`;this.f14=`/assets/img/components/form-field/accessibility/label_association_example2_dark.webp`;this.f15=`Label association example 2`;this.f16=`/assets/img/components/form-field/accessibility/label_association_example3_light.webp`;this.f17=`/assets/img/components/form-field/accessibility/label_association_example3_dark.webp`;this.f18=`Label association example 3`;this.f19=`/assets/img/components/form-field/accessibility/required_field_example_light.webp`;this.f20=`/assets/img/components/form-field/accessibility/required_field_example_dark.webp`;this.f21=`Required field indicator example 1`;this.f22=`728`;this.f23=`/assets/img/components/form-field/accessibility/required_field_example2_light.webp`;this.f24=`/assets/img/components/form-field/accessibility/required_field_example2_dark.webp`;this.f25=`Required field indicator example 2`;this.f26=`/assets/img/components/form-field/accessibility/error_help_text_example_light.webp`;this.f27=`/assets/img/components/form-field/accessibility/error_help_text_example_dark.webp`;this.f28=`Error and help text example 1`;this.f29=`888`;this.f30=`376`;this.f31=`/assets/img/components/form-field/accessibility/error_help_text_example2_light.webp`;this.f32=`/assets/img/components/form-field/accessibility/error_help_text_example2_dark.webp`;this.f33=`Error and help text example 2`;this.f34=`/assets/img/components/form-field/accessibility/reading_order_example_light.webp`;this.f35=`/assets/img/components/form-field/accessibility/reading_order_example_dark.webp`;this.f36=`Reading order example`;this.f37=`1952`;this.f38=`486`;this.f39=`/assets/img/components/form-field/accessibility/keyboard_focus_example_light.webp`;this.f40=`/assets/img/components/form-field/accessibility/keyboard_focus_example_dark.webp`;this.f41=`Orientation considerations example`;this.f42=`2220`;this.f43=`460`}static{this.ɵfac=function(d){return new(d||m)}}static{this.ɵcmp=sM({type:m,selectors:[[`md-route-components-form-field-accessibility`]],decls:227,vars:68,consts:[[3,`title`],[1,`mt-7`,`mb-5`],[1,`mb-5`],[2,`width`,`100%`,`border-collapse`,`collapse`,`table-layout`,`fixed`],[2,`padding`,`0 24px 0 0`,`vertical-align`,`top`],[3,`containmode`,`url`,`darkurl`,`alt`,`widthpx`,`heightpx`,`widthpct`],[2,`padding`,`0`,`vertical-align`,`top`],[2,`padding`,`12px 24px 0 0`,`vertical-align`,`top`],[2,`padding`,`12px 0 0 0`,`vertical-align`,`top`]],template:function(d,i){d&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`h4`,1),wN(2,`Programmatic label`),bd(),$s(3,`ul`),wN(4,`
`),$s(5,`li`),wN(6,`Every Form Field must have a `),$s(7,`strong`),wN(8,`visible label`),bd(),wN(9,` programmatically associated with its input via a `),$s(10,`strong`),wN(11,`for/id link`),bd(),wN(12,`. When the label is visible (the default), this association is automatic.`),bd(),wN(13,`
`),$s(14,`li`)(15,`strong`),wN(16,`Clicking the label should transfer focus`),bd(),wN(17,` to the input area.`),bd(),wN(18,`
`),bd(),wN(19,`
`),$s(20,`div`,2),wN(21,`When the label is visually hidden, an `),$s(22,`strong`),wN(23,`aria-label`),bd(),wN(24,` or `),$s(25,`strong`),wN(26,`aria-labelledby`),bd(),wN(27,` attribute must be provided on the input to preserve `),$s(28,`strong`),wN(29,`screen reader access`),bd(),wN(30,`.`),bd(),$s(31,`table`,3),wN(32,`
  `),$s(33,`tbody`),wN(34,`
    `),$s(35,`tr`),wN(36,`
      `),$s(37,`td`,4),wN(38,`
        `),Nv(39,`df-md-img`,5),wN(40,`
      `),bd(),wN(41,`
      `),$s(42,`td`,4),wN(43,`
        `),Nv(44,`df-md-img`,5),wN(45,`
      `),bd(),wN(46,`
      `),$s(47,`td`,6),wN(48,`
        `),Nv(49,`df-md-img`,5),wN(50,`
      `),bd(),wN(51,`
    `),bd(),wN(52,`
    `),$s(53,`tr`),wN(54,`
      `),$s(55,`td`,7),wN(56,`
        Visible label: "Email address"`),Nv(57,`br`),wN(58,`
        -> SR reads: "Email address, text input"
      `),bd(),wN(59,`
      `),$s(60,`td`,7),wN(61,`
        Hidden label + aria-label="Search flights"`),Nv(62,`br`),wN(63,`
        -> SR reads: "Search flights, text input"
      `),bd(),wN(64,`
      `),$s(65,`td`,8),wN(66,`
        aria-labelledby pointing to section heading`),Nv(67,`br`),wN(68,`
        -> SR reads: "Booking reference, text input"
      `),bd(),wN(69,`
    `),bd(),wN(70,`
  `),bd(),wN(71,`
`),bd(),Nv(72,`df-portal-common-title`,0),$s(73,`div`,2),wN(74,`When a field is mandatory, the `),$s(75,`strong`),wN(76,`asterisk (*)`),bd(),wN(77,` next to the label provides a `),$s(78,`strong`),wN(79,`visual cue`),bd(),wN(80,`. The corresponding input element must also carry `),$s(81,`strong`),wN(82,`aria-required="true"`),bd(),wN(83,` so assistive technologies announce the field as required.`),bd(),$s(84,`div`,2)(85,`strong`),wN(86,`Visual indicator`),bd(),wN(87,`:
Label "*" + asterisk next to the label text`),bd(),$s(88,`div`,2)(89,`strong`),wN(90,`Programmatic indicator`),bd(),wN(91,`:
aria-required="true" on the input element`),bd(),$s(92,`div`,2),wN(93,`The "Mandatory" text note at the top or bottom of a form should be read first, before users reach individual fields.`),bd(),$s(94,`table`,3),wN(95,`
  `),$s(96,`tbody`),wN(97,`
  `),$s(98,`tr`),wN(99,`
    `),$s(100,`td`,4),wN(101,`
      `),Nv(102,`df-md-img`,5),wN(103,`
    `),bd(),wN(104,`
    `),$s(105,`td`,6),wN(106,`
      `),Nv(107,`df-md-img`,5),wN(108,`
    `),bd(),wN(109,`
  `),bd(),wN(110,`
  `),$s(111,`tr`),wN(112,`
    `),$s(113,`td`,7),wN(114,`
      Required (*) + aria-required="true"`),Nv(115,`br`),wN(116,`
      -> SR reads: "First name, required, text input"
    `),bd(),wN(117,`
    `),$s(118,`td`,8),wN(119,`
      Optional (no *), no aria-required`),Nv(120,`br`),wN(121,`
      -> SR reads: "Middle name, text input"
    `),bd(),wN(122,`
  `),bd(),wN(123,`
  `),bd(),wN(124,`
`),bd(),Nv(125,`df-portal-common-title`,0),$s(126,`div`,2),wN(127,`Error and help text must be programmatically tied to the input so assistive technologies announce context at the right time.`),bd(),$s(128,`ul`),wN(129,`
`),$s(130,`li`),wN(131,`Use `),$s(132,`strong`),wN(133,`aria-describedby`),bd(),wN(134,` to connect the input with help and error messages.`),bd(),wN(135,`
`),$s(136,`li`),wN(137,`Keep the message order consistent: `),$s(138,`strong`),wN(139,`error text first`),bd(),wN(140,`, then `),$s(141,`strong`),wN(142,`help text`),bd(),wN(143,` when validation fails.`),bd(),wN(144,`
`),$s(145,`li`),wN(146,`Keep messages concise, specific, and actionable.`),bd(),wN(147,`
`),bd(),wN(148,`
`),$s(149,`table`,3),wN(150,`
  `),$s(151,`tbody`),wN(152,`
  `),$s(153,`tr`),wN(154,`
    `),$s(155,`td`,4),wN(156,`
      `),Nv(157,`df-md-img`,5),wN(158,`
    `),bd(),wN(159,`
    `),$s(160,`td`,6),wN(161,`
      `),Nv(162,`df-md-img`,5),wN(163,`
    `),bd(),wN(164,`
  `),bd(),wN(165,`
  `),$s(166,`tr`),wN(167,`
    `),$s(168,`td`,7),wN(169,`
      Required (*) + aria-required="true"`),Nv(170,`br`),wN(171,`
      -> SR reads: "First name, required, text input"
    `),bd(),wN(172,`
    `),$s(173,`td`,8),wN(174,`
      Optional (no *), no aria-required`),Nv(175,`br`),wN(176,`
      -> SR reads: "Middle name, text input"
    `),bd(),wN(177,`
  `),bd(),wN(178,`
  `),bd(),wN(179,`
`),bd(),Nv(180,`df-portal-common-title`,0),$s(181,`div`,2),wN(182,`Screen readers should read the Form Field elements in this order:`),bd(),$s(183,`ol`),wN(184,`
`),$s(185,`li`)(186,`strong`),wN(187,`Label text`),bd()(),wN(188,`
`),$s(189,`li`)(190,`strong`),wN(191,`Input type and current value`),bd(),wN(192,` (or placeholder)`),bd(),wN(193,`
`),$s(194,`li`)(195,`strong`),wN(196,`Required state`),bd(),wN(197,` (if applicable)`),bd(),wN(198,`
`),$s(199,`li`)(200,`strong`),wN(201,`Error message, then help text`),bd(),wN(202,` (via aria-describedby)`),bd(),wN(203,`
`),bd(),wN(204,`
`),Nv(205,`df-md-img`,5)(206,`df-portal-common-title`,0),$s(207,`div`,2),wN(208,`In `),$s(209,`strong`),wN(210,`vertical orientation`),bd(),wN(211,`, the `),$s(212,`strong`),wN(213,`DOM order naturally matches the visual order`),bd(),wN(214,` (label -> input -> help/error).
In `),$s(215,`strong`),wN(216,`horizontal orientation`),bd(),wN(217,`, ensure the `),$s(218,`strong`),wN(219,`label remains before the input in the DOM`),bd(),wN(220,` even though they sit side by side visually.`),bd(),$s(221,`div`,2),wN(222,`Screen readers follow `),$s(223,`strong`),wN(224,`DOM order, not visual position`),bd(),wN(225,`. Use CSS (e.g. Flexbox or Grid) for visual layout rather than changing the source order.`),bd(),Nv(226,`df-md-img`,5)),d&2&&(Sv(`title`,i.f1),ib(39),Sv(`containmode`,i.f6)(`url`,i.f7)(`darkurl`,i.f8)(`alt`,i.f9)(`widthpx`,i.f10)(`heightpx`,i.f11)(`widthpct`,i.f12),ib(5),Sv(`containmode`,i.f6)(`url`,i.f13)(`darkurl`,i.f14)(`alt`,i.f15)(`widthpx`,i.f10)(`heightpx`,i.f11)(`widthpct`,i.f12),ib(5),Sv(`containmode`,i.f6)(`url`,i.f16)(`darkurl`,i.f17)(`alt`,i.f18)(`widthpx`,i.f10)(`heightpx`,i.f11)(`widthpct`,i.f12),ib(23),Sv(`title`,i.f2),ib(30),Sv(`containmode`,i.f6)(`url`,i.f19)(`darkurl`,i.f20)(`alt`,i.f21)(`widthpx`,i.f22)(`heightpx`,i.f11)(`widthpct`,i.f12),ib(5),Sv(`containmode`,i.f6)(`url`,i.f23)(`darkurl`,i.f24)(`alt`,i.f25)(`widthpx`,i.f22)(`heightpx`,i.f11)(`widthpct`,i.f12),ib(18),Sv(`title`,i.f3),ib(32),Sv(`containmode`,i.f6)(`url`,i.f26)(`darkurl`,i.f27)(`alt`,i.f28)(`widthpx`,i.f29)(`heightpx`,i.f30)(`widthpct`,i.f12),ib(5),Sv(`containmode`,i.f6)(`url`,i.f31)(`darkurl`,i.f32)(`alt`,i.f33)(`widthpx`,i.f29)(`heightpx`,i.f30)(`widthpct`,i.f12),ib(18),Sv(`title`,i.f4),ib(25),Sv(`containmode`,i.f6)(`url`,i.f34)(`darkurl`,i.f35)(`alt`,i.f36)(`widthpx`,i.f37)(`heightpx`,i.f38)(`widthpct`,i.f12),ib(),Sv(`title`,i.f5),ib(20),Sv(`containmode`,i.f6)(`url`,i.f39)(`darkurl`,i.f40)(`alt`,i.f41)(`widthpx`,i.f42)(`heightpx`,i.f43)(`widthpct`,i.f12))},dependencies:[r,h],encapsulation:2})}};export{o as default};