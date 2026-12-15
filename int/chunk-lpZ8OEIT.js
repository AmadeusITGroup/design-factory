import{t as V}from"./chunk-Dslrk3r7.js";import"./chunk--1lTN1FF.js";import"./chunk-DW3Jm5f5.js";import{r as h,t as _}from"./chunk-BbLZUlEj.js";import{t as c}from"./chunk-ku50nXHr.js";import{t as r}from"./chunk-D8AHBVe_.js";import"./chunk-CDy5Ow4Y.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,di as Lt,fs as ib,ri as h$1}from"./main-QVZUXMDL.js";var d=class m{constructor(){this.f1=`General usage`;this.f2=`Related components and patterns: when to use which?`;this.f3=``;this.f4=`/assets/img/components/input/overview/general_usage_light.webp`;this.f5=`/assets/img/components/input/overview/general_usage_dark.webp`;this.f6=`Input general usage`;this.f7=`610`;this.f8=`488`;this.f9=`100`;this.f10=`/components/select`;this.f11=`/components/checkbox`;this.f12=`/components/radio`;this.f13=`/patterns/form-pattern`}static{this.ɵfac=function(a){return new(a||m)}}static{this.ɵcmp=sM({type:m,selectors:[[`md-route-components-input-overview`]],decls:121,vars:13,consts:[[3,`title`],[3,`containmode`,`url`,`darkurl`,`alt`,`widthpx`,`heightpx`,`widthpct`],[1,`mb-5`],[`routerLink`,`/components/select/examples`],[1,`mt-7`,`mb-5`],[1,`row`,`row-cols-1`,`row-cols-sm-2`,`row-cols-xxl-3`,`g-6`,`mb-6`],[3,`link`]],template:function(a,i){a&1&&(Nv(0,`df-portal-common-title`,0)(1,`df-md-img`,1),$s(2,`div`,2),wN(3,`Use the Input component for any single-line text entry within a Form Field. It is the default sub-component and the most commonly used configuration.`),bd(),$s(4,`div`,2),wN(5,`Input supports different configurations:`),bd(),$s(6,`ul`),wN(7,`
`),$s(8,`li`)(9,`strong`),wN(10,`Default`),bd(),wN(11,`: plain text entry`),bd(),wN(12,`
`),$s(13,`li`)(14,`strong`),wN(15,`Password`),bd(),wN(16,`: masked characters with a visibility toggle`),bd(),wN(17,`
`),$s(18,`li`)(19,`strong`),wN(20,`Badges`),bd(),wN(21,`: tokenized multi-value entry`),bd(),wN(22,`
`),$s(23,`li`)(24,`strong`),wN(25,`Addon`),bd(),wN(26,`: prefixed or suffixed labels such as currency or units`),bd(),wN(27,`
`),$s(28,`li`)(29,`strong`),wN(30,`Dropdown`),bd(),wN(31,`: a selectable value trigger`),bd(),wN(32,`
`),$s(33,`li`)(34,`strong`),wN(35,`Multiline`),bd(),wN(36,`: multi-line text entry`),bd(),wN(37,`
`),bd(),wN(38,`
`),$s(39,`div`,2),wN(40,`Each configuration adapts its internal layout while maintaining a consistent structure within the Form Field. Input also offers optional left and right icons, a clearance button, and a focus indicator to reinforce the active state.`),bd(),$s(41,`df-md-col-2`),wN(42,`
`),$s(43,`df-md-dos`)(44,`ul`),wN(45,`
`),$s(46,`li`),wN(47,`Use Input as the default configuration in Form Field for standard text entry, such as names, emails, search queries, and URLs.`),bd(),wN(48,`
`),$s(49,`li`),wN(50,`Always provide a meaningful placeholder that hints at the expected format, for example: `),$s(51,`strong`),wN(52,`DD/MM/YYYY`),bd(),wN(53,` or `),$s(54,`strong`),wN(55,`john.doe@email.com`),bd(),wN(56,`.`),bd(),wN(57,`
`),$s(58,`li`),wN(59,`Use the Password configuration for sensitive data entry. Never display passwords in plain text by default.`),bd(),wN(60,`
`),$s(61,`li`),wN(62,`Use the Clearance button for search inputs or fields the user frequently resets.`),bd(),wN(63,`
`),bd(),wN(64,`
`),bd(),wN(65,`
`),$s(66,`df-md-donts`)(67,`ul`),wN(68,`
`),$s(69,`li`),wN(70,`Don't use Input for multi-line text. Use the `),$s(71,`strong`),wN(72,`Multiline`),bd(),wN(73,` sub-component instead.`),bd(),wN(74,`
`),$s(75,`li`),wN(76,`Don't use the Dropdown configuration when you need full select behavior with search or filtering. Use `),$s(77,`a`,3),wN(78,`Select`),bd(),wN(79,` instead.`),bd(),wN(80,`
`),$s(81,`li`),wN(82,`Don't place icons on both sides if they do not serve distinct purposes.`),bd(),wN(83,`
`),$s(84,`li`),wN(85,`Don't use the Filled configuration to display static, non-editable values. Use `),$s(86,`strong`),wN(87,`Readonly`),bd(),wN(88,` state instead.`),bd(),wN(89,`
`),bd(),wN(90,`
`),bd(),wN(91,`
`),bd(),Nv(92,`df-portal-common-title`,0),$s(93,`h4`,4),wN(94,`Components`),bd(),$s(95,`div`,2),wN(96,`Input is a sub-component of the Form Field component. It is the default configuration and the most commonly used field type. For other entry types, see the sibling sub-components below.`),bd(),$s(97,`div`,5),wN(98,`
  `),Nv(99,`df-md-card`,6),wN(100,`
  `),Nv(101,`df-md-card`,6),wN(102,`
  `),Nv(103,`df-md-card`,6),wN(104,`
  `),Nv(105,`div`),wN(106,`
  `),Nv(107,`div`),wN(108,`
`),bd(),$s(109,`h4`,4),wN(110,`Patterns`),bd(),$s(111,`div`,2),wN(112,`Input is also used as a foundation element in larger UX patterns. Use the Form pattern for guidance on field grouping, ordering, and validation behavior.`),bd(),$s(113,`div`,5),wN(114,`
  `),Nv(115,`df-md-card`,6),wN(116,`
  `),Nv(117,`div`),wN(118,`
  `),Nv(119,`div`),wN(120,`
`),bd()),a&2&&(Sv(`title`,i.f1),ib(),Sv(`containmode`,i.f3)(`url`,i.f4)(`darkurl`,i.f5)(`alt`,i.f6)(`widthpx`,i.f7)(`heightpx`,i.f8)(`widthpct`,i.f9),ib(91),Sv(`title`,i.f2),ib(7),Sv(`link`,i.f10),ib(2),Sv(`link`,i.f11),ib(2),Sv(`link`,i.f12),ib(12),Sv(`link`,i.f13))},dependencies:[r,h$1,c,_,h,Lt,V],encapsulation:2})}};export{d as default};