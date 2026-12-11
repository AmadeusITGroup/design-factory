import{t as sf}from"./chunk-D-bFjbUA.js";import{t as p$1}from"./chunk-5nc1j5XD.js";import{t as P}from"./chunk-Cb9lZhYu.js";import{t as r}from"./chunk-B_nwdTiF.js";import{$a as Sv,$s as wN,Ho as bd,Ma as Nv,Sr as Ut,Vi as $s,Vs as sM,Xn as I$1,ca as I,fs as ib,xi as wn}from"./main-ICBTC4J6.js";import"./chunk-CeT7OzNX.js";var l=class m{constructor(){this.customIcon=I(wn).bypassSecurityTrustHtml(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path fill="currentColor" d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" />
    </svg>
  `)}static{this.ɵfac=function(o){return new(o||m)}}static{this.ɵcmp=sM({type:m,selectors:[[`df-demo-icon-custom-svg`]],decls:3,vars:2,consts:[[1,`d-flex`,`align-items-center`,`gap-3`],[3,`icon`],[`dfIconButton`,``,`appearance`,`outline`,`aria-label`,`Open shortcuts`,3,`icon`]],template:function(o,i){o&1&&($s(0,`div`,0),Nv(1,`df-icon`,1)(2,`button`,2),bd()),o&2&&(ib(),Sv(`icon`,i.customIcon),ib(),Sv(`icon`,i.customIcon))},dependencies:[Ut,I$1],encapsulation:2})}};var p=class m{constructor(){this.f1=`Basic Usage`;this.f2=`@Component({
  imports: [DfIcon, DfIconButton],
  template: \`
    <df-icon [icon]="customIcon" />
    <button dfIconButton appearance="outline" [icon]="customIcon" aria-label="Open shortcuts"></button>
  \`
})
export class MyAppComponent {
  protected readonly customIcon = inject(DomSanitizer).bypassSecurityTrustHtml(\`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path fill="currentColor" d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" />
    </svg>
  \`);
}`;this.f3=`angular-ts`;this.f4=`Font Awesome Fonts`;this.f5=`Font Awesome Tree-Shaken Svg Icons`;this.f6=`info`}static{this.ɵfac=function(o){return new(o||m)}}static{this.ɵcmp=sM({type:m,selectors:[[`md-route-components-icon-developer`]],decls:64,vars:6,consts:[[3,`title`],[1,`mb-5`],[3,`code`,`language`],[`href`,`https://fontawesome.com/license`,`target`,`_blank`],[3,`type`]],template:function(o,i){o&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`Use `),$s(3,`code`),wN(4,`<df-icon>`),bd(),wN(5,` to render a custom SVG by passing trusted SVG markup to the `),$s(6,`code`),wN(7,`[icon]`),bd(),wN(8,` input. The input accepts
`),$s(9,`code`),wN(10,`SafeHtml`),bd(),wN(11,`: only mark SVG markup as trusted when it comes from a controlled source. The component sizes the SVG to fit
its container and treats it as decorative content.`),bd(),$s(12,`div`,1)(13,`code`),wN(14,`dfIconButton`),bd(),wN(15,` accepts the same `),$s(16,`code`),wN(17,`[icon]`),bd(),wN(18,` input for icon-only actions. Always give an icon button an accessible name with
`),$s(19,`code`),wN(20,`aria-label`),bd(),wN(21,` or `),$s(22,`code`),wN(23,`aria-labelledby`),bd(),wN(24,`.`),bd(),$s(25,`div`,1),wN(26,`Use `),$s(27,`code`),wN(28,`currentColor`),bd(),wN(29,` for the SVG's `),$s(30,`code`),wN(31,`fill`),bd(),wN(32,` or `),$s(33,`code`),wN(34,`stroke`),bd(),wN(35,` instead of a fixed colour. This lets the icon inherit the colour of
`),$s(36,`code`),wN(37,`<df-icon>`),bd(),wN(38,` or `),$s(39,`code`),wN(40,`dfIconButton`),bd(),wN(41,` and adapt to button variants, interaction states, and themes.`),bd(),Nv(42,`df-portal-common-code`,2),$s(43,`div`,1),Nv(44,`br`)(45,`df-demo-icon-custom-svg`),bd(),Nv(46,`df-portal-common-title`,0),$s(47,`div`,1),wN(48,`The main Design Factory CSS bundle references Light, Solid, and Brands icon fonts from the Font Awesome 6 Pro
distribution. When the licensed fonts are available, apply the Font Awesome style and icon classes directly to
`),$s(49,`code`),wN(50,`<df-icon>`),bd(),wN(51,`; no SVG input or separate Font Awesome Angular registration is required.`),bd(),$s(52,`div`,1),wN(53,`Amadeus's `),$s(54,`a`,3),wN(55,`Font Awesome Pro license`),bd(),wN(56,` does not extend to external users, and the
Design Factory BSD license does not cover the Pro fonts or SVGs. Outside Amadeus, obtain your own licensed assets or custom SVGs as shown above.`),bd(),$s(57,`div`,1),wN(58,`The searchable catalogue below lists the available Font Awesome and Design Factory font icons and their CSS classes.`),bd(),Nv(59,`df-demo-icon-deprecated-font`)(60,`df-portal-common-title`,0),$s(61,`df-md-alert`,4)(62,`div`,1),wN(63,`Documentation for Font Awesome tree-shaken SVG icons is under construction.`),bd()()),o&2&&(Sv(`title`,i.f1),ib(42),Sv(`code`,i.f2)(`language`,i.f3),ib(4),Sv(`title`,i.f4),ib(14),Sv(`title`,i.f5),ib(),Sv(`type`,i.f6))},dependencies:[r,p$1,l,sf,P],encapsulation:2})}};export{p as default};