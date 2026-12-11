---
order: 4
---

# Correct ARIA role

The Pagination component must use role="navigation" with an aria-label such as "Pagination" to identify its purpose to assistive technologies.  
Each page link must have a clear accessible name (e.g. "Page 1", "Page 2"). The current page must be indicated with aria-current="page".  
Previous and Next buttons must have descriptive aria-labels (e.g. "Go to previous page", "Go to next page").

# Announcements for dynamic content

The Pagination is always present in the page and does not dynamically reveal or hide content. Screen readers encounter it naturally during page traversal.  
When the user activates a page link or navigation button, the page content updates. Use an aria-live region on the results area to announce the content change (e.g. "Showing results for page 3").

# Keyboard navigation

## First focus

Focus reaches the Pagination during normal Tab navigation through the page. The first focusable element (typically the Fisrt page button) receives focus in DOM order. When the active page is page 1, the first focus goes to that page as the first/previous page buttons become inactive.

<df-md-img containmode url="/assets/img/components/pagination/accessibility/keyboard_first_focus_light.webp" darkurl="/assets/img/components/pagination/accessibility/keyboard_first_focus_dark.webp" alt="Pagination keyboard first focus" widthpx="840" heightpx="200" widthpct="100"></df-md-img>

## Tab key

- Tab moves focus to the next interactive element inside the Pagination (page links, Previous and Next buttons).
- Shift+Tab moves focus to the previous interactive element.
- Focus follows the natural DOM order: Previous button, page number links, Next button.
- No focus trap is applied. The user can Tab out of the Pagination to continue navigating the page.

<df-md-img containmode url="/assets/img/components/pagination/accessibility/keyboard_tab_light.webp" darkurl="/assets/img/components/pagination/accessibility/keyboard_tab_dark.webp" alt="Pagination keyboard tab behavior" widthpx="840" heightpx="550" widthpct="100"></df-md-img>

## Enter / Space

- Enter or Space activates the focused page link or navigation button, navigating to the corresponding page.
- The current page link should not be activatable since the user is already on that page.
- When activation moves to the first or last page and disables the focused navigation control, focus moves to the
  current page control. In input variants, focus moves to the page input instead.

<df-md-img containmode url="/assets/img/components/pagination/accessibility/keyboard_enter_space_light.webp" darkurl="/assets/img/components/pagination/accessibility/keyboard_enter_space_dark.webp" alt="Pagination keyboard enter and space behavior" widthpx="840" heightpx="558" widthpct="100"></df-md-img>

# Reading order

Screen readers encounter the Pagination in DOM order during page traversal. The reading order follows the visual layout:  
First page button then Previous page button (1), Page number items including current page indicator (2), Next then Last page button

<df-md-img containmode url="/assets/img/components/pagination/accessibility/reading_order_light.webp" darkurl="/assets/img/components/pagination/accessibility/reading_order_dark.webp" alt="Pagination reading order" widthpx="840" heightpx="354" widthpct="100"></df-md-img>

# Regions or landmarks

The Pagination must be wrapped in a nav element or use role="navigation" with an aria-label (e.g. "Pagination") so screen readers can identify and skip to it as a landmark region.
