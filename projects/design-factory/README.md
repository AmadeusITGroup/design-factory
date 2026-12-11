<h1 align="center">Amadeus Design Factory Legacy Angular Components</h1>

Design Factory is the open-source Amadeus Design System for building travel digital experiences faster.  
Build with responsive and accessible tokens, components and patterns, backed by guidelines for consistent experiences at scale.

`@design-factory/design-factory` provides legacy Angular components and utilities for existing applications.

[Design Factory on GitHub](https://github.com/AmadeusITGroup/design-factory)

## Getting started

You can easily add Design Factory library in your project thanks our schematics.
Just run the following:

```bash
ng add @design-factory/design-factory
```

It will install Design Factory for the default application specified in your angular.json. If you have multiple projects and you want to target a specific application, you could specify the --project option

```bash
ng add @design-factory/design-factory --project myProject
```

## Dependencies

`@design-factory/design-factory` v23 supports Angular 22.x and requires `@design-factory/styles` as a peer dependency. The global styles bundle includes Bootstrap CSS 5.3.9.

The legacy package also declares ng-bootstrap 21.0.x, ng-select 23.x, and AG Grid Community 35.x as peer dependencies. AgnosUI Angular Bootstrap 0.11.x and AG Grid Angular 35.x are optional peers.

For older Design Factory versions, check the package's peer dependencies and the [release notes](https://design-factory.amadeus.net/whats-new/release-notes/).

## License

This package is licensed under the [BSD 3-Clause License](https://github.com/AmadeusITGroup/design-factory/blob/main/LICENSE).
