---
order: 0
---

# General usage

<df-md-img containmode url="assets/img/components/topnav/overview/topnav.webp" darkurl="assets/img/components/topnav/overview/topnav_dark.webp" alt="Overview of the TopNav" widthpx="2528" heightpx="672" widthpct="100"></df-md-img>

TopNav provides persistent access to **product identity**, **first level navigation**, and **global actions** such as **search**, **profile**, **notifications**, and **tenant selection**.

Use **TopNav** when users move frequently between major product areas and need this structure to stay visible across pages. Keep the structure stable so users can build navigation memory and switch contexts faster.

<df-md-col-2>
<df-md-dos>

- Use TopNav as the primary first level navigation surface for medium and large information architectures.
- Keep item labels short and concrete so users can scan the menu quickly.
- Reserve the right action area for global actions that remain relevant regardless of the page the user is on.

</df-md-dos>
<df-md-donts>

- Don't use TopNav as a full command toolbar. Place page specific actions in local page headers.
- Don't duplicate the same navigation level in TopNav and page body navigation.
- Don't overload the bar with decorative icons that do not trigger clear actions.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

**TopNav** can work on its own for shallow navigation. For richer information architectures, pair **TopNav** with **SideNav** so the first level stays in **TopNav** while deeper levels move into **SideNav**. If a section still needs deep in page navigation, add **Scrollspy** in the content area.

<df-md-alert type="info">

Not sure how to split navigation levels across components? Check the [Navigation pattern](/patterns/navigation-pattern).

</df-md-alert>

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/sidenav"></df-md-card>
<df-md-card link="/components/scrollspy"></df-md-card>
<df-md-card link="/patterns/navigation-pattern"></df-md-card>
<div>

</div>
</div>
