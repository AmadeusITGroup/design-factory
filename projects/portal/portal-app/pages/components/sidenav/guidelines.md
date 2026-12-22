---
order: 1
---

# Anatomy

<df-md-col-2>
<df-md-col-item>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/anatomy_collapsed.webp" darkurl="assets/img/components/sidenav/guidelines/anatomy_collapsed_dark.webp" alt="Anatomy collapsed" widthpx="1078" heightpx="1474"></df-md-img>
<df-md-caption>Anatomy collapsed</df-md-caption>

</df-md-col-item>
<df-md-col-item>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/anatomy_expanded.webp" darkurl="assets/img/components/sidenav/guidelines/anatomy_expanded_dark.webp" alt="Anatomy expanded" widthpx="1078" heightpx="1474"></df-md-img>
<df-md-caption>Anatomy expanded</df-md-caption>

</df-md-col-item>
</df-md-col-2>

The SideNav comes in two variants: **expanded** (default) and **collapsed** (optional).  
Each variant is structured around three main areas:

- **Header (1)** _(optional)_: Can include a CTA button or a search field to filter the menu.
- **Content (2)**: Main area containing the navigation tree. It includes two types of items:
  - **Pages** → Open a page
  - **Folders** → Group pages or sub-folders without loading a page
- **Expand/Collapse trigger (3)** _(optional)_: Switches between two predefined widths of the SideNav.

# Main variants: Do/Don't

The SideNav supports different configurations depending on the level of complexity or guidance needed.
The expanded variant remains the default, offering clearer structure and easier scanning, while the collapsed variant is optional and best suited for experienced users.
The following Do/Don't guidelines help ensure a consistent and efficient navigation experience.

<df-md-col-2>
<df-md-dos>

- Mix the use of pages and folders in the navigation, allowing for a parent item to contain both sub-pages and sub-folders, enabling more adaptability to the user needs.
- Do restrict the use of icons to the first level for a distinct and meaningful navigation.

</df-md-dos>
<df-md-donts>

