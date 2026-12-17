<p align="center">
  <img src="./assets/readme.webp" alt="Design Factory banner"/>
</p>
<h1 align="center">Amadeus Design Factory</h1>
<p align="center">
  <a href="https://design-factory.amadeus.net">Website</a>
  ·
  <a href="https://design-factory.amadeus.net/get-started/design">Design</a>
  ·
  <a href="https://design-factory.amadeus.net/get-started/design">Develop</a>
  ·
  <a href="https://design-factory.amadeus.net/get-started/contribute">Contribute</a>
</p>

Design Factory is the open-source Amadeus Design System for building travel digital experiences faster.

Build with responsive and accessible tokens, components and patterns, backed by guidelines for consistent experiences at scale.

> [!WARNING]
> **Public preview.** This README and the documentation portal cover the upcoming Design Factory v23 release, expected by the end of January 2027. Many links may not work until then.

## Getting started

### Explore the design system

Before designing or building something new, check what's already available:

- **Figma:** Explore the [Design Factory Figma file](https://www.figma.com/community/file/1715314084428476941/design-factory-v22-1) to find existing components. See the [design guide](https://design-factory.amadeus.net/get-started/design) to access the library inside or outside Amadeus.
- **Foundations:** Use the [foundations](https://design-factory.amadeus.net/foundations) for shared guidance on color, typography, spacing and layout.
- **Components:** Browse the [component catalog](https://design-factory.amadeus.net/components) to learn when to use each component, how it behaves and how to implement it.
- **Patterns:** Explore [patterns](https://design-factory.amadeus.net/patterns) for guidance on common flows such as forms, search and checkout.

### Install in an Angular app

If you are outside Amadeus, review the [Font Awesome Pro restrictions](#font-awesome-pro) before installing.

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

See the [developer guide](https://design-factory.amadeus.net/get-started/develop) for manual stylesheet setup and optional AI assistant configuration.

## Packages

You can adopt the components or use the underlying tokens and styles separately.

| Package                                                            | What it's for                                                   |
| ------------------------------------------------------------------ | --------------------------------------------------------------- |
| [`@design-factory/angular`](projects/angular/components)           | Next-generation Angular components; start here for new apps.    |
| [`@design-factory/design-factory`](projects/design-factory)        | Legacy Angular components and utilities for existing apps.      |
| [`@design-factory/tokens`](projects/tokens)                        | Design tokens for shared visual decisions.                      |
| [`@design-factory/styles`](projects/styles)                        | Global styles, CSS utilities and Sass assets.                   |
| [`@design-factory/a2ui`](projects/angular/a2ui)                    | Angular renderer catalog for agent-driven UIs using A2UI.       |
| [`@design-factory/stylelint-plugins`](projects/stylelint)          | Stylelint rules for validating Design Factory token references. |
| [`@design-factory/page-objects`](projects/components/page-objects) | Playwright page objects for testing Design Factory components.  |

## Dependencies

Design Factory v23 supports Angular 22.x and uses Bootstrap CSS 5.3.9 in its global styles.  
For older Design Factory versions, check the package's peer dependencies and the [release notes](https://design-factory.amadeus.net/whats-new/release-notes/).

## Upgrade or migrate

Already using `@design-factory/angular`? Run `ng update @design-factory/angular` to upgrade.  
If your app uses `@design-factory/design-factory`, follow the [migration guide](https://design-factory.amadeus.net/get-started/migrate) to identify legacy components and move to their replacements.

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md) to report a bug, propose a feature or submit a pull request.  
Read [DEVELOPER.md](DEVELOPER.md) to set up a local development environment and learn how to build and test Design Factory.

## License

Design Factory code is licensed under the [BSD 3-Clause License](LICENSE).  
That license does not cover the Font Awesome
assets identified below or grant rights to use Amadeus or third-party trademarks.

### Font Awesome Pro

Amadeus's [Font Awesome Pro license](https://fontawesome.com/license) covers Amadeus users and developers, not external
users. Cloning or installing Design Factory does not give you rights to reuse, modify, or redistribute the Pro assets.
If you are outside Amadeus, use your own appropriately licensed assets.
