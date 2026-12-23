import{t as f}from"./chunk-B_KAgjWs.js";import{t as V}from"./chunk-CrMA_-Nz.js";import"./chunk-Ck6kTube.js";import"./chunk-s7s9vGNu.js";import{t as P}from"./chunk-D7XWs3e4.js";import{t as r}from"./chunk-DTZ9i6Vn.js";import"./chunk-CGwCiNQj.js";import{Ds as me,Pa as Nv,Ui as $s,Us as sM,Wo as bd,is as gS,li as f$1,ls as hS,ms as ib,pi as Lt,tc as wN,to as Sv,ys as k$}from"./main-SGWUJFZ6.js";var w=(d,m)=>m.route;function M(d,m){if(d&1&&Nv(0,`df-md-card`,1),d&2){let r=m.$implicit;Sv(`link`,r.route)}}var s=class d{constructor(){this.category=k$.required();this.components=me(()=>f$1().groups.find(m=>m.id===this.category())?.children??[])}static{this.ɵfac=function(r){return new(r||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`df-demo-a2ui-component-category`]],inputs:{category:[1,`category`]},decls:3,vars:0,consts:[[1,`row`,`row-cols-1`,`row-cols-sm-2`,`row-cols-xl-3`,`row-cols-xxl-4`,`g-6`,`mb-6`],[3,`link`]],template:function(r,i){r&1&&($s(0,`div`,0),hS(1,M,1,1,`df-md-card`,1,w),bd()),r&2&&(ib(),gS(i.components()))},dependencies:[V],encapsulation:2})}};var c=class d{constructor(){this.f1=`Category guide`;this.f2=`Actions and controls`;this.f3=`Info and feedback`;this.f4=`Containers`;this.f5=`neutral`;this.f6=`sm`;this.f7=`info`;this.f8=`success`;this.f9=`tip`;this.f10=`Design Factory catalog`;this.f11=`actions`;this.f12=`feedback`;this.f13=`containers`}static{this.ɵfac=function(r){return new(r||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`md-route-a2ui-catalog`]],decls:93,vars:17,consts:[[3,`title`],[1,`mb-5`],[`tabindex`,`0`,1,`table-responsive`],[1,`table`,2,`min-width`,`800px`],[3,`type`,`size`],[3,`type`,`title`],[`routerLink`,`/a2ui/catalog-json`],[3,`category`]],template:function(r,i){r&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Each component page has a badge that describes how Design Factory supports the A2UI type.`),bd(),$s(3,`div`,2)(4,`table`,3),wN(5,`
`),$s(6,`thead`),wN(7,`
`),$s(8,`tr`),wN(9,`
`),$s(10,`th`),wN(11,`Category`),bd(),wN(12,`
`),$s(13,`th`),wN(14,`Badge`),bd(),wN(15,`
`),$s(16,`th`),wN(17,`Meaning`),bd(),wN(18,`
`),bd(),wN(19,`
`),bd(),wN(20,`
`),$s(21,`tbody`)(22,`tr`),wN(23,`
`),$s(24,`td`),wN(25,`Themed`),bd(),wN(26,`
`),$s(27,`td`)(28,`df-md-badge`,4),wN(29,`Themed`),bd()(),wN(30,`
`),$s(31,`td`),wN(32,`Uses the upstream A2UI renderer and inherits Design Factory styling through shared theme tokens.`),bd(),wN(33,`
`),bd(),wN(34,`
`),$s(35,`tr`),wN(36,`
`),$s(37,`td`),wN(38,`Token Map`),bd(),wN(39,`
`),$s(40,`td`)(41,`df-md-badge`,4),wN(42,`Token Map`),bd()(),wN(43,`
`),$s(44,`td`),wN(45,`Uses the upstream A2UI renderer with component specific A2UI CSS variables mapped to Design Factory tokens.`),bd(),wN(46,`
`),bd(),wN(47,`
`),$s(48,`tr`),wN(49,`
`),$s(50,`td`),wN(51,`Override`),bd(),wN(52,`
`),$s(53,`td`)(54,`df-md-badge`,4),wN(55,`Override`),bd()(),wN(56,`
`),$s(57,`td`),wN(58,`Replaces the upstream renderer with a Design Factory component or directive while preserving the A2UI schema contract.`),bd(),wN(59,`
`),bd(),wN(60,`
`),$s(61,`tr`),wN(62,`
`),$s(63,`td`),wN(64,`Extension`),bd(),wN(65,`
`),$s(66,`td`)(67,`df-md-badge`,4),wN(68,`Extension`),bd()(),wN(69,`
`),$s(70,`td`),wN(71,`Adds a Design Factory only component that is available through the `),$s(72,`code`),wN(73,`design-factory`),bd(),wN(74,` catalog and is not portable to generic A2UI renderers.`),bd(),wN(75,`
`),bd(),wN(76,`
`),bd()()(),wN(77,`
`),$s(78,`df-md-alert`,5)(79,`div`,1),wN(80,`This package ships the upstream A2UI 1.0 Basic Catalog rendered with Design Factory styling, plus the Design Factory overrides and extension components documented below. Design Factory extensions are available only when the surface uses `),$s(81,`code`),wN(82,`catalogId: "https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json"`),bd(),wN(83,`. They are documented in the `),$s(84,`a`,6),wN(85,`catalog JSON`),bd(),wN(86,` used by backend services.`),bd()(),Nv(87,`df-portal-common-title`,0)(88,`df-demo-a2ui-component-category`,7)(89,`df-portal-common-title`,0)(90,`df-demo-a2ui-component-category`,7)(91,`df-portal-common-title`,0)(92,`df-demo-a2ui-component-category`,7)),r&2&&(Sv(`title`,i.f1),ib(28),Sv(`type`,i.f5)(`size`,i.f6),ib(13),Sv(`type`,i.f7)(`size`,i.f6),ib(13),Sv(`type`,i.f8)(`size`,i.f6),ib(13),Sv(`type`,i.f9)(`size`,i.f6),ib(11),Sv(`type`,i.f9)(`title`,i.f10),ib(9),Sv(`title`,i.f2),ib(),Sv(`category`,i.f11),ib(),Sv(`title`,i.f3),ib(),Sv(`category`,i.f12),ib(),Sv(`title`,i.f4),ib(),Sv(`category`,i.f13))},dependencies:[r,f,P,Lt,s],encapsulation:2})}};export{c as default};