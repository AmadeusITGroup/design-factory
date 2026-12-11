---
order: 2
---

<df-md-alert type="tip" title="Please note that all examples of the TopNav are responsive.">

Open them in a new tab with the button **Open in new tab** to observe the layout on different screen breakpoints.

</df-md-alert>

# Brand

The first part of a TopNav is the brand, which is used to display the product logo and name. It is a link re-directing to the homepage of the product.

The default behavior is showing Amadeus as the brand company, but it can be customized by providing a custom template with the `dfTopNavBrandLinkContent` directive.

<df-demo-topnav-brand-wrapped layout="compact" url="/demos/topnav-brand" height="250" />

# Navigation

The second part of a TopNav is the navigation. It is used to configure the links of the app.

The default behavior creates one nav when the number of root nodes is **five or less** and two navs when the number of root nodes is **more than five**.  
This behavior can be overriden by setting the `superheader` input of the topnav.

This first example showcases a flat navigation i.e. only root links.

<df-demo-topnav-navigation-flat-wrapped layout="compact" url="/demos/topnav-navigation-flat" height="270" />

This second example showcases a tree navigation i.e. links with sub-links.

You can set the input `mode` to `dropdown` in order to show dropdowns instead of a sidenav on desktop. Note that this is only supported for a navigation nesting level of two or less.

<df-demo-topnav-navigation-tree-wrapped layout="compact" url="/demos/topnav-navigation-tree" height="270" />

# Quick actions

The third part of the TopNav contains the quick actions.  
Quick actions can be user login, settings, notiications and more.

The component `DfTopNavQuickActionButton` allows to configure the look and the content of a quick action.

- For things like settings and notifications, you may set a template using the `dfTopNavQuickActionButtonContent` directive that will be shown in a popover in desktop and in the drawer in mobile.
- For other actions, you can listen to the `act` output and perform the desired action.

You can also use:

- `DfTopNavQuickActionSearch` to setup a global search.
- `DfTopNavQuickActionThemePicker` to allow users to select a theme mode for the application.
- `DfTopNavQuickAction` for full control over the quick action content.
- `DfTopNavQuickActionThemePicker` to setup a light / dark mode picker

<df-demo-topnav-quick-actions-wrapped layout="compact" url="/demos/topnav-quick-actions" height="270" />

# Environment banner

The environment banner is used to display the current environment of the application, such as "Test Environment" or "Production Environment".

<df-demo-topnav-environment-banner-wrapped layout="compact" url="/demos/topnav-environment-banner" height="270" />
