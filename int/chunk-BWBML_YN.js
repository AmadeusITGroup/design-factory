import{t as p}from"./chunk-Ux7slIqg.js";import{t as r}from"./chunk-BpFUpAtQ.js";import{Pa as Nv,Ui as $s,Us as sM,Wo as bd,ms as ib,tc as wN,to as Sv}from"./main-D3HUKU6M.js";var l=class p$1{constructor(){this.f1=`Product integration`;this.f2=`<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>YOUR TITLE</title>
    <base href="/" />

    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="icon_tab.png" />
  </head>
  <body class="overflow-hidden">
    <!-- YOUR APP SELECTOR -->
  </body>
</html>`;this.f3=`html`;this.f4=`body {
  overflow: hidden;
}`;this.f5=`scss`;this.f6=`@Component({
  selector: 'app',
  templateUrl: './app.component.html',
  host: { 'class': 'df-app-container' }
})
export class AppComponent {
  ...
}`;this.f7=`typescript`;this.f8=`<div class="df-app-container">
  <!-- NAVBAR code -->
  <!-- CONTENT code (router or page content) -->
</div>`;this.f9=`<!-- NAVBAR code -->
<router-outlet class="df-scroll-content"></router-outlet>`;this.f10=`<!-- NAVBAR code -->
<div class="df-scroll-content"></div>`}static{this.ɵfac=function(r){return new(r||p$1)}}static{this.ɵcmp=sM({type:p$1,selectors:[[`md-route-components-navbar-deprecated-overview`]],decls:39,vars:13,consts:[[1,`mb-5`],[3,`title`],[3,`code`,`language`]],template:function(r,n){r&1&&($s(0,`div`,0),wN(1,`Navbar provides site and brand context and promotes important information. A navbar appears at the top of each screen in an app, and it's persistent.`),bd(),$s(2,`div`,0),wN(3,`You can decide how to integrate it into your app. On DF side we recommend to add it at the top of your app excluded from the scrollbar, meaning that only the content is scrollable. DF webportal is a live example of this recommendation.`),bd(),Nv(4,`df-portal-common-title`,1),$s(5,`div`,0),wN(6,`To integrate properly the navbar like DF webportal, some modifications of your app are needed.`),bd(),$s(7,`div`,0),wN(8,`First, the body style has to be modified. Usually it is done through a CSS class added in the `),$s(9,`code`),wN(10,`index.html`),bd()(),Nv(11,`df-portal-common-code`,2),$s(12,`div`,0),wN(13,`But it can be done also through the `),$s(14,`code`),wN(15,`styles.scss`),bd()(),Nv(16,`df-portal-common-code`,2),$s(17,`div`,0),wN(18,`Then, your root component should use flex property. Either by adding host class on the `),$s(19,`code`),wN(20,`app.component.ts`),bd()(),Nv(21,`df-portal-common-code`,2),$s(22,`div`,0),wN(23,`Or by adding a div container with proper CSS class in the `),$s(24,`code`),wN(25,`app.component.html`),bd()(),Nv(26,`df-portal-common-code`,2),$s(27,`div`,0),wN(28,`Finally, add your navbar and content code. A utility CSS class called `),$s(29,`code`),wN(30,`df-scroll-content`),bd(),wN(31,` has been created to add the additional needed styles on your content code. If you are using the Angular router, add it on the `),$s(32,`code`),wN(33,`router-outlet`),bd(),wN(34,` HTML element`),bd(),Nv(35,`df-portal-common-code`,2),$s(36,`div`,0),wN(37,`Otherwise, add it directly to a div container`),bd(),Nv(38,`df-portal-common-code`,2)),r&2&&(ib(4),Sv(`title`,n.f1),ib(7),Sv(`code`,n.f2)(`language`,n.f3),ib(5),Sv(`code`,n.f4)(`language`,n.f5),ib(5),Sv(`code`,n.f6)(`language`,n.f7),ib(5),Sv(`code`,n.f8)(`language`,n.f3),ib(9),Sv(`code`,n.f9)(`language`,n.f3),ib(3),Sv(`code`,n.f10)(`language`,n.f3))},dependencies:[r,p],encapsulation:2})}};export{l as default};