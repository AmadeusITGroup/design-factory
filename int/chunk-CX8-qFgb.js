import{t as p}from"./chunk-D9wNlx6c.js";import{t as r}from"./chunk-DTZ9i6Vn.js";import{Pa as Nv,Ui as $s,Us as sM,Wo as bd,ms as ib,tc as wN,to as Sv}from"./main-SGWUJFZ6.js";var m=class d{constructor(){this.f1=`Introduction`;this.f2=`How to add Waves of Progress`;this.f3=`@Component({
  selector: 'df-demo-help-component',
  imports: [DfWavesOfProgressDirective],
  ...
})
export class DfDemoComponent { ... }`;this.f4=`typescript`;this.f5=`<div dfWavesOfProgress="arrowUp">...</div>
<div color="dark-sky" dfWavesOfProgress="arrowRight">...</div>
<div [color]="['#fff', '#000']" dfWavesOfProgress="circleDiagonal">...</div>`;this.f6=`html`}static{this.ɵfac=function(r){return new(r||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`md-route-components-waves-of-progress-deprecated-overview`]],decls:138,vars:6,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`]],template:function(r,n){r&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`The `),$s(3,`strong`),wN(4,`waves of progress`),bd(),wN(5,` are a distinct Amadeus branding element. They inject our identity with a
sense of fluid movement that gives form to the pulse of travel and progressive technology. The element's
flexibility is perfect for a decorative usage, a banner and more.`),bd(),Nv(6,`df-portal-common-title`,0),$s(7,`div`,1),wN(8,`In order to use the `),$s(9,`strong`),wN(10,`waves of progress`),bd(),wN(11,` directly into you app you need to add the wave of
progress `),$s(12,`em`),wN(13,`directive`),bd(),wN(14,` and specify the `),$s(15,`em`),wN(16,`color`),bd(),wN(17,` to use.`),bd(),$s(18,`div`,1),wN(19,`First add the `),$s(20,`em`),wN(21,`directive`),bd(),wN(22,` to the imports in your angular component.`),bd(),Nv(23,`df-portal-common-code`,2),$s(24,`div`,1),wN(25,`The `),$s(26,`em`),wN(27,`directive`),bd(),wN(28,` has two input:`),bd(),$s(29,`ol`),wN(30,`
`),$s(31,`li`),wN(32,`the `),$s(33,`code`),wN(34,`type`),bd(),wN(35,` of `),$s(36,`em`),wN(37,`wave of progress`),bd()(),wN(38,`
`),$s(39,`li`),wN(40,`the brand `),$s(41,`code`),wN(42,`color`),bd(),wN(43,` of `),$s(44,`em`),wN(45,`wave of progress`),bd()(),wN(46,`
`),bd(),wN(47,`
`),$s(48,`div`,1),wN(49,`The type of wave is one of the following:`),bd(),$s(50,`ul`),wN(51,`
`),$s(52,`li`),wN(53,`circleDiagonal`),bd(),wN(54,`
`),$s(55,`li`),wN(56,`circleUp`),bd(),wN(57,`
`),$s(58,`li`),wN(59,`arrowRight`),bd(),wN(60,`
`),$s(61,`li`),wN(62,`arrowUp`),bd(),wN(63,`
`),bd(),wN(64,`
`),$s(65,`div`,1),wN(66,`The `),$s(67,`code`),wN(68,`color`),bd(),wN(69,` is made as a combination of `),$s(70,`code`),wN(71,`tonality`),bd(),wN(72,` and `),$s(73,`code`),wN(74,`color`),bd(),wN(75,`:`),$s(76,`code`),wN(77,`[tonality]-[color]`),bd(),wN(78,` where `),$s(79,`code`),wN(80,`tonality`),bd(),wN(81,` can be one of the following:`),bd(),$s(82,`ul`),wN(83,`
`),$s(84,`li`),wN(85,`dark`),bd(),wN(86,`
`),$s(87,`li`),wN(88,`vivid`),bd(),wN(89,`
`),$s(90,`li`),wN(91,`light`),bd(),wN(92,`
`),bd(),wN(93,`
`),$s(94,`div`,1),wN(95,`And the `),$s(96,`code`),wN(97,`[color]`),bd(),wN(98,` can be one of the following:`),bd(),$s(99,`ul`),wN(100,`
`),$s(101,`li`),wN(102,`sky`),bd(),wN(103,`
`),$s(104,`li`),wN(105,`crimson`),bd(),wN(106,`
`),$s(107,`li`),wN(108,`pumpkin`),bd(),wN(109,`
`),$s(110,`li`),wN(111,`forest`),bd(),wN(112,`
`),$s(113,`li`),wN(114,`canary`),bd(),wN(115,`
`),$s(116,`li`),wN(117,`fuchsia`),bd(),wN(118,`
`),$s(119,`li`),wN(120,`violet`),bd(),wN(121,`
`),bd(),wN(122,`
`),$s(123,`div`,1),wN(124,`As an alternative is also possible to provide as color an array of two string with hex values (eg. `),$s(125,`code`),wN(126,`['#fff', '#000']`),bd(),wN(127,`): the first color will be the background color while the second will be the line
color.`),bd(),$s(128,`div`,1),wN(129,`If not provided the default color is `),$s(130,`code`),wN(131,`dark-sky`),bd()(),Nv(132,`df-portal-common-code`,2),$s(133,`div`,1),wN(134,`The directive will automatically take the SVG corresponding to the specified wave type and match the colors set
by the `),$s(135,`code`),wN(136,`color`),bd(),wN(137,` input.`),bd()),r&2&&(Sv(`title`,n.f1),ib(6),Sv(`title`,n.f2),ib(17),Sv(`code`,n.f3)(`language`,n.f4),ib(109),Sv(`code`,n.f5)(`language`,n.f6))},dependencies:[r,p],encapsulation:2})}};export{m as default};