- Don't use the SideNav in it's collapsed variant only. The default variant is the expanded one, which allows for a richer experience and faster understanding of the navigation. Collapse variant only works once the user is used to the Navigation of the UI and doesn't require as much information.
- An item containing sub-pages, should be a folder, and therefore not have content of its own. This way the menu is simplified, and when clicking on an item only one action is possible avoiding confusion (folder will expand it's content on the sideNav; pages will load its content on the right).
- Don't have more than three levels of navigation in the SideNav, allowing for a flatter structure, which supports faster scanning and better information visibility.

</df-md-donts>
</df-md-col-2>

# Other variants: Do/Don't when to use which

<df-md-alert type="info" title="Why SideNav uses a blue background">

Previous version had a white background, however we have decided to go for a light blue background for the revamp of the SideNav. White version is still available but keep in mind that it should be used when there is no other solution.

**Brand compliance & enforcement**: using only blue reinforces the Amadeus brand and theme, whereas the a white version could end up looking more like a white label type of component, or dilute the identity by having too many options.

**Differentiation**: using a blue tint, allows for the Navigation to pop from the rest of the content, but at the same time, having the option to collapse the Navigation, we can keep the Navigation hidden and non obstructive.

For more information on the subject, please check the Navigation pattern.

</df-md-alert>

<table class="table align-middle">
<thead>
<tr>
<th style="width: 500px;"></th>
<th style="width: 300px;">Expanded</th>
<th style="width: 200px;">Collapsed</th>
</tr>
</thead>

<tbody>
<tr>
<td>

**Icons on first level**

Simple Navigation with no need for additional CTA or search with distinct sections on the first level.

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/icononfirstlevel_expanded.webp" darkurl="assets/img/components/sidenav/guidelines/icononfirstlevel_expanded_dark.webp" alt="Icons on first level - Expanded" widthpx="334" heightpx="681"></df-md-img>

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/icononfirstlevel_collapsed.webp" darkurl="assets/img/components/sidenav/guidelines/icononfirstlevel_collapsed_dark.webp" alt="Icons on first level - Collapsed" widthpx="144" heightpx="681"></df-md-img>

</td>
</tr>

<tr>
<td>

**No icon on first level**

Simple Navigation with no need for additional CTA or search with first level items not easily distinguished by an icon.

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/noicon_expanded.webp" darkurl="assets/img/components/sidenav/guidelines/noicon_expanded_dark.webp" alt="No icons on first level - Expanded" widthpx="334" heightpx="681"></df-md-img>

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/noicon_collapsed.webp" darkurl="assets/img/components/sidenav/guidelines/noicon_collapsed_dark.webp" alt="No icons on first level - Collapsed" widthpx="108" heightpx="681"></df-md-img>

</td>
</tr>

<tr>
<td>

**CTA in the header + icon on first level**

Navigation with task oriented focus, needed for a main CTA always present on the side, and with distinct sections on the first level.

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/cta_icon_expanded.webp" darkurl="assets/img/components/sidenav/guidelines/cta_icon_expanded_dark.webp" alt="CTA in the header + icon on first level - Expanded" widthpx="334" heightpx="681"></df-md-img>

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/cta_icon_collapsed.webp" darkurl="assets/img/components/sidenav/guidelines/cta_icon_collapsed_dark.webp" alt="CTA in the header + icon on first level - Collapsed" widthpx="144" heightpx="681"></df-md-img>

</td>
</tr>

<tr>
<td>

**CTA in the header + no icon on first level**

Navigation with task oriented focus, needed for a main CTA always present on the side, but with first level items not easily distinguished by an icon.

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/cta_noicon_expanded.webp" darkurl="assets/img/components/sidenav/guidelines/cta_noicon_expanded_dark.webp" alt="CTA in the header + no icon on first level - Expanded" widthpx="334" heightpx="681"></df-md-img>

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/cta_noicon_collapsed.webp" darkurl="assets/img/components/sidenav/guidelines/cta_noicon_collapsed_dark.webp" alt="CTA in the header + no icon on first level - Collapsed" widthpx="108" heightpx="681"></df-md-img>

</td>
</tr>

<tr>
<td>

**Search in the header + icon on first level**

Complex Navigation with multiple items, needed for a way to quickly find the needed page, and with distinct sections on the first level.

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/search_icon_expanded.webp" darkurl="assets/img/components/sidenav/guidelines/search_icon_expanded_dark.webp" alt="Search in the header + icon on first level - Expanded" widthpx="334" heightpx="681"></df-md-img>

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/search_icon_collapsed.webp" darkurl="assets/img/components/sidenav/guidelines/search_icon_collapsed_dark.webp" alt="Search in the header + icon on first level - Collapsed" widthpx="144" heightpx="681"></df-md-img>

</td>
</tr>

<tr>
<td>

**Search in the header + no icon on first level**

Complex Navigation with multiple items, needed for a way to quickly find the needed page, but with first level items not easily distinguished by an icon.

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/search_noicon_expanded.webp" darkurl="assets/img/components/sidenav/guidelines/search_noicon_expanded_dark.webp" alt="Search in the header + no icon on first level - Expanded" widthpx="334" heightpx="681"></df-md-img>

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/search_noicon_collapsed.webp" darkurl="assets/img/components/sidenav/guidelines/search_noicon_collapsed_dark.webp" alt="Search in the header + no icon on first level - Collapsed" widthpx="108" heightpx="681"></df-md-img>

</td>
</tr>

<tr>
<td>

**CTA in the header + search in the header + icon on first level**

Complex Navigation with multiple items and task oriented focus, needed for a main CTA always present on the side as well as a way to quickly find the needed page, and with distinct sections on the first level.

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/cta_search_icon_expanded.webp" darkurl="assets/img/components/sidenav/guidelines/cta_search_icon_expanded_dark.webp" alt="CTA + search + icon on first level - Expanded" widthpx="334" heightpx="681"></df-md-img>

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/cta_search_icon_collapsed.webp" darkurl="assets/img/components/sidenav/guidelines/cta_search_icon_collapsed_dark.webp" alt="CTA + search + icon on first level - Collapsed" widthpx="144" heightpx="681"></df-md-img>

</td>
</tr>

<tr>
<td>

**CTA in the header + search in the header + no icon on first level**

Complex Navigation with multiple items and task oriented focus, needed for a main CTA always present on the side as well as a way to quickly find the needed page, but with first level items not easily distinguished by an icon.

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/cta_search_noicon_expanded.webp" darkurl="assets/img/components/sidenav/guidelines/cta_search_noicon_expanded_dark.webp" alt="CTA + search + no icon on first level - Expanded" widthpx="334" heightpx="681"></df-md-img>

</td>
<td>

<df-md-img containmode url="assets/img/components/sidenav/guidelines/cta_search_noicon_collapsed.webp" darkurl="assets/img/components/sidenav/guidelines/cta_search_noicon_collapsed_dark.webp" alt="CTA + search + no icon on first level - Collapsed" widthpx="108" heightpx="681"></df-md-img>

</td>
</tr>
</tbody>

</table>

SideNav is part of the Navigation pattern proposed by Amadeus, and is always combined with the TopNav. However, TopNav may be used standalone, without the need of a SideNav.

Navigations levels can be split between the TopNav and the SideNav: having the 1st level at the TopNav, and levels 2 to 4 on the SideNav. Or relying solely on the SideNav for the Navigation, allowing to have up to three levels. If additional levels are required, other components are to be used in combination, such as Scrollspy.

# States

Within the SideNav, items display different states depending on the current page and the user’s actions.  
The example below highlights the main states you will encounter.

<df-md-img containmode url="assets/img/components/sidenav/guidelines/sidenav-states.webp" darkurl="assets/img/components/sidenav/guidelines/sidenav-states_dark.webp" alt="States of the sidenav" widthpx="539" heightpx="737" widthpct="50"></df-md-img>
<df-md-caption>
Example of states within the SideNav
</df-md-caption>

Visible states in the image:

- Active (No active level) **(1)** **(2)**
- Active (Active level) **(3)**
- Default (page) **(4)**
- Default (folder) **(5)**

# Interactions

The SideNav includes several interactions to support smooth navigation: expanding or collapsing the component, opening or closing rows, showing tooltips for long names, and loading the selected page. These behaviours follow the same motion and feedback principles used across DF components.

## Expand SideNav animation

Clicking the expand/collapse button triggers the animation: the button flips horizontally and the SideNav grows or shrinks.  
On large screens, the overlay on the right disappears when expanded, and the content adjusts to the new available width.

During expansion:

- The SideNav widens to the right.
- CTA buttons and search inputs keep their position and grow horizontally.
- Items appear progressively (icons first, then text). Parent folders open automatically to reveal the active page.
- An overlay briefly covers the page content while resizing.

During collapse:

- All open sections close before shrinking.
- The SideNav contracts to the left until only icons remain (or nothing when no icons are used).
- CTA and search inputs reduce to icon buttons.
- The overlay fades out as the SideNav shrinks.

![Animation of the SideNav when clicking on the expand/collapse button](assets/img/components/sidenav/guidelines/expandcollapse_animation.gif)
<df-md-caption>
Animation for expanding the SideNav
</df-md-caption>

## Expand and collapse row

Selecting a row with children rotates the chevron upward while revealing the nested items.  
Closing the row rotates the chevron downward and collapses the sub-items back under their parent.

![Expand and collapse row animation](assets/img/components/sidenav/guidelines/expandcollapse_row_animation.gif)
<df-md-caption>
Animation for expanding a row in the SideNav
</df-md-caption>

## Hover items/row

If a label is too long, it shows an ellipsis. Hovering displays a tooltip with the full name, aligned to the row and positioned on its right.

<df-md-img containmode url="assets/img/components/sidenav/guidelines/long-names.webp" darkurl="assets/img/components/sidenav/guidelines/long-names_dark.webp" alt="Long name hover" widthpx="1136" heightpx="590" widthpct="100"></df-md-img>
<df-md-caption>
Example of a tooltip for very long names
</df-md-caption>

## Click page items

Clicking a page item loads its content on the right. No additional animation is required for this action.

# Responsive behaviour

## SideNav vs SideNav_mobile (Width)

There are two flavours to the SideNav, one adapted to most screens, present in Figma under the name SideNav v2, and another one more adapted to smaller screens, present in Figma under the name SideNav_mobile v2.

SideNav_mobile has some variation compared to the regular size that we have seen throughout this guide: the collapse/expand button is fused into the top bar, and replaced by a hamburger menu. Additionally some items from the TopNav may appear in the SideNav.

**To test the mobile experience, open your browser’s developer tools and activate mobile view instead of only adjusting the window size.**

<df-md-alert type="info">For more details, on this flavour, please wait for the review of the new TopNav component, and navigation patterns.</df-md-alert>

<table class="table align-middle">
<thead>
<tr>
<th style="width: 300px;">Screen size</th>
<th style="width: 300px;">Figma component</th>
<th style="width: 300px;">Click</th>
</tr>
</thead>

<tbody>
<tr>
<td>

**XS: [-inf; 576px]**<br>Portrait phones

</td>
<td>

SideNav_mobile v2

</td>
<td>

Menu expands.<br>Overlay blocks actions in the content area.

</td>
</tr>

<tr>
<td>

**S: [576px; 768px]**<br>Landscape phones

</td>
<td>

SideNav_mobile v2

</td>
<td>

Menu expands.<br>Overlay blocks actions in the content area.

</td>
</tr>

<tr>
<td>

**M: [768px; 992px]**<br>Tablets & larger smartphones

</td>
<td>

SideNav v2

</td>
<td>

Menu expands.<br>Overlay blocks actions in the content area.

</td>
</tr>

<tr>
<td>

**L: [992px; 1200px]**<br>Desktop

</td>
<td>

SideNav v2

</td>
<td>

Menu expands, pushing content.<br>Content width decreases and adapts accordingly.

</td>
</tr>

<tr>
<td>

**XL: [1200px; 1440px]**<br>Large Desktop

</td>
<td>

SideNav v2

</td>
<td>

Menu expands, pushing content.<br>Content width decreases and adapts accordingly.

</td>
</tr>

<tr>
<td>

**XXL: [1440px; 1600px]**<br>Wide Display

</td>
<td>

SideNav v2

</td>
<td>

Menu expands, pushing content.<br>Content width decreases and adapts accordingly.

</td>
</tr>

<tr>
<td>

**XXXL: [1600px; +inf]**<br>Cinema Display

</td>
<td>

SideNav v2

</td>
<td>

Menu expands, pushing content.<br>Content width decreases and adapts accordingly.

</td>
</tr>
</tbody>

</table>

## Scroll when shorter (Height)

When there is a lot of elements on the side nav, a scroll option becomes available to be able to see the whole content. This is specially relevant when the height of the viewport isn't very large.

The bottom of the SideNav containing the collapse/expand trigger is on a layer above the rest of the items of the SideNav, meaning items scroll underneath it. Additionally a small shadow appears in those cases, to show there is additional content, and scroll is needed to view the whole thing.

<df-md-img containmode url="assets/img/components/sidenav/guidelines/sidenav-with-scroll.webp" darkurl="assets/img/components/sidenav/guidelines/sidenav-with-scroll_dark.webp" alt="SideNav with scroll" widthpx="1136" heightpx="700" widthpct="100"></df-md-img>
<df-md-caption>
Example displaying a SideNav with scroll
</df-md-caption>

<df-md-alert type="warning" title="Limit items per navigation level">We advise against having too many items on the SideNav (for example more than 10 items at the same level), if this is your case, you might need to review the Information Architecture of your whole ecosystem.</df-md-alert>

The possible CTA button, Search bar and Expand/Collapse trigger work as regular Button or Icon button with their corresponding states.

# Content/UX writing guidelines

Items on the SideNav should contain meaningful names, allowing user to easily and uniquely identify the different parts of your UI.

We recommend using names with a maximum of 24 characters, to ensure the whole text is visible at a glance on the default size of the SideNav, even on items on Level 3 with smaller width space.

<df-demo-alert-ux-guidelines />
