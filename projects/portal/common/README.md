# @design-factory/df-portal-common

This package is used in the [Design Factory portal](https://design-factory.amadeus.net) and can help build other portals, especially those showcasing Area components libraries.

It is intended to be used together with the [`@amadeus-it-group/angular-markdown-builder` package](https://github.com/AmadeusITGroup/angular-markdown-builder/blob/main/README.md) to build a portal that is consistent with the Design Factory portal from a set of markdown files that are easily editable by non-developers.

It provides:

- a tag library to be used with the `gen-md` builder (of the `@amadeus-it-group/angular-markdown-builder` package), containing common components to be used in markdown files, such as alert boxes, cards linking to other pages, multi-column layouts, do's and don'ts lists...
- a marked renderer to customize the way the markdown syntax is converted to html when using the `gen-md` builder, ensuring consistency with the Design Factory portal
- a layout component with its "Edit this page" component that can be used together with the generated markdown routes to provide a consistent structure for all markdown-generated pages as in the Design Factory portal
- two demo wrapper templates for the `gen-demo` builder (of the `@amadeus-it-group/angular-markdown-builder` package): a standard one and another one using an iframe. Both templates format the title and the source code of the demo using the same look and feel as in the Design Factory portal.

## Installation

Install both this package and the `@amadeus-it-group/angular-markdown-builder` package (which contains the `gen-md` and `gen-demo` builders) in your Angular project:

```bash
npm install @design-factory/df-portal-common @amadeus-it-group/angular-markdown-builder
```

## Configuring the `gen-md` builder

Configure the `gen-md` builder in your `angular.json` file to generate Angular components and routes from your markdown files, using the tag library and marked renderer provided by this package.

Here is an example configuration:

```jsonc
{
  // ...
  "projects": {
    // ...
    "your-project": {
      // ...
      "architect": {
        // ...
        "generate-md": {
          "builder": "@amadeus-it-group/angular-markdown-builder:gen-md",
          "options": {
            // Path to the directory containing source markdown files:
            "source": "projects/your-project/src/pages",
            // Path to the directory that will contain
            // generated Angular components and routes:
            "destination": "projects/your-project/src/pages.gen",
            // Tag libraries to enable custom tags in markdown files:
            "tagLibraries": [
              // Tag library provided by this package:
              "@design-factory/df-portal-common/tags/components.json"
              // ... you can add other tag libraries here
            ],
            // Marked renderer provided by this package:
            "markedRenderer": "@design-factory/df-portal-common/markedRenderer",
            // Frontmatter type definition provided by this package:
            // (note that you can define your own frontmatter type that extends this one if you need more fields)
            "frontmatterType": {
              "importFile": "@design-factory/df-portal-common",
              "importName": "FrontmatterMetadata"
            }
          }
        }
      }
    }
  }
}
```

Please refer to the [`@amadeus-it-group/angular-markdown-builder` documentation](https://github.com/AmadeusITGroup/angular-markdown-builder/blob/main/README.md#markdown-integration-gen-md-builder) for more details on the available options and features of the `gen-md` builder.

## Marked renderer features

The marked renderer provided by this package customizes the conversion from markdown to HTML to match the Design Factory portal look and feel.

- **Code blocks** are rendered with syntax highlighting powered by [Shiki](https://shiki.style/). Supported languages include `angular-ts`, `angular-html`, `bash`, `html`, `css`, `scss` and `typescript`. Each code block includes a copy-to-clipboard button that adds a success toast via the [`ToastService`](#ToastService) on copy.
- **Horizontal rules** (`---`) are rendered as a `<df-separator>` component.

## Tag library

When using the `@design-factory/df-portal-common/tags/components.json` tag library, the following custom tags that can be used in your markdown files:

### df-md-alert

The `df-md-alert` component can be used to display an alert box with a specific type (info, warning, danger, success...). It is based on the [Alert component](https://design-factory.amadeus.net/components/alert) of the Design Factory.

Inputs:

- `type` (optional): Alert type. Defaults to `"info"`.
- `dismissible` (optional): Adds a close button when set to `true`. Defaults to `false`.
- `title` (optional): Alert title. When provided, the content is rendered in the alert details section below the title.

Example:

```markdown
<df-md-alert type="info">This is an **info** alert.</df-md-alert>

<df-md-alert type="warning" dismissible title="Warning">This alert can be dismissed.</df-md-alert>
```

### df-md-badge

The `df-md-badge` component displays a labelled badge. It is based on the [Badge component](https://design-factory.amadeus.net/components/badge) of the Design Factory.

Inputs:

- `size` (optional): Badge size (`"sm"`, `"md"` or `"lg"`). Defaults to `"md"`.
- `type` (optional): Badge type (`"success"`, `"info"`, `"warning"`, `"danger"`, `"neutral"`, `"tip"`, `"chromatic1"`, `"chromatic2"` or `"white"`). Defaults to `"info"`.

Example:

```markdown
<df-md-badge type="success">Approved</df-md-badge>
<df-md-badge size="sm" type="warning">Pending</df-md-badge>
```

### df-md-release-notes-badge

The `df-md-release-notes-badge` component displays a labelled badge for release-note change types. Its `type` attribute selects the badge colour and icon; the label is provided as content.

Inputs:

- `type` (optional): Change type (`"added"`, `"removed"` or `"updated"`). Defaults to `"updated"`.

Example:

```markdown
<df-md-release-notes-badge type="added">added</df-md-release-notes-badge>
<df-md-release-notes-badge type="removed">removed</df-md-release-notes-badge>
```

### df-md-tabset / df-md-tab

The `df-md-tabset` component groups content into tabs, each defined by a nested `df-md-tab`. The `title` attribute of
each `df-md-tab` is used as the tab label. This is useful to split a long page into sections the reader can switch
between, such as an "Overview" and "Details" split in release notes.

Inputs:

- `df-md-tab` `title` (required): Label of the tab.

As with the other container components, there should be no indentation before the html tags, and an empty line before
and after each tab's content so that it is correctly interpreted with the markdown syntax.

Example:

```markdown
<df-md-tabset>
<df-md-tab title="Overview">

Content for the **Overview** tab.

</df-md-tab>
<df-md-tab title="Details">

Content for the **Details** tab.

</df-md-tab>
</df-md-tabset>
```

### df-md-card

The `df-md-card` component can be used to create a card that links to another page. It automatically uses the `title`, `description` and `image` fields from the target route's frontmatter header, which avoids duplication in all cards that link to the same page.

Inputs:

- `variant` (optional): Card variant. Defaults to `"basic-card-img"`.
  - `"basic-card-img"`: Standard card with an image, title and description.
  - `"basic-card-img-large"`: Larger card with an image, title, optional badge and description.
  - `"primary-large-icon"`: Card with a large icon on a colored background, title, optional badge and description.
  - `"subtle-highlight"`: Card with an icon, title and description on a subtle primary background.
  - `"subtle-highlight-icon"`: Card with a large icon beside the title and description on a subtle primary background.
- `link` (optional): Target route used to resolve the title, description and image from the route's frontmatter.
- `title` (optional): Overrides the target route's frontmatter title.
- `description` (optional): Overrides the target route's frontmatter description.
- `image` (optional): Overrides the resolved image path.
- `darkimage` (optional): Dark mode variant of `image`. When set, it is used instead of `image` while the applied theme is dark (the light `image` is used otherwise). Has no effect when `image` is not set.
- `icon` (optional): CSS class of the icon to display (for `primary-large-icon`, `subtle-highlight` and `subtle-highlight-icon` variants).
- `badge` (optional): Label displayed as a badge (for `basic-card-img-large` and `primary-large-icon` variants).
- `aspectratio` (optional): Aspect ratio of the image (for `basic-card-img-large` variant).
- `disabled` (optional): Disables the card when set to `true`. Defaults to `false`.

Example:

```markdown
<df-md-card link="/path/to/target-page"></df-md-card>
```

You can also override the `title`, `description` and `image` fields by specifying them as attributes and content of the `df-md-card` tag. Provide `darkimage` alongside `image` to swap to a dark variant in dark mode:

```markdown
<df-md-card
link="/path/to/target-page"
title="Custom Title"
image="assets/img/custom-image.webp"
darkimage="assets/img/custom-image_dark.webp"

> Custom description for this card.</df-md-card>
```

### df-md-col-2 / df-md-col-3 / df-md-col-item

These components can be used to create multi-column layouts in your markdown files.
On smaller screens, the columns will stack vertically.

Example of a 2-column layout:

```markdown
<df-md-col-2>
<df-md-col-item>

Content for the first column.

</df-md-col-item>
<df-md-col-item>

Content for the second column.

</df-md-col-item>
</df-md-col-2>
```

Example of a 3-column layout:

```markdown
<df-md-col-3>
<df-md-col-item>

Content for the first column.

</df-md-col-item>
<df-md-col-item>

Content for the second column.

</df-md-col-item>
<df-md-col-item>

Content for the third column.

</df-md-col-item>
</df-md-col-3>
```

As explained in the [markdown syntax](https://daringfireball.net/projects/markdown/syntax#html), line breaks and empty lines are important due to the way markdown is parsed. There should be no indentation before html tags, and there should be an empty line before and after the content so that it is correctly interpreted with the markdown syntax.

Note that the `df-md-col-item` wrapper can be omitted if its only content is one of the `df-md-dos`, `df-md-donts` or `df-md-warning` components (see below).

### df-md-token-value

This component can be used to display a token value.

Inputs:

- `name` (required): Name of the token to display, with hyphens replacing `/` in the token path.

Example:

```markdown
<df-md-token-value name="df-theme-chromatic2-70" />
```

will display the corresponding token value, for example **#993567**.

### df-md-img

This component can be used to display an image, switching urls between light and dark modes.

Inputs:

- `url` (required): Light mode URL.
- `darkurl` (optional): Dark mode URL.
- `alt` (required): Alternative text describing the image.
- `widthpx` (required): Width of the image in pixels.
- `heightpx` (required): Height of the image in pixels.
- `widthpct` (optional): Width of the image as a percentage of its container.

Example:

```markdown
<df-md-img url="assets/img/patterns/checkout/customization_miles.webp" darkurl="assets/img/patterns/checkout/customization_miles_dark.webp" alt="Redeem miles" widthpx="968" heightpx="397"></df-md-img>
```

will display the `customization_miles` image in light mode and `customization_miles_dark` inage in dark mode.

### df-md-dos / df-md-donts / df-md-warning

These components can be used to create "Do's" and "Don'ts" lists, as well as warning boxes

Example of a "Do's" and "Don'ts" lists:

```markdown
<df-md-col-2>
<df-md-dos>

- Do this.
- Do that.

</df-md-dos>
<df-md-donts>

- Don't do this.
- Don't do that.

</df-md-donts>
</df-md-col-2>
```

Example of a "Do's" / "Don'ts" / "Warning" layout:

```markdown
<df-md-col-3>
<df-md-dos>

- Do this.
- Do that.

</df-md-dos>
<df-md-donts>

- Don't do this.
- Don't do that.

</df-md-donts>
<df-md-warning>

- Be careful with this.
- Be careful with that.

</df-md-warning>
</df-md-col-3>
```

### df-md-layout-header

The `df-md-layout-header` component can be used to wrap header content, such as alert boxes or other important information that should be displayed at the top of the page, below the main title and description, before the tabs (if any). It is allowed to use the `df-md-layout-header` component multiple times in the same page, all their content will be displayed in the same header section.

For this component to work properly, the page should use the [LayoutComponent](#layoutcomponent) as its layout component.

Example:

```markdown
<df-md-layout-header>
<df-md-alert type="info">

This is an **important** info alert displayed at the top of the page.

</df-md-alert>
</df-md-layout-header>
```

### df-md-caption

The `df-md-caption` component can be used to add captions or descriptions with a specific style below images or other elements in your markdown files. It is typically used to provide additional context or explanations for visual content.

Example:

```markdown
![My Image](assets/img/image.webp)
<df-md-caption>Image caption goes here</df-md-caption>
```

### df-md-accordion / df-md-accordion-item

The `df-md-accordion` component groups collapsible sections, each defined by a nested `df-md-accordion-item`. The `title` attribute of each item is used as the section header, and the `expanded` attribute can be used to open an item by default. Only one item can be expanded at a time.

The `headingLevel` attribute on `df-md-accordion` configures the heading level of item titles (`1` to `6`), defaulting to `3`.

Inputs:

- `df-md-accordion` `headingLevel` (optional): Heading level of item titles (`1` to `6`). Defaults to `3`.
- `df-md-accordion-item` `title` (required): Title displayed in the accordion item header.
- `df-md-accordion-item` `expanded` (optional): Expands the item by default. Defaults to `false`.

Example:

```markdown
<df-md-accordion headingLevel="2">
<df-md-accordion-item title="First section">

Content for the first section.

</df-md-accordion-item>
<df-md-accordion-item title="Second section" expanded>

Content for the second section.

</df-md-accordion-item>
</df-md-accordion>
```

### df-md-iframe

The `df-md-iframe` component can be used to embed another page in an iframe. It is sandboxed to allow scripts and same-origin access.

Inputs:

- `url` (required): URL of the page to display.
- `title` (required): Accessible title of the iframe.
- `height` (optional): Height of the iframe in pixels.

Example:

```markdown
<df-md-iframe url="https://example.com" title="Example page" height="400" />
```

### df-md-button

The `df-md-button` component renders a button based on the [Button component](https://design-factory.amadeus.net/components/button) of the Design Factory. It can trigger an action, navigate to an internal route or open an external link.

Inputs:

- `variant` (optional): Button variant. Defaults to `"primary"`.
- `appearance` (optional): Button appearance. Defaults to `"solid"`.
- `size` (optional): Button size. Defaults to `"md"`.
- `disabled` (optional): Disables the button when set. Defaults to `false`.
- `href` (optional): External URL to open. Renders the button as a link.
- `routerLink` (optional): Internal route to navigate to. Renders the button as a link.

Example:

```markdown
<df-md-button appearance="outline" routerLink="/get-started">Get Started</df-md-button>

<df-md-button appearance="outline" href="https://github.com/AmadeusITGroup/design-factory">Go to GitHub</df-md-button>
```

## Layout and utility components

### LayoutComponent

This component can be used as a layout component for routes generated by the `gen-md` builder. It provides a consistent look and feel for all markdown-generated pages.

#### Customization via Dependency Injection

The layout component can be customized through optional injection tokens:

- **`LAYOUT_ACTIONS_PROVIDER`** (optional): Defines the actions dropdown menu items. Defaults to an empty array (no dropdown).
- **`BANNER_IMAGE_RESOLVER`** (optional): Resolves banner and card image paths. Defaults to undefined (no images).
- **`LAYOUT_EDIT_PAGE_PROVIDER`** (optional): Function returning `true` or `false` to control the visibility of the "Edit this page" link. Defaults to `true` (link is shown).
- **`EDIT_URL`** (required): Base URL for the "Edit this page" link.

See [app.config.ts](https://github.com/AmadeusITGroup/design-factory/blob/main/projects/portal/portal-app/app/app.config.ts) in the DF portal for a complete implementation example.

#### Layout Component Input

It can be configured using the following input:

- `showSiblingTabs` (optional): Boolean that displays tabs for sibling routes in the same directory when set to `true`. Defaults to `false`.

If the [withComponentInputBinding](https://angular.dev/api/router/withComponentInputBinding) router feature is enabled, you can configure inputs of the layout component using the `data` field of the route:

Example:

```typescript
import { Routes } from '@angular/router';
import { LayoutComponent } from '@design-factory/df-portal-common';
import markdownRoutes from './pages.gen'; // import generated routes

export const routes: Routes = [
  {
    path: '',
    children: markdownRoutes,
    component: LayoutComponent,
    data: {
      showSiblingTabs: true
    }
  }
];
```

#### Frontmatter Metadata

The following metadata fields from the frontmatter header of the current route are used by the layout component:

- `title` (string): The title of the page, displayed prominently at the top.
- `description` (string): A brief description of the page, displayed below the title.
- `layout` (string): Set to `v2` to enable the new layout. Leave it unset to use the default layout.
- `since` (string): Version of Design Factory since when the component is available. (i.e. "DF v21"). Working for the v2 layout only.
- `accessibility` ('WCAG 2.2 AA' | 'WCAG 2.2 AAA' | 'Accessibility issues'): Accessibility compliance level of the component.
- `status` ('Alpha component' | 'Available' | 'Deprecated'): Status of the component. If omitted, no Status group is displayed.
- `noActions` (boolean): If `true`, hides the actions dropdown. Default is `false`.
- `id` (string): Component identifier used by injected providers (actions and image resolvers). If not provided, defaults to the slugified title (lowercase with spaces replaced by dashes).
- `tabTitle` (string): If `showSiblingTabs` is true and sibling routes exist, this field specifies the title of the tab. It defaults to the name of the current route (with the first letter capitalized and dashes replaced by spaces).

It also includes an "Edit this page" link at the bottom of the page (using the [EditPageComponent](#editpagecomponent) described below), which has to be configured using the `EDIT_URL` injection token.

### EditPageComponent

This component can be used to display a link to edit the current page (usually on GitHub).

It uses the `EDIT_URL` injection token to determine the base URL for editing pages.

It automatically appends the current route path to the base URL, allowing users to quickly navigate to the edit page for the current content.

To use this component, you first need to provide the `EDIT_URL` token in your Angular configuration:

```typescript
import { EDIT_URL } from '@design-factory/df-portal-common';

export const appConfig: ApplicationConfig = {
  // ...
  providers: [
    // ...
    {
      provide: EDIT_URL,
      useValue: 'https://github.com/AmadeusITGroup/design-factory/edit/main/src/pages'
    }
  ]
};
```

Then, you can either use [our provided layout component](#layoutcomponent) or include the `EditPageComponent` in your custom layout component with the `<df-portal-common-edit-page>` selector:

```typescript
import { EditPageComponent } from '@design-factory/df-portal-common';

@Component({
  // ...
  imports: [
    // ...
    EditPageComponent
  ],
  template: `
    <!-- Your custom layout content -->
    <router-outlet></router-outlet>
    <df-portal-common-edit-page></df-portal-common-edit-page>
  `
})
export class YourCustomLayoutComponent {}
```

## Services

### ToastService

The `ToastService` is an injectable service available from the `@design-factory/df-portal-common/services/toast` secondary entry point. It manages in-app toast notifications. It does not display anything itself; it only manages the data that should be used by the portal application to display toasts, typically by rendering one [`df-toast`](https://design-factory.amadeus.net/components/toast) per entry and calling `removeToast` from its `(closed)` output:

```html
@for (toast of toastService.toasts(); track toast.id) {
<df-toast [type]="toast.type" autoHide (closed)="toastService.removeToast(toast.id)">{{ toast.text }}</df-toast>
}
```

Import it in your component or service:

```typescript
import { ToastService } from '@design-factory/df-portal-common/services/toast';

@Component({
  // ...
})
export class MyComponent {
  private readonly toastService = inject(ToastService);

  showSuccess() {
    this.toastService.addToast('Operation successful', 'success');
  }
}
```

Methods:

- `addToast(text: string, type: DfToastType)`: Adds a new toast notification. `DfToastType` comes from `@design-factory/angular/toast` (`'success' | 'info' | 'warning' | 'danger'`).
- `removeToast(id: number)`: Removes the toast with the given identifier.

The `toasts` signal exposes the current list of toasts, each with an `id`, `text` and `type`.

## Configuring the `gen-demo` builder

Configure the `gen-demo` builder in your `angular.json` file to generate demo wrapper components that can be used as tag libraries in markdown files (or directly in Angular components). Use one of the two templates provided by this package to ensure consistency with the Design Factory portal.

Please refer to the [`@amadeus-it-group/angular-markdown-builder` documentation](https://github.com/AmadeusITGroup/angular-markdown-builder/blob/main/README.md#demo-wrapper-generation-gen-demo-builder) for more details on the available options and features of the `gen-demo` builder.

### Standard template

Here is an example configuration using the standard demo wrapper template:

```jsonc
{
  // ...
  "projects": {
    // ...
    "your-project": {
      // ...
      "architect": {
        "generate-demo": {
          "builder": "@amadeus-it-group/angular-markdown-builder:gen-demo",
          "options": {
            // Path to the source JSON file containing the list of demos to wrap:
            "source": "projects/your-project/src/demo/demo-list.json",
            // Path to the directory that will contain
            // generated demo wrapper components:
            "destination": "projects/your-project/src/demo.gen",
            // Use the demo wrapper template provided by this package:
            "template": "@design-factory/df-portal-common/demo.template.ts"
          }
        }
      }
    }
  }
}
```

Wrapped components with the standard template support the following optional attribute:

- `title`: Override the title of the demo.

### Iframe template

The iframe-based demo wrapper template can be used to isolate the demo from the main page. This is especially useful for demos that include styles or scripts that could interfere with the main page.

Here is an example configuration for the iframe-based template:

```jsonc
{
  // ...
  "projects": {
    // ...
    "your-project": {
      // ...
      "architect": {
        "generate-demo-iframe": {
          "builder": "@amadeus-it-group/angular-markdown-builder:gen-demo",
          "options": {
            // Path to the source JSON file containing the list of demos to wrap:
            "source": "projects/your-project/src/demo/iframe-demo-list.json",
            // Path to the directory that will contain
            // generated iframe demo wrapper components:
            "destination": "projects/your-project/src/demo-iframe.gen",
            // Use the iframe demo wrapper template provided by this package:
            "template": "@design-factory/df-portal-common/demo-iframe.template.ts"
          }
        }
      }
    }
  }
}
```

Wrapped components with the iframe template support the following attributes:

- `url` (required): The URL of the demo to display in the iframe.
- `title` (optional): Override the title of the demo.
- `height` (optional): Set the height of the iframe.

### Client Side Rendering (CSR) template

The Client Side Rendering (CSR) wrapper template can be used to prevent the rendering of the demo outside of a browser (i.e. to disable pre-rendering or server-side rendering for the content of the demo). This is especially useful for demos that rely on browser APIs and do not have proper checks in place to avoid errors during pre-rendering or server-side rendering. When pre-rendering or server-side rendering is detected, a loading spinner is displayed instead of the demo content. The height of the spinner must be specified using the `height` attribute.

Here is an example configuration for the CSR-based template:

```jsonc
{
  // ...
  "projects": {
    // ...
    "your-project": {
      // ...
      "architect": {
        "generate-demo-csr": {
          "builder": "@amadeus-it-group/angular-markdown-builder:gen-demo",
          "options": {
            // Path to the source JSON file containing the list of demos to wrap:
            "source": "projects/your-project/src/demo/csr-demo-list.json",
            // Path to the directory that will contain
            // generated csr demo wrapper components:
            "destination": "projects/your-project/src/demo-csr.gen",
            // Use the csr demo wrapper template provided by this package:
            "template": "@design-factory/df-portal-common/demo-csr.template.ts"
          }
        }
      }
    }
  }
}
```

Wrapped components with the CSR template support the following attributes:

- `height` (required): Set the height of the expected demo content (used to set the height of the loading spinner when pre-rendering or server-side rendering is detected).
- `title` (optional): Override the title of the demo.

## Contributing

The `./tags/<tag>` entries of the `exports` field of `package.json` are generated by the `gen-exports` builder from `md-components/components.json`. After adding a markdown component, run `npm run build:exports -w projects/portal/common` and commit the updated `package.json`. CI runs `npm run check:exports` and fails when it is out of date.
