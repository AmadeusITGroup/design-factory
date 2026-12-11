---
order: -5
---

# What are Design tokens?

Design tokens are a **fundamental part of modern design systems**, serving as the building blocks for all
UI elements. They represent style values such as colors, fonts, and measurements, and are used consistently across
designs, tools, and code.

In the context of the Design Factory, design tokens are used to name and store design decisions,
**providing a single source of truth** for these decisions. Each token is named based on its function or
location of use, and even if the final value of a token changes, its name and purpose remain consistent. This approach
helps maintain a **cohesive** and **efficient** design system.

From a broader perspective, design tokens are essential for maintaining consistency across platforms and making
updates easier. They allow for the definition of colors, typography, spacing, and other design elements in a way that
is scalable and efficient.

<figure class="mt-6">
  <div class="bg-secondary-subtle rounded-3 p-6">
    <div class="position-relative col-md-8 offset-md-2" style="aspect-ratio: 1442/472">
      <img
        src="assets/img/foundation/design-tokens/what_1.webp"
        alt="Example of tokens instead of hardcoded values"
        fill
      />
    </div>
  </div>
  <figcaption class="figure-caption">
    Instead of using hardcoded values, design tokens are used to ensure consistency and scalability in design.
  </figcaption>
</figure>

# Why should we use them?

With the use of tokens, features such as **global theming**, **responsive design**, and
**user customization** are now empowered. Design tokens streamline the design and development process by
**simplifying decision-making** and facilitating smoother handovers.

As our visual language evolves, tokens allow for changes to be implemented across the entire system and products with
ease, eliminating the need to manually find and replace hard-coded values. With easier maintenance, we can swiftly
**adapt to any new Amadeus identity that emerges**, ensuring a seamless upgrade experience for you when
working on the latest version.

Tokens are the foundation for our latest visual updates, ensuring **visual consistency** and enhancing
the overall Amadeus UI experience.

By using design tokens, you can also ensure that your designs comply with accessibility standards, providing a better
user experience for all.

<figure class="mt-6">
  <div class="bg-secondary-subtle rounded-3 p-6">
    <div class="position-relative col-md-8 offset-md-2" style="aspect-ratio: 1520/672">
      <img
        src="assets/img/foundation/design-tokens/why_1.webp"
        alt="Design tokens are shared through projects"
        fill
      />
    </div>
  </div>
  <figcaption class="figure-caption">
    Design tokens are organized in tiers and inherit values from their tier above. So if you want to change the primary
    color of your application, you can just modify the value of the tier 1 token for primary color and automatically the
    related tier 2 and 3 variables will inherit its new value. This way products use the same variables but the tokens
    framework enables them to deeply personalize their looks
  </figcaption>
</figure>

# How does this help maintain accessibility compliance?

By defining values such as colors, fonts, and measurements in high tier tokens, we
**ensure that they are consistently applied across all components and themes**. This consistency
helps maintain compliance with accessibility standards like AA level
[WCAG](https://www.w3.org/TR/WCAG21/) (Web Content Accessibility Guidelines) which is
an [European directive](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en)
that aims to improve the functioning of the internal market for accessible products and services.

One of the key aspects of accessibility is ensuring that text and background colors have sufficient contrast. If
high tier design tokens that define color values meet the required contrast ratios,
**the requirements will be met across all your application.**

When accessibility guidelines change or new standards are introduced, **updating design tokens** is
much easier than **manually changing each component**. By updating the token values, you can
**propagate** these changes throughout your entire design system, ensuring that
**all components remain compliant** with the latest accessibility standards.
