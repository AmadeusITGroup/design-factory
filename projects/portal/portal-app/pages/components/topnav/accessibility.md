---
order: 4
---

# Keyboard navigation

TopNav must be fully usable with keyboard-only interaction. Navigation order and behavior should stay consistent across desktop and mobile modes.

<df-md-alert type="info">

WCAG guidance for disclosure navigation menus is a good baseline for TopNav behavior: [View WCAG Disclosure Navigation Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/).

</df-md-alert>

## First focus

When users tab into TopNav from content above, focus should land on the first focusable element from left to right.

- If **Search** is present and focusable, **Search** receives first focus.
- If **Search** is not present, focus should land on the first focusable navigation control.
- If a skip link is available before TopNav, users should still be able to move directly to main content.

Screen readers should announce the region as a navigation landmark with the number of available items.

## Tab and Shift+Tab

`Tab` moves focus to the next focusable control. `Shift+Tab` moves focus to the previous control.

<df-md-img containmode url="assets/img/components/topnav/accessibility/tab1_light.webp" darkurl="assets/img/components/topnav/accessibility/tab1_dark.webp" alt="TopNav tab key navigation step 1" widthpx="2367" heightpx="652" widthpct="100"></df-md-img>
<df-md-caption>Use case: users press Tab to move focus from one TopNav item to the next.</df-md-caption>

<df-md-img containmode url="assets/img/components/topnav/accessibility/tab2_light.webp" darkurl="assets/img/components/topnav/accessibility/tab2_dark.webp" alt="TopNav tab key navigation between levels" widthpx="2367" heightpx="652" widthpct="100"></df-md-img>
<df-md-caption>Focus moves across first-level and lower-level focusable items in logical order.</df-md-caption>

<df-md-img containmode url="assets/img/components/topnav/accessibility/tab3_light.webp" darkurl="assets/img/components/topnav/accessibility/tab3_dark.webp" alt="TopNav tab key navigation after last item" widthpx="2372" heightpx="696" widthpct="100"></df-md-img>
<df-md-caption>After the last TopNav focusable item, focus moves to the next focusable element in page content.</df-md-caption>

## Arrow keys

Arrow keys are mainly relevant in screen-reader and menubar navigation contexts.

- `ArrowRight` reads or moves to the next item.
- `ArrowLeft` reads or moves to the previous item.
- If a grouped control is expanded, arrow keys should continue movement within that group before leaving it.

Arrow keys should not trigger unexpected page scrolling while the user is navigating TopNav controls.

## Enter and Space keys

- If the focused item is expandable, `Enter` and `Space` expand it.
- If the focused item is collapsible, `Enter` and `Space` collapse it.
- If the focused item is a navigation destination, `Enter` and `Space` activate it.

### Expand an item

<df-md-img containmode url="assets/img/components/topnav/accessibility/expanditem_light.webp" darkurl="assets/img/components/topnav/accessibility/expanditem_dark.webp" alt="TopNav expand item interaction" widthpx="2528" heightpx="946" widthpct="100"></df-md-img>
<df-md-caption>Use case: users focus an expandable item, then press Enter or Space to open it while keeping focus on the trigger.</df-md-caption>

### Collapse an item

<df-md-img containmode url="assets/img/components/topnav/accessibility/collapseitem_light.webp" darkurl="assets/img/components/topnav/accessibility/collapseitem_dark.webp" alt="TopNav collapse item interaction" widthpx="2528" heightpx="946" widthpct="100"></df-md-img>
<df-md-caption>Use case: users focus an expanded item, then press Enter or Space to collapse it while keeping focus stable.</df-md-caption>

### Open a page

<df-md-img containmode url="assets/img/components/topnav/accessibility/openpage_light.webp" darkurl="assets/img/components/topnav/accessibility/openpage_dark.webp" alt="TopNav open page interaction" widthpx="2528" heightpx="1120" widthpct="100"></df-md-img>
<df-md-caption>Use case: Enter or Space activates the selected destination and focus moves to the next meaningful element in content.</df-md-caption>

## Home and End keys

- `Home` moves focus to the first TopNav item in the current row.
- `End` moves focus to the last TopNav item in the current row.

<df-md-img containmode url="assets/img/components/topnav/accessibility/home_light.webp" darkurl="assets/img/components/topnav/accessibility/home_dark.webp" alt="TopNav home key behavior" widthpx="2528" heightpx="720" widthpct="100"></df-md-img>
<df-md-caption>Home key moves focus to the first item.</df-md-caption>

<df-md-img containmode url="assets/img/components/topnav/accessibility/end_light.webp" darkurl="assets/img/components/topnav/accessibility/end_dark.webp" alt="TopNav end key behavior" widthpx="2528" heightpx="720" widthpct="100"></df-md-img>
<df-md-caption>End key moves focus to the last item.</df-md-caption>

# Reading order and what to read

<df-md-img containmode url="assets/img/components/topnav/accessibility/readingorder_light.webp" darkurl="assets/img/components/topnav/accessibility/readingorder_dark.webp" alt="TopNav reading order for screen readers" widthpx="2528" heightpx="636" widthpct="100"></df-md-img>

Screen Readers should read:

1. read: **Amadeus text icon**
2. read: **input search**
3. read: **TopNav button**
4. read: **"item name", visit the page**

# Headings hierarchy and heading tags

TopNav should not introduce heading-level jumps in page content.

- Keep page heading structure in the content area.
- Keep TopNav labels short and descriptive.

# Regions or landmarks

Expose TopNav as a navigation landmark so assistive technologies can locate it quickly.

- Announce it as top navigation with the number of items when possible.
- Keep landmark naming consistent across pages.

# Zoom

For users who zoom up to 300%, apply responsive TopNav behavior and preserve keyboard operability.

<df-md-alert type="warning" title="Move actions into overflow at high zoom">

Do not rely on horizontal scrolling to keep TopNav usable at high zoom. Move lower-priority actions into overflow behavior before reducing hit targets.

</df-md-alert>
