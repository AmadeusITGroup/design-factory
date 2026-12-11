---
order: -2
---

Navbar provides site and brand context and promotes important information. A navbar appears at the top of each screen in an app, and it's persistent.

You can decide how to integrate it into your app. On DF side we recommend to add it at the top of your app excluded from the scrollbar, meaning that only the content is scrollable. DF webportal is a live example of this recommendation.

# Product integration

To integrate properly the navbar like DF webportal, some modifications of your app are needed.

First, the body style has to be modified. Usually it is done through a CSS class added in the `index.html`

```html
<html lang="en">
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
</html>
```

But it can be done also through the `styles.scss`

```scss
body {
  overflow: hidden;
}
```

Then, your root component should use flex property. Either by adding host class on the `app.component.ts`

```typescript
@Component({
  selector: 'app',
  templateUrl: './app.component.html',
  host: { 'class': 'df-app-container' }
})
export class AppComponent {
  ...
}
```

Or by adding a div container with proper CSS class in the `app.component.html`

```html
<div class="df-app-container">
  <!-- NAVBAR code -->
  <!-- CONTENT code (router or page content) -->
</div>
```

Finally, add your navbar and content code. A utility CSS class called `df-scroll-content` has been created to add the additional needed styles on your content code. If you are using the Angular router, add it on the `router-outlet` HTML element

```html
<!-- NAVBAR code -->
<router-outlet class="df-scroll-content"></router-outlet>
```

Otherwise, add it directly to a div container

```html
<!-- NAVBAR code -->
<div class="df-scroll-content"></div>
```
