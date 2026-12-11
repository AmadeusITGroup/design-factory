---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/sidenav/overview/general_usage_light.webp" darkurl="/assets/img/components/sidenav/overview/general_usage_dark.webp" alt="Overview of the SideNav" widthpx="2968" heightpx="1600" widthpct="100"></df-md-img>

Use a SideNav when your application or website requires persistent, structured access to multiple sections or features. It is especially effective in layouts with complex hierarchies, dashboards, or tools where users need to switch contexts frequently without losing their place. Sidenavs help maintain orientation and reduce cognitive load by keeping navigation visible and consistent.

<df-md-col-2>
<df-md-dos>

- Use the SideNav when three or more levels navigation are required.
- Use the SideNav when the user has to switch between pages of the UI with frequency.
- Use the SideNav on the left, for left to right UIs, and use it on the right on right to left UIs.

</df-md-dos>
<df-md-donts>

- Don't use the SideNav for simple UI with a limited information architecture. In such cases it is better to rely solely on the TopNav.
- Don't use the SideNav standalone, always combine it with a TopNav (at least a basic one with only the logo).

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

SideNav is part of the Navigation pattern proposed by Amadeus, and is always combined with the TopNav. However, TopNav may be used standalone, without the need of a SideNav.

Navigations levels can be split between the TopNav and the SideNav: having the 1st level at the TopNav, and levels 2 to 4 on the SideNav. Or relying solely on the SideNav for the Navigation, allowing to have up to three levels. If additional levels are required, other components are to be used in combination, such as Scrollspy.

<df-md-alert type="info">Not sure which component to use? Check the [Navigation pattern](/patterns/navigation-pattern) for more in depth details.</df-md-alert>

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/topnav"></df-md-card>
<df-md-card link="/components/scrollspy"></df-md-card>
<df-md-card link="/patterns/navigation-pattern"></df-md-card>
<div>

</div>
</div>
