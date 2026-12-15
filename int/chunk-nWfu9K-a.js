import{t as V}from"./chunk-Dslrk3r7.js";import"./chunk--1lTN1FF.js";import"./chunk-DW3Jm5f5.js";import{r as h,t as _}from"./chunk-BbLZUlEj.js";import{t as c}from"./chunk-ku50nXHr.js";import{t as r}from"./chunk-D8AHBVe_.js";import"./chunk-CDy5Ow4Y.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,fs as ib,ri as h$1}from"./main-QVZUXMDL.js";var s=class m{constructor(){this.f1=`General usage`;this.f2=`Related components and patterns: when to use which?`;this.f3=``;this.f4=`/assets/img/components/pagination/overview/general_usage_light.webp`;this.f5=`/assets/img/components/pagination/overview/general_usage_dark.webp`;this.f6=`Pagination general usage`;this.f7=`840`;this.f8=`200`;this.f9=`100`;this.f10=`/components/tabset`;this.f11=`/components/breadcrumb`}static{this.ɵfac=function(l){return new(l||m)}}static{this.ɵcmp=sM({type:m,selectors:[[`md-route-components-pagination-overview`]],decls:115,vars:11,consts:[[3,`title`],[3,`containmode`,`url`,`darkurl`,`alt`,`widthpx`,`heightpx`,`widthpct`],[1,`mb-5`],[1,`row`,`row-cols-1`,`row-cols-sm-2`,`row-cols-xxl-2`,`g-6`,`mb-6`],[3,`link`]],template:function(l,i){l&1&&(Nv(0,`df-portal-common-title`,0)(1,`df-md-img`,1),$s(2,`div`,2),wN(3,`Use a Pagination when you need to:`),bd(),$s(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`Split a large content into smaller manageable pages.`),bd(),wN(8,`
`),$s(9,`li`),wN(10,`Give users positional context within a long sequence of results.`),bd(),wN(11,`
`),$s(12,`li`),wN(13,`Reduce initial page load time by limiting the number of items rendered at once.`),bd(),wN(14,`
`),$s(15,`li`),wN(16,`Allow direct navigation to a specific page rather than sequential scrolling.`),bd(),wN(17,`
`),bd(),wN(18,`
`),$s(19,`df-md-col-2`),wN(20,`
`),$s(21,`df-md-dos`)(22,`ul`),wN(23,`
`),$s(24,`li`),wN(25,`Use the Pagination `),$s(26,`strong`),wN(27,`consistently across all pages`),bd(),wN(28,` to maintain a predictable layout.`),bd(),wN(29,`
`),$s(30,`li`),wN(31,`Always `),$s(32,`strong`),wN(33,`show the current page number highlighted`),bd(),wN(34,` so users know where they are.`),bd(),wN(35,`
`),$s(36,`li`),wN(37,`Always keep a maximum of 10 list item per page.`),bd(),wN(38,`
`),bd(),wN(39,`
`),bd(),wN(40,`
`),$s(41,`df-md-donts`)(42,`ul`),wN(43,`
`),$s(44,`li`),wN(45,`Don't combine with `),$s(46,`strong`),wN(47,`infinite scroll on the same content set`),bd(),wN(48,`, it creates conflicting navigation models.`),bd(),wN(49,`
`),$s(50,`li`),wN(51,`Don't `),$s(52,`strong`),wN(53,`hide the previous/next navigation buttons`),bd(),wN(54,`, they provide essential directional context.`),bd(),wN(55,`
`),bd(),wN(56,`
`),bd(),wN(57,`
`),bd(),Nv(58,`df-portal-common-title`,0),$s(59,`div`,2),wN(60,`The `),$s(61,`strong`),wN(62,`Pagination`),bd(),wN(63,` splits content across numbered pages, giving users access to any position. Unlike a `),$s(64,`strong`),wN(65,`Tabset`),bd(),wN(66,`, which organises distinct content categories side by side, the `),$s(67,`strong`),wN(68,`Pagination`),bd(),wN(69,` divides one continuous content into comparable-sized chunks.`),bd(),$s(70,`div`,2),wN(71,`A `),$s(72,`strong`),wN(73,`Table`),bd(),wN(74,` with built-in sorting and filtering addresses large data scenarios in a single view. You can combine a `),$s(75,`strong`),wN(76,`Table`),bd(),wN(77,` with `),$s(78,`strong`),wN(79,`Pagination`),bd(),wN(80,` when the dataset is too large for a single render - the `),$s(81,`strong`),wN(82,`Table`),bd(),wN(83,` handles display and sorting while `),$s(84,`strong`),wN(85,`Pagination`),bd(),wN(86,` manages the page splitting.`),bd(),$s(87,`div`,2)(88,`strong`),wN(89,`Breadcrumb`),bd(),wN(90,` tracks the user's hierarchical position within a site structure rather than their position within a content sequence. Choose `),$s(91,`strong`),wN(92,`Pagination`),bd(),wN(93,` when users need to jump to arbitrary positions in a long, homogeneous list rather than navigate between site levels.`),bd(),$s(94,`div`,2),wN(95,`A `),$s(96,`strong`),wN(97,`Stepper`),bd(),wN(98,` guides users through a linear, multi-step process in a fixed sequence. Unlike `),$s(99,`strong`),wN(100,`Pagination`),bd(),wN(101,`, which allows free navigation to any page, a `),$s(102,`strong`),wN(103,`Stepper`),bd(),wN(104,` enforces a defined order - use it for wizards and forms, not for browsing paginated content.`),bd(),$s(105,`div`,3),wN(106,`
`),Nv(107,`df-md-card`,4),wN(108,`
`),Nv(109,`df-md-card`,4),wN(110,`
`),wN(111,`
`),wN(112,`
`),wN(113,`
`),wN(114,`
`),bd()),l&2&&(Sv(`title`,i.f1),ib(),Sv(`containmode`,i.f3)(`url`,i.f4)(`darkurl`,i.f5)(`alt`,i.f6)(`widthpx`,i.f7)(`heightpx`,i.f8)(`widthpct`,i.f9),ib(57),Sv(`title`,i.f2),ib(49),Sv(`link`,i.f10),ib(2),Sv(`link`,i.f11))},dependencies:[r,h$1,c,_,h,V],encapsulation:2})}};export{s as default};