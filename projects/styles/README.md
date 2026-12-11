<h1 align="center">Amadeus Design Factory Styles</h1>

Design Factory is the open-source Amadeus Design System for building travel digital experiences faster.  
Build with responsive and accessible tokens, components and patterns, backed by guidelines for consistent experiences at scale.

`@design-factory/styles` provides the global CSS bundle, CSS utilities, Sass sources, and font assets.

[Design Factory on GitHub](https://github.com/AmadeusITGroup/design-factory)

## Exports

The package `@design-factory/styles` exports the following entry points:

- `@design-factory/styles/core.css` provides light and dark Design Factory tokens and base styles
- `@design-factory/styles/amadeus-font.css` provides the Amadeus Neue Web font
- `@design-factory/styles/icons.css` provides Design Factory and Font Awesome icon fonts and classes
- `@design-factory/styles/bootstrap.css` provides Bootstrap Reboot, CSS variables, typography, images and figures, grid, containers, helpers, and utilities with Design Factory overrides, without Bootstrap components
- `@design-factory/styles/bundle.css` provides the full CSS bundle, combining the styles listed above with Bootstrap component styles
- `@design-factory/styles/assets/*` exposes the assets, mostly fonts
- `@design-factory/styles/scss/*` exposes all sass files

For an `@design-factory/angular` application that doesn't use legacy components, import the files you need in your global stylesheet instead of the full bundle. The optional Bootstrap stylesheet uses the tokens from `core.css`.

```css
@import '@design-factory/styles/core.css';
@import '@design-factory/styles/amadeus-font.css';
@import '@design-factory/styles/icons.css';
@import '@design-factory/styles/bootstrap.css';
```

## Dependencies

There are no dependencies required when using the full css bundle.

When using the Sass, the dependencies are [Bootstrap 5](https://getbootstrap.com), [Ng-select](https://ng-select.github.io/ng-select#/data-sources) and [Ag-grid](https://www.ag-grid.com/).

The supported versions are:

| Df Styles | Bootstrap CSS | Ng-select | Ag-grid | AgnosUI |
| --------- | ------------- | --------- | ------- | ------- |
| 21.0.x    | 5.3.8         | 21.x      | 35.x    | 0.10.x  |
| 22.0.x    | 5.3.8         | 23.x      | 35.x    | 0.11.x  |

## License

Design Factory styles are licensed under the [BSD 3-Clause License](https://github.com/AmadeusITGroup/design-factory/blob/main/LICENSE).  
The [included Light, Solid, and Brands webfonts](assets/fonts/font-awesome/NOTICE.md) are from the Font Awesome Pro
distribution and are not covered by BSD. Both `icons.css` and `bundle.css` reference these fonts. Amadeus's
[Font Awesome Pro license](https://fontawesome.com/license) does not extend to external users. For external use, obtain
your own licensed fonts.
