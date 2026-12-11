---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/tabset/overview/general_usage_light.webp" darkurl="/assets/img/components/tabset/overview/general_usage_dark.webp" alt="Tabset general usage" widthpx="1300" heightpx="518" widthpct="100"></df-md-img>

Use a Tabset when you need to:

- Organise related but mutually exclusive content into clearly labelled sections.
- Allow users to switch between views without navigating to a new page.
- Reduce visual clutter by showing only one content panel at a time.
- Group settings, filters, or form sections that share a common context.

<df-md-col-2>
<df-md-dos>

- **Order with consistency**: a tabset with similar content should be ordered the same way across a portfolio.
- Tabset can be nested into components like [cards](/components/card).
- Use it like a **secondary navigation** for the content of a page.
- When tabs cannot fit on one row, they wrap onto additional rows.

</df-md-dos>
<df-md-donts>

- Don't display **more than 6 tabsets**, to maintain an uncluttered UI and reduce cognitive load for users.
- Don't use tabset like a **primary navigation**.
- Don't place tabset **in the middle of a page horizontally**.
- Don't place tabset on the **left** if you already have a navigation sidebar.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

The Tabset is one of several components in the Design Factory system that help organise content into distinct sections. Unlike an Accordion, which stacks collapsible panels vertically and can show multiple sections simultaneously, a Tabset displays only one content panel at a time through horizontal tab navigation. On the other hand, a Stepper guides users through sequential multi-step workflows where order and completion matter, whereas a Tabset allows non-linear navigation between independent peer-level panels. The SideNav organises navigation hierarchically in a persistent vertical sidebar, suited for navigating between separate pages rather than switching in-page content panels.

Ask yourself: is the content sequential (Stepper), hierarchically structured across pages (SideNav), needs to show multiple sections simultaneously (Accordion), or parallel and independent within one page (Tabset)?

<div class="row row-cols-1 row-cols-sm-2 g-6 mb-6">
<df-md-card link="/components/accordion">Accordion</df-md-card>
<!-- TODO uncomment once next-gen stepper is done -->
<!-- <df-md-card link="/components/stepper">Stepper</df-md-card> -->
<df-md-card link="/components/sidenav">Side navigation</df-md-card>
</div>
