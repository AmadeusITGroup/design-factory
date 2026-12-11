<h1 align="center">Amadeus Design Factory Angular Components</h1>

Design Factory is the open-source Amadeus Design System for building travel digital experiences faster.  
Build with responsive and accessible tokens, components and patterns, backed by guidelines for consistent experiences at scale.

`@design-factory/angular` is the package containing the next-generation Angular components.

[Design Factory on GitHub](https://github.com/AmadeusITGroup/design-factory)

## Getting started

For new integrations, use `@design-factory/angular`. From your Angular workspace, run:

```bash
ng add @design-factory/angular
```

If your workspace has multiple apps, select the one you want to configure:

```bash
ng add @design-factory/angular --project my-app
```

To try it out, import `DfButton` from `@design-factory/angular/button`, add it to your standalone component's `imports`, and use it in the template:

```html
<button dfButton>Continue</button>
```

Browse the [component catalog](https://design-factory.amadeus.net/components) for APIs, examples, and accessibility guidance. See the [developer guide](https://design-factory.amadeus.net/get-started/develop) for manual stylesheet setup and optional AI assistant configuration.

## Migrate from the legacy package

If your app uses `@design-factory/design-factory`, follow the [migration guide](https://design-factory.amadeus.net/get-started/migrate) to move legacy components to their replacements. `@design-factory/angular` is not a drop-in replacement.

## Dependencies

`@design-factory/angular` v23 supports Angular 22.x and requires `@design-factory/styles` as a peer dependency. The global styles bundle includes Bootstrap CSS 5.3.9.

For older Design Factory versions, check the package's peer dependencies and the [release notes](https://design-factory.amadeus.net/whats-new/release-notes/).

## License

Design Factory component code is licensed under the [BSD 3-Clause License](https://github.com/AmadeusITGroup/design-factory/blob/main/LICENSE).  
That license does not cover the [Font Awesome Pro SVG artwork](https://github.com/AmadeusITGroup/design-factory/blob/main/projects/components/icons/svg/NOTICE.md)
embedded in the component build or the Pro webfonts supplied by `@design-factory/styles`. Amadeus's
[Font Awesome Pro license](https://fontawesome.com/license) does not extend to external users.
