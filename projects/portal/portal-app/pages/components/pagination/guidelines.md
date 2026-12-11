---
order: 1
---

# Anatomy

<df-md-img containmode url="/assets/img/components/pagination/guidelines/anatomy_light.webp" darkurl="/assets/img/components/pagination/guidelines/anatomy_dark.webp" alt="Pagination anatomy" widthpx="840" heightpx="808" widthpct="100"></df-md-img>

**First/Previous buttons (1):** navigate to the first or previous page. Disabled when the user is on the first page.  
**Page number items (2):** Clickable numbered items representing individual pages. Active page is highlighted.  
**Next/Last buttons (3):** Icon-only buttons that navigate to the next or last page. Disabled when the user is on the last page.  
**Page input (4):** Text input field allowing the user to type a page number directly.  
**Total pages indicator (5):** Read-only label displaying the total number of available pages.

<df-md-alert type="info" title="Pagination for Tables">

When used with a table, pagination moves users between subsets of data within the same page or view.  
Rather than navigating to a new location, it updates the content displayed in the current context (for example, table rows, search results, or lists).

</df-md-alert>

# Main variants: Do/Don't

The Pagination has 3 configurations depending on context and use case.

## Basic

The Basic Pagination is the default configuration used for standard scenarios. It provides the core functionality without any additional contextual styling.

<df-md-img containmode url="/assets/img/components/pagination/guidelines/main_basic_light.webp" darkurl="/assets/img/components/pagination/guidelines/main_basic_dark.webp" alt="Pagination basic variant" widthpx="840" heightpx="200" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use the **Basic Pagination as the default configuration** for standard page navigation.
- Keep page counts manageable; **avoid paginating when all content fits on one screen**.

</df-md-dos>
<df-md-donts>

- Don't use Pagination **for fewer than two pages of content**.
- Don't use Pagination for **sequential workflows (use a Stepper instead).**

</df-md-donts>
</df-md-col-2>

## Input

The Input Pagination replaces page number items with a text input field, allowing users to jump directly to a specific page. It is suited for content sets with many pages where sequential browsing is impractical.

<df-md-img containmode url="/assets/img/components/pagination/guidelines/main_input_light.webp" darkurl="/assets/img/components/pagination/guidelines/main_input_dark.webp" alt="Pagination input variant" widthpx="714" heightpx="200" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use the Input variant when the **total page count exceeds 10 pages**.
- Always **display the total number of pages** alongside the input field.

</df-md-dos>
<df-md-donts>

- Don't use the Input variant when the total page count is **small enough for numbered items to suffice.**
- Don't **omit input validation**; reject non-numeric or out-of-range values gracefully.

</df-md-donts>
</df-md-col-2>

## With ellipses

The With ellipses Pagination truncates the page number sequence with an ellipsis indicator when the total page count is large. It preserves the first, last, and surrounding pages while collapsing the middle range.

<df-md-img containmode url="/assets/img/components/pagination/guidelines/main_with_ellipses_light.webp" darkurl="/assets/img/components/pagination/guidelines/main_with_ellipses_dark.webp" alt="Pagination with ellipses variant" widthpx="760" heightpx="200" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use the With ellipses variant when the page count **exceeds what can be displayed** as individual items.
- Ensure the **ellipsis indicator is not interactive** to avoid user confusion.

</df-md-dos>
<df-md-donts>

- Don't use the With ellipses variant **for fewer than 7 pages**; numbered items are clearer at that scale.
- Don't combine ellipsis truncation **with the Input variant in the same view**.

</df-md-donts>
</df-md-col-2>

# Sizes

In case of doubt we recommend using the medium size which is the standard size for Design Factory.  
When using a size, try to keep the same all across your pages.

<df-md-img containmode url="/assets/img/components/pagination/guidelines/sizes_light.webp" darkurl="/assets/img/components/pagination/guidelines/sizes_dark.webp" alt="Pagination sizes" widthpx="1056" heightpx="452" widthpct="100"></df-md-img>

# Interactions

- The Pagination is always visible on the page and does not require activation.
- Each page number item is clickable and navigates to the corresponding page of content.
- The previous/next and first/last icon-only buttons allow sequential or boundary navigation.
- Hover states provide visual feedback on all interactive elements.
- The active page item is visually highlighted and is not clickable.

# Responsive behaviour

On smaller screens prefer using the input variant to ensure all content and actions remain accessible.
