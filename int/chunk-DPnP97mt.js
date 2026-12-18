import{t as r}from"./chunk-Db45OXOP.js";import{Pa as Nv,Ui as $s,Us as sM,Wo as bd,ms as ib,tc as wN,to as Sv}from"./main-PDFMF4CF.js";var l=class d{constructor(){this.f1=`What are Design tokens?`;this.f2=`Why should we use them?`;this.f3=`How does this help maintain accessibility compliance?`}static{this.ɵfac=function(a){return new(a||d)}}static{this.ɵcmp=sM({type:d,selectors:[[`md-route-foundations-design-tokens-overview`]],decls:102,vars:3,consts:[[3,`title`],[1,`mb-5`],[1,`mt-6`],[1,`bg-secondary-subtle`,`rounded-3`,`p-6`],[1,`position-relative`,`col-md-8`,`offset-md-2`,2,`aspect-ratio`,`1442/472`],[`src`,`assets/img/foundation/design-tokens/what_1.webp`,`alt`,`Example of tokens instead of hardcoded values`,`fill`,``],[1,`figure-caption`],[1,`position-relative`,`col-md-8`,`offset-md-2`,2,`aspect-ratio`,`1520/672`],[`src`,`assets/img/foundation/design-tokens/why_1.webp`,`alt`,`Design tokens are shared through projects`,`fill`,``],[`href`,`https://www.w3.org/TR/WCAG21/`,`target`,`_blank`],[`href`,`https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en`,`target`,`_blank`]],template:function(a,o){a&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Design tokens are a `),$s(3,`strong`),wN(4,`fundamental part of modern design systems`),bd(),wN(5,`, serving as the building blocks for all
UI elements. They represent style values such as colors, fonts, and measurements, and are used consistently across
designs, tools, and code.`),bd(),$s(6,`div`,1),wN(7,`In the context of the Design Factory, design tokens are used to name and store design decisions,
`),$s(8,`strong`),wN(9,`providing a single source of truth`),bd(),wN(10,` for these decisions. Each token is named based on its function or
location of use, and even if the final value of a token changes, its name and purpose remain consistent. This approach
helps maintain a `),$s(11,`strong`),wN(12,`cohesive`),bd(),wN(13,` and `),$s(14,`strong`),wN(15,`efficient`),bd(),wN(16,` design system.`),bd(),$s(17,`div`,1),wN(18,`From a broader perspective, design tokens are essential for maintaining consistency across platforms and making
updates easier. They allow for the definition of colors, typography, spacing, and other design elements in a way that
is scalable and efficient.`),bd(),$s(19,`figure`,2),wN(20,`
  `),$s(21,`div`,3),wN(22,`
    `),$s(23,`div`,4),wN(24,`
      `),Nv(25,`img`,5),wN(26,`
    `),bd(),wN(27,`
  `),bd(),wN(28,`
  `),$s(29,`figcaption`,6),wN(30,`
    Instead of using hardcoded values, design tokens are used to ensure consistency and scalability in design.
  `),bd(),wN(31,`
`),bd(),Nv(32,`df-portal-common-title`,0),$s(33,`div`,1),wN(34,`With the use of tokens, features such as `),$s(35,`strong`),wN(36,`global theming`),bd(),wN(37,`, `),$s(38,`strong`),wN(39,`responsive design`),bd(),wN(40,`, and
`),$s(41,`strong`),wN(42,`user customization`),bd(),wN(43,` are now empowered. Design tokens streamline the design and development process by
`),$s(44,`strong`),wN(45,`simplifying decision-making`),bd(),wN(46,` and facilitating smoother handovers.`),bd(),$s(47,`div`,1),wN(48,`As our visual language evolves, tokens allow for changes to be implemented across the entire system and products with
ease, eliminating the need to manually find and replace hard-coded values. With easier maintenance, we can swiftly
`),$s(49,`strong`),wN(50,`adapt to any new Amadeus identity that emerges`),bd(),wN(51,`, ensuring a seamless upgrade experience for you when
working on the latest version.`),bd(),$s(52,`div`,1),wN(53,`Tokens are the foundation for our latest visual updates, ensuring `),$s(54,`strong`),wN(55,`visual consistency`),bd(),wN(56,` and enhancing
the overall Amadeus UI experience.`),bd(),$s(57,`div`,1),wN(58,`By using design tokens, you can also ensure that your designs comply with accessibility standards, providing a better
user experience for all.`),bd(),$s(59,`figure`,2),wN(60,`
  `),$s(61,`div`,3),wN(62,`
    `),$s(63,`div`,7),wN(64,`
      `),Nv(65,`img`,8),wN(66,`
    `),bd(),wN(67,`
  `),bd(),wN(68,`
  `),$s(69,`figcaption`,6),wN(70,`
    Design tokens are organized in tiers and inherit values from their tier above. So if you want to change the primary
    color of your application, you can just modify the value of the tier 1 token for primary color and automatically the
    related tier 2 and 3 variables will inherit its new value. This way products use the same variables but the tokens
    framework enables them to deeply personalize their looks
  `),bd(),wN(71,`
`),bd(),Nv(72,`df-portal-common-title`,0),$s(73,`div`,1),wN(74,`By defining values such as colors, fonts, and measurements in high tier tokens, we
`),$s(75,`strong`),wN(76,`ensure that they are consistently applied across all components and themes`),bd(),wN(77,`. This consistency
helps maintain compliance with accessibility standards like AA level
`),$s(78,`a`,9),wN(79,`WCAG`),bd(),wN(80,` (Web Content Accessibility Guidelines) which is
an `),$s(81,`a`,10),wN(82,`European directive`),bd(),wN(83,`
that aims to improve the functioning of the internal market for accessible products and services.`),bd(),$s(84,`div`,1),wN(85,`One of the key aspects of accessibility is ensuring that text and background colors have sufficient contrast. If
high tier design tokens that define color values meet the required contrast ratios,
`),$s(86,`strong`),wN(87,`the requirements will be met across all your application.`),bd()(),$s(88,`div`,1),wN(89,`When accessibility guidelines change or new standards are introduced, `),$s(90,`strong`),wN(91,`updating design tokens`),bd(),wN(92,` is
much easier than `),$s(93,`strong`),wN(94,`manually changing each component`),bd(),wN(95,`. By updating the token values, you can
`),$s(96,`strong`),wN(97,`propagate`),bd(),wN(98,` these changes throughout your entire design system, ensuring that
`),$s(99,`strong`),wN(100,`all components remain compliant`),bd(),wN(101,` with the latest accessibility standards.`),bd()),a&2&&(Sv(`title`,o.f1),ib(32),Sv(`title`,o.f2),ib(40),Sv(`title`,o.f3))},dependencies:[r],encapsulation:2})}};export{l as default};