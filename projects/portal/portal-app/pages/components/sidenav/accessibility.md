---
order: 4
---

# Browse with keyboard

- WCAG guidelines for disclosure navigation menus served as a base for the ones in this page - [View WCAG Disclosure Navigation Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)

## First focus

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/first-focus.webp" darkurl="/assets/img/components/sidenav/accessibility/first-focus_dark.webp" alt="accessibility sidenav - first focus" widthpx="1136" heightpx="700" widthpct="100"></df-md-img>

Case : The users are focused on an element in the top bar. Then, the users focus the next element and this one is the side navigation. It will focus the first element of the side navigation.

Screen Reader should announce this region as : Side navigation with a list of “x” elements.

<df-md-col-3>

<df-md-col-item>

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/items-only.webp" darkurl="/assets/img/components/sidenav/accessibility/items-only_dark.webp" alt="accessibility sidenav - items only focus" widthpx="668" heightpx="996"></df-md-img>
<df-md-caption>
Side Nav with items only:<br>→ Focus on first item
</df-md-caption>

</df-md-col-item>
<df-md-col-item>

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/with-search.webp" darkurl="/assets/img/components/sidenav/accessibility/with-search_dark.webp" alt="accessibility sidenav - focus with search" widthpx="668" heightpx="996"></df-md-img>
<df-md-caption>
Side Nav with the search:<br>→ Focus on search input
</df-md-caption>

</df-md-col-item>
<df-md-col-item>

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/with-button.webp" darkurl="/assets/img/components/sidenav/accessibility/with-button_dark.webp" alt="accessibility sidenav - focus with button" widthpx="668" heightpx="996"></df-md-img>

<df-md-caption>
Side Nav with a button:<br>→ Focus on the button
</df-md-caption>

</df-md-col-item>
</df-md-col-3>

## Tab key

**Tabs** reach focusable elements.

- Tab → focus to the next focusable element
- Shift + tab → focus to the previous focusable element

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/tab-next.webp" darkurl="/assets/img/components/sidenav/accessibility/tab-next_dark.webp" alt="accessibility sidenav - tab next" widthpx="1571" heightpx="996" widthpct="100"></df-md-img>
<df-md-caption>
Use case : The users press "tab key" and browse from one item to the next one.
</df-md-caption>

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/tab-previous.webp" darkurl="/assets/img/components/sidenav/accessibility/tab-previous_dark.webp" alt="accessibility sidenav - tab previous" widthpx="1571" heightpx="996" widthpct="100"></df-md-img>
<df-md-caption>
Focus browse from level 1 to lower level. If the items are focusable, tabs will focus them.
</df-md-caption>

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/tab-after-last.webp" darkurl="/assets/img/components/sidenav/accessibility/tab-after-last_dark.webp" alt="accessibility sidenav - tab after last" widthpx="2042" heightpx="996" widthpct="100"></df-md-img>
<df-md-caption>
After bieng focused on the last focusable element of the side navigation, the focus go to the next focusable element in the content of the page.
</df-md-caption>

## Arrow keys

### Only with Screen Reader

**Arrow key** reach focusable elements.

Screen Readers would read each item after pusching the arrow key.

This not scrolling down the side navigation.

- down → read the next item
- up → read the previous item

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/screenreader-arrow-down.webp" darkurl="/assets/img/components/sidenav/accessibility/screenreader-arrow-down_dark.webp" alt="accessibility sidenav - arrow down" widthpx="1571" heightpx="996" widthpct="100"></df-md-img>
<df-md-caption>
Use case : The users press "down arrow key" and browse from one item to the next one.
</df-md-caption>

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/screenreader-arrow-down-focus.webp" darkurl="/assets/img/components/sidenav/accessibility/screenreader-arrow-down-focus_dark.webp" alt="accessibility sidenav - arrow up" widthpx="1571" heightpx="996" widthpct="100"></df-md-img>
<df-md-caption>
Focus browse from level 1 to lower level. If the items are focusable, tabs will focus them.
</df-md-caption>

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/screenreader-arrow-down-last.webp" darkurl="/assets/img/components/sidenav/accessibility/screenreader-arrow-down-last_dark.webp" alt="accessibility sidenav - arrow down last" widthpx="2042" heightpx="996" widthpct="100"></df-md-img>
<df-md-caption>
After being focused on the last focusable element of the side navigation, the focus go to the next focusable element in the content of the page.
</df-md-caption>

## Enter and space keys

- If the item is expandable, it expands it.
- If the item is collapsable, it collapses it.
- If the item is not expandable, it opens the page in the content area.
- On expand/colapse icon button it activates the action of the button.

## Expand an item

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/expand-with-enter.webp" darkurl="/assets/img/components/sidenav/accessibility/expand-with-enter_dark.webp" alt="Expand with enter" widthpx="1586" heightpx="996" widthpct="100"></df-md-img>

Use case: Expand an expandable item. The users focus [L1] Item 2. Then push "enter" or "space bar" keys, it expand the list. The focus stays on [L1] Item 2.

## Collapse an item

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/collapse-with-enter.webp" darkurl="/assets/img/components/sidenav/accessibility/collapse-with-enter_dark.webp" alt="Collapse with enter" widthpx="1586" heightpx="996" widthpct="100"></df-md-img>

Use case: Enter or Space bar will visit the content of the item selected : Level 1 or lower level, here an example with level 2.
The focus will go on next focusable element of the content.

### Open a page

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/open-page.webp" darkurl="/assets/img/components/sidenav/accessibility/open-page_dark.webp" alt="Open a page" widthpx="2676" heightpx="996" widthpct="100"></df-md-img>

Use case: Enter or Space bar will visit the content of the item selected : Level 1 or lower level, here an example with level 2.
The focus will go on next focusable element of the content.

## Home and End keys

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/home-key.webp" darkurl="/assets/img/components/sidenav/accessibility/home-key_dark.webp" alt="Home key" widthpx="1622" heightpx="996" widthpct="100"></df-md-img>
<df-md-caption>
**Home**: If focus is on a button, and it is not the first button, moves focus to the first button.
</df-md-caption>

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/end-key.webp" darkurl="/assets/img/components/sidenav/accessibility/end-key_dark.webp" alt="End key" widthpx="1626" heightpx="996" widthpct="100"></df-md-img>
<df-md-caption>
**End**: If focus is on a button, and it is not the last button, moves focus to the last button.
</df-md-caption>

# Reading order and what to read

<df-md-img containmode url="/assets/img/components/sidenav/accessibility/reading-order.webp" darkurl="/assets/img/components/sidenav/accessibility/reading-order_dark.webp" alt="Reading order" widthpx="1616" heightpx="1124" widthpct="100"></df-md-img>

Screen Readers should read:<br>
[type of the element], [text of the element], [state of the element]

1. read: input search
2. read: Button aria-label, [L1] Item, current page
3. read: Button aria-label, [L1] Item, expanded
4. read: Button aria-label, [L2] Item, visit the page
5. read: Button aria-label, [L2] Item, visit the page
6. read: Button aria-label, [L1] Item, collapsed
7. read: Button aria-label, collapse the side navigation
8. read: Button aria-label, resize the side navigation

# Regions or landmarks

Screen Reader should announce this region as : Side navigation with a list of “x” elements

# Zoom

For users who zoom up to 300%, apply the responsivness behaviour of the component.
