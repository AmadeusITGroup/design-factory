---
order: -1
---

# What is a UI shell?

The UI shell is the frame that stays in place while users move through your application. It gives them a consistent way to find their way around, whatever page they're on. A UI shell combines up to four regions:

- **Top navigation**: product identity and quick actions, built with the [TopNav](/components/topnav/overview)
- **Side navigation**: the main sections of the application, built with the [SideNav](/components/sidenav/overview)
- **Main content**: the page users are working on
- **Contextual side panel**: extra help next to the content, such as an AI assistant, built with an inline [Drawer](/components/drawer/overview)

For guidance on each navigation element, see the [Navigation pattern](/patterns/navigation-pattern/overview).

The examples use a fictional grocery inventory application.

<df-md-alert type="info">

The data table uses the Design Factory table styles and the chart is a static image. Neither is a Design Factory component yet.

</df-md-alert>

---

# UI Shell flow

Browse the application from the dashboard to a product detail page. The shell adapts to each page: the side panel opens on inventory pages, and the side navigation steps aside on the detail page to give the content more room.

<df-demo-pattern-ui-shell-flow-wrapped layout="compact" url="demos/ui-shell-flow" height="800"/>

# TopNav and SideNav

Use this layout for applications with several main sections. The side navigation keeps every section one step away.

<df-demo-pattern-ui-shell-topnav-sidenav-wrapped layout="compact" url="demos/ui-shell-topnav-sidenav" height="800"/>

# TopNav, SideNav and side panel

Add a side panel when users need extra help or context next to their work, without leaving the page.

<df-demo-pattern-ui-shell-topnav-sidenav-panel-wrapped layout="compact" url="demos/ui-shell-topnav-sidenav-panel/inventory/fruits" height="800"/>

# TopNav and side panel

Use this layout for detail pages that need more room. A breadcrumb replaces the side navigation and shows users where they are.

<df-demo-pattern-ui-shell-topnav-panel-wrapped layout="compact" url="demos/ui-shell-topnav-panel/inventory/fruits/apples" height="800"/>

---

# Related components

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/components/breadcrumb"></df-md-card>
<df-md-card link="/components/drawer"></df-md-card>
<df-md-card link="/components/scrollspy"></df-md-card>
<df-md-card link="/components/sidenav"></df-md-card>
<df-md-card link="/components/tabset"></df-md-card>
<df-md-card link="/components/topnav"></df-md-card>
</div>

# Related patterns

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/patterns/navigation-pattern/overview"></df-md-card>
</div>
