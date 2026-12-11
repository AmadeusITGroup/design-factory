---
order: 2
---

# Basic Usage

Use `<df-icon>` to render a custom SVG by passing trusted SVG markup to the `[icon]` input. The input accepts
`SafeHtml`: only mark SVG markup as trusted when it comes from a controlled source. The component sizes the SVG to fit
its container and treats it as decorative content.

`dfIconButton` accepts the same `[icon]` input for icon-only actions. Always give an icon button an accessible name with
`aria-label` or `aria-labelledby`.

Use `currentColor` for the SVG's `fill` or `stroke` instead of a fixed colour. This lets the icon inherit the colour of
`<df-icon>` or `dfIconButton` and adapt to button variants, interaction states, and themes.

```angular-ts
@Component({
  imports: [DfIcon, DfIconButton],
  template: `
    <df-icon [icon]="customIcon" />
    <button dfIconButton appearance="outline" [icon]="customIcon" aria-label="Open shortcuts"></button>
  `
})
export class MyAppComponent {
  protected readonly customIcon = inject(DomSanitizer).bypassSecurityTrustHtml(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path fill="currentColor" d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" />
    </svg>
  `);
}
```

\
<df-demo-icon-custom-svg />

# Font Awesome Fonts

The main Design Factory CSS bundle references Light, Solid, and Brands icon fonts from the Font Awesome 6 Pro
distribution. When the licensed fonts are available, apply the Font Awesome style and icon classes directly to
`<df-icon>`; no SVG input or separate Font Awesome Angular registration is required.

Amadeus's [Font Awesome Pro license](https://fontawesome.com/license) does not extend to external users, and the
Design Factory BSD license does not cover the Pro fonts or SVGs. Outside Amadeus, obtain your own licensed assets or custom SVGs as shown above.

The searchable catalogue below lists the available Font Awesome and Design Factory font icons and their CSS classes.

<df-demo-icon-deprecated-font />

# Font Awesome Tree-Shaken Svg Icons

<df-md-alert type="info">

Documentation for Font Awesome tree-shaken SVG icons is under construction.

</df-md-alert>
