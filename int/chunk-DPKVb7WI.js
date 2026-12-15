import{t as V}from"./chunk-Dslrk3r7.js";import"./chunk--1lTN1FF.js";import"./chunk-DW3Jm5f5.js";import{r as h,t as _}from"./chunk-BbLZUlEj.js";import{t as c}from"./chunk-ku50nXHr.js";import{t as r}from"./chunk-D8AHBVe_.js";import"./chunk-CDy5Ow4Y.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,fs as ib,ri as h$1}from"./main-QVZUXMDL.js";var d=class s{constructor(){this.f1=`General usage`;this.f2=`Related components and patterns: when to use which?`;this.f3=``;this.f4=`/assets/img/components/radio/overview/general_usage_light.webp`;this.f5=`/assets/img/components/radio/overview/general_usage_dark.webp`;this.f6=`Radio button general usage`;this.f7=`760`;this.f8=`400`;this.f9=`100`;this.f10=`/components/input`;this.f11=`/components/select`;this.f12=`/components/checkbox`;this.f13=`/patterns/form-pattern`}static{this.ɵfac=function(a){return new(a||s)}}static{this.ɵcmp=sM({type:s,selectors:[[`md-route-components-radio-overview`]],decls:115,vars:13,consts:[[3,`title`],[3,`containmode`,`url`,`darkurl`,`alt`,`widthpx`,`heightpx`,`widthpct`],[1,`mb-5`],[1,`mt-8`,`mb-6`],[1,`row`,`row-cols-1`,`row-cols-sm-2`,`row-cols-xxl-3`,`g-6`,`mb-6`],[3,`link`]],template:function(a,i){a&1&&(Nv(0,`df-portal-common-title`,0)(1,`df-md-img`,1),$s(2,`div`,2),wN(3,`Use the `),$s(4,`strong`),wN(5,`Radio Button`),bd(),wN(6,` when users need to select one option from a visible list of choices. It works well inside forms and replaces a text input when the field requires single-selection input.`),bd(),$s(7,`div`,2)(8,`strong`),wN(9,`Radio Button`),bd(),wN(10,` supports two selection states:`),bd(),$s(11,`ul`),wN(12,`
`),$s(13,`li`)(14,`strong`),wN(15,`Unselected`),bd(),wN(16,` (no option selected)`),bd(),wN(17,`
`),$s(18,`li`)(19,`strong`),wN(20,`Selected`),bd(),wN(21,` (option is selected, shows a filled dot)`),bd(),wN(22,`
`),bd(),wN(23,`
`),$s(24,`div`,2),wN(25,`The `),$s(26,`strong`),wN(27,`Radio Button Group`),bd(),wN(28,` wraps multiple radio buttons into a single, manageable unit. It supports two configurations:`),bd(),$s(29,`ul`),wN(30,`
`),$s(31,`li`)(32,`strong`),wN(33,`Basic`),bd(),wN(34,` (a flat list of options)`),bd(),wN(35,`
`),$s(36,`li`)(37,`strong`),wN(38,`With indentation`),bd(),wN(39,` (a hierarchical structure with grouped options)`),bd(),wN(40,`
`),bd(),wN(41,`
`),$s(42,`df-md-col-2`),wN(43,`
`),$s(44,`df-md-dos`)(45,`ul`),wN(46,`
`),$s(47,`li`),wN(48,`Use `),$s(49,`strong`),wN(50,`Radio Button`),bd(),wN(51,` when users can select only one option from a list.`),bd(),wN(52,`
`),$s(53,`li`),wN(54,`Keep labels explicit and parallel so options are easy to compare at a glance.`),bd(),wN(55,`
`),$s(56,`li`),wN(57,`Use the `),$s(58,`strong`),wN(59,`Radio Button Group`),bd(),wN(60,` component for proper semantic structure.`),bd(),wN(61,`
`),bd(),wN(62,`
`),bd(),wN(63,`
`),$s(64,`df-md-donts`)(65,`ul`),wN(66,`
`),$s(67,`li`),wN(68,`Don't use `),$s(69,`strong`),wN(70,`Radio Button`),bd(),wN(71,` when users can select multiple options, use `),$s(72,`strong`),wN(73,`Checkbox`),bd(),wN(74,` instead.`),bd(),wN(75,`
`),$s(76,`li`),wN(77,`Don't use standalone `),$s(78,`strong`),wN(79,`Radio Button`),bd(),wN(80,` outside of a `),$s(81,`strong`),wN(82,`Form Field`),bd(),wN(83,`, it relies on the parent for label, error, and accessibility wiring.`),bd(),wN(84,`
`),$s(85,`li`),wN(86,`Don't use ambiguous option labels that overlap in meaning.`),bd(),wN(87,`
`),bd(),wN(88,`
`),bd(),wN(89,`
`),bd(),Nv(90,`df-portal-common-title`,0),$s(91,`h3`,3),wN(92,`Components`),bd(),$s(93,`div`,2),wN(94,`Radio Button is a sub-component of the Form Field component. It replaces Input when the field requires single-selection input from a set of mutually exclusive options. When placed inside a Form Field, the parent provides the label, help text, error message, and mandatory indicator. Radio Button handles only the selection control and its associated label text. For other entry types, see the sibling sub-components: Input, Select, and Checkbox.`),bd(),$s(95,`div`,4),wN(96,`
`),Nv(97,`df-md-card`,5),wN(98,`
`),Nv(99,`df-md-card`,5),wN(100,`
`),Nv(101,`df-md-card`,5),wN(102,`
`),Nv(103,`div`),wN(104,`
`),bd(),$s(105,`h3`,3),wN(106,`Patterns`),bd(),$s(107,`div`,2),wN(108,`Radio Button is commonly used within Form patterns for settings pages, survey questions, payment method selection, and any scenario where the user must commit to a single choice from a defined set. The Radio Button Group provides the proper structure and accessibility semantics for these use cases.`),bd(),$s(109,`div`,4),wN(110,`
`),Nv(111,`df-md-card`,5),wN(112,`
`),Nv(113,`div`),wN(114,`
`),bd()),a&2&&(Sv(`title`,i.f1),ib(),Sv(`containmode`,i.f3)(`url`,i.f4)(`darkurl`,i.f5)(`alt`,i.f6)(`widthpx`,i.f7)(`heightpx`,i.f8)(`widthpct`,i.f9),ib(89),Sv(`title`,i.f2),ib(7),Sv(`link`,i.f10),ib(2),Sv(`link`,i.f11),ib(2),Sv(`link`,i.f12),ib(10),Sv(`link`,i.f13))},dependencies:[r,h$1,c,_,h,V],encapsulation:2})}};export{d as default};