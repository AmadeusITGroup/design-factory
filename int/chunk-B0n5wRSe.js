import{t as r}from"./chunk-DTZ9i6Vn.js";import{Pa as Nv,Ui as $s,Us as sM,Wo as bd,ms as ib,tc as wN,to as Sv}from"./main-SGWUJFZ6.js";var l=class m{constructor(){this.f1=`Keyboard interaction and focus`;this.f2=`Accessible content and announcements`;this.f3=`Reading time and dismissal`}static{this.ɵfac=function(i){return new(i||m)}}static{this.ɵcmp=sM({type:m,selectors:[[`md-route-components-toast-accessibility`]],decls:92,vars:3,consts:[[3,`title`],[1,`mb-5`]],template:function(i,s){i&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1)(2,`strong`),wN(3,`Built-in:`),bd()(),$s(4,`ul`),wN(5,`
`),$s(6,`li`),wN(7,`The Toast must not take focus when it appears, allowing users to remain focused on their current task and preventing unexpected context changes.`),bd(),wN(8,`
`),$s(9,`li`),wN(10,`Interactive controls within the Toast must provide a visible focus indicator so keyboard users can identify their current position (WCAG 2.4.7 Focus Visible). Users can activate the focused action or close button using `),$s(11,`strong`),wN(12,`Enter`),bd(),wN(13,` or `),$s(14,`strong`),wN(15,`Space`),bd(),wN(16,`, and keyboard navigation must remain fully operable (WCAG 2.1.1 Keyboard).`),bd(),wN(17,`
`),$s(18,`li`),wN(19,`Focus must never be trapped within the Toast, allowing users to move freely through the interface (WCAG 2.1.2 No Keyboard Trap).`),bd(),wN(20,`
`),bd(),wN(21,`
`),$s(22,`div`,1)(23,`strong`),wN(24,`Your responsibility:`),bd()(),$s(25,`ul`),wN(26,`
`),$s(27,`li`),wN(28,`Keep keyboard focus on the user's current task when a Toast appears.`),bd(),wN(29,`
`),$s(30,`li`),wN(31,`Ensure any action or close control can be reached through the normal tab order (WCAG 2.1.1 Keyboard).`),bd(),wN(32,`
`),$s(33,`li`),wN(34,`After a Toast is dismissed, maintain a logical focus order so users can continue their task without losing context (WCAG 2.4.3 Focus Order).`),bd(),wN(35,`
`),bd(),wN(36,`
`),Nv(37,`df-portal-common-title`,0),$s(38,`div`,1)(39,`strong`),wN(40,`Built-in:`),bd()(),$s(41,`ul`),wN(42,`
`),$s(43,`li`),wN(44,`Controls must expose a clear name, role, and purpose to assistive technologies, including an accessible label for the close action (for example, Dismiss notification) (WCAG 4.1.2 Name, Role, Value).`),bd(),wN(45,`
`),$s(46,`li`),wN(47,`Toast messages should be announced automatically without moving keyboard focus, ensuring users are informed while remaining focused on their current task (WCAG 4.1.3 Status Messages).`),bd(),wN(48,`
`),$s(49,`li`),wN(50,`Visual cues such as colour, icons, and text should work together to communicate meaning, and decorative icons must not create redundant announcements. Information should never rely on colour alone (WCAG 1.4.1 Use of Colour).`),bd(),wN(51,`
`),bd(),wN(52,`
`),$s(53,`div`,1)(54,`strong`),wN(55,`Your responsibility:`),bd()(),$s(56,`ul`),wN(57,`
`),$s(58,`li`),wN(59,`Use clear action labels such as Undo or Retry, consistent with their accessible names.`),bd(),wN(60,`
`),$s(61,`li`),wN(62,`Explain outcomes in words, not color alone.`),bd(),wN(63,`
`),bd(),wN(64,`
`),Nv(65,`df-portal-common-title`,0),$s(66,`div`,1)(67,`strong`),wN(68,`Built-in:`),bd()(),$s(69,`ul`),wN(70,`
`),$s(71,`li`),wN(72,`Automatic dismissal must support pausing during user interaction, ensuring users have sufficient time to perceive and interact with the notification (WCAG 2.2.1 Timing Adjustable).`),bd(),wN(73,`
`),$s(74,`li`),wN(75,`When provided, the close control must allow users to dismiss the Toast manually, giving them control over the notification lifecycle and access to the information for as long as needed.`),bd(),wN(76,`
`),bd(),wN(77,`
`),$s(78,`div`,1)(79,`strong`),wN(80,`Your responsibility:`),bd()(),$s(81,`ul`),wN(82,`
`),$s(83,`li`),wN(84,`Allow users enough time to read and respond to the notification before it disappears (WCAG 2.2.1 Timing Adjustable). Define and set an appropriate timing.`),bd(),wN(85,`
`),$s(86,`li`),wN(87,`Longer or more important messages should remain visible until dismissed when additional reading time may be required.`),bd(),wN(88,`
`),$s(89,`li`),wN(90,`If a Toast contains an action and dismisses automatically, users must be able to access that action elsewhere after the Toast disappears; otherwise, keep the Toast visible until it is manually dismissed.`),bd(),wN(91,`
`),bd()),i&2&&(Sv(`title`,s.f1),ib(37),Sv(`title`,s.f2),ib(28),Sv(`title`,s.f3))},dependencies:[r],encapsulation:2})}};export{l as default};