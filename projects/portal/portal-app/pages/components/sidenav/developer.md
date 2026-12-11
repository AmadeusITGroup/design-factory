---
order: 2
---

<df-md-alert type="tip" title="Please note that all examples of the Sidenav are responsive and adaptive.">

Open them in a new tab with the button **Open in new tab** to observe the layout on different screen breakpoints.  
If you toggle `Device toolbar` in the **Developer Tools** and refresh the page the Sidenav will use the mobile layout.

</df-md-alert>

# Basic Usage

SideNav should be used together with [TopNav](/components/topnav/overview) as a part of the [Navigation Pattern](/patterns/navigation-pattern/overview).

SideNav has two main elements:

- [SidenavItemComponent](https://github.com/AmadeusITGroup/design-factory/blob/main/projects/angular/components/src/sidenav/sidenav-item/sidenav-item.component.ts) - should be nested inside the SideNav and is a container for the Links
- [SidenavLinkComponent](https://github.com/AmadeusITGroup/design-factory/blob/main/projects/angular/components/src/sidenav/sidenav-link.component.ts) - should be nested inside the SideNav and is a leaf component that handles navigation

Both of these elements can contain icon, although it is allowed only on the root level (not nested). When collapsed the presense of the icon impacts the display by showing only respecive icon and having a bigger width. Below you can observe examples with and without icons respectively.

<df-demo-sidenav-basic-with-icon-wrapped title="Example with icon" url="/demos/sidenav-basic-with-icon" height="500" />

<df-demo-sidenav-basic-no-icon-wrapped title="Example without icon" url="/demos/sidenav-basic-no-icon" height="500" />

## Link navigation modes

`df-sidenav-link` uses Angular Router navigation by default. Use `linkMode` to select a different navigation model:

```html
<!-- Angular Router navigation (default) -->
<df-sidenav-link linkPath="/settings" label="Settings" />

<!-- Native same-tab link; does not require Angular Router providers -->
<df-sidenav-link linkMode="href" linkPath="/settings" label="Settings" [active]="isSettingsPage()" />

<!-- Native external link; opens in a new tab and shows the external-link affordance -->
<df-sidenav-link linkMode="external" linkPath="https://example.com" label="Help" />
```

`href` and `external` links do not derive their active state from Angular Router. Provide the optional `active` input when the active link should be highlighted or its parent section should be expanded. The existing `external` input forces external-link behavior and takes precedence over `linkMode`.
