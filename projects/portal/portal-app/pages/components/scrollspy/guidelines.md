---
order: 1
---

# Anatomy

<df-md-img containmode url="/assets/img/components/scrollspy/guidelines/anatomy_light.webp" darkurl="/assets/img/components/scrollspy/guidelines/anatomy_dark.webp" alt="Anatomy of the Scrollspy" widthpx="676" heightpx="940" widthpct="100"></df-md-img>

**Scrollspy item (1)**: a single navigation entry within the Scrollspy component that represents and links to a specific section of the current page.

# Status indicators

Scrollspy Rows can display a status to surface contextual information about the linked section. Status indicators help users prioritise which sections to review without scrolling through the entire page.

<df-md-img containmode url="/assets/img/components/scrollspy/guidelines/status_indicators_light.webp" darkurl="/assets/img/components/scrollspy/guidelines/status_indicators_dark.webp" alt="Status indicators for Scrollspy rows" widthpx="528" heightpx="616" widthpct="100"></df-md-img>

**Default**: No status, the row appears in its standard style.  
**Warning**: A warning icon signals that the linked section may require attention or contains advisory information.  
**Error**: An error icon indicates that the linked section contains issues that need resolution.

# States

The Scrollspy Row supports multiple states to communicate interactivity and the user's current position within the page.

<df-md-img containmode url="/assets/img/components/scrollspy/guidelines/states_light.webp" darkurl="/assets/img/components/scrollspy/guidelines/states_dark.webp" alt="States of a Scrollspy row" widthpx="1256" heightpx="188" widthpct="100"></df-md-img>

**Default**: The row is inactive and available for interaction.  
**Active**: The row corresponds to the section currently visible in the viewport.  
**Hovered**: The row is being hovered by the cursor, providing a visual hint that it is interactive.  
**Active hovered**: The active row is being hovered, combining the active highlight with the hover feedback.  
**Focused**: The row has received keyboard focus, displaying a visible focus ring for accessibility.

# Levels

The Scrollspy Row supports two hierarchy levels to represent nested content structures.

<df-md-img containmode url="/assets/img/components/scrollspy/guidelines/levels_light.webp" darkurl="/assets/img/components/scrollspy/guidelines/levels_dark.webp" alt="Hierarchy levels in the Scrollspy" widthpx="528" heightpx="556" widthpct="100"></df-md-img>

**Level 1**: A top-level item that corresponds to a primary section heading on the page. Level 1 rows are visually prominent.  
**Level 2**: A sub-level item that corresponds to a subsection within a Level 1 section. Level 2 rows are indented to convey the parent-child relationship between sections. Use Level 2 rows when the page content has clear subsections that users need to navigate independently. If the page structure is flat, use only Level 1 rows.

# Display

The Scrollspy is designed for layouts that provide enough horizontal space to display it alongside the main content. Its visibility and behaviour adapt based on the available viewport width.

When the Scrollspy is hidden at a given breakpoint, ensure that the page content remains navigable. Section headings should be clearly visible so users can manually scroll to the relevant area.

# Content/UX writing guidelines

Write Scrollspy labels that match the section headings they link to. Consistency between Scrollspy labels and section titles helps users confirm they are navigating to the correct part of the page.

<df-demo-alert-ux-guidelines />
