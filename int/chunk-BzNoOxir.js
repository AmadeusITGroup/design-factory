import{t as r}from"./chunk-D5Brjm7t.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,fs as ib,ri as h}from"./main-EINKCQUO.js";var d=class s{constructor(){this.f1=`Correct ARIA role`;this.f2=`Announcements for dynamic content`;this.f3=`Keyboard navigation`;this.f4=`Reading order and what to read`;this.f5=`Regions or landmarks`;this.f6=`Zoom`;this.f7=`assets/img/components/accordion/accessibility/keyboardNavigation_light.webp`;this.f8=`assets/img/components/accordion/accessibility/keyboardNavigation_dark.webp`;this.f9=`Accordion first focus`;this.f10=`845`;this.f11=`237`;this.f12=`100`;this.f13=`assets/img/components/accordion/accessibility/tabKey_light.webp`;this.f14=`assets/img/components/accordion/accessibility/tabKey_dark.webp`;this.f15=`Accordion tab key navigation`;this.f16=`613`;this.f17=`assets/img/components/accordion/accessibility/enterSpace_light.webp`;this.f18=`assets/img/components/accordion/accessibility/enterSpace_dark.webp`;this.f19=`Accordion enter and space key interaction`;this.f20=`376`;this.f21=`assets/img/components/accordion/accessibility/readingOrder_light.webp`;this.f22=`assets/img/components/accordion/accessibility/readingOrder_dark.webp`;this.f23=`Accordion reading order`;this.f24=`289`}static{this.ɵfac=function(r){return new(r||s)}}static{this.ɵcmp=sM({type:s,selectors:[[`md-route-components-accordion-accessibility`]],decls:111,vars:30,consts:[[3,`title`],[1,`mb-5`],[1,`mt-8`,`mb-6`],[3,`url`,`darkurl`,`alt`,`widthpx`,`heightpx`,`widthpct`]],template:function(r,i){r&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use the correct ARIA roles to ensure assistive technologies understand the Accordion structure.`),bd(),$s(3,`div`,1),wN(4,`Each header must include:`),bd(),$s(5,`ul`),wN(6,`
`),$s(7,`li`)(8,`code`),wN(9,`aria-expanded="true|false"`),bd(),wN(10,` to indicate the state`),bd(),wN(11,`
`),$s(12,`li`)(13,`code`),wN(14,`aria-controls="[ID]"`),bd(),wN(15,` pointing to the associated panel`),bd(),wN(16,`
`),bd(),wN(17,`
`),$s(18,`div`,1),wN(19,`Each panel must use:`),bd(),$s(20,`ul`),wN(21,`
`),$s(22,`li`)(23,`code`),wN(24,`role="region"`),bd(),wN(25,` (optional but recommended for clarity)`),bd(),wN(26,`
`),$s(27,`li`)(28,`code`),wN(29,`aria-labelledby="[HEADER ID]"`),bd()(),wN(30,`
`),bd(),wN(31,`
`),Nv(32,`df-portal-common-title`,0),$s(33,`div`,1),wN(34,`When Accordions reveal or hide content, assistive technologies must be able to understand what changed.`),bd(),$s(35,`div`,1)(36,`strong`),wN(37,`Expansion / collapse:`),bd()(),$s(38,`ul`),wN(39,`
`),$s(40,`li`),wN(41,`When a panel expands, the screen reader should announce the header as: "[Title], expanded."`),bd(),wN(42,`
`),$s(43,`li`),wN(44,`When a panel collapses: "[Title], collapsed."`),bd(),wN(45,`
`),$s(46,`li`),wN(47,`Do not automatically move focus into the expanded content. Let the user navigate into it with arrow keys or virtual cursor.`),bd(),wN(48,`
`),bd(),wN(49,`
`),Nv(50,`df-portal-common-title`,0),$s(51,`h3`,2),wN(52,`First focus`),bd(),Nv(53,`df-md-img`,3),$s(54,`div`,1),wN(55,`The first focusable element inside the Accordion should always be the first header.`),bd(),$s(56,`h3`,2),wN(57,`Tab key`),bd(),$s(58,`ul`),wN(59,`
`),$s(60,`li`),wN(61,`Tab → moves to the next focusable header or action button.`),bd(),wN(62,`
`),$s(63,`li`),wN(64,`Headers must be reachable regardless of expanded or collapsed state.`),bd(),wN(65,`
`),$s(66,`li`),wN(67,`Content inside a panel is only tabbable if the panel is open and contains focusable elements (links, buttons, inputs).`),bd(),wN(68,`
`),bd(),wN(69,`
`),Nv(70,`df-md-img`,3),$s(71,`h3`,2),wN(72,`Enter / Space`),bd(),$s(73,`ul`),wN(74,`
`),$s(75,`li`),wN(76,`On a header: toggles expand/collapse.`),bd(),wN(77,`
`),$s(78,`li`),wN(79,`In Radio mode: sets the selected item (closes the previously selected one).`),bd(),wN(80,`
`),$s(81,`li`),wN(82,`On a button: activates the button without toggling the panel.`),bd(),wN(83,`
`),bd(),wN(84,`
`),Nv(85,`df-md-img`,3)(86,`df-portal-common-title`,0)(87,`df-md-img`,3),$s(88,`div`,1),wN(89,`Screen Readers should read:
[type of the element], [text of the element], [state of the element], [selection status] - selected or not selected-`),bd(),$s(90,`ol`),wN(91,`
`),$s(92,`li`),wN(93,`Header Title`),bd(),wN(94,`
`),$s(95,`li`),wN(96,`Subtitle (if present)`),bd(),wN(97,`
`),$s(98,`li`),wN(99,`Action button (if applicable)`),bd(),wN(100,`
`),$s(101,`li`),wN(102,`Expanded content`),bd(),wN(103,`
`),bd(),wN(104,`
`),Nv(105,`df-portal-common-title`,0),$s(106,`div`,1),wN(107,`Screen Reader should announce this region as Accordion`),bd(),Nv(108,`df-portal-common-title`,0),$s(109,`div`,1),wN(110,`For users who zoom up to 300%, apply the responsiveness behaviour of the component.`),bd()),r&2&&(Sv(`title`,i.f1),ib(32),Sv(`title`,i.f2),ib(18),Sv(`title`,i.f3),ib(3),Sv(`url`,i.f7)(`darkurl`,i.f8)(`alt`,i.f9)(`widthpx`,i.f10)(`heightpx`,i.f11)(`widthpct`,i.f12),ib(17),Sv(`url`,i.f13)(`darkurl`,i.f14)(`alt`,i.f15)(`widthpx`,i.f10)(`heightpx`,i.f16)(`widthpct`,i.f12),ib(15),Sv(`url`,i.f17)(`darkurl`,i.f18)(`alt`,i.f19)(`widthpx`,i.f10)(`heightpx`,i.f20)(`widthpct`,i.f12),ib(),Sv(`title`,i.f4),ib(),Sv(`url`,i.f21)(`darkurl`,i.f22)(`alt`,i.f23)(`widthpx`,i.f10)(`heightpx`,i.f24)(`widthpct`,i.f12),ib(18),Sv(`title`,i.f5),ib(3),Sv(`title`,i.f6))},dependencies:[r,h],encapsulation:2})}};export{d as default};