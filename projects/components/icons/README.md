# Shared component icons

`svg/light` and `svg/solid` contain the component SVG sources used by both Angular and React.
See the [SVG asset notice](svg/NOTICE.md) for the Font Awesome Pro terms and the distinction from Amadeus brand artwork.

- Angular: `projects/angular/components/scripts/generate-icons.js` generates its existing trusted SVG constants.
- React: `projects/react/components/scripts/generate-icons.js` generates native SVG React elements.

Keep these source files framework independent. The React generator currently supports the native SVG/path elements
and JSX-compatible attributes in this set. Convert additional SVG attributes in the generator if a future asset needs it.

Brand artwork lives in `svg/brand` without framework-specific classes.
The Angular generator exports `amadeus-logo.svg` as `ɵamadeusLogo`. Only solid icons receive a `Solid` suffix.
The logo's circle and path use the public `df-loader-icon-background` and `df-loader-icon-foreground` styling classes.
