<h1 align="center">Amadeus Design Factory Stylelint Plugins</h1>

Design Factory is the open-source Amadeus Design System for building travel digital experiences faster.  
Build with responsive and accessible tokens, components and patterns, backed by guidelines for consistent experiences at scale.

`@design-factory/stylelint-plugins` provides Stylelint rules for validating Design Factory token references in CSS and Sass.

[Design Factory on GitHub](https://github.com/AmadeusITGroup/design-factory)

## Installation

```bash
npm install --save-dev @design-factory/stylelint-plugins stylelint
```

## Usage

Add the plugin to your stylelint configuration:

```js
export default {
  plugins: ['@design-factory/stylelint-plugins'],
  rules: {
    '@design-factory/df-token-validation': true
  }
};
```

## Rules

### `@design-factory/df-token-validation`

Validates that token variables reference known Design Factory tokens or configured extension tokens.

- CSS variables starting with `--df-` are checked against the list of known tokens. Invalid ones are reported.
- Sass variables starting with `$df-` (with or without a namespace, e.g. `tokens.$df-spacing-1`) are also checked by default.
- Additional prefixes and their supported tokens can be configured with `extensions`.
- Variables outside the Design Factory and configured extension prefixes (e.g. `--my-var`, `$my-var`) are ignored.
- Interpolated (computed) CSS variables (e.g. `var(--df-color-#{$variant}-background)`) are ignored.

#### Options

##### `true` (primary)

Enables the rule.

```json
{ "@design-factory/df-token-validation": true }
```

##### `cssVarOnly` (default: `false`)

When `true`, all in-scope Sass token variables are forbidden — even valid ones. This includes `$df-*` and Sass variables matching configured extension prefixes. Use this to enforce exclusive use of CSS custom properties.

```json
{ "@design-factory/df-token-validation": [true, { "cssVarOnly": true }] }
```

##### `checkSassVars` (default: `true`)

When `false`, skips all in-scope Sass variable checks entirely. CSS variable validation still applies.

```json
{ "@design-factory/df-token-validation": [true, { "checkSassVars": false }] }
```

##### `extensions`

Adds token namespaces built on top of Design Factory. The `--df-` namespace remains enabled automatically.

```json
{
  "@design-factory/df-token-validation": [
    true,
    {
      "extensions": {
        "prefixes": ["--product-"],
        "tokens": ["--product-color-primary"],
        "tokensFile": "./config/supported-tokens.json"
      }
    }
  ]
}
```

`extensions` has three fields:

- `prefixes` is a non-empty list of literal CSS custom-property prefixes to validate.
- `tokens` is an optional list of supported token names written in canonical CSS form.
- `tokensFile` is an optional path to a JSON file containing a flat array of supported token names.

`prefixes` determines which additional variables the rule checks; `tokens` and `tokensFile` determine which exact names are allowed within that scope. Adding a token without a matching prefix is an invalid configuration.

At least one non-empty inline `tokens` list or `tokensFile` must be configured. Inline and file-backed tokens are combined, and every token must match one of the configured prefixes. Prefixes and tokens are literal values; wildcards and regular expressions are not supported.

For example, `supported-tokens.json` can contain:

```json
["--product-color-primary", "--product-header-height"]
```

With the example configuration, `var(--product-color-primary)` and `$product-color-primary` are valid, while an unknown `--product-*` token is reported. Variables using unrelated prefixes remain ignored, and extension Sass variables follow `checkSassVars` and `cssVarOnly`.

`tokensFile` may be absolute or relative to `process.cwd()`. Unreadable files and invalid token lists fail the lint run. When using Stylelint's `--cache`, change the source files too, clear the cache, or run once without `--cache` after updating the token file.

##### `ignoreBootstrapCssVars` (default: `false`)

When `true`, ignores CSS variables extracted from the installed Bootstrap CSS package and normalized to Design Factory's Bootstrap prefix (`--df-`). Unknown `--df-*` variables are still reported.

```json
{ "@design-factory/df-token-validation": [true, { "ignoreBootstrapCssVars": true }] }
```

##### `ignoreT1ThemeTokens` (default: `false`)

When `true`, ignores T1 theme tokens for both CSS variables and Sass variables.

```json
{ "@design-factory/df-token-validation": [true, { "ignoreT1ThemeTokens": true }] }
```

##### `ignore` (default: `[]`)

A list of CSS token patterns for which validation is skipped within the Design Factory and configured extension prefixes. Supports `*` as a wildcard. Ignored values are not added to the supported-token list and do not allow the corresponding Sass variables.

```json
{ "@design-factory/df-token-validation": [true, { "ignore": ["--df-navbar-height", "--df-topnav-drawer-*"] }] }
```

Extensions can be combined with ignored CSS patterns:

```json
{
  "@design-factory/df-token-validation": [
    true,
    {
      "extensions": {
        "prefixes": ["--product-"],
        "tokens": ["--product-color-primary"],
        "tokensFile": "./config/supported-tokens.json"
      },
      "ignore": ["--product-legacy-*"]
    }
  ]
}
```

Built-in tokens, `--product-color-primary`, and exact names from the file are supported in CSS and Sass. CSS variables matching `--product-legacy-*` bypass validation, while corresponding Sass variables remain invalid.

#### Examples

Correct:

```scss
a {
  color: var(--df-color-neutral-main-default-foreground);
}
a {
  padding: $df-spacing-1;
}
a {
  color: var(--df-body-color);
} /* with ignoreBootstrapCssVars enabled */
a {
  color: var(--df-theme-neutral-0);
} /* with ignoreT1ThemeTokens enabled */
a {
  color: var(--my-custom-var);
}
a {
  padding: $my-custom-var;
}
a {
  background: var(--df-color-#{$variant}-background);
}
```

Incorrect:

```scss
a {
  color: var(--df-invalid-token);
} /* unknown DF token */
a {
  color: var(--df-theme-neutral-0);
} /* internal token */
a {
  padding: $df-nonexistent;
} /* unknown DF Sass var */
a {
  color: var(--df-unknown-bootstrap-token);
} /* unknown DF-prefixed CSS var */
```

## License

This package is licensed under the [BSD 3-Clause License](https://github.com/AmadeusITGroup/design-factory/blob/main/LICENSE).
