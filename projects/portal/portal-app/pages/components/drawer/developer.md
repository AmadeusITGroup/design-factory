---
order: 2
---

# Overlay configuration

In this default configuration, the drawer container is placed over the page content. To anchor the drawer to a different side of the screen, set `position` to one of acceptable values:

- inline-start
- inline-end
- block-start
- block-end

You can enable the resizing of the drawer by adding `resizable` to the drawer element.

```angular-html
<df-drawer resizable> </df-drawer>
```

Be sure to handle the drawer content responsiveness when changing the size, you might want to set the `--df-drawer-min-size` in order to limit the minimum size of the container.

```angular-ts
encapsulation: ViewEncapsulation.None,
  styles: `
    .df-drawer.df-inline-start {
      --df-drawer-min-size: 250px;
    }`
```

<df-demo-drawer-overlay-basic-wrapped layout="compact" url="/demos/drawer-overlay-basic" height="500" />

# Inline configuration

Inline drawers are part of the document flow, so you need to handle the position by setting the `order` in your layout. See the example below for how to set this up.

```angular-html
<df-drawer configuration="inline" [style.order]="2"> </df-drawer>

<div [style.order]="1">
  <h6>Main Page Content</h6>
</div>
```

<df-demo-drawer-inline-basic-wrapped layout="compact" url="/demos/drawer-inline-basic" height="500" />
