import{t as r}from"./chunk-B_nwdTiF.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Vi as $s,Vs as sM,fs as ib,ri as h}from"./main-ICBTC4J6.js";var d=class r$1{constructor(){this.f1=`Select states and ARIA`;this.f2=`Keyboard navigation`;this.f3=``;this.f4=`/assets/img/components/select/accessibility/states_example_light.webp`;this.f5=`/assets/img/components/select/accessibility/states_example_dark.webp`;this.f6=`Select default and filled states`;this.f7=`728`;this.f8=`448`;this.f9=`100`;this.f10=`/assets/img/components/select/accessibility/disabled_state_example_light.webp`;this.f11=`/assets/img/components/select/accessibility/disabled_state_example_dark.webp`;this.f12=`Select disabled state`;this.f13=`/assets/img/components/select/accessibility/error_state_example_light.webp`;this.f14=`/assets/img/components/select/accessibility/error_state_example_dark.webp`;this.f15=`Select error state`;this.f16=`320`;this.f17=`/assets/img/components/select/accessibility/keys/tab_shift_tab_light.webp`;this.f18=`/assets/img/components/select/accessibility/keys/tab_shift_tab_dark.webp`;this.f19=`tab and shift + tab keys`;this.f20=`508`;this.f21=`296`;this.f22=`/assets/img/components/select/accessibility/keys/enter_space_light.webp`;this.f23=`/assets/img/components/select/accessibility/keys/enter_space_dark.webp`;this.f24=`enter and space keys`;this.f25=`/assets/img/components/select/accessibility/keys/arrows_light.webp`;this.f26=`/assets/img/components/select/accessibility/keys/arrows_dark.webp`;this.f27=`arrow up and arrow down keys`;this.f28=`/assets/img/components/select/accessibility/keys/home_end_light.webp`;this.f29=`/assets/img/components/select/accessibility/keys/home_end_dark.webp`;this.f30=`home and end keys`;this.f31=`/assets/img/components/select/accessibility/keys/escape_light.webp`;this.f32=`/assets/img/components/select/accessibility/keys/escape_dark.webp`;this.f33=`escape key`;this.f34=`200`;this.f35=`/assets/img/components/select/accessibility/keys/space_multi_light.webp`;this.f36=`/assets/img/components/select/accessibility/keys/space_multi_dark.webp`;this.f37=`space key`}static{this.ɵfac=function(s){return new(s||r$1)}}static{this.ɵcmp=sM({type:r$1,selectors:[[`md-route-components-select-accessibility`]],decls:91,vars:53,consts:[[3,`title`],[1,`mb-5`],[1,`mt-8`,`mb-6`],[3,`containmode`,`url`,`darkurl`,`alt`,`widthpx`,`heightpx`,`widthpct`],[1,`container-fluid`,`p-0`],[1,`row`,`align-items-center`,`mb-3`],[1,`col-12`,`col-md-4`],[3,`url`,`darkurl`,`alt`,`widthpx`,`heightpx`],[1,`col-12`,`col-md-8`]],template:function(s,e){s&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Keep visual states and programmatic states consistent. Empty, selected, unavailable and invalid fields must remain understandable without colour alone.`),bd(),$s(3,`h3`,2),wN(4,`Default and filled states`),bd(),$s(5,`div`,1),wN(6,`Keep the label visible when a placeholder is replaced by a value. Expose the selected value and expanded or collapsed state.`),bd(),Nv(7,`df-md-img`,3),$s(8,`h3`,2),wN(9,`Disabled state`),bd(),$s(10,`div`,1),wN(11,`Use disabled on a native select. For a custom disabled control, expose aria-disabled and prevent opening or changes. Explain why it is unavailable where useful.`),bd(),Nv(12,`df-md-img`,3),$s(13,`h3`,2),wN(14,`Error state`),bd(),$s(15,`div`,1),wN(16,`Set aria-invalid="true" and associate a specific error message using aria-describedby. Announce new validation feedback without repeatedly interrupting the user.`),bd(),Nv(17,`df-md-img`,3),$s(18,`h3`,2),wN(19,`Readonly`),bd(),$s(20,`div`,1),wN(21,`A native select has no readonly attribute. Choose an appropriate read-only presentation or implement the custom pattern explicitly; do not treat disabled and read-only as interchangeable.`),bd(),Nv(22,`df-portal-common-title`,0),$s(23,`div`,4),wN(24,`
`),$s(25,`div`,5),wN(26,`
`),$s(27,`div`,6),wN(28,`
`),Nv(29,`df-md-img`,7),wN(30,`
`),bd(),wN(31,`
`),$s(32,`div`,8),wN(33,`
Move to or away from the trigger in the normal page tab order. Keep clear and remove controls keyboard accessible; do not use positive tabindex values.
`),bd(),wN(34,`
`),bd(),wN(35,`
`),$s(36,`div`,5),wN(37,`
`),$s(38,`div`,6),wN(39,`
`),Nv(40,`df-md-img`,7),wN(41,`
`),bd(),wN(42,`
`),$s(43,`div`,8),wN(44,`
Open a closed popup. In single selection, Enter commits the active option and closes the popup.
`),bd(),wN(45,`
`),bd(),wN(46,`
`),$s(47,`div`,5),wN(48,`
`),$s(49,`div`,6),wN(50,`
`),Nv(51,`df-md-img`,7),wN(52,`
`),bd(),wN(53,`
`),$s(54,`div`,8),wN(55,`
Move the active option through the list and scroll it into view. Keep focus, active state and selected state distinguishable.
`),bd(),wN(56,`
`),bd(),wN(57,`
`),$s(58,`div`,5),wN(59,`
`),$s(60,`div`,6),wN(61,`
`),Nv(62,`df-md-img`,7),wN(63,`
`),bd(),wN(64,`
`),$s(65,`div`,8),wN(66,`
Move to the first or last option when the popup is open. Skip items that are not selectable.
`),bd(),wN(67,`
`),bd(),wN(68,`
`),$s(69,`div`,5),wN(70,`
`),$s(71,`div`,6),wN(72,`
`),Nv(73,`df-md-img`,7),wN(74,`
`),bd(),wN(75,`
`),$s(76,`div`,8),wN(77,`
Close the popup and return focus to the trigger. Do not unexpectedly discard the previously committed value.
`),bd(),wN(78,`
`),bd(),wN(79,`
`),$s(80,`div`,5),wN(81,`
`),$s(82,`div`,6),wN(83,`
`),Nv(84,`df-md-img`,7),wN(85,`
`),bd(),wN(86,`
`),$s(87,`div`,8),wN(88,`
Toggle the active option without clearing other selected options. Keep the list open while users choose several values and expose every selected state.
`),bd(),wN(89,`
`),bd(),wN(90,`
`),bd()),s&2&&(Sv(`title`,e.f1),ib(7),Sv(`containmode`,e.f3)(`url`,e.f4)(`darkurl`,e.f5)(`alt`,e.f6)(`widthpx`,e.f7)(`heightpx`,e.f8)(`widthpct`,e.f9),ib(5),Sv(`containmode`,e.f3)(`url`,e.f10)(`darkurl`,e.f11)(`alt`,e.f12)(`widthpx`,e.f7)(`heightpx`,e.f8)(`widthpct`,e.f9),ib(5),Sv(`containmode`,e.f3)(`url`,e.f13)(`darkurl`,e.f14)(`alt`,e.f15)(`widthpx`,e.f7)(`heightpx`,e.f16)(`widthpct`,e.f9),ib(5),Sv(`title`,e.f2),ib(7),Sv(`url`,e.f17)(`darkurl`,e.f18)(`alt`,e.f19)(`widthpx`,e.f20)(`heightpx`,e.f21),ib(11),Sv(`url`,e.f22)(`darkurl`,e.f23)(`alt`,e.f24)(`widthpx`,e.f20)(`heightpx`,e.f21),ib(11),Sv(`url`,e.f25)(`darkurl`,e.f26)(`alt`,e.f27)(`widthpx`,e.f20)(`heightpx`,e.f21),ib(11),Sv(`url`,e.f28)(`darkurl`,e.f29)(`alt`,e.f30)(`widthpx`,e.f20)(`heightpx`,e.f21),ib(11),Sv(`url`,e.f31)(`darkurl`,e.f32)(`alt`,e.f33)(`widthpx`,e.f20)(`heightpx`,e.f34),ib(11),Sv(`url`,e.f35)(`darkurl`,e.f36)(`alt`,e.f37)(`widthpx`,e.f20)(`heightpx`,e.f34))},dependencies:[r,h],encapsulation:2})}};export{d as default};