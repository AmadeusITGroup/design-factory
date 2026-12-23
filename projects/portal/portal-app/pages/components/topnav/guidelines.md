---
order: 1
---

# Anatomy

<df-md-img containmode url="assets/img/components/topnav/guidelines/anatomy_light.webp" darkurl="assets/img/components/topnav/guidelines/anatomy_dark.webp" alt="TopNav anatomy" widthpx="2528" heightpx="576" widthpct="100"></df-md-img>
<df-md-caption>TopNav anatomy</df-md-caption>

The TopNav is structured around four areas.

- **Branding (1):** contains logo and product name. It should link to the product default page.
- **Search (2):** optional search entry point. It can be input based or icon only based on available width.
- **Quick actions (3):** optional global actions such as tenant, app switcher, AI, help, notifications, and profile.
- **Menu (4):** first level navigation with items and optional dropdowns for grouped destinations.

Practical guidance:

- Keep product and module names concise so they remain readable on tablet widths.
- Keep first level menu labels to one or two words when possible.
- Use the quick action area only for actions that remain useful regardless of the page the user is on.

<df-md-alert type="warning" title="Part of the Amadeus team?">

In general, please use **"Amadeus (in Amadeus font) + Product name"**.
The combination of **"Amadeus (woodmark) + website name"** is **reserved for corporate website** such as [Amadeus.com](https://amadeus.com), Amadeus Careers...

For a full detail on when to use which, please refer to the following brand guidelines:
[https://www.figma.com/design/MRzMbwwtkOz1Ct9MBHYXPY/Product-naming-in-UI-guide?node-id=3-56&t=IHx83kSSIV5I38im-1](https://www.figma.com/design/MRzMbwwtkOz1Ct9MBHYXPY/Product-naming-in-UI-guide?node-id=3-56&t=IHx83kSSIV5I38im-1)

</df-md-alert>

<df-md-col-2>
<df-md-dos>

- Do keep the order of branding, navigation, and actions stable across pages.
- Do provide accessible names for icon only actions and show tooltips on hover and focus.
- Do ensure the active first level destination remains clearly visible.

</df-md-dos>
<df-md-donts>

- Don't place page local actions in the quick actions area.
- Don't use the branding area for temporary campaign content.
- Don't mix first level and deep hierarchy items in the same row.

</df-md-donts>
</df-md-col-2>

# Main variants: Do/Don't

TopNav has three main variants based on first level navigation density.

## No items

<df-md-img containmode url="assets/img/components/topnav/guidelines/no_items_light.webp" darkurl="assets/img/components/topnav/guidelines/no_items_dark.webp" alt="TopNav with no menu items" widthpx="2528" heightpx="240" widthpct="100"></df-md-img>
<df-md-caption>No items</df-md-caption>

Use this variant when navigation happens through landing flows or when global actions are the primary goal.

## 1 to 5 items

<df-md-img containmode url="assets/img/components/topnav/guidelines/one_to_five_items_light.webp" darkurl="assets/img/components/topnav/guidelines/one_to_five_items_dark.webp" alt="TopNav with 1 to 5 menu items" widthpx="2528" heightpx="240" widthpct="100"></df-md-img>
<df-md-caption>1 to 5 items</df-md-caption>

Use this as the default variant. It balances strong navigation visibility with enough room for global actions.

## More than 5 items

<df-md-img containmode url="assets/img/components/topnav/guidelines/more_than_five_items_light.webp" darkurl="assets/img/components/topnav/guidelines/more_than_five_items_dark.webp" alt="TopNav with more than 5 menu items" widthpx="2528" heightpx="352" widthpct="100"></df-md-img>
<df-md-caption>More than 5 items</df-md-caption>

Use the two row superheader when first level navigation has more than five critical destinations that must remain visible.

<df-md-col-2>
<df-md-dos>

- Do choose the smallest variant that keeps essential destinations visible.
- Do move low frequency destinations to secondary menus before moving to a superheader.
- Do validate localized labels because translated terms often require more horizontal space.

</df-md-dos>
<df-md-donts>

- Don't reserve empty slots for future items.
- Don't switch variants across pages without a clear information architecture reason.
- Don't keep crowded one row navigation when users struggle to scan labels quickly.

</df-md-donts>
</df-md-col-2>

# Other variants: Do/Don't and when to use which

Other variants combine environment banners and dropdown capabilities to support ecosystem and navigation complexity.

## Environment banner variants

<df-md-img containmode url="assets/img/components/topnav/guidelines/no_items_with_env_banner_light.webp" darkurl="assets/img/components/topnav/guidelines/no_items_with_env_banner_dark.webp" alt="TopNav no items with environment banner" widthpx="2528" heightpx="276" widthpct="100"></df-md-img>
<df-md-caption>No items with environment banner</df-md-caption>

<df-md-img containmode url="assets/img/components/topnav/guidelines/one_to_five_items_with_env_banner_light.webp" darkurl="assets/img/components/topnav/guidelines/one_to_five_items_with_env_banner_dark.webp" alt="TopNav 1 to 5 items with environment banner" widthpx="2528" heightpx="276" widthpct="100"></df-md-img>
<df-md-caption>1 to 5 items with environment banner</df-md-caption>

Use an environment banner when users must stay aware of environment or context, for example production versus test, or when they switch between tenant contexts.

## Dropdown variants

<df-md-img containmode url="assets/img/components/topnav/guidelines/one_to_five_items_with_dropdown_light.webp" darkurl="assets/img/components/topnav/guidelines/one_to_five_items_with_dropdown_dark.webp" alt="TopNav 1 to 5 items with dropdown" widthpx="2528" heightpx="468" widthpct="100"></df-md-img>
<df-md-caption>1 to 5 items with dropdown</df-md-caption>

<df-md-img containmode url="assets/img/components/topnav/guidelines/more_than_five_items_with_dropdown_light.webp" darkurl="assets/img/components/topnav/guidelines/more_than_five_items_with_dropdown_dark.webp" alt="TopNav more than 5 items with dropdown" widthpx="2528" heightpx="578" widthpct="100"></df-md-img>
<df-md-caption>More than 5 items with dropdown</df-md-caption>

Use dropdowns only when grouped destinations are genuinely related and users can predict the group content from the trigger label. If a SideNav is already present, keep the hierarchy there to avoid two competing navigation models.

<df-md-col-2>
<df-md-dos>

- Do use environment banners only when users can take actions with high impact in the wrong context.
- Do keep dropdown groups short and semantically consistent.
- Do expose the current context clearly when a tenant or environment is active.

</df-md-dos>
<df-md-donts>

- Don't use environment banners for purely decorative messaging.
- Don't hide first level destinations in deep dropdown structures.
- Don't create overlapping groups where the same destination appears in multiple dropdowns.

</df-md-donts>
</df-md-col-2>

<df-md-alert type="info" title="Where each navigation level belongs">

TopNav is the primary component of the Amadeus navigation pattern. Keep first level destinations in TopNav, use SideNav for deeper levels, and use Scrollspy for long in page sections.

</df-md-alert>

# Icons and actions

<df-md-img containmode url="assets/img/components/topnav/guidelines/icons_actions_user_profile_light.webp" darkurl="assets/img/components/topnav/guidelines/icons_actions_user_profile_dark.webp" alt="TopNav action area" widthpx="2528" heightpx="356" widthpct="100"></df-md-img>
<df-md-caption>Example of the TopNav global action area</df-md-caption>

Global actions support high frequency cross product tasks:

1. **User profile**: opens account actions, profile settings, and sign out.
2. **Notifications**: surfaces system updates and user specific events.
3. **Help center**: links to support and contextual assistance.
4. **AI**: gives access to assistant capabilities.
5. **App switcher**: lets users move between applications in the same ecosystem.
6. **Tenant**: shows and changes active tenant or context.

Guidance:

- Keep visual order stable because users develop muscle memory for these actions.
- Show unread counts only for truly actionable events.
- Ensure tenant switches are explicit and reversible.
- Keep icon semantics consistent with other navigation surfaces in the product.

# Interactions

<df-md-img containmode url="assets/img/components/topnav/guidelines/topnav_sidenav_mobile_interaction_light.webp" darkurl="assets/img/components/topnav/guidelines/topnav_sidenav_mobile_interaction_dark.webp" alt="TopNav and SideNav mobile interaction" widthpx="1664" heightpx="892" widthpct="100"></df-md-img>
<df-md-caption>Mobile interaction: hamburger to close icon and slide-in navigation panel</df-md-caption>

On mobile, selecting the hamburger control morphs the icon into a close icon while the navigation panel slides from left to right. This panel should open with synchronized timing between icon and panel transitions.

Interaction guidance:

- Keep animation short and smooth so state change is clear without delaying navigation.
- Preserve current page highlight in the opened panel so users keep orientation.
- Block background content interaction while the mobile panel is open.

Keyboard and focus guidance:

- Enter and Space open and close the mobile panel trigger.
- Escape closes the panel and returns focus to the trigger.
- Tab cycles through interactive items in visual order.
- When dropdowns are present in desktop navigation, arrow navigation should move between sibling items and Escape should close the open dropdown.

Edge cases:

- If labels overflow, keep labels readable through truncation plus tooltip rather than shrinking text.
- If action count increases, move low priority actions into an overflow menu before reducing hit target size.

# Responsive behaviour

TopNav is available in desktop and mobile configurations. Below 1200px first level navigation items are moved to SideNav and are accessed through the hamburger pattern.

| Screen size     | Configuration           | Behaviour                                                                    |
| --------------- | ----------------------- | ---------------------------------------------------------------------------- |
| >= 1200px       | Desktop TopNav          | First level navigation stays visible in TopNav.                              |
| 992px to 1199px | Transitional desktop    | Keep essential actions visible. Prioritize core destinations.                |
| < 992px         | TopNav mobile + SideNav | Use full width top bar with hamburger trigger and slide in navigation panel. |

For narrow mobile displays, the opened navigation panel should take the full device width so labels remain readable and touch targets remain comfortable.

<df-md-alert type="tip" title="Test responsive behavior with touch">

Validate responsive behaviour with browser device emulation plus touch interaction testing. Window resizing alone does not reproduce full mobile interaction states.

</df-md-alert>

# Content/UX writing guidelines

Use clear and predictable language in TopNav labels so users can decide quickly where each destination leads.

Writing guidance:

- Prefer short nouns or noun phrases with one or two words.
- Keep naming style consistent across all first level items.
- Use user facing vocabulary instead of internal team terminology.
- Prioritize labels that reflect user goals rather than internal system structure.

<df-demo-alert-ux-guidelines />
