# @design-factory/df-portal-demo

This is an Angular library containing all demos displayed in the [Design Factory Portal](https://design-factory.amadeus.net/).

These demos are Angular components that can easily be integrated with the [gen-md builder of the @design-factory/df-portal-common](../common/README.md#markdown-integration-gen-md-builder) package.

## Installation

```bash
npm install @design-factory/df-portal-demo
```

## Usage with the gen-md builder

In your `angular.json` file, add `@design-factory/df-portal-demo/tags/components.json` in the `tagLibraries` array of the `gen-md` builder options:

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
            // ...
            "tagLibraries": [
              // ...
              "@design-factory/df-portal-demo/tags/components.json"
            ]
          }
        }
      }
    }
  }
}
```

Then, in your markdown files, you can use the custom tags to render the demos.

## Available demos

Each demo comes in two flavors: a simple tag to render the demo only, and a tag with the `-wrapped` suffix to render the demo wrapped in a box with its title and a button to display its source code.

You can find the list of simple tags in the [demo-list.json](./src/demo-list.json) file. Just add the `-wrapped` suffix to get the wrapped version.

For example:

```markdown
Simple demo:

<df-demo-alert-basic></df-demo-alert-basic>

Wrapped demo:

<df-demo-alert-basic-wrapped></df-demo-alert-basic-wrapped>
```

You can override the default title by providing a `title` attribute:

```markdown
<df-demo-alert-basic-wrapped title="Custom Alert Demo"></df-demo-alert-basic-wrapped>
```
