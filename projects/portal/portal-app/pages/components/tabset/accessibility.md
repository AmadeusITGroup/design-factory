---
order: 4
---

# Correct ARIA role

Use the correct ARIA roles to ensure assistive technologies understand the Tabset structure. The tab list container must use role="tablist". Each tab must use role="tab" with aria-selected="true" for the active tab and aria-selected="false" for inactive tabs. Each content panel must use role="tabpanel" with aria-labelledby pointing to the corresponding tab.

# Announcements for dynamic content

When the user activates a tab, the screen reader should announce the tab label and its selected state. The associated tabpanel content becomes visible while focus remains on the tab. If the tabpanel content updates dynamically after selection, use an aria-live region to announce the change.

# Keyboard navigation

## First focus

Focus enters the tab list on the active tab, or the first enabled tab if the active tab is absent or disabled.

## Tab and Shift+Tab

Tab moves focus from the focused tab to the next focusable element outside the tab list, which may be inside the active tab panel.
Shift+Tab moves focus from the focused tab to the previous focusable element before the tab list.

Focus does not move from tab to tab using the tab key; The arrow keys handle tab-to-tab navigation.

## Space and Enter

Space/Enter activates the focused tab and displays its associated content panel.

<df-md-img containmode url="/assets/img/components/tabset/accessibility/enter_light.webp" darkurl="/assets/img/components/tabset/accessibility/enter_dark.webp" alt="Space and Enter activation in Tabset" widthpx="1300" heightpx="1084" widthpct="100"></df-md-img>

## Arrow keys

Left Arrow moves focus to the previous enabled tab in the tablist.
Right Arrow moves focus to the next enabled tab in the tablist.

Left and Right Arrow reverse direction in right-to-left layouts. Up and Down Arrow keep their normal browser scrolling behavior.

<df-md-img containmode url="/assets/img/components/tabset/accessibility/arrow_previous_light.webp" darkurl="/assets/img/components/tabset/accessibility/arrow_previous_dark.webp" alt="Previous tab arrow key navigation in Tabset" widthpx="1300" heightpx="1084" widthpct="100"></df-md-img>

<df-md-img containmode url="/assets/img/components/tabset/accessibility/arrow_next_light.webp" darkurl="/assets/img/components/tabset/accessibility/arrow_next_dark.webp" alt="Next tab arrow key navigation in Tabset" widthpx="1300" heightpx="1084" widthpct="100"></df-md-img>

## Home and End

Home moves focus to the first enabled tab.
End moves focus to the last enabled tab.

<df-md-img containmode url="/assets/img/components/tabset/accessibility/home_light.webp" darkurl="/assets/img/components/tabset/accessibility/home_dark.webp" alt="Home key navigation in Tabset" widthpx="1300" heightpx="1084" widthpct="100"></df-md-img>

<df-md-img containmode url="/assets/img/components/tabset/accessibility/end_light.webp" darkurl="/assets/img/components/tabset/accessibility/end_dark.webp" alt="End key navigation in Tabset" widthpx="1300" heightpx="1084" widthpct="100"></df-md-img>

## Delete

Delete requests closing the focused, enabled, closable tab. The application decides whether to remove it. The close icon is not a tab stop and is hidden from assistive technologies; provide visible instructions for the Delete shortcut.

When a focused tab is removed, focus moves to the next enabled tab, or the previous one if none follows. If none remain, the application must move focus outside the tabset.

<df-md-img containmode url="/assets/img/components/tabset/accessibility/delete_light.webp" darkurl="/assets/img/components/tabset/accessibility/delete_dark.webp" alt="Delete key closing a focused tab in Tabset" widthpx="1300" heightpx="1084" widthpct="100"></df-md-img>

# Reading order

<df-md-img containmode url="/assets/img/components/tabset/accessibility/reading_order_light.webp" darkurl="/assets/img/components/tabset/accessibility/reading_order_dark.webp" alt="Tabset reading order" widthpx="1576" heightpx="680" widthpct="100"></df-md-img>

Screen readers encounter the Tabset elements in DOM order:

1. Tablist container
2. Tabs, including inactive tabs
3. Active tabpanel content
