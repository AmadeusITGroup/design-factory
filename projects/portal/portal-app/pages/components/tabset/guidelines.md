---
order: 1
---

# Anatomy

<df-md-img containmode url="/assets/img/components/tabset/guidelines/anatomy_light.webp" darkurl="/assets/img/components/tabset/guidelines/anatomy_dark.webp" alt="Tabset anatomy" widthpx="1490" heightpx="784" widthpct="100"></df-md-img>

- **Tabset: Tab panel (1)**: An individual clickable tab possibly with an icon, text label and close button. Displays active, default, hover, and focus states.
- **Tab icon (2)**: The icon inside a tab panel that provides a visual cue for the associated content panel. Optional.
- **Tab label (3)**: The text inside each tab panel that identifies the associated content panel.
- **Tab close button (4)**: The close button inside each tab panel that allows users to remove or dismiss the tab. Optional.
- **Content (5)**: The panel area below the tabs that renders the content of the currently active tab.
- **Tab separator (6)**: The line visibly separating the tab panel from the content.

# Main variants: Do/Don't

The Tabset has 2 configurations depending on context and visual hierarchy.

## Basic

The Basic Tabset is the default configuration with a bottom border underline on the active tab. It is intended for top-level content navigation within a page.

<df-md-img containmode url="/assets/img/components/tabset/guidelines/basic_light.webp" darkurl="/assets/img/components/tabset/guidelines/basic_dark.webp" alt="Basic Tabset configuration" widthpx="1300" heightpx="518" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Prefer Basic for _top-level navigation_ that sits directly on the page surface.
- Keep tabs _left-aligned_ in content-led layouts, or _distribute them evenly_ when navigation should span the available width.

</df-md-dos>
<df-md-donts>

- Don't place Basic _inside a bordered container_ (use Within a card instead).
- Don't add a _card background or surrounding border_, preserve the open page-level hierarchy.

</df-md-donts>
</df-md-col-2>

## Within a card

The Within a card configuration adds a container border around the Tabset and its content area. Use it when the tab navigation belongs to a self-contained section within a page.

<df-md-img containmode url="/assets/img/components/tabset/guidelines/within_a_card_light.webp" darkurl="/assets/img/components/tabset/guidelines/within_a_card_dark.webp" alt="Tabset within a card configuration" widthpx="1300" heightpx="522" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use the Within a card configuration when the tab navigation _belongs to a self-contained section within a page_.

</df-md-dos>
<df-md-donts>

- Don’t use Within a card for _full-page navigation_; use Basic instead.

</df-md-donts>
</df-md-col-2>

# Interactions

- Clicking or tapping a tab panel activates it and displays the associated content panel.
- Only one tab can be active at a time; selecting a new tab deactivates the previously active one.
- Hover states provide visual feedback to indicate that a tab is interactive.
- The close button has the appearance of a neutral icon-only button. Clicking it requests closing without activating the tab; keyboard users press Delete on the focused tab.
- The content panel updates without a page reload. The application can delay or prevent a tab change.

# Responsive behavior

Tabs _wrap onto additional rows_ when they cannot fit on one row. Once a tab is selected, _the associated content must fit within the screen and not force horizontal scrolling_ of the main page.

# Content/UX writing guidelines

Write tab labels that clearly describe the content of each panel. Keep labels to 1-2 words when possible: "Overview", "Settings", "Activity". Use parallel grammatical structure across all tabs (all nouns or all verbs using capital letter in the first word). Avoid abbreviations unless universally understood by the target audience.

<df-demo-alert-ux-guidelines />
