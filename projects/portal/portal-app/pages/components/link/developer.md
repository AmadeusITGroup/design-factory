---
order: 2
---

# Basic Usage

Links are a part of basic blocks of markup so the styles are included in the core.

For internal navigation prefer usage of the Angular Router with routerLink.

```angular-html
This is a <a routerLink="/internal-url">Basic Link</a>
```

\
<df-demo-links-basic></df-demo-links-basic>

# External link

For the links that lead outside the application use the `href` attribute of the anchor tag. It will be decorated with the 'external link' glyph and draw attention to the fact that it goes outside.

It is also recommended to add the `target="_blank"` and `rel="noopener noreferrer"` onto the anchor to open the link in a new window or tab and to navigate to the target resource without granting the new browsing context access to the document that opened it and omit the spread of the referrer information.

```angular-html
This is an external link to <a href="https://amadeus.com" target="_blank" rel="noopener noreferrer">Amadeus</a>
```

\
<df-demo-links-external></df-demo-links-external>

# Disabled link

As specified in the guidelines Disabled link is not a recommended practice, so it should be avoided unless specifically needed. In this case the `DfDisabledLink` directive should be used on the anchor.

```angular-html
This is a <a dfDisabledLink href="javascript:void(0)">Disabled link</a>
```

\
<df-demo-links-disabled></df-demo-links-disabled>

# Button links and icon-only links

When the link should have a button look please refer to the [Button](/components/button/developer) examples.

For the icon-only links use the Button `a[dfIconButton]` directive.

```angular-html
<a
  dfIconButton
  appearance="text"
  variant="neutral"
  href="https://www.google.com/"
  aria-label="Google"
  target="_blank"
  class="fa-brands fa-google"
></a>
```

\
<df-demo-links-icon-only></df-demo-links-icon-only>
