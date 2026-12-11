<df-demo-badge-deprecated-basic-wrapped></df-demo-badge-deprecated-basic-wrapped>

<df-md-col-2>
<df-md-dos>

- Use as **read-only element**.
- Use to represent **status** (warning, success, error or info).
- When writing text for a badge:
  - You can use uppercase when the font size may affect readability. Generally avoid using uppercase in labels, but badges are an exception
  - You can use uppercase for badges for indicating a short status (ex: DONE or PENDING), an acronym or an abbreviation (ex: GUI or EN/FR)
  - You can use uppercase for cryptic commands and record locators within a badge
  - Use sentence case when the font size allows good readability (for example Hotel chain instead of Hotel Chain)
  - If a product or user interface follows a different capitalization rule for badges, apply it consistently
- Force screen readers to read labels as text and not as acronyms by using aria label attribute

</df-md-dos>
<df-md-donts>

- Don't use for navigation.
- Don't use as a [button](/components/button).
- Don't use to **link to functionalities**.
- Don't use **additional** [color](/foundations/color) badges to represent **status already defined** (warning, success, error or info)

</df-md-donts>
</df-md-col-2>

<df-demo-badge-deprecated-interactive-wrapped></df-demo-badge-deprecated-interactive-wrapped>

<df-md-col-2>
<df-md-dos>

- Use as **interactive** element:
  - For navigation
  - Like a [button](/components/button)
  - Link to **functionalities**
  - For **filtering**

</df-md-dos>
<df-md-donts>

- Don't use as **read-only element**
- Don't use **status [color](/foundations/color) for another usage** to reinforce user's status color interpretation

</df-md-donts>
</df-md-col-2>

<df-demo-badge-deprecated-closable-wrapped></df-demo-badge-deprecated-closable-wrapped>

<df-md-col-2>
<df-md-dos>

- Use for **basic** or **interactive badge** with removal option.

</df-md-dos>
<df-md-donts>

- Don't use as **read-only element**.

</df-md-donts>
</df-md-col-2>

<df-demo-badge-deprecated-withicon-wrapped></df-demo-badge-deprecated-withicon-wrapped>

<!-- No specific do/don't guidelines for withicon demo. -->

<df-demo-badge-deprecated-sizing-wrapped></df-demo-badge-deprecated-sizing-wrapped>

<df-md-col-2>
<df-md-dos>

- N/A

</df-md-dos>
<df-md-donts>

- Do not use closable or interactive badges in the "small" size due to accessibility issues. Use the "default" size or larger to ensure compliance. For more information, refer to this [article](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

</df-md-donts>
</df-md-col-2>

<df-demo-badge-deprecated-dot-wrapped></df-demo-badge-deprecated-dot-wrapped>

<df-md-col-2>
<df-md-dos>

- Use **dot badges** when you don't want to pollute the analysis of a crowded page with much repetition of the basic badge.
- Use as **read-only element**.
- Use to **represent a status** (for example: for an account).

</df-md-dos>
<df-md-donts>

N/A

</df-md-donts>
</df-md-col-2>

<df-demo-badge-deprecated-outline-wrapped></df-demo-badge-deprecated-outline-wrapped>

<df-md-col-2>
<df-md-dos>

- Use outline badge only for secondary information to provide to the users.
- Use outline badge if you want to reduce the visual noise on the page.
- You can mix default and outline badge to handle different highlight of information.

</df-md-dos>
<df-md-donts>

- Don't use outline badge to provide important or critical information for the users.
- Don't use dark outline badge on dark background.

</df-md-donts>
</df-md-col-2>

<df-demo-badge-deprecated-disabled-wrapped></df-demo-badge-deprecated-disabled-wrapped>

<!-- No specific do/don't guidelines for disabled demo. -->